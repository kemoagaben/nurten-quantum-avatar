import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { motion } from 'framer-motion';
import { Diamond, Sparkles, Heart, Globe, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-rose-50 via-amber-50/50 to-white dark:from-rose-950/30 dark:via-amber-950/20 dark:to-gray-950 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm font-medium mb-6">
              <Diamond className="h-4 w-4" />
              Hikayemiz
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">
              Duyguların Mücevhere Dönüşmüş Hali
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              NURTEN 2026, duyguları mücevhere dönüştürme vizyonuyla İstanbul'da doğdu. 
              Her taş bir duygu, her parça bir aşk hikayesi taşıyor.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Story */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">
                Bir Tutkunun Hikayesi
              </h2>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  NURTEN 2026, mücevher tasarımına olan derin bir tutku ve duyguları 
                  somutlaştırma arzusundan doğdu. Kurucumuz, her mücevherin sadece bir 
                  aksesuar değil, taşıyıcısının hikayesinin bir parçası olması gerektiğine inanıyor.
                </p>
                <p>
                  İstanbul'un tarihi atölyelerinde, geleneksel el işçiliği ile modern 
                  tasarım anlayışını birleştiriyoruz. Her parça, ustalarımızın ellerinde 
                  özenle şekilleniyor ve benzersiz bir sanat eserine dönüşüyor.
                </p>
                <p>
                  2026 koleksiyonumuz, 8 farklı duyguyu temsil eden 8 benzersiz 
                  koleksiyondan oluşuyor. Aşk ve şanstan doğaya dönüşe, tutkudan 
                  zamansız aşka kadar her duygu, değerli taşlar ve 18K altın ile 
                  mücevhere dönüşüyor.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-rose-100 to-amber-100 dark:from-rose-900/30 dark:to-amber-900/30 flex items-center justify-center">
                <Diamond className="h-32 w-32 text-rose-500/50" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-rose-400 to-amber-400 rounded-2xl flex items-center justify-center text-white">
                <div className="text-center">
                  <span className="text-4xl font-bold">2026</span>
                  <p className="text-sm opacity-80">Koleksiyonu</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">
              Değerlerimiz
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Her parçamızda bu değerleri yaşatıyoruz.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                <Heart className="h-8 w-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Tutku</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Her parçaya tutkuyla yaklaşıyor, mükemmelliği arıyoruz.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Award className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Kalite</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Sadece en kaliteli taşlar ve metaller kullanıyoruz.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Özgünlük</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Her tasarım benzersiz ve özgün bir hikaye anlatır.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-sm"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <Globe className="h-8 w-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Sürdürülebilirlik</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Etik kaynaklardan temin edilen malzemeler kullanıyoruz.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Stats */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <span className="text-4xl md:text-5xl font-bold text-rose-600 dark:text-rose-400">8</span>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Koleksiyon</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <span className="text-4xl md:text-5xl font-bold text-rose-600 dark:text-rose-400">32+</span>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Benzersiz Parça</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <span className="text-4xl md:text-5xl font-bold text-rose-600 dark:text-rose-400">18K</span>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Altın Kalitesi</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <span className="text-4xl md:text-5xl font-bold text-rose-600 dark:text-rose-400">100%</span>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Doğal Taşlar</p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Team */}
      <section className="py-20 bg-gradient-to-r from-rose-500 to-amber-500 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Users className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl font-serif font-bold mb-4">
              Ekibimiz
            </h2>
            <p className="text-rose-100 max-w-2xl mx-auto mb-8">
              Deneyimli tasarımcılar, usta kuyumcular ve tutkulu satış ekibimiz, 
              size en iyi deneyimi sunmak için çalışıyor.
            </p>
            <div className="flex justify-center items-center gap-4 text-sm">
              <span>Made in Istanbul</span>
              <span className="opacity-50">♦</span>
              <span>Worn Worldwide</span>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
