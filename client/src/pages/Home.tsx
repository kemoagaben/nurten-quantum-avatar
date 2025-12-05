import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CollectionCard } from '@/components/CollectionCard';
import { Avatar3D } from '@/components/Avatar3D';
import QuantumChat from '@/components/QuantumChat';
import { motion } from 'framer-motion';
import { Diamond, Sparkles, MessageCircle, ArrowRight, Star, Shield, Truck, Play, Zap, Eye } from 'lucide-react';

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: collections, isLoading } = trpc.collection.list.useQuery();
  const [showChat, setShowChat] = useState(false);
  
  // Seed data on first load
  trpc.seed.init.useMutation();
  
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-amber-50/50 to-white dark:from-rose-950/30 dark:via-amber-950/20 dark:to-gray-950" />
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200/30 dark:bg-rose-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 dark:bg-amber-800/20 rounded-full blur-3xl" />
        
        <div className="container relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                2026 Lüks Koleksiyonu
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
                <span className="text-gray-900 dark:text-white">Duyguların</span>
                <br />
                <span className="bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 bg-clip-text text-transparent">
                  Mücevhere
                </span>
                <br />
                <span className="text-gray-900 dark:text-white">Dönüşmüş Hali</span>
              </h1>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
                8 Duygu · 8 Hikâye · Sonsuz Işıltı. Her taş bir duygu, her parça bir aşk hikayesi taşıyor. 
                NURTEN 2026 koleksiyonu ile duygularınızı mücevherleştirin.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={() => setLocation('/catalog')}
                  className="bg-rose-500 hover:bg-rose-600 text-white px-8"
                >
                  <Diamond className="mr-2 h-5 w-5" />
                  Dijital Kataloğu Keşfet
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => setShowChat(true)}
                  className="border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/50"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  AI Asistan ile Konuş
                </Button>
              </div>
              
              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Shield className="h-5 w-5 text-rose-500" />
                  <span>Orijinal Sertifikalı</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Truck className="h-5 w-5 text-rose-500" />
                  <span>Ücretsiz Kargo</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Star className="h-5 w-5 text-rose-500" />
                  <span>Premium Kalite</span>
                </div>
              </div>
            </motion.div>
            
            {/* Right content - Model Image with 3D Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[500px] lg:h-[600px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-100/50 to-amber-100/50 dark:from-rose-900/20 dark:to-amber-900/20 rounded-3xl overflow-hidden">
                <img 
                  src="/images/grok_image_xx259s5.jpg" 
                  alt="NURTEN 2026 Model" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-8 left-8 right-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-rose-100 dark:border-rose-800/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center">
                    <Diamond className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Nurten AI Asistan</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Size özel mücevher önerileri</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Digital Catalog CTA */}
      <section className="py-16 bg-[#050505] text-white overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d4a5b1]/30 text-[#d4a5b1] text-xs uppercase tracking-widest">
                <Zap className="w-3 h-3" />
                Yeni Deneyim
              </div>
              <h2 className="text-4xl md:text-5xl font-serif">
                World's Most Advanced
                <br />
                <span className="text-[#d4a5b1]">Digital Diamond Catalog</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Kuantum teknolojisi ile güçlendirilmiş, 3D interaktif mücevher deneyimi. 
                Her taşı 360° inceleyin, AR ile deneyin, AI asistanımızla sohbet edin.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={() => setLocation('/catalog')}
                  className="bg-[#d4a5b1] hover:bg-white text-black"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Kataloğu Başlat
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => setLocation('/quantum-assistant')}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Eye className="mr-2 h-5 w-5" />
                  Quantum AI
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a0b0e] to-[#0a0a0a]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button 
                    onClick={() => setLocation('/catalog')}
                    className="w-20 h-20 rounded-full bg-[#d4a5b1]/20 border border-[#d4a5b1]/50 flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Play className="w-8 h-8 text-[#d4a5b1] ml-1" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-white/40">
                  <span>3D Interactive Experience</span>
                  <span>8K • 120fps • WebGPU</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Collections Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
              8 Koleksiyon, 8 Hikâye
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Her koleksiyon benzersiz bir duyguyu ve hikayeyi temsil eder. 
              Doğal değerli taşlar ve 18K altın ile işlenmiş eşsiz parçalar.
            </p>
          </motion.div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collections?.map((collection, index) => (
                <CollectionCard key={collection.id} collection={collection} index={index} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/koleksiyonlar">
              <Button variant="outline" size="lg" className="border-rose-300 text-rose-600 hover:bg-rose-50">
                Tüm Koleksiyonları Gör
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* AI Assistant CTA */}
      <section className="py-20 bg-gradient-to-r from-rose-500 to-amber-500">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold">
                AI Satış Asistanımız Nurten ile Tanışın
              </h2>
              <p className="text-rose-100 text-lg leading-relaxed">
                Yapay zeka destekli satış asistanımız Nurten, size özel mücevher önerileri sunar. 
                Koleksiyonlar hakkında bilgi alın, taş özellikleri öğrenin ve kişiselleştirilmiş 
                öneriler için sohbet edin.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-sm">✓</span>
                  </div>
                  <span>7/24 Canlı Destek</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-sm">✓</span>
                  </div>
                  <span>Kişiselleştirilmiş Öneriler</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-sm">✓</span>
                  </div>
                  <span>Sesli ve Yazılı Sohbet</span>
                </li>
              </ul>
              <Button 
                size="lg" 
                onClick={() => setShowChat(true)}
                className="bg-white text-rose-600 hover:bg-rose-50"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Nurten ile Konuş
              </Button>
            </div>
            
            <div className="relative h-[400px] hidden lg:block">
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm" />
              <Avatar3D speaking={true} emotion="happy" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-rose-50 dark:bg-rose-950/20"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                <Diamond className="h-8 w-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Doğal Taşlar</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tüm taşlarımız doğal ve sertifikalıdır. Zümrüt, yakut, pırlanta ve daha fazlası.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 rounded-2xl bg-amber-50 dark:bg-amber-950/20"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Star className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">18K Altın</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Rose gold, sarı altın ve beyaz altın seçenekleri ile premium kalite.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 rounded-2xl bg-purple-50 dark:bg-purple-950/20"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">El İşçiliği</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Her parça ustalarımız tarafından özenle işlenir. Made in Istanbul.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      {/* Floating Chat */}
      {showChat && (
        <QuantumChat 
          context={{ currentPage: 'home' }}
          onClose={() => setShowChat(false)}
        />
      )}
    </div>
  );
}
