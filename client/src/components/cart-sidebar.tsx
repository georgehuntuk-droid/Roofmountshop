import { useCartStore } from "@/lib/cart-store";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { X, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "wouter";

export default function CartSidebar() {
  const { items, updateCart, removeFromCart, clearCart } = useCart();
  const { isOpen, closeCart } = useCartStore();

  const handleQuantityChange = (cartItemId: number, currentQuantity: number, delta: number) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity > 0) {
      updateCart({ id: cartItemId, quantity: newQuantity });
    } else {
      removeFromCart(cartItemId);
    }
  };

  const handleRemoveItem = (cartItemId: number) => {
    removeFromCart(cartItemId);
  };

  const handleClearCart = () => {
    clearCart();
  };

  const totalPrice = items?.reduce((total: number, item: any) => total + (parseFloat(item.product.price) * item.quantity), 0) || 0;

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="w-96 sm:w-[400px]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full mt-6">
          {!items || items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-500">Your cart is empty</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4">
                {items?.map((item: any) => (
                  <div key={item.id} className="bg-slate-50 rounded-lg p-4">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <ShoppingCart className="h-8 w-8 text-slate-400" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-slate-800 truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-sm text-slate-500">
                          SKU: {item.product.sku}
                        </p>
                        <p className="text-lg font-bold text-primary">
                          £{item.product.price}
                        </p>
                        
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          
                          <Badge variant="secondary" className="px-3">
                            {item.quantity}
                          </Badge>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total:</span>
                  <span className="text-xl font-bold text-primary">
                    £{totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="space-y-2">
                  <Link href="/checkout">
                    <Button className="w-full" size="lg">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={handleClearCart}
                  >
                    Clear Cart
                  </Button>
                </div>

                <div className="text-xs text-slate-500 text-center">
                  Free shipping on orders over £100
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
