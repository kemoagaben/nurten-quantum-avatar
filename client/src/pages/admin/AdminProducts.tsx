import { trpc } from '@/lib/trpc';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { Package, RefreshCw } from 'lucide-react';

const productTypeLabels: Record<string, string> = {
  necklace: 'Kolye',
  earrings: 'Küpe',
  bracelet: 'Bileklik',
  ring: 'Yüzük',
  set: 'Tam Set'
};

export default function AdminProducts() {
  const utils = trpc.useUtils();
  const { data: products, isLoading } = trpc.admin.products.list.useQuery();
  
  const seedData = trpc.admin.seed.useMutation({
    onSuccess: () => {
      toast.success('Veriler başarıyla oluşturuldu');
      utils.admin.products.list.invalidate();
    },
    onError: () => {
      toast.error('Veriler oluşturulurken bir hata oluştu');
    }
  });
  
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'EUR'
    }).format(cents / 100);
  };
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ürünler</h1>
            <p className="text-gray-500">Tüm ürünleri görüntüleyin ve yönetin</p>
          </div>
          <Button 
            onClick={() => seedData.mutate()}
            disabled={seedData.isPending}
            variant="outline"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${seedData.isPending ? 'animate-spin' : ''}`} />
            Verileri Yenile
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-rose-500" />
              Ürün Listesi ({products?.length || 0} ürün)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500" />
              </div>
            ) : !products || products.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">Henüz ürün bulunmuyor.</p>
                <Button onClick={() => seedData.mutate()} disabled={seedData.isPending}>
                  Örnek Verileri Oluştur
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ürün Adı</TableHead>
                    <TableHead>Tip</TableHead>
                    <TableHead>Fiyat</TableHead>
                    <TableHead>Stok</TableHead>
                    <TableHead>Durum</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {productTypeLabels[product.productType] || product.productType}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-rose-600">
                        {formatPrice(product.priceEur)}
                      </TableCell>
                      <TableCell>
                        {product.stockQuantity !== null ? (
                          <span className={product.stockQuantity <= 3 ? 'text-red-600 font-medium' : ''}>
                            {product.stockQuantity}
                          </span>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={product.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                          {product.isActive ? 'Aktif' : 'Pasif'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
