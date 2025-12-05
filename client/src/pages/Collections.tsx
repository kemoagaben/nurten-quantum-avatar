import { trpc } from '@/lib/trpc';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CollectionCard } from '@/components/CollectionCard';
import { motion } from 'framer-motion';
import { Diamond, Sparkles } from 'lucide-react';

export default function Collections() {
  const { data: collections, isLoading } = trpc.collection.list.useQuery();
  
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-rose-50 via-amber-50/50 to-white dark:from-rose-950/30 dark:via-amber-950/20 dark:to-gray-950">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              NURTEN 2026
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
              8 Koleksiyon, 8 Hikâye
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Her koleksiyon benzersiz bir duyguyu ve hikayeyi temsil eder. 
              Aşk, şans, tutku, doğa ve daha fazlası... Doğal değerli taşlar ve 
              18K altın ile işlenmiş eşsiz parçalar sizi bekliyor.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Collections Grid */}
      <section className="py-16">
        <div className="container">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-72 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collections?.map((collection, index) => (
                <CollectionCard key={collection.id} collection={collection} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Info Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-6">
                Koleksiyonlarımız Hakkında
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  NURTEN 2026 koleksiyonu, duyguları mücevhere dönüştürme vizyonuyla tasarlandı. 
                  Her parça, benzersiz bir hikaye anlatır ve taşıyıcısına özel bir anlam katar.
                </p>
                <p>
                  Koleksiyonlarımızda kullanılan tüm taşlar doğal ve sertifikalıdır. Zümrüt, yakut, 
                  sitrin, turmalin, pırlanta ve inciler, 18K altın ile buluşarak eşsiz parçalar oluşturur.
                </p>
                <p>
                  Her koleksiyon, farklı bir duyguyu ve yaşam hikayesini temsil eder. Aşk ve şanstan 
                  doğaya dönüşe, tutkudan zamansız aşka kadar geniş bir yelpazede seçenekler sunar.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-rose-100 dark:bg-rose-900/30">
                <Diamond className="h-8 w-8 text-rose-500 mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Doğal Taşlar</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Sertifikalı doğal değerli taşlar</p>
              </div>
              <div className="p-6 rounded-2xl bg-amber-100 dark:bg-amber-900/30">
                <span className="text-3xl mb-3 block">18K</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Altın</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Premium kalite altın</p>
              </div>
              <div className="p-6 rounded-2xl bg-purple-100 dark:bg-purple-900/30">
                <span className="text-3xl mb-3 block">8</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Koleksiyon</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Benzersiz hikayeler</p>
              </div>
              <div className="p-6 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30">
                <span className="text-3xl mb-3 block">32+</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Ürün</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Kolye, küpe, bileklik, set</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
