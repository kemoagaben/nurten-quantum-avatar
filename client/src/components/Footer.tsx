import { Link } from 'wouter';
import { Diamond, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Diamond className="h-8 w-8 text-rose-400" />
              <span className="font-serif text-xl font-bold text-white">
                NURTEN 2026
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Duyguların mücevhere dönüşmüş hali. Her taş bir duygu, her parça bir aşk hikayesi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-rose-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-rose-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-rose-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Collections */}
          <div>
            <h3 className="font-semibold text-white mb-4">Koleksiyonlar</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/koleksiyon/ask-ve-sans" className="hover:text-rose-400 transition-colors">Aşk ve Şans</Link></li>
              <li><Link href="/koleksiyon/dogaya-donus" className="hover:text-rose-400 transition-colors">Doğaya Dönüş</Link></li>
              <li><Link href="/koleksiyon/tutkunun-rengi" className="hover:text-rose-400 transition-colors">Tutkunun Rengi</Link></li>
              <li><Link href="/koleksiyon/gunesin-sicakligi" className="hover:text-rose-400 transition-colors">Güneşin Sıcaklığı</Link></li>
              <li><Link href="/koleksiyon/suyun-sesi" className="hover:text-rose-400 transition-colors">Suyun Sesi</Link></li>
              <li><Link href="/koleksiyon/zamansiz-ask" className="hover:text-rose-400 transition-colors">Zamansız Aşk</Link></li>
              <li><Link href="/koleksiyon/hayata-renk-kat" className="hover:text-rose-400 transition-colors">Hayata Renk Kat</Link></li>
              <li><Link href="/koleksiyon/sevginin-koruyucu-gucu" className="hover:text-rose-400 transition-colors">Sevginin Koruyucu Gücü</Link></li>
            </ul>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/hakkimizda" className="hover:text-rose-400 transition-colors">Hakkımızda</Link></li>
              <li><Link href="/asistan" className="hover:text-rose-400 transition-colors">AI Satış Asistanı</Link></li>
              <li><Link href="/siparislerim" className="hover:text-rose-400 transition-colors">Siparişlerim</Link></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Gizlilik Politikası</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Kullanım Koşulları</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">İade Politikası</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">İletişim</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                <span>İstanbul, Türkiye<br />Monaco Showroom</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-rose-400 shrink-0" />
                <span>+90 212 XXX XX XX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-rose-400 shrink-0" />
                <span>info@nurten2026.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 NURTEN. Tüm hakları saklıdır.</p>
          <p className="flex items-center gap-2">
            <span>Made in Istanbul</span>
            <span className="text-rose-400">♦</span>
            <span>Worn Worldwide</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
