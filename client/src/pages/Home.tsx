import { FeatureSection, Footer, Navbar, ProductCard } from "@/components/StoreComponents";
import { 
  CarCompatibilityFinder, 
  InstallationSimulator, 
  GuaranteeCalculator, 
  ExpertComparisonTool, 
  LiveSuccessStories 
} from "@/components/ConversionBlocks";
import { UGCVideoStories, InstagramFeed } from "@/components/UGCContent";
import { 
  ExitIntentPopup,
  UrgencyBanner,
  RecentPurchaseNotification,
  TrustBadgesBar,
  LiveChatWidget,
  FAQSection,
  ReferralBanner
} from "@/components/ConversionOptimization";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { ArrowRight, ChevronRight, ShieldCheck, Truck, Wifi } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const featuredProducts = products.filter(p => p.badge);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Urgency Banner */}
      <UrgencyBanner />
      
      {/* Exit Intent Popup */}
      <ExitIntentPopup />
      
      {/* Recent Purchase Notifications */}
      <RecentPurchaseNotification />
      
      {/* Live Chat Widget */}
      <LiveChatWidget />
      
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/hero-main.png" 
              alt="Modern Car Dashboard" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="container relative z-10 pt-20">
            <div className="max-w-2xl space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md cyber-glow">
                <Wifi className="h-4 w-4 animate-pulse" />
                <span className="tracking-wide">WIRELESS FREEDOM IS HERE</span>
              </div>
              
              <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl cyber-text-glow">
                UPGRADE YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">DRIVING REALITY</span>
              </h1>
              
              <p className="text-lg text-muted-foreground md:text-xl leading-relaxed max-w-lg">
                Convert your wired CarPlay & Android Auto to wireless instantly. 
                Experience the future of in-car connectivity with zero lag and 
                premium AI features.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/catalog">
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow transition-all duration-300 hover:scale-105">
                    Shop Adapters <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                  Check Compatibility
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-white/10">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Truck className="h-4 w-4 text-primary" />
                  <span>Free US Shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>1-Year Warranty</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wifi className="h-4 w-4 text-primary" />
                  <span>5.8GHz Speed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <FeatureSection />

        {/* Featured Products */}
        <section className="py-24 bg-black/20">
          <div className="container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4 font-display">BEST SELLERS</h2>
                <p className="text-muted-foreground">Top-rated adapters chosen by 50,000+ drivers.</p>
              </div>
              <Link href="/catalog">
                <Button variant="link" className="text-primary hover:text-primary/80">
                  View All <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Category Showcase */}
        <section className="py-24 relative overflow-hidden">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Card 1 */}
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/50 aspect-[16/9]">
                <img 
                  src="/images/category-adapter.png" 
                  alt="Wireless Adapters" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 font-display">Wireless Adapters</h3>
                  <p className="text-muted-foreground mb-6 max-w-xs">
                    Simple plug-and-play dongles to cut the cord. Perfect for daily commuting.
                  </p>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Explore Adapters
                  </Button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/50 aspect-[16/9]">
                <img 
                  src="/images/category-aibox.png" 
                  alt="AI Boxes" 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 font-display">AI Entertainment Boxes</h3>
                  <p className="text-muted-foreground mb-6 max-w-xs">
                    Full Android OS for your car. Stream Netflix, YouTube, and play games.
                  </p>
                  <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                    Explore AI Boxes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conversion Block 1: Car Compatibility Finder */}
        <CarCompatibilityFinder />

        {/* Conversion Block 2: Installation Simulator */}
        <InstallationSimulator />

        {/* Conversion Block 3: Money-Back Guarantee Calculator */}
        <GuaranteeCalculator />

        {/* Conversion Block 4: Expert Comparison Tool */}
        <ExpertComparisonTool />

        {/* Conversion Block 5: Live Success Stories */}
        <LiveSuccessStories />

        {/* UGC Video Success Stories */}
        <UGCVideoStories />

        {/* Instagram Feed */}
        <InstagramFeed />

        {/* Trust Badges */}
        <TrustBadgesBar />

        {/* FAQ Section */}
        <FAQSection />

        {/* Referral Program */}
        <ReferralBanner />

        {/* CTA Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-primary/5" />
          <div className="container relative text-center">
            <h2 className="text-4xl font-bold text-white mb-6 font-display">READY TO CUT THE CORD?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join over 50,000 drivers who have upgraded their driving experience. 
              Try it risk-free with our 30-day money-back guarantee.
            </p>
            <Link href="/catalog">
              <Button size="lg" className="h-16 px-10 text-xl bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow">
                Shop All Products
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
