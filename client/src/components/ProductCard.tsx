import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';

interface ProductCardProps {
  product: {
    id: number;
    slug: string;
    name: string;
    productType: string;
    description: string | null;
    priceEur: number;
    imageUrl: string | null;
    stones: string | null;
    metals: string | null;
    stockQuantity: number | null;
  };
  index?: number;
}

const productTypeLabels: Record<string, string> = {
  necklace: 'Kolye',
  earrings: 'Küpe',
  bracelet: 'Bileklik',
  ring: 'Yüzük',
  set: 'Tam Set'
};

const productTypeColors: Record<string, string> = {
  necklace: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
  earrings: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  bracelet: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  ring: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  set: 'bg-gradient-to-r from-rose-100 to-amber-100 text-rose-700 dark:from-rose-900/30 dark:to-amber-900/30 dark:text-rose-300'
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  
  const addToCart = trpc.cart.add.useMutation({
    onSuccess: () => {
      toast.success('Ürün sepete eklendi!');
      utils.cart.get.invalidate();
    },
    onError: () => {
      toast.error('Ürün eklenirken bir hata oluştu.');
    }
  });
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    
    addToCart.mutate({ productId: product.id, quantity: 1 });
  };
  
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);
  };
  
  const stones = product.stones ? JSON.parse(product.stones) : [];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/urun/${product.slug}`}>
        <Card className="group cursor-pointer overflow-hidden border border-gray-100 dark:border-gray-800 hover:border-rose-200 dark:hover:border-rose-800 shadow-sm hover:shadow-xl transition-all duration-300">
          <CardContent className="p-0">
            {/* Image placeholder with gradient */}
            <div className="relative h-48 bg-gradient-to-br from-rose-100 via-amber-50 to-rose-50 dark:from-rose-950/40 dark:via-amber-950/20 dark:to-rose-950/40 overflow-hidden">
              {/* Diamond pattern background */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <pattern id={`diamond-${product.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <polygon points="10,0 20,10 10,20 0,10" fill="currentColor" className="text-rose-500" />
                  </pattern>
                  <rect width="100" height="100" fill={`url(#diamond-${product.id})`} />
                </svg>
              </div>
              
              {/* Product type icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                  {product.productType === 'necklace' && '📿'}
                  {product.productType === 'earrings' && '💎'}
                  {product.productType === 'bracelet' && '⌚'}
                  {product.productType === 'ring' && '💍'}
                  {product.productType === 'set' && '✨'}
                </div>
              </div>
              
              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                <Badge className={productTypeColors[product.productType] || 'bg-gray-100 text-gray-700'}>
                  {productTypeLabels[product.productType] || product.productType}
                </Badge>
                {product.stockQuantity && product.stockQuantity <= 3 && (
                  <Badge variant="destructive" className="text-xs">
                    Son {product.stockQuantity} adet
                  </Badge>
                )}
              </div>
              
              {/* Quick actions */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="h-8 w-8 bg-white/90 hover:bg-white shadow-sm"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                >
                  <Heart className="h-4 w-4 text-rose-500" />
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="h-8 w-8 bg-white/90 hover:bg-white shadow-sm"
                >
                  <Eye className="h-4 w-4 text-gray-600" />
                </Button>
              </div>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </div>
            
            {/* Content */}
            <div className="p-4">
              <h3 className="font-medium text-gray-900 dark:text-white mb-1 line-clamp-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {product.name}
              </h3>
              
              {/* Stones */}
              {stones.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {stones.slice(0, 3).map((stone: string, i: number) => (
                    <span key={i} className="text-xs text-gray-500 dark:text-gray-400">
                      {stone}{i < Math.min(stones.length, 3) - 1 && ','}
                    </span>
                  ))}
                  {stones.length > 3 && (
                    <span className="text-xs text-gray-400">+{stones.length - 3}</span>
                  )}
                </div>
              )}
              
              {/* Price and action */}
              <div className="flex items-center justify-between mt-3">
                <div>
                  <span className="text-lg font-bold text-rose-600 dark:text-rose-400">
                    {formatPrice(product.priceEur)}
                  </span>
                </div>
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending}
                  className="bg-rose-500 hover:bg-rose-600 text-white"
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Sepete Ekle
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default ProductCard;
