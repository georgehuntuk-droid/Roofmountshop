import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, CreditCard, User, MapPin, LogIn, UserPlus } from "lucide-react";
import { useLocation, Link } from "wouter";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
// Handle deployment environment variable issues with fallback
const getStripePublicKey = () => {
  const viteKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
  const fallbackKey = 'pk_test_51REHNgQdjvq3c4LbjhqDBDmm8V7LgADvSE9dCT9C49POjXdIgnP1vguHGXMqMpsIXYonQ7VIsbrBDf2ooPGGa33U00HfWL8pfd';
  
  console.log('🟢 [DEBUG] Stripe key resolution (stripe-checkout):', {
    hasViteKey: !!viteKey,
    usingFallback: !viteKey,
    keyLength: (viteKey || fallbackKey).length,
    mode: import.meta.env.MODE
  });
  
  if (!viteKey && !fallbackKey) {
    throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
  }
  
  return viteKey || fallbackKey;
};

const stripePromise = loadStripe(getStripePublicKey());

interface CartItem {
  productId: number;
  productName: string;
  productPrice: string;
  productSku: string;
  quantity: number;
}

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().optional(),
  customerCompany: z.string().optional(),
  shippingAddress: z.string().min(10, "Please enter a complete address"),
  billingAddress: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const CheckoutForm = ({ cartItems, total }: { cartItems: CartItem[], total: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      customerCompany: "",
      shippingAddress: "",
      billingAddress: "",
    },
  });

  // No cart to clear in direct buy-now flow

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest('/api/orders', 'POST', orderData);
      return response.json();
    },
    onSuccess: (order) => {
      // Order created successfully in direct buy-now flow
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      toast({
        title: "Order Placed Successfully!",
        description: `Order #${order.id} has been created. You'll receive an email confirmation shortly.`,
      });
      window.location.href = '/order-success';
    },
    onError: () => {
      toast({
        title: "Order Creation Failed",
        description: "There was an error creating your order. Please contact support.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (data: CheckoutFormData) => {
    if (!stripe || !elements) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Store customer data in localStorage for SCA/3DS redirect flows
      // This ensures we can create the order even after redirect
      const customerData = {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone || "",
        customerCompany: data.customerCompany || "",
        shippingAddress: data.shippingAddress,
        billingAddress: data.billingAddress || data.shippingAddress,
        timestamp: Date.now() // For cleanup of old data
      };
      localStorage.setItem('pending_order_customer_data', JSON.stringify(customerData));

      // Confirm payment with Stripe
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order-success`,
        },
        redirect: 'if_required', // Redirect for SCA/3DS when needed
      });

      if (error) {
        console.error('[Payment] Payment confirmation error:', error);
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }


      // If no paymentIntent returned, user was redirected for SCA/3DS
      // Order creation will happen in order-success page
      if (!paymentIntent) {
        console.log('[Payment] User redirected for SCA/3DS authentication');
        return; // Exit gracefully - order creation handled in redirect flow
      }

      // Verify payment was successful for non-redirect flow
      if (paymentIntent.status !== 'succeeded') {
        console.error('[Payment] Payment not completed successfully:', paymentIntent.status);
        toast({
          title: "Payment Incomplete",
          description: "Payment was not completed successfully. Please try again.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      console.log('[Payment] Payment confirmed successfully:', paymentIntent.id);

      // Create order with verified PaymentIntent ID - server will verify payment
      const orderData = {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone || "",
        customerCompany: data.customerCompany || "",
        shippingAddress: data.shippingAddress,
        billingAddress: data.billingAddress || data.shippingAddress,
        paymentIntentId: paymentIntent.id, // Critical: pass PaymentIntent ID for server verification
      };

      console.log('[Payment] Creating order with PaymentIntent:', paymentIntent.id);
      createOrderMutation.mutate(orderData);
      
      // Clear stored customer data since order creation is handled
      localStorage.removeItem('pending_order_customer_data');

    } catch (error) {
      console.error('[Payment] Payment processing error:', error);
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred during payment processing.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Order Summary */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ShoppingCart className="w-5 h-5 mr-2" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex justify-between items-center py-2 border-b">
                  <div className="flex-1">
                    <h4 className="font-medium">{item.productName}</h4>
                    <p className="text-sm text-slate-500">SKU: {item.productSku}</p>
                    <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">£{(parseFloat(item.productPrice) * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal (ex VAT)</span>
                  <span>£{(total / 1.2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (20%)</span>
                  <span>£{(total - (total / 1.2)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Checkout Form */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="customerEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="customerPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="customerCompany"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name (Optional)</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="shippingAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery Address</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={3} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="billingAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Billing Address (Optional - if different from delivery)</FormLabel>
                      <FormControl>
                        <Textarea {...field} rows={3} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Payment Section */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Payment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PaymentElement />
                  </CardContent>
                </Card>

                <Button 
                  type="submit" 
                  className="w-full text-lg py-3"
                  disabled={!stripe || isSubmitting}
                >
                  {isSubmitting ? "Processing..." : `Complete Order - £${total.toFixed(2)}`}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default function StripeCheckout() {
  const [clientSecret, setClientSecret] = useState("");
  const [serverTotal, setServerTotal] = useState(0); // Server-calculated total
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { customer, isLoggedIn } = useCustomerAuth();

  // No cart in direct buy-now flow - redirect to products page
  const cartItems: any[] = [];
  const isLoading = false; 
  
  // No cart total calculation needed in direct buy-now flow
  const clientTotal = 0;
  const total = serverTotal > 0 ? serverTotal : clientTotal; // Use server total when available

  useEffect(() => {
    if (cartItems.length > 0 && isLoggedIn) {
      // Create PaymentIntent - server will calculate total based on actual cart contents
      console.log('Creating payment intent for', cartItems.length, 'cart items');
      apiRequest('/api/create-payment-intent', 'POST', {})
        .then((data) => {
          console.log('Payment intent response:', data);
          setClientSecret(data.clientSecret);
          if (data.amount) {
            setServerTotal(data.amount);
            // Log any discrepancy between client and server calculations
            if (Math.abs(data.amount - clientTotal) > 0.01) {
              console.warn(`Price discrepancy: Server £${data.amount}, Client £${clientTotal}`);
            }
          }
        })
        .catch((error) => {
          console.error('Error creating payment intent:', error);
          toast({
            title: "Payment Setup Failed", 
            description: "Unable to initialize payment. Please refresh and try again.",
            variant: "destructive",
          });
        });
    }
  }, [cartItems.length, isLoggedIn, clientTotal, toast]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-screen flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading"/>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <ShoppingCart className="w-16 h-16 mx-auto text-slate-400 mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h1>
          <p className="text-slate-600 mb-6">Add some products to your cart to proceed with checkout.</p>
          <Button onClick={() => setLocation('/')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  // Customer authentication prompt for checkout
  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <User className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Account Required</h1>
            <p className="text-slate-600">Please login or create an account to complete your order</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LogIn className="mr-2 h-5 w-5" />
                  Existing Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">
                  Already have an account? Sign in to access your order history and saved information.
                </p>
                <Link href="/login">
                  <Button className="w-full">
                    Sign In
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserPlus className="mr-2 h-5 w-5" />
                  New Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">
                  Create an account for faster checkout, order tracking, and exclusive offers.
                </p>
                <Link href="/register">
                  <Button variant="outline" className="w-full">
                    Create Account
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Button variant="ghost" onClick={() => setLocation("/")}>
              ← Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-screen flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Setting up payment..."/>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Secure Checkout</h1>
      
      <Elements 
        stripe={stripePromise} 
        options={{ 
          clientSecret,
          appearance: {
            theme: 'stripe',
          },
        }}
      >
        <CheckoutForm cartItems={cartItems} total={total} />
      </Elements>
    </div>
  );
}