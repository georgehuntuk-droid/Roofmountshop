import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, ArrowLeft, CreditCard } from "lucide-react";
import { useLocation } from "wouter";
import { useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCartStore } from "@/lib/cart-store";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '');

function OrderSuccessContent() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const stripe = useStripe();
  const [paymentStatus, setPaymentStatus] = useState<'succeeded' | 'processing' | 'requires_payment_method' | null>(null);
  const [paymentDetails, setPaymentDetails] = useState<any>(null);
  const { clearCart } = useCartStore();

  // Clear cart when order is successful
  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    clearCart();
  }, [queryClient, clearCart]);

  // Check payment status on page load
  useEffect(() => {
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get(
      'payment_intent_client_secret'
    );

    if (!clientSecret) {
      return;
    }

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (paymentIntent) {
        setPaymentStatus(paymentIntent.status as any);
        setPaymentDetails(paymentIntent);
      }
    });
  }, [stripe]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <Card>
          <CardContent className="p-8">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-6" />
              
              <h1 className="text-3xl font-bold text-slate-900 mb-4">
                Order Successfully Placed!
              </h1>
              
              <p className="text-lg text-slate-600 mb-6">
                Thank you for your purchase. Your order has been confirmed and you'll receive an email confirmation shortly at the address you provided.
              </p>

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

              <div className="bg-slate-900 text-white p-6 rounded-lg mb-6">
                <h3 className="font-semibold mb-2">Questions about your order?</h3>
                <p className="text-slate-300 mb-2">Contact our sales team:</p>
                <p className="text-lg">sales@roofmount.co.uk</p>
              </div>

              <Button 
                onClick={() => setLocation('/')}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Button>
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