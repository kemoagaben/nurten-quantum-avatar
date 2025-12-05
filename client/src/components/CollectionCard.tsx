import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface CollectionCardProps {
  collection: {
    id: number;
    slug: string;
    nameEn: string;
    nameTr: string;
    description: string | null;
    icon: string | null;
    colorPrimary: string | null;
    colorSecondary: string | null;
  };
  index?: number;
}

export function CollectionCard({ collection, index = 0 }: CollectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={`/koleksiyon/${collection.slug}`}>
        <Card className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-rose-50/50 dark:from-gray-900 dark:to-rose-950/20">
          <CardContent className="p-0">
            {/* Color gradient header */}
            <div 
              className="h-32 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${collection.colorPrimary || '#B76E79'} 0%, ${collection.colorSecondary || '#FFD700'} 100%)`
              }}
            >
              {/* Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl opacity-80 group-hover:scale-125 transition-transform duration-500">
                  {collection.icon || '💎'}
                </span>
              </div>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-serif font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {collection.nameTr}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-3">
                {collection.nameEn}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                {collection.description}
              </p>
              
              {/* View more indicator */}
              <div className="mt-4 flex items-center text-rose-500 dark:text-rose-400 text-sm font-medium">
                <span>Koleksiyonu Keşfet</span>
                <svg 
                  className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default CollectionCard;
