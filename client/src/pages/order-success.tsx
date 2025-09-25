import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import type { Order } from "@shared/schema";

export default function OrderSuccess() {
  const [, setLocation] = useLocation();
  
  // Get session_id from URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('session_id');
  
  // Fetch order details using session ID 
  const { data: order, isLoading, error } = useQuery<Order>({
    queryKey: [`/api/orders/summary?session_id=${sessionId}`],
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
  if (error || !sessionId || !order) {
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
              <Button onClick={() => setLocation("/products")} className="w-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Products
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.reload()} 
                className="w-full"
              >
                Try Again
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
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
          <Card className="mb-6 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-600">Order ID:</span>
                  <p className="font-semibold">{order.id}</p>
                </div>
                <div>
                  <span className="text-slate-600">Status:</span>
                  <p className="font-semibold capitalize text-green-600">{order.status}</p>
                </div>
                {order.customerEmail && (
                  <div className="col-span-2">
                    <span className="text-slate-600">Email:</span>
                    <p className="font-semibold">{order.customerEmail}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="mb-6 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Items Ordered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800">{item.productName}</h4>
                      <p className="text-sm text-slate-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">£{(item.unitPriceGBP / 100).toFixed(2)} each</p>
                      <p className="text-sm text-slate-600">
                        Total: £{((item.unitPriceGBP * item.quantity) / 100).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Order Total */}
          <Card className="mb-8 max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total Amount:</span>
                <span className="text-primary">£{(order.totalGBP / 100).toFixed(2)}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">VAT included where applicable</p>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">What's Next?</h3>
            <p className="text-slate-600 mb-6">
              We'll process your order and contact you via email with delivery information.
              For any questions, please contact us at sales@roofmount.co.uk
            </p>
            <Button onClick={() => setLocation("/")} size="lg">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}