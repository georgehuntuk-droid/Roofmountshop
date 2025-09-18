import { useEffect, useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, ArrowLeft, CreditCard, AlertCircle, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useStripe, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
// Handle deployment environment variable issues with fallback
const getStripePublicKey = () => {
  const viteKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
  const fallbackKey = 'pk_test_51REHNgQdjvq3c4LbjhqDBDmm8V7LgADvSE9dCT9C49POjXdIgnP1vguHGXMqMpsIXYonQ7VIsbrBDf2ooPGGa33U00HfWL8pfd';
  
  console.log('🟢 [DEBUG] Stripe key resolution (order-success):', {
    hasViteKey: !!viteKey,
    usingFallback: !viteKey,
    keyLength: (viteKey || fallbackKey).length,
    mode: import.meta.env.MODE
  });
  
  return viteKey || fallbackKey;
};

const stripePromise = loadStripe(getStripePublicKey());

function OrderSuccessContent() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const stripe = useStripe();
  const { toast } = useToast();
  const [paymentStatus, setPaymentStatus] = useState<'succeeded' | 'processing' | 'requires_payment_method' | null>(null);
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const [orderCreated, setOrderCreated] = useState(false);
  const [orderCreationError, setOrderCreationError] = useState<string | null>(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  // No cart to clear in direct buy-now flow

  // Order creation mutation for redirect flow
  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('/api/orders', 'POST', orderData);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create order');
      }
      return response.json();
    },
    onSuccess: (order) => {
      console.log('[OrderSuccess] Order created successfully:', order.id);
      setOrderCreated(true);
      setOrderCreationError(null);
      // No cart to clear in direct buy-now flow
      
      // Clean up localStorage
      localStorage.removeItem('pending_order_customer_data');
      
      toast({
        title: "Order Created Successfully!",
        description: `Order #${order.id} has been confirmed. You'll receive an email confirmation shortly.`,
      });
    },
    onError: (error: any) => {
      console.error('[OrderSuccess] Order creation failed:', error);
      
      // Check if order already exists (idempotency)
      if (error.message?.includes('already exists') || error.message?.includes('duplicate')) {
        setOrderCreated(true);
        setOrderCreationError(null);
        console.log('[OrderSuccess] Order already exists - marking as successful');
      } else {
        setOrderCreationError(error.message || 'Failed to create order');
        toast({
          title: "Order Creation Error",
          description: error.message || "There was an error creating your order. Please contact support.",
          variant: "destructive",
        });
      }
    },
  });

  // No cart to clear in direct buy-now flow
  useEffect(() => {
    // Order success page ready for direct buy-now flow
  }, [queryClient]);

  // Check payment status and create order for redirect flow
  useEffect(() => {
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret'
    );

    if (!clientSecret) {
      // No redirect flow - user came directly to success page
      return;
    }

    console.log('[OrderSuccess] Processing redirect flow with client secret');

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (paymentIntent) {
        console.log('[OrderSuccess] Retrieved PaymentIntent:', paymentIntent.id, paymentIntent.status);
        setPaymentStatus(paymentIntent.status as any);
        setPaymentDetails(paymentIntent);

        // If payment succeeded, create order using stored customer data
        if (paymentIntent.status === 'succeeded' && !orderCreated && !isCreatingOrder) {
          const storedData = localStorage.getItem('pending_order_customer_data');
          
          if (storedData) {
            try {
              const customerData = JSON.parse(storedData);
              
              // Check if data is not too old (expire after 1 hour)
              const dataAge = Date.now() - customerData.timestamp;
              if (dataAge > 60 * 60 * 1000) {
                console.warn('[OrderSuccess] Stored customer data too old, ignoring');
                setOrderCreationError('Customer data expired. Please contact support.');
                return;
              }

              console.log('[OrderSuccess] Creating order for redirect flow');
              setIsCreatingOrder(true);

              const orderData = {
                customerName: customerData.customerName,
                customerEmail: customerData.customerEmail,
                customerPhone: customerData.customerPhone,
                customerCompany: customerData.customerCompany,
                shippingAddress: customerData.shippingAddress,
                billingAddress: customerData.billingAddress,
                paymentIntentId: paymentIntent.id,
              };

              createOrderMutation.mutate(orderData);
            } catch (error) {
              console.error('[OrderSuccess] Failed to parse stored customer data:', error);
              setOrderCreationError('Invalid customer data. Please contact support.');
            }
          } else {
            console.warn('[OrderSuccess] No stored customer data found for redirect flow');
            setOrderCreationError('Customer information not found. Please contact support with your payment ID: ' + paymentIntent.id);
          }
        }
      }
    }).catch((error) => {
      console.error('[OrderSuccess] Error retrieving PaymentIntent:', error);
      setOrderCreationError('Failed to verify payment. Please contact support.');
    });
  }, [stripe, orderCreated, isCreatingOrder, createOrderMutation]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-8">
            <div className="text-center">
              {/* Show different states based on order creation status */}
              {isCreatingOrder ? (
                <>
                  <Loader2 className="w-16 h-16 mx-auto text-blue-600 mb-6 animate-spin" />
                  <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    Processing Your Order...
                  </h1>
                  <p className="text-lg text-slate-600 mb-6">
                    Your payment was successful. We're now creating your order. Please wait a moment.
                  </p>
                </>
              ) : orderCreationError ? (
                <>
                  <AlertCircle className="w-16 h-16 mx-auto text-red-600 mb-6" />
                  <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    Order Creation Issue
                  </h1>
                  <p className="text-lg text-slate-600 mb-4">
                    Your payment was successful, but there was an issue creating your order.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-800 font-medium">{orderCreationError}</p>
                  </div>
                </>
              ) : (
                <>
                  <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-6" />
                  <h1 className="text-3xl font-bold text-slate-900 mb-4">
                    Order Successfully Placed!
                  </h1>
                  <p className="text-lg text-slate-600 mb-6">
                    Thank you for your purchase. Your order has been confirmed and you'll receive an email confirmation shortly at the address you provided.
                  </p>
                </>
              )}

              {/* Payment Status */}
              {paymentStatus && (
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Payment Confirmation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {paymentStatus === 'succeeded' && (
                      <div className="text-green-600">
                        <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                        <p className="font-semibold">Payment Successful</p>
                        {paymentDetails?.amount && (
                          <p className="text-slate-600 mt-2">
                            Amount: £{(paymentDetails.amount / 100).toFixed(2)} GBP
                          </p>
                        )}
                        {paymentDetails?.id && (
                          <p className="text-sm text-slate-500 mt-1">
                            Payment ID: {paymentDetails.id}
                          </p>
                        )}
                      </div>
                    )}
                    {paymentStatus === 'processing' && (
                      <div className="text-yellow-600">
                        <p className="font-semibold">Payment Processing</p>
                        <p className="text-slate-600 mt-2">Your payment is being processed and will be confirmed shortly.</p>
                      </div>
                    )}
                    {paymentStatus === 'requires_payment_method' && (
                      <div className="text-red-600">
                        <p className="font-semibold">Payment Failed</p>
                        <p className="text-slate-600 mt-2">Please contact support if you believe this is an error.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Only show next steps if order was created successfully */}
              {!isCreatingOrder && !orderCreationError && (
                <div className="bg-slate-50 p-6 rounded-lg mb-6">
                  <div className="flex items-center justify-center mb-4">
                    <Package className="w-6 h-6 text-slate-600 mr-2" />
                    <span className="font-semibold text-slate-900">What happens next?</span>
                  </div>
                  <div className="text-left space-y-3 text-slate-600">
                    <p>• You'll receive an email confirmation with your order details</p>
                    <p>• Our team will process your order within 1-2 business days</p>
                    <p>• We'll send tracking information when your items ship</p>
                    <p>• Typical delivery is 3-5 business days within the UK</p>
                  </div>
                </div>
              )}

              <div className="bg-slate-900 text-white p-6 rounded-lg mb-6">
                <h3 className="font-semibold mb-2">Questions about your order?</h3>
                <p className="text-slate-300 mb-2">Contact our sales team:</p>
                <p className="text-lg">sales@roofmount.co.uk</p>
              </div>

              {/* Show different buttons based on status */}
              {orderCreationError ? (
                <div className="space-y-4">
                  <Button 
                    onClick={() => window.location.reload()}
                    className="w-full sm:w-auto mr-4"
                    variant="outline"
                  >
                    Try Again
                  </Button>
                  <Button 
                    onClick={() => setLocation('/')}
                    className="w-full sm:w-auto"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Go to Homepage
                  </Button>
                </div>
              ) : !isCreatingOrder && (
                <Button 
                  onClick={() => setLocation('/')}
                  className="w-full sm:w-auto"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function OrderSuccess() {
  return (
    <Elements stripe={stripePromise}>
      <OrderSuccessContent />
    </Elements>
  );
}