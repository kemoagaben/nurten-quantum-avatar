import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Diamond, Sparkles, Heart, Sun, Droplets, Infinity, Palette, Shield, Settings } from 'lucide-react';

interface CatalogNavigationProps {
  currentSlug: string;
}

const collections = [
  { slug: 'ask-ve-sans', icon: Diamond, label: 'Aşk ve Şans' },
  { slug: 'dogaya-donus', icon: Sparkles, label: 'Doğaya Dönüş' },
  { slug: 'tutkunun-rengi', icon: Heart, label: 'Tutkunun Rengi' },
  { slug: 'gunesin-sicakligi', icon: Sun, label: 'Güneşin Sıcaklığı' },
  { slug: 'suyun-sesi', icon: Droplets, label: 'Suyun Sesi' },
  { slug: 'zamansiz-ask', icon: Infinity, label: 'Zamansız Aşk' },
  { slug: 'hayata-renk-kat', icon: Palette, label: 'Hayata Renk Kat' },
  { slug: 'sevginin-koruyucu-gucu', icon: Shield, label: 'Sevginin Koruyucu Gücü' },
];

export default function CatalogNavigation({ currentSlug }: CatalogNavigationProps) {
  const [, setLocation] = useLocation();

  return (
    <motion.div 
      className="fixed left-0 top-0 h-full w-24 z-50 flex flex-col items-center justify-between py-12 backdrop-blur-md bg-black/30 border-r border-white/10"
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Logo */}
      <Link href="/catalog/portal">
        <div className="w-12 h-12 rounded-full border border-[#d4a5b1] flex items-center justify-center cursor-pointer hover:bg-[#d4a5b1]/10 transition-colors">
          <span className="font-serif font-bold text-xl text-[#d4a5b1]">N</span>
        </div>
      </Link>

      {/* Nav Items */}
      <div className="flex flex-col gap-4">
        {collections.map((item) => {
          const isActive = currentSlug === item.slug;
          const Icon = item.icon;
          
          return (
            <Link key={item.slug} href={`/catalog/set/${item.slug}`}>
              <div className="group relative flex items-center justify-center w-12 h-12 cursor-pointer">
                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${isActive ? 'bg-[#d4a5b1]/20 shadow-[0_0_15px_rgba(212,165,177,0.3)]' : 'group-hover:bg-white/5'}`} />
                <Icon 
                  size={20} 
                  className={`transition-colors duration-300 ${isActive ? 'text-[#d4a5b1]' : 'text-white/30 group-hover:text-white'}`} 
                  strokeWidth={1.5}
                />
                
                {/* Tooltip */}
                <div className="absolute left-full ml-4 px-3 py-2 rounded backdrop-blur-md bg-black/50 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                  <span className="text-[11px] uppercase tracking-widest text-white">{item.label}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-4">
        <Link href="/catalog/customize">
          <div className="group w-12 h-12 flex items-center justify-center cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
            <Settings className="w-5 h-5 text-white/60 group-hover:text-[#d4a5b1] transition-colors" />
            <div className="absolute left-full ml-4 px-3 py-2 rounded backdrop-blur-md bg-black/50 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <span className="text-[11px] uppercase tracking-widest text-white">Customize</span>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
