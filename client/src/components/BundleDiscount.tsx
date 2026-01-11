import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gift, Plus, Check, Sparkles } from 'lucide-react';
import { products } from '@/lib/products';

interface BundleDiscountProps {
  currentProduct: any;
}

export function BundleDiscount({ currentProduct }: BundleDiscountProps) {
  // Calculate bundle pricing
  const singlePrice = currentProduct.price;
  const twoItemsPrice = singlePrice * 2;
  const threeItemsPrice = singlePrice * 2; // Buy 2 get 1 free
  const savings = singlePrice;
  const discountPercentage = Math.round((savings / (singlePrice * 3)) * 100);

  return (
    <Card className="overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-6 h-6" />
            <h3 className="text-xl font-bold">Специальное предложение</h3>
          </div>
          <Badge className="bg-white text-primary font-bold text-lg px-3 py-1">
            -{discountPercentage}%
          </Badge>
        </div>
        <p className="text-sm opacity-90 mt-1">Купи 2 — получи 3-й в подарок!</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Bundle Options */}
        <div className="space-y-4">
          {/* Option 1: Single */}
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-slate-200">
              <span className="text-2xl font-bold text-slate-700">1x</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">Один товар</h4>
              <p className="text-sm text-slate-600">Стандартная цена</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900">${singlePrice.toFixed(2)}</div>
              <div className="text-xs text-slate-500">за штуку</div>
            </div>
          </div>

          {/* Option 2: Two items */}
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-slate-300">
              <span className="text-2xl font-bold text-slate-700">2x</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">Два товара</h4>
              <p className="text-sm text-slate-600">Хорошая сделка</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900">${twoItemsPrice.toFixed(2)}</div>
              <div className="text-xs text-slate-500">${singlePrice.toFixed(2)} за штуку</div>
            </div>
          </div>

          {/* Option 3: Three items (BEST DEAL) */}
          <div className="relative flex items-center gap-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-500 shadow-lg">
            <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              ЛУЧШЕЕ ПРЕДЛОЖЕНИЕ
            </div>
            
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-green-500 relative">
              <span className="text-2xl font-bold text-green-600">3x</span>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <Gift className="w-4 h-4 text-white" />
              </div>
            </div>
            
            <div className="flex-1">
              <h4 className="font-bold text-green-900 flex items-center gap-2">
                Три товара
                <Badge className="bg-green-600 text-white">3-й БЕСПЛАТНО</Badge>
              </h4>
              <p className="text-sm text-green-700 font-semibold">Купи 2 — получи 3-й в подарок!</p>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-slate-500 line-through">${(singlePrice * 3).toFixed(2)}</div>
              <div className="text-3xl font-bold text-green-600">${threeItemsPrice.toFixed(2)}</div>
              <div className="text-xs text-green-700 font-semibold">Экономия ${savings.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-slate-50 rounded-lg p-4 space-y-2">
          <h4 className="font-semibold text-slate-900 mb-3">Почему выгодно купить комплект:</h4>
          {[
            'Запасной адаптер для второго автомобиля',
            'Подарок для друга или члена семьи',
            'Всегда есть резервный на случай поломки',
            'Максимальная экономия — 33% скидка'
          ].map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-slate-700">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white text-lg font-bold shadow-lg">
          <Gift className="w-5 h-5 mr-2" />
          Купить комплект 2+1
        </Button>

        {/* Trust Badge */}
        <div className="text-center">
          <p className="text-xs text-slate-500">
            🎁 Третий товар добавляется автоматически при оформлении
          </p>
        </div>
      </div>
    </Card>
  );
}

// Compact version for product cards
export function BundleDiscountBadge() {
  return (
    <div className="absolute top-2 right-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 z-10">
      <Gift className="w-3 h-3" />
      2+1 БЕСПЛАТНО
    </div>
  );
}

// Cart integration: Calculate bundle discount
export function calculateBundleDiscount(items: Array<{ id: string; quantity: number; price: number }>) {
  const discounts: Array<{ productId: string; discount: number; freeItems: number }> = [];
  
  items.forEach(item => {
    const fullSets = Math.floor(item.quantity / 3);
    const freeItems = fullSets;
    const discount = freeItems * item.price;
    
    if (freeItems > 0) {
      discounts.push({
        productId: item.id,
        discount,
        freeItems
      });
    }
  });
  
  const totalDiscount = discounts.reduce((sum, d) => sum + d.discount, 0);
  const totalFreeItems = discounts.reduce((sum, d) => sum + d.freeItems, 0);
  
  return {
    discounts,
    totalDiscount,
    totalFreeItems,
    hasDiscount: totalDiscount > 0
  };
}

// Bundle discount banner for cart
export function BundleDiscountBanner({ 
  itemCount, 
  savings 
}: { 
  itemCount: number; 
  savings: number;
}) {
  if (itemCount < 2) {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Gift className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-blue-900">Добавьте ещё {3 - itemCount} товара</h4>
            <p className="text-sm text-blue-700">И получите 3-й товар бесплатно!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-lg p-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-green-900">Скидка на комплект активирована!</h4>
          <p className="text-sm text-green-700">Вы экономите ${savings.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-600">-${savings.toFixed(2)}</div>
          <div className="text-xs text-green-700">Ваша выгода</div>
        </div>
      </div>
    </div>
  );
}
