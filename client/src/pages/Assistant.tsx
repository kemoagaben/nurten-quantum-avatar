import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AvatarChat } from '@/components/AvatarChat';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Mic, Brain, Heart } from 'lucide-react';

export default function Assistant() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      <main className="flex-1 py-8">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left sidebar - Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1 space-y-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm font-medium mb-4">
                  <Sparkles className="h-4 w-4" />
                  AI Satış Asistanı
                </div>
                
                <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">
                  Nurten ile Tanışın
                </h1>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Yapay zeka destekli satış asistanımız Nurten, NURTEN 2026 koleksiyonu hakkında 
                  tüm sorularınızı yanıtlamak için burada. Koleksiyonlar, taşlar, fiyatlar ve 
                  özel tasarımlar hakkında bilgi alabilirsiniz.
                </p>
              </div>
              
              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20">
                  <MessageCircle className="h-6 w-6 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Yazılı Sohbet</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Mesaj yazarak sorularınızı sorun
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20">
                  <Mic className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Sesli Konuşma</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Mikrofon ile sesli soru sorun
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 rounded-xl bg-purple-50 dark:bg-purple-950/20">
                  <Brain className="h-6 w-6 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Akıllı Öneriler</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Kişiselleştirilmiş ürün önerileri
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20">
                  <Heart className="h-6 w-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">Duygusal Etkileşim</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      3D avatar ile gerçekçi deneyim
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Quick questions */}
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">Örnek Sorular</h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">•</span>
                    "Aşk ve Şans koleksiyonu hakkında bilgi ver"
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">•</span>
                    "Zümrüt taşının özellikleri nelerdir?"
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">•</span>
                    "1000 Euro altı ürünler var mı?"
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">•</span>
                    "Özel tasarım yaptırabilir miyim?"
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-rose-500">•</span>
                    "En popüler koleksiyon hangisi?"
                  </li>
                </ul>
              </div>
            </motion.div>
            
            {/* Chat area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 h-[700px]"
            >
              <AvatarChat />
            </motion.div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
