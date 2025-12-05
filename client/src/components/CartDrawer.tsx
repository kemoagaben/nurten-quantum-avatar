import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { useLocation } from 'wouter';

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  
  const { data: cartItems, isLoading } = trpc.cart.get.useQuery(undefined, {
    enabled: open
  });
  
  const updateQuantity = trpc.cart.update.useMutation({
    onSuccess: () => utils.cart.get.invalidate()
  });
  
  const removeItem = trpc.cart.remove.useMutation({
    onSuccess: () => {
      toast.success('Ürün sepetten kaldırıldı');
      utils.cart.get.invalidate();
    }
  });
  
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);
  };
  
  const totalAmount = cartItems?.reduce((sum, item) => {
    const price = item.product?.priceEur || 0;
    return sum + (price * (item.quantity || 1));
  }, 0) || 0;
  
  const itemCount = cartItems?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0;
  
  const handleCheckout = () => {
    setOpen(false);
    setLocation('/siparis');
  };
  
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-rose-500" />
            Sepetim ({itemCount} ürün)
          </SheetTitle>
        </SheetHeader>
        
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500" />
          </div>
        ) : !cartItems || cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <ShoppingCart className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Sepetiniz boş
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Koleksiyonlarımızı keşfedin ve beğendiğiniz ürünleri sepetinize ekleyin.
            </p>
            <Button onClick={() => { setOpen(false); setLocation('/koleksiyonlar'); }}>
              Alışverişe Başla
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    {/* Product image placeholder */}
                    <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-rose-100 to-amber-50 dark:from-rose-900/30 dark:to-amber-900/20 flex items-center justify-center shrink-0">
                      <span className="text-2xl">💎</span>
                    </div>
                    
                    {/* Product info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 dark:text-white truncate">
                        {item.product?.name || 'Ürün'}
                      </h4>
                      <p className="text-sm text-rose-600 dark:text-rose-400 font-medium mt-1">
                        {formatPrice(item.product?.priceEur || 0)}
                      </p>
                      
                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => {
                            if ((item.quantity || 1) > 1) {
                              updateQuantity.mutate({ itemId: item.id, quantity: (item.quantity || 1) - 1 });
                            }
                          }}
                          disabled={updateQuantity.isPending}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity || 1}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity.mutate({ itemId: item.id, quantity: (item.quantity || 1) + 1 })}
                          disabled={updateQuantity.isPending}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 ml-auto text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => removeItem.mutate({ itemId: item.id })}
                          disabled={removeItem.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Ara Toplam</span>
                <span className="font-medium">{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Kargo</span>
                <span className="text-green-600">Ücretsiz</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-medium">Toplam</span>
                <span className="text-xl font-bold text-rose-600">{formatPrice(totalAmount)}</span>
              </div>
              
              <Button 
                className="w-full bg-rose-500 hover:bg-rose-600" 
                size="lg"
                onClick={handleCheckout}
              >
                Siparişi Tamamla
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default CartDrawer;
