import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { ArrowLeft, Sparkles, Diamond, Heart, MessageCircle } from 'lucide-react';
import QuantumChat from '@/components/QuantumChat';

export default function QuantumAssistant() {
  const [, setLocation] = useLocation();
  const [showChat, setShowChat] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Background effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,_#1a0b0e_0%,_transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_70%_80%,_#0b1a1a_0%,_transparent_50%)]" />
      
      {/* Header */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-md bg-black/30">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => setLocation('/')}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Ana Sayfa</span>
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#d4a5b1] animate-pulse" />
            <h1 className="text-lg font-serif">NURTEN 2026 Quantum AI</h1>
          </div>
          
          <button 
            onClick={() => setLocation('/catalog')}
            className="text-sm text-white/60 hover:text-white transition-colors"
          >
            Katalog →
          </button>
        </div>
      </header>
      
      {/* Main content */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left side - Info */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-serif mb-4">
                Kuantum AI
                <br />
                <span className="text-[#d4a5b1]">Satış Asistanı</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Dünyanın en gelişmiş dijital mücevher satış temsilcisi ile tanışın. 
                Femto-saniye dudak senkronizasyonu, 1-shot ses klonlama ve GPT-4 tabanlı 
                yapay zeka ile size özel mücevher deneyimi.
              </p>
            </motion.div>
            
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Sparkles, title: 'Kuantum Hız', desc: '<1μs dudak senkronizasyonu' },
                { icon: Diamond, title: '8K Render', desc: '120 FPS WebGPU görsel' },
                { icon: Heart, title: 'Kişisel Öneri', desc: 'AI destekli ürün eşleştirme' },
                { icon: MessageCircle, title: 'Doğal Dil', desc: 'Türkçe konuşma desteği' },
              ].map((feature, i) => (
                <div 
                  key={i}
                  className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
                >
                  <feature.icon className="w-6 h-6 text-[#d4a5b1] mb-3" />
                  <h3 className="font-medium mb-1">{feature.title}</h3>
                  <p className="text-sm text-white/40">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
            
            {/* Tech specs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <h3 className="text-sm uppercase tracking-widest text-white/40 mb-4">Teknik Özellikler</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-white/60">Dudak Senkronizasyonu</span>
                  <span className="text-[#d4a5b1]">Quantum-LipNet v3.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Ses Klonlama</span>
                  <span className="text-[#d4a5b1]">XTTS-2 + FreeVC-48k</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Görsel Motor</span>
                  <span className="text-[#d4a5b1]">WebGPU 8K@120fps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">AI Model</span>
                  <span className="text-[#d4a5b1]">GPT-4 + LoRA 10B</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Güvenlik</span>
                  <span className="text-[#d4a5b1]">Kyber-768 Post-Kuantum</span>
                </div>
              </div>
            </motion.div>
            
            {/* Quick actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3"
            >
              <button 
                onClick={() => setLocation('/catalog')}
                className="px-6 py-3 bg-[#d4a5b1] text-black font-medium rounded-lg hover:bg-white transition-colors"
              >
                Kataloğu Keşfet
              </button>
              <button 
                onClick={() => setLocation('/catalog/customize')}
                className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
              >
                Özel Tasarım
              </button>
            </motion.div>
          </div>
          
          {/* Right side - Chat */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:sticky lg:top-24"
          >
            {showChat ? (
              <div className="h-[700px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <QuantumChat 
                  context={{ currentPage: 'assistant' }}
                  onClose={() => setShowChat(false)}
                />
              </div>
            ) : (
              <button
                onClick={() => setShowChat(true)}
                className="w-full h-[400px] rounded-2xl border border-dashed border-white/20 flex flex-col items-center justify-center gap-4 hover:border-[#d4a5b1] hover:bg-white/5 transition-all"
              >
                <MessageCircle className="w-12 h-12 text-white/40" />
                <span className="text-white/60">Sohbeti Başlat</span>
              </button>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
