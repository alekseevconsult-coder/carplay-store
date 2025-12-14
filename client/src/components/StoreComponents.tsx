import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@/lib/products";
import { Check, ShoppingCart, Star, Zap } from "lucide-react";
import { Link } from "wouter";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="cyber-card group overflow-hidden border-white/5 bg-black/40 backdrop-blur-sm">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-white/5 to-transparent p-6">
        {product.badge && (
          <div className="absolute top-3 left-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-[0_0_10px_rgba(6,182,212,0.5)]">
            {product.badge}
          </div>
        )}
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]"
        />
      </div>
      <CardHeader className="p-4 pb-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-primary cyber-text-glow">{product.category}</span>
          <div className="flex items-center gap-1 text-amber-400">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
        </div>
        <CardTitle className="line-clamp-1 text-lg font-bold text-white group-hover:text-primary transition-colors">
          {product.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-xl font-bold text-white">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
        <ul className="space-y-1">
          {product.features.slice(0, 2).map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="h-3 w-3 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/product/${product.id}`} className="w-full">
          <Button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 hover:border-primary transition-all duration-300">
            <ShoppingCart className="mr-2 h-4 w-4" />
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export function FeatureSection() {
  const features = [
    {
      icon: Zap,
      title: "Instant Connection",
      desc: "5.8GHz WiFi technology ensures zero lag and sub-5s boot time."
    },
    {
      icon: Check,
      title: "Universal Fit",
      desc: "Compatible with 98% of cars manufactured after 2016."
    },
    {
      icon: Star,
      title: "Premium Build",
      desc: "Automotive-grade components designed to withstand extreme temps."
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />
      <div className="container relative z-10">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((f, i) => (
            <div key={i} className="cyber-card p-8 rounded-xl text-center group hover:bg-primary/5">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 cyber-glow">
                <f.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">{f.title}</h3>
              <p className="text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 font-display text-2xl font-bold tracking-wider text-white cursor-pointer">
            <Zap className="h-6 w-6 text-primary cyber-glow" />
            CARPLAY<span className="text-primary">CONNECT</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/"><span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Home</span></Link>
          <Link href="/catalog"><span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Catalog</span></Link>
          <Link href="/support"><span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Support</span></Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-white hover:text-primary">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 cyber-glow">
            Shop Now
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 pt-16 pb-8">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-4 mb-12">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold tracking-wider text-white mb-4">
              <Zap className="h-5 w-5 text-primary" />
              CARPLAY<span className="text-primary">CONNECT</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Upgrading your driving experience with cutting-edge wireless technology.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">Wireless Adapters</li>
              <li className="hover:text-primary cursor-pointer">AI Boxes</li>
              <li className="hover:text-primary cursor-pointer">Accessories</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary cursor-pointer">Installation Guide</li>
              <li className="hover:text-primary cursor-pointer">Compatibility Check</li>
              <li className="hover:text-primary cursor-pointer">Warranty</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Newsletter</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white w-full focus:border-primary focus:outline-none"
              />
              <Button size="sm">Join</Button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
          © 2025 CarPlay Connect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
