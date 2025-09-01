import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/stores/cartStore';
import { Minus, Plus, Trash2, ShoppingBag, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export function CartSidebar() {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotalPrice,
    getTotalItems 
  } = useCartStore();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    toast.success('Redirecting to checkout...');
    // Here you would integrate with your payment system
  };

  return (
    <Sheet open={isOpen} onOpenChange={toggleCart}>
      <SheetContent 
        side="right" 
        className="w-full sm:w-[420px] flex flex-col bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700"
      >
        {/* Header */}
        <SheetHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <SheetTitle className="flex items-center justify-between text-xl font-bold text-gray-900 dark:text-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 medical-gradient rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span>Shopping Cart</span>
            </div>
            {totalItems > 0 && (
              <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-semibold">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <AnimatePresence>
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center h-96 text-center space-y-6 px-6"
                >
                  <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-gray-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100">Your cart is empty</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                      Discover our wide range of medical products and add them to your cart
                    </p>
                  </div>
                  <Button 
                    onClick={toggleCart} 
                    className="medical-gradient text-white font-semibold px-6 py-3 h-12"
                  >
                    Continue Shopping
                  </Button>
                </motion.div>
              ) : (
                <div className="space-y-4 px-2">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -20, scale: 0.95 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex space-x-4">
                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                          />
                          {item.discountPct > 0 && (
                            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                              -{item.discountPct}%
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div>
                            <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 line-clamp-1">
                              {item.name}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.genericName}</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                              {item.mass}{item.unit} • {item.company}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-8 h-8 p-0 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              
                              <div className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-md">
                                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                  {item.quantity}
                                </span>
                              </div>
                              
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-8 h-8 p-0 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>

                            <Button
                              size="sm"
                              variant="ghost"
                              className="w-8 h-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                              onClick={() => {
                                removeItem(item.id);
                                toast.success(`${item.name} removed from cart`);
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Pricing */}
                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                  ${(item.price * (1 - item.discountPct / 100)).toFixed(2)}
                                </span>
                                {item.discountPct > 0 && (
                                  <span className="text-sm line-through text-gray-400 dark:text-gray-500">
                                    ${item.price.toFixed(2)}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400">per unit</p>
                            </div>
                            
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                ${((item.price * (1 - item.discountPct / 100)) * item.quantity).toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">total</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-6 bg-gray-50 dark:bg-gray-800 p-4 rounded-t-xl"
            >
              {/* Clear Cart */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  clearCart();
                  toast.success('Cart cleared');
                }}
                className="w-full border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Items
              </Button>

              {/* Summary */}
              <div className="space-y-3 bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Tax</span>
                  <span className="font-semibold">Calculated at checkout</span>
                </div>
                <Separator className="border-gray-200 dark:border-gray-700" />
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-gray-900 dark:text-gray-100">Total</span>
                  <span className="text-blue-600 dark:text-blue-400">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button 
                size="lg" 
                className="w-full h-14 medical-gradient text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                onClick={handleCheckout}
              >
                <CreditCard className="w-5 h-5 mr-3" />
                Proceed to Checkout
              </Button>
              
              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                🔒 Secure checkout • Free shipping on all orders
              </p>
            </motion.div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}