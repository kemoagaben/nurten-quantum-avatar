import { useParams, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Truck, MapPin, CheckCircle } from 'lucide-react';

const statusLabels: Record<string, string> = {
  pending: 'Beklemede',
  confirmed: 'Onaylandı',
  processing: 'Hazırlanıyor',
  shipped: 'Kargoya Verildi',
  delivered: 'Teslim Edildi',
  cancelled: 'İptal Edildi'
};

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-orange-100 text-orange-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700'
};

export default function OrderDetail() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = params.orderNumber || '';
  
  const { data: order, isLoading } = trpc.order.getByNumber.useQuery(
    { orderNumber },
    { enabled: !!orderNumber }
  );
  
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);
  };
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
        </div>
      </div>
    );
  }
  
  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Sipariş Bulunamadı
          </h1>
          <Link href="/siparislerim">
            <Button>Siparişlerime Dön</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  
  const statusSteps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
  const currentStepIndex = statusSteps.indexOf(order.status);
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/siparislerim">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Siparişlerime Dön
              </Button>
            </Link>
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-2">
                  Sipariş #{order.orderNumber}
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <Badge className={`${statusColors[order.status]} text-base px-4 py-2`}>
                {statusLabels[order.status]}
              </Badge>
            </div>
            
            {/* Status Timeline */}
            {order.status !== 'cancelled' && (
              <Card className="mb-6">
                <CardContent className="py-6">
                  <div className="flex justify-between relative">
                    {/* Progress line */}
                    <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700" />
                    <div 
                      className="absolute top-5 left-0 h-0.5 bg-rose-500 transition-all"
                      style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
                    />
                    
                    {statusSteps.map((step, index) => (
                      <div key={step} className="relative flex flex-col items-center z-10">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          index <= currentStepIndex 
                            ? 'bg-rose-500 text-white' 
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                        }`}>
                          {index < currentStepIndex ? (
                            <CheckCircle className="h-5 w-5" />
                          ) : (
                            <span className="text-sm font-medium">{index + 1}</span>
                          )}
                        </div>
                        <span className={`text-xs mt-2 ${
                          index <= currentStepIndex 
                            ? 'text-rose-600 dark:text-rose-400 font-medium' 
                            : 'text-gray-400'
                        }`}>
                          {statusLabels[step]}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-rose-500" />
                    Sipariş İçeriği
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {item.productName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {item.quantity} adet × {formatPrice(item.unitPrice)}
                          </p>
                        </div>
                        <p className="font-medium">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    ))}
                    
                    <Separator />
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Kargo</span>
                      <span className="text-green-600">Ücretsiz</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="font-medium">Toplam</span>
                      <span className="text-xl font-bold text-rose-600">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Shipping Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-rose-500" />
                    Teslimat Bilgileri
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Teslimat Adresi
                    </h4>
                    <p className="text-gray-900 dark:text-white whitespace-pre-line">
                      {order.shippingAddress}
                    </p>
                  </div>
                  
                  {order.billingAddress && order.billingAddress !== order.shippingAddress && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Fatura Adresi
                      </h4>
                      <p className="text-gray-900 dark:text-white whitespace-pre-line">
                        {order.billingAddress}
                      </p>
                    </div>
                  )}
                  
                  {order.notes && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                        Sipariş Notu
                      </h4>
                      <p className="text-gray-900 dark:text-white">
                        {order.notes}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
