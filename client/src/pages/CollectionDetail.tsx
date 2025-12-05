import { useParams, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, MessageCircle } from 'lucide-react';

export default function CollectionDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || '';
  
  const { data: collection, isLoading: collectionLoading } = trpc.collection.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );
  
  const { data: products, isLoading: productsLoading } = trpc.collection.getProducts.useQuery(
    { collectionId: collection?.id || 0 },
    { enabled: !!collection?.id }
  );
  
  const isLoading = collectionLoading || productsLoading;
  
  if (collectionLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500" />
        </div>
      </div>
    );
  }
  
  if (!collection) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Koleksiyon Bulunamadı</h1>
          <Link href="/koleksiyonlar">
            <Button>Koleksiyonlara Dön</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  
  const stones = collection.stones ? JSON.parse(collection.stones) : [];
  const metals = collection.metals ? JSON.parse(collection.metals) : [];
  
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      {/* Hero */}
      <section 
        className="relative py-20 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${collection.colorPrimary || '#B76E79'}20 0%, ${collection.colorSecondary || '#FFD700'}20 100%)`
        }}
      >
        <div className="container">
          <Link href="/koleksiyonlar">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Koleksiyonlar
            </Button>
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-black/20 text-sm font-medium">
                <span className="text-2xl">{collection.icon}</span>
                <span className="text-gray-700 dark:text-gray-300">{collection.nameEn}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white">
                {collection.nameTr}
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {collection.description}
              </p>
              
              {collection.story && (
                <blockquote className="border-l-4 border-rose-400 pl-4 italic text-gray-500 dark:text-gray-400">
                  "{collection.story}"
                </blockquote>
              )}
              
              {/* Stones and metals */}
              <div className="flex flex-wrap gap-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Taşlar</h4>
                  <div className="flex flex-wrap gap-2">
                    {stones.map((stone: string, i: number) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 rounded-full text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 shadow-sm"
                      >
                        {stone}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Metaller</h4>
                  <div className="flex flex-wrap gap-2">
                    {metals.map((metal: string, i: number) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 rounded-full text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 shadow-sm"
                      >
                        {metal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <Link href="/asistan">
                <Button className="bg-rose-500 hover:bg-rose-600">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Bu Koleksiyon Hakkında Soru Sor
                </Button>
              </Link>
            </motion.div>
            
            {/* Collection visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-80 lg:h-96"
            >
              <div 
                className="absolute inset-0 rounded-3xl overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${collection.colorPrimary || '#B76E79'} 0%, ${collection.colorSecondary || '#FFD700'} 100%)`
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-9xl opacity-50">{collection.icon}</span>
                </div>
                <Sparkles className="absolute top-8 right-8 h-8 w-8 text-white/50" />
                <Sparkles className="absolute bottom-8 left-8 h-6 w-6 text-white/50" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Products */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-8">
            Koleksiyon Ürünleri
          </h2>
          
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              Bu koleksiyonda henüz ürün bulunmuyor.
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
