import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star, TrendingUp, Package, AlertCircle } from 'lucide-react';
import { StockIndicator, ProductBundleOffer, ShippingCalculator } from './ConversionOptimization';

interface EnhancedProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  features?: string[];
}

export function EnhancedProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  badge,
  rating = 4.8,
  reviewCount = 1243,
  stock = 15,
  features = []
}: EnhancedProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <Link href={`/product/${id}`}>
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img 
            src={image} 
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {badge && (
              <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                {badge}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button className="bg-white text-slate-900 hover:bg-slate-100">
              Quick View
            </Button>
          </div>
        </div>
      </Link>

      <div className="p-6 space-y-4">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-slate-600">
            {rating} ({reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        {/* Product Name */}
        <Link href={`/product/${id}`}>
          <h3 className="font-bold text-lg text-slate-900 hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Features */}
        {features.length > 0 && (
          <ul className="space-y-1">
            {features.slice(0, 2).map((feature, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Stock Indicator */}
        {stock <= 20 && (
          <div className="flex items-center gap-2 text-sm">
            <AlertCircle className="w-4 h-4 text-orange-500" />
            <span className="text-orange-600 font-semibold">
              Only {stock} left in stock!
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-slate-900">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-lg text-slate-500 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Trending Badge */}
        {reviewCount > 1000 && (
          <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg">
            <TrendingUp className="w-4 h-4" />
            <span className="font-semibold">Trending - {Math.floor(reviewCount / 100)} bought this week</span>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2">
          <Button className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold">
            Add to Cart
          </Button>
          <Button variant="outline" className="w-full h-12">
            <Package className="w-4 h-4 mr-2" />
            View Bundle Deals
          </Button>
        </div>

        {/* Free Shipping Badge */}
        <div className="text-center text-sm text-green-600 font-semibold">
          ✓ Free Shipping • ✓ 30-Day Returns
        </div>
      </div>
    </Card>
  );
}
