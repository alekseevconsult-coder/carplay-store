import { FeatureSection, Footer, Navbar } from "@/components/StoreComponents";
import { Button } from "@/components/ui/button";
import { StockIndicator, CountdownTimer, TrendingBadge } from "@/components/ConversionOptimization";
import { StickyMobileCart } from "@/components/ConversionBoosters";
import { toast } from "sonner";
import { products } from "@/lib/products";
import { Check, ChevronLeft, Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { useState } from "react";
import { Link, useRoute } from "wouter";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === params?.id);
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link href="/catalog">
            <Button>Return to Catalog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="flex-1">
        <div className="container py-12">
          <Link href="/catalog">
            <Button variant="ghost" className="mb-8 pl-0 text-muted-foreground hover:text-primary">
              <ChevronLeft className="mr-2 h-4 w-4" /> Back to Catalog
            </Button>
          </Link>

          <div className="grid gap-12 lg:grid-cols-2 mb-24">
            {/* Product Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-b from-white/5 to-transparent border border-white/10 p-12 flex items-center justify-center group">
              <div className="absolute inset-0 bg-[url('/images/feature-speed.png')] opacity-10 mix-blend-overlay" />
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {product.badge && (
                <div className="absolute top-6 left-6 rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-primary-foreground shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-medium text-primary cyber-text-glow px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
                    {product.category} Series
                  </span>
                  <div className="flex items-center gap-1 text-amber-400 ml-auto">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-bold">{product.rating}</span>
                    <span className="text-muted-foreground ml-1">({product.reviews} reviews)</span>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display leading-tight">
                  {product.name}
                </h1>
                
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-4xl font-bold text-primary cyber-text-glow">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through decoration-2 decoration-destructive/50">
                      ${product.originalPrice}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="text-sm font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">
                      SAVE ${Math.round(product.originalPrice - product.price)}
                    </span>
                  )}
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
                  {product.description}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-white">Key Features</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5">
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3.5 w-3.5 text-primary" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stock & Urgency */}
              <div className="space-y-4">
                <StockIndicator stock={Math.floor(Math.random() * 10) + 5} total={20} />
                <CountdownTimer endTime={new Date(Date.now() + 24 * 60 * 60 * 1000)} />
              </div>

              <div className="pt-8 border-t border-white/10 space-y-6">
                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-white/20 rounded-lg bg-black/20">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:text-primary transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-white">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:text-primary transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button 
                    size="lg" 
                    className="flex-1 h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow"
                    onClick={() => toast.success(`Added ${quantity}x ${product.name} to cart!`)}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart - ${(product.price * quantity).toFixed(2)}
                  </Button>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5">
                    <Truck className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium text-gray-300">Free Shipping</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium text-gray-300">1-Year Warranty</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5">
                    <Check className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium text-gray-300">30-Day Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <FeatureSection />
      </main>

      <Footer />
      <StickyMobileCart price={product.price * quantity} onAdd={() => toast.success(`Added ${quantity}x ${product.name} to cart!`)} />
    </div>
  );
}
