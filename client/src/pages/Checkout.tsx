import { useState } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { ShoppingBag, CreditCard, Truck, CheckCircle } from 'lucide-react';

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [shippingAddress, setShippingAddress] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [sameAddress, setSameAddress] = useState(true);
  
  const { data: cartItems, isLoading } = trpc.cart.get.useQuery();
  
  const createOrder = trpc.order.create.useMutation({
    onSuccess: (data) => {
      toast.success('Siparişiniz oluşturuldu!');
      setLocation(`/siparis/${data.orderNumber}`);
    },
    onError: (error) => {
      toast.error(error.message || 'Sipariş oluşturulurken bir hata oluştu.');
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
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!shippingAddress.trim()) {
      toast.error('Lütfen teslimat adresini girin.');
      return;
    }
    
    createOrder.mutate({
      shippingAddress,
      billingAddress: sameAddress ? shippingAddress : billingAddress,
      notes
    });
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
        </div>
      </div>
    );
  }
  
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <ShoppingBag className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sepetiniz Boş</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Sipariş vermek için önce sepetinize ürün ekleyin.
          </p>
          <Button onClick={() => setLocation('/koleksiyonlar')}>
            Alışverişe Başla
          </Button>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-8">
              Siparişi Tamamla
            </h1>
            
            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left - Forms */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Shipping Address */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Truck className="h-5 w-5 text-rose-500" />
                        Teslimat Adresi
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="Tam adresinizi girin..."
                        rows={4}
                        required
                      />
                    </CardContent>
                  </Card>
                  
                  {/* Billing Address */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-rose-500" />
                        Fatura Adresi
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="sameAddress"
                          checked={sameAddress}
                          onChange={(e) => setSameAddress(e.target.checked)}
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="sameAddress">Teslimat adresi ile aynı</Label>
                      </div>
                      
                      {!sameAddress && (
                        <Textarea
                          value={billingAddress}
                          onChange={(e) => setBillingAddress(e.target.value)}
                          placeholder="Fatura adresinizi girin..."
                          rows={4}
                        />
                      )}
                    </CardContent>
                  </Card>
                  
                  {/* Notes */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Sipariş Notu (Opsiyonel)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Siparişiniz hakkında eklemek istediğiniz notlar..."
                        rows={3}
                      />
                    </CardContent>
                  </Card>
                </div>
                
                {/* Right - Order Summary */}
                <div className="lg:col-span-1">
                  <Card className="sticky top-24">
                    <CardHeader>
                      <CardTitle>Sipariş Özeti</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Items */}
                      <div className="space-y-3">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              {item.product?.name} x {item.quantity}
                            </span>
                            <span className="font-medium">
                              {formatPrice((item.product?.priceEur || 0) * (item.quantity || 1))}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Ara Toplam</span>
                        <span>{formatPrice(totalAmount)}</span>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Kargo</span>
                        <span className="text-green-600">Ücretsiz</span>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between">
                        <span className="font-medium">Toplam</span>
                        <span className="text-xl font-bold text-rose-600">
                          {formatPrice(totalAmount)}
                        </span>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-rose-500 hover:bg-rose-600" 
                        size="lg"
                        disabled={createOrder.isPending}
                      >
                        {createOrder.isPending ? (
                          <span className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                            İşleniyor...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <CheckCircle className="h-5 w-5" />
                            Siparişi Onayla
                          </span>
                        )}
                      </Button>
                      
                      <p className="text-xs text-gray-500 text-center">
                        Siparişi onaylayarak kullanım koşullarını kabul etmiş olursunuz.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
