import { useParams, Link } from 'wouter';
import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';

const productTypeLabels: Record<string, string> = {
  necklace: 'Kolye',
  earrings: 'Küpe',
  bracelet: 'Bileklik',
  ring: 'Yüzük',
  set: 'Tam Set'
};

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || '';
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  
  const { data: product, isLoading } = trpc.product.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );
  
  const { data: collection } = trpc.collection.getBySlug.useQuery(
    { slug: product?.slug.split('-')[0] || '' },
    { enabled: false }
  );
  
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success('Ürün sepete eklendi!');
      utils.cart.get.invalidate();
    },
    onError: () => {
      toast.error('Ürün eklenirken bir hata oluştu.');
    }
  });
  
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    if (product) {
      addToCart.mutate({ productId: product.id, quantity });
    }
  };
  
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);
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
  
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Ürün Bulunamadı</h1>
          <Link href="/koleksiyonlar">
            <Button>Koleksiyonlara Dön</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  
  const stones = product.stones ? JSON.parse(product.stones) : [];
  const metals = product.metals ? JSON.parse(product.metals) : [];
  
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
            <Link href="/" className="hover:text-rose-500">Ana Sayfa</Link>
            <span>/</span>
            <Link href="/koleksiyonlar" className="hover:text-rose-500">Koleksiyonlar</Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white">{product.name}</span>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-rose-100 via-amber-50 to-rose-50 dark:from-rose-950/40 dark:via-amber-950/20 dark:to-rose-950/40">
                {/* Product type icon as placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-9xl opacity-30">
                    {product.productType === 'necklace' && '📿'}
                    {product.productType === 'earrings' && '💎'}
                    {product.productType === 'bracelet' && '⌚'}
                    {product.productType === 'ring' && '💍'}
                    {product.productType === 'set' && '✨'}
                  </span>
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <Badge className="bg-rose-500 text-white">
                    {productTypeLabels[product.productType]}
                  </Badge>
                  {product.stockQuantity && product.stockQuantity <= 3 && (
                    <Badge variant="destructive">Son {product.stockQuantity} adet</Badge>
                  )}
                </div>
                
                {/* Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
                    <Heart className="h-5 w-5 text-rose-500" />
                  </Button>
                  <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
                    <Share2 className="h-5 w-5 text-gray-600" />
                  </Button>
                </div>
              </div>
              
              {/* Thumbnail gallery placeholder */}
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className={`w-20 h-20 rounded-lg bg-gradient-to-br from-rose-100 to-amber-50 dark:from-rose-900/30 dark:to-amber-900/20 cursor-pointer border-2 ${i === 1 ? 'border-rose-500' : 'border-transparent'}`}
                  />
                ))}
              </div>
            </motion.div>
            
            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-2">
                  {product.name}
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                  {productTypeLabels[product.productType]} • NURTEN 2026 Koleksiyonu
                </p>
              </div>
              
              <div className="text-3xl font-bold text-rose-600 dark:text-rose-400">
                {formatPrice(product.priceEur)}
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {product.description}
              </p>
              
              {/* Stones and metals */}
              <div className="space-y-4">
                {stones.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Taşlar</h4>
                    <div className="flex flex-wrap gap-2">
                      {stones.map((stone: string, i: number) => (
                        <Badge key={i} variant="outline" className="border-rose-200 text-rose-700 dark:border-rose-800 dark:text-rose-300">
                          {stone}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {metals.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Metaller</h4>
                    <div className="flex flex-wrap gap-2">
                      {metals.map((metal: string, i: number) => (
                        <Badge key={i} variant="outline" className="border-amber-200 text-amber-700 dark:border-amber-800 dark:text-amber-300">
                          {metal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Quantity and Add to Cart */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <button 
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="px-4 py-2 min-w-[50px] text-center">{quantity}</span>
                  <button 
                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <Button 
                  size="lg" 
                  className="flex-1 bg-rose-500 hover:bg-rose-600"
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Sepete Ekle
                </Button>
              </div>
              
              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="text-center">
                  <Truck className="h-6 w-6 mx-auto text-rose-500 mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Ücretsiz Kargo</p>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto text-rose-500 mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Sertifikalı</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-6 w-6 mx-auto text-rose-500 mb-2" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">14 Gün İade</p>
                </div>
              </div>
              
              {/* Ask AI */}
              <Link href="/asistan">
                <Button variant="outline" className="w-full border-rose-300 text-rose-600 hover:bg-rose-50">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Bu Ürün Hakkında Soru Sor
                </Button>
              </Link>
            </motion.div>
          </div>
          
          {/* Tabs */}
          <Tabs defaultValue="details" className="mt-12">
            <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
              <TabsTrigger value="details" className="rounded-none border-b-2 border-transparent data-[state=active]:border-rose-500 data-[state=active]:bg-transparent">
                Ürün Detayları
              </TabsTrigger>
              <TabsTrigger value="stones" className="rounded-none border-b-2 border-transparent data-[state=active]:border-rose-500 data-[state=active]:bg-transparent">
                Taş Özellikleri
              </TabsTrigger>
              <TabsTrigger value="care" className="rounded-none border-b-2 border-transparent data-[state=active]:border-rose-500 data-[state=active]:bg-transparent">
                Bakım Bilgileri
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="py-6">
              <div className="prose dark:prose-invert max-w-none">
                <p>{product.description}</p>
                <h4>Özellikler</h4>
                <ul>
                  <li>Ürün Tipi: {productTypeLabels[product.productType]}</li>
                  <li>Taşlar: {stones.join(', ')}</li>
                  <li>Metal: {metals.join(', ')}</li>
                  <li>Koleksiyon: NURTEN 2026</li>
                </ul>
              </div>
            </TabsContent>
            
            <TabsContent value="stones" className="py-6">
              <div className="prose dark:prose-invert max-w-none">
                <p>Bu üründe kullanılan tüm taşlar doğal ve sertifikalıdır.</p>
                <h4>Kullanılan Taşlar</h4>
                <ul>
                  {stones.map((stone: string, i: number) => (
                    <li key={i}><strong>{stone}</strong> - Doğal, sertifikalı</li>
                  ))}
                </ul>
              </div>
            </TabsContent>
            
            <TabsContent value="care" className="py-6">
              <div className="prose dark:prose-invert max-w-none">
                <h4>Bakım Önerileri</h4>
                <ul>
                  <li>Mücevherlerinizi yumuşak bir bezle düzenli olarak silin.</li>
                  <li>Kimyasal maddelerden uzak tutun.</li>
                  <li>Ayrı kutularda saklayın.</li>
                  <li>Spor ve banyo sırasında çıkarın.</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
