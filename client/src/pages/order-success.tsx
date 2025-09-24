import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import type { OrderWithItems } from "@shared/schema";

export default function OrderSuccess() {
  const [, setLocation] = useLocation();
  
  // Get session_id from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('session_id');
  
  // Fetch order details using session ID (clean architecture - no Stripe Elements needed)
  const { data: orderData, isLoading, error } = useQuery<{order: OrderWithItems, sessionId: string}>({
    queryKey: [`/api/checkout/session/${sessionId}`],
    enabled: !!sessionId,
    retry: false
  });

  // Loading state
  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Processing Your Order</h2>
            <p className="text-slate-600">Please wait while we confirm your payment...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Error state (payment failed or session not found)
  if (error || !sessionId || !orderData) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto px-4">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Order Not Found</h2>
            <p className="text-slate-600 mb-6">
              We couldn't find your order. This might be because:
            </p>
            <ul className="text-sm text-slate-600 mb-6 text-left">
              <li>• The payment is still being processed</li>
              <li>• The payment was not completed</li>
              <li>• The session has expired</li>
            </ul>
            <div className="space-y-3">
              <Button onClick={() => setLocation("/")} className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
              <p className="text-xs text-slate-500">
                If you believe this is an error, please contact our support team.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const { order } = orderData;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Order Confirmed!</h1>
            <p className="text-slate-600">
              Thank you for your purchase. Your order has been successfully processed.
            </p>
          </div>

          {/* Order Details */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-600">Order Number:</span>
                  <p className="font-semibold">{order.orderNumber}</p>
                </div>
                <div>
                  <span className="text-slate-600">Order Status:</span>
                  <p className="font-semibold capitalize">{order.status}</p>
                </div>
                <div>
                  <span className="text-slate-600">Customer:</span>
                  <p className="font-semibold">{order.customerName}</p>
                </div>
                <div>
                  <span className="text-slate-600">Email:</span>
                  <p className="font-semibold">{order.customerEmail}</p>
                </div>
              </div>
              
              {order.shippingAddress && (
                <div>
                  <span className="text-slate-600 text-sm">Shipping Address:</span>
                  <p className="font-semibold">{order.shippingAddress}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Items Ordered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.productName}</h4>
                      <p className="text-sm text-slate-600">SKU: {item.productSku}</p>
                      {item.productVariant && (
                        <p className="text-sm text-slate-600">Variant: {item.productVariant}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">Qty: {item.quantity}</p>
                      <p className="text-sm text-slate-600">£{item.unitPrice} each</p>
                      <p className="font-semibold">£{item.totalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>£{order.subtotalAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT ({order.vatRate}%):</span>
                  <span>£{order.vatAmount}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>£{order.totalAmount}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-3">What happens next?</h3>
              <div className="space-y-2 text-sm text-slate-600">
                <p>• You'll receive an email confirmation shortly at {order.customerEmail}</p>
                <p>• We'll prepare your order for shipping within 1-2 business days</p>
                <p>• You'll receive tracking information once your order ships</p>
                <p>• For questions about your order, please contact our support team</p>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="text-center space-y-4">
            <Button onClick={() => setLocation("/")} size="lg">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
            <p className="text-sm text-slate-500">
              Need help? Contact our support team for assistance.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}