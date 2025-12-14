import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Heart, Coffee, Smile, Music, Navigation, Phone } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

/**
 * Design Variant B: Warm Lifestyle
 * 
 * Style: Beige/cream tones, lifestyle photography, emotional storytelling
 * Color Palette: Cream (#FAF8F3), Beige (#E8E3D8), Terracotta (#D97757), Warm Brown (#8B7355)
 * Typography: Playfair Display (serif headlines) + Inter (body)
 * Approach: Rounded corners, soft shadows, lifestyle imagery, emotional connection
 */

export default function HomeVariantB() {
  const [activeTab, setActiveTab] = useState<'morning' | 'commute' | 'roadtrip'>('commute');

  const lifestyleScenarios = {
    morning: {
      title: "Your Morning Ritual, Perfected",
      description: "Coffee in hand, favorite playlist ready. Your car knows you're coming—CarPlay connects before you even sit down.",
      image: "/images/lifestyle-morning.jpg"
    },
    commute: {
      title: "Commute Without the Chaos",
      description: "Traffic alerts, hands-free calls, your podcast picks up right where you left off. All without touching your phone.",
      image: "/images/lifestyle-commute.jpg"
    },
    roadtrip: {
      title: "Road Trips Made Magical",
      description: "Spontaneous detours, shared playlists, memories in the making. Technology that fades into the background.",
      image: "/images/lifestyle-roadtrip.jpg"
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      {/* Navigation */}
      <nav className="border-b border-[#E8E3D8] bg-[#FAF8F3]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="text-2xl font-serif font-bold text-[#8B7355]">CarPlay Connect</a>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#lifestyle" className="text-sm text-[#8B7355] hover:text-[#D97757] transition">Your Drive</a>
              <a href="#products" className="text-sm text-[#8B7355] hover:text-[#D97757] transition">Products</a>
              <a href="#stories" className="text-sm text-[#8B7355] hover:text-[#D97757] transition">Stories</a>
              <Link href="/catalog">
                <Button className="bg-[#D97757] hover:bg-[#C66646] text-white rounded-full">
                  Find Your Match
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E8E3D8] px-4 py-2 rounded-full">
              <Heart className="w-4 h-4 text-[#D97757]" />
              <span className="text-sm text-[#8B7355]">Loved by 50,000+ drivers</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#8B7355] leading-tight">
              Drive Like<br />
              You've Always<br />
              Imagined
            </h1>
            <p className="text-xl text-[#8B7355]/80 leading-relaxed">
              No more cables. No more hassle. Just you, your car, and the open road. 
              Wireless CarPlay makes every drive feel effortless.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-[#D97757] hover:bg-[#C66646] text-white rounded-full px-8 py-6 text-lg">
                  Discover Your Adapter
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-[#D97757] text-[#D97757] hover:bg-[#D97757]/10 rounded-full px-8 py-6 text-lg">
                See How It Works
              </Button>
            </div>
            <div className="flex items-center gap-2 pt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D97757] text-[#D97757]" />
                ))}
              </div>
              <span className="text-sm text-[#8B7355]/70">4.8/5 • 12,000+ happy drivers</span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-[#E8E3D8] to-[#FAF8F3] rounded-3xl overflow-hidden">
              <img 
                src="/images/lifestyle-hero.jpg" 
                alt="Driver enjoying wireless CarPlay"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#D97757]/10 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-[#D97757]" />
                </div>
                <div>
                  <div className="text-sm text-[#8B7355]/60">Setup time</div>
                  <div className="text-xl font-bold text-[#8B7355]">30 seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Scenarios */}
      <section id="lifestyle" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-serif font-bold text-[#8B7355]">
              Every Drive, Elevated
            </h2>
            <p className="text-xl text-[#8B7355]/70 max-w-2xl mx-auto">
              Whether it's your daily commute or a weekend adventure, wireless CarPlay makes every moment better.
            </p>
          </div>
          <div className="flex justify-center gap-4 mb-12">
            {(['morning', 'commute', 'roadtrip'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full transition ${
                  activeTab === tab
                    ? 'bg-[#D97757] text-white'
                    : 'bg-[#E8E3D8] text-[#8B7355] hover:bg-[#D97757]/20'
                }`}
              >
                {tab === 'morning' && 'Morning Ritual'}
                {tab === 'commute' && 'Daily Commute'}
                {tab === 'roadtrip' && 'Road Trips'}
              </button>
            ))}
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/3] bg-[#E8E3D8] rounded-3xl overflow-hidden">
                <img 
                  src={lifestyleScenarios[activeTab].image}
                  alt={lifestyleScenarios[activeTab].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-3xl font-serif font-bold text-[#8B7355]">
                  {lifestyleScenarios[activeTab].title}
                </h3>
                <p className="text-lg text-[#8B7355]/80 leading-relaxed">
                  {lifestyleScenarios[activeTab].description}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#D97757]/10 rounded-full flex items-center justify-center">
                      <Music className="w-5 h-5 text-[#D97757]" />
                    </div>
                    <span className="text-[#8B7355]">Your music, instantly</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#D97757]/10 rounded-full flex items-center justify-center">
                      <Navigation className="w-5 h-5 text-[#D97757]" />
                    </div>
                    <span className="text-[#8B7355]">Smart navigation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#D97757]/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#D97757]" />
                    </div>
                    <span className="text-[#8B7355]">Hands-free calls</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Wireless */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#8B7355]">
            Why Drivers Love Going Wireless
          </h2>
          <p className="text-xl text-[#8B7355]/70">
            It's not just about technology—it's about how it makes you feel.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="p-8 bg-white border-[#E8E3D8] rounded-3xl">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-[#D97757]/10 rounded-2xl flex items-center justify-center">
                <Smile className="w-8 h-8 text-[#D97757]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#8B7355]">Pure Convenience</h3>
              <p className="text-[#8B7355]/70 leading-relaxed">
                Phone stays in your pocket. No fumbling, no cables, no stress. Just get in and go.
              </p>
            </div>
          </Card>
          <Card className="p-8 bg-white border-[#E8E3D8] rounded-3xl">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-[#D97757]/10 rounded-2xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-[#D97757]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#8B7355]">Cleaner Interior</h3>
              <p className="text-[#8B7355]/70 leading-relaxed">
                No more tangled cables on your dashboard. Your car stays as beautiful as the day you bought it.
              </p>
            </div>
          </Card>
          <Card className="p-8 bg-white border-[#E8E3D8] rounded-3xl">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-[#D97757]/10 rounded-2xl flex items-center justify-center">
                <Check className="w-8 h-8 text-[#D97757]" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#8B7355]">It Just Works</h3>
              <p className="text-[#8B7355]/70 leading-relaxed">
                Connects automatically every time. No setup, no thinking, no hassle. Like magic.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#8B7355]">
              Find Your Perfect Match
            </h2>
            <p className="text-xl text-[#8B7355]/70 max-w-2xl mx-auto">
              Every adapter we carry is hand-picked for quality, reliability, and customer satisfaction.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Motorola MA1",
                price: "$49.99",
                rating: 4.8,
                image: "/images/product-motorola.png",
                badge: "Most Popular",
                description: "The trusted choice for reliability and peace of mind."
              },
              {
                name: "Ottocast U2-Air Pro",
                price: "$89.99",
                rating: 4.7,
                image: "/images/product-ottocast.png",
                badge: "Fastest",
                description: "Premium speed and performance for tech enthusiasts."
              },
              {
                name: "Carlinkit 5.0",
                price: "$69.99",
                rating: 4.6,
                image: "/images/product-carlinkit.png",
                badge: "Best Value",
                description: "Great features at a price that makes sense."
              }
            ].map((product, index) => (
              <Card key={index} className="p-6 bg-[#FAF8F3] border-[#E8E3D8] rounded-3xl hover:shadow-lg transition">
                <div className="space-y-4">
                  <div className="relative aspect-square bg-white rounded-2xl p-6">
                    <Badge className="absolute top-4 right-4 bg-[#D97757] text-white border-0">
                      {product.badge}
                    </Badge>
                    <img 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-bold text-[#8B7355]">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#D97757] text-[#D97757]' : 'text-[#E8E3D8]'}`} />
                        ))}
                      </div>
                      <span className="text-sm text-[#8B7355]/60">{product.rating}/5</span>
                    </div>
                    <p className="text-sm text-[#8B7355]/70">{product.description}</p>
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-2xl font-bold text-[#8B7355]">{product.price}</span>
                      <Link href={`/product/${index + 1}`}>
                        <Button className="bg-[#D97757] hover:bg-[#C66646] text-white rounded-full">
                          Learn More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section id="stories" className="container mx-auto px-6 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#8B7355]">
            Real Stories from Real Drivers
          </h2>
          <p className="text-xl text-[#8B7355]/70">
            Join thousands who've transformed their daily drive.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            {
              quote: "I didn't realize how much I needed this until I had it. Now I can't imagine going back to cables.",
              author: "Jessica M.",
              location: "Portland, OR",
              image: "/images/testimonial-1.jpg"
            },
            {
              quote: "My morning commute went from stressful to peaceful. Music starts playing before I even back out of the driveway.",
              author: "Marcus T.",
              location: "Austin, TX",
              image: "/images/testimonial-2.jpg"
            }
          ].map((story, index) => (
            <Card key={index} className="p-8 bg-white border-[#E8E3D8] rounded-3xl">
              <div className="space-y-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D97757] text-[#D97757]" />
                  ))}
                </div>
                <p className="text-lg text-[#8B7355] leading-relaxed italic">
                  "{story.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E8E3D8] rounded-full overflow-hidden">
                    <img src={story.image} alt={story.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#8B7355]">{story.author}</div>
                    <div className="text-sm text-[#8B7355]/60">{story.location}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-[#D97757] to-[#C66646] py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
              Your Best Drive Starts Today
            </h2>
            <p className="text-xl text-white/90">
              Free shipping. 30-day returns. 2-year warranty. We've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-white text-[#D97757] hover:bg-[#FAF8F3] rounded-full px-8 py-6 text-lg">
                  Shop Adapters
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg">
                Check Compatibility
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8B7355] text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-serif font-bold mb-4">CarPlay Connect</div>
              <p className="text-white/70 text-sm">
                Making every drive a little more magical.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-4">Shop</div>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="/catalog"><a className="hover:text-white transition">All Adapters</a></Link></li>
                <li><a href="#products" className="hover:text-white transition">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white transition">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Support</div>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Installation</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Company</div>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#stories" className="hover:text-white transition">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition">Reviews</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-12 pt-8 text-center text-sm text-white/60">
            <p>© 2025 CarPlay Connect. Crafted with care.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
