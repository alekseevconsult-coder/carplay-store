import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, TrendingUp, Sparkles, Rocket, Shield, Award } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

/**
 * Design Variant C: Bright Tech
 * 
 * Style: White base with vibrant gradient accents, modern tech-forward
 * Color Palette: White (#FFFFFF), Electric Blue (#3B82F6), Purple (#8B5CF6), Pink (#EC4899)
 * Typography: Space Grotesk (modern sans-serif)
 * Approach: Bold gradients, interactive elements, energetic vibe, tech-savvy
 */

export default function HomeVariantC() {
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    setStatsVisible(true);
  }, []);

  const stats = [
    { value: "50K+", label: "Happy Drivers" },
    { value: "4.8★", label: "Average Rating" },
    { value: "<5s", label: "Connect Time" },
    { value: "2 Year", label: "Warranty" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                CarPlay Connect
              </a>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#tech" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">Technology</a>
              <a href="#compare" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">Compare</a>
              <a href="#reviews" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">Reviews</a>
              <Link href="/catalog">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-60"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-4 py-2">
                <Sparkles className="w-4 h-4 inline mr-2" />
                The Future of CarPlay is Here
              </Badge>
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Wireless.
                </span>
                <br />
                <span className="text-gray-900">Effortless.</span>
                <br />
                <span className="text-gray-900">Instant.</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Upgrade your factory wired CarPlay to wireless in 30 seconds. 
                No installation. No complexity. Just pure innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/catalog">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-6 shadow-lg shadow-blue-500/30">
                    <Rocket className="w-5 h-5 mr-2" />
                    Get Started
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 text-lg px-8 py-6 hover:border-blue-600 hover:text-blue-600">
                  <Zap className="w-5 h-5 mr-2" />
                  See Demo
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent transition-all duration-1000 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="relative aspect-square">
                {/* Glowing orb effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white rounded-3xl p-12 shadow-2xl">
                  <img 
                    src="/images/hero-product.png" 
                    alt="Wireless CarPlay Adapter"
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Plug & Play</div>
                    <div className="text-xs text-gray-500">30 sec setup</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Specs */}
      <section id="tech" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <Zap className="w-4 h-4 inline mr-2" />
              Cutting-Edge Technology
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900">
              How the Magic Happens
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced dual-band technology for instant, stable connections every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Lightning Fast",
                description: "5GHz WiFi + Bluetooth 5.0 for sub-5-second connections",
                gradient: "from-yellow-400 to-orange-600"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Rock Solid",
                description: "Military-grade chipset ensures zero dropouts or lag",
                gradient: "from-blue-400 to-cyan-600"
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Always Improving",
                description: "OTA firmware updates keep your adapter cutting-edge",
                gradient: "from-purple-400 to-pink-600"
              }
            ].map((feature, index) => (
              <Card key={index} className="p-8 bg-white border-0 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="space-y-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="compare" className="container mx-auto px-6 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-5xl font-bold text-gray-900">
            Pick Your Performance Level
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            All adapters deliver wireless freedom. Choose based on speed, features, or budget.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Motorola MA1",
              price: "$49.99",
              rating: 4.8,
              speed: "8-10s",
              badge: "Most Trusted",
              gradient: "from-blue-500 to-cyan-500",
              features: ["Reliable connection", "Trusted brand", "Great value", "2-year warranty"]
            },
            {
              name: "Ottocast U2-Air Pro",
              price: "$89.99",
              rating: 4.7,
              speed: "<5s",
              badge: "Fastest",
              gradient: "from-purple-500 to-pink-500",
              popular: true,
              features: ["WiFi 6 support", "Sub-5s connection", "Premium build", "OTA updates"]
            },
            {
              name: "Carlinkit 5.0",
              price: "$69.99",
              rating: 4.6,
              speed: "10-12s",
              badge: "Best Value",
              gradient: "from-green-500 to-emerald-500",
              features: ["Dual compatibility", "Solid performance", "Budget-friendly", "1-year warranty"]
            }
          ].map((product, index) => (
            <Card key={index} className={`relative p-8 border-2 ${product.popular ? 'border-purple-500 shadow-2xl shadow-purple-500/30' : 'border-gray-200'} hover:shadow-2xl transition-all hover:-translate-y-2`}>
              {product.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-4 py-2">
                    <Award className="w-4 h-4 inline mr-2" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <div className="space-y-6">
                <div className={`w-full h-2 bg-gradient-to-r ${product.gradient} rounded-full`}></div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{product.rating}/5</span>
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-gray-900">{product.price}</div>
                  <div className="text-sm text-gray-500 mt-1">Free shipping included</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Zap className={`w-5 h-5 bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`} />
                    <span className="text-sm text-gray-700">Connects in {product.speed}</span>
                  </div>
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href={`/product/${index + 1}`}>
                  <Button className={`w-full ${product.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : 'bg-gray-900 hover:bg-gray-800'} text-white`}>
                    Choose {product.badge}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section id="reviews" className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-white mb-4">
                50,000+ Drivers Upgraded
              </h2>
              <div className="flex items-center justify-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-white/90 text-lg">4.8/5 from 12,000+ reviews</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  quote: "Connects before I even sit down. Absolute game changer.",
                  author: "Alex K.",
                  product: "Ottocast U2-Air Pro"
                },
                {
                  quote: "Best $50 I've spent on my car. Period.",
                  author: "Maria S.",
                  product: "Motorola MA1"
                },
                {
                  quote: "Setup took 30 seconds. Works perfectly every time.",
                  author: "James T.",
                  product: "Carlinkit 5.0"
                }
              ].map((review, index) => (
                <Card key={index} className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white">
                  <div className="space-y-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white/90 leading-relaxed">"{review.quote}"</p>
                    <div className="pt-4 border-t border-white/20">
                      <div className="font-semibold">{review.author}</div>
                      <div className="text-sm text-white/70">Verified • {review.product}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-6 py-3 rounded-full">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-semibold text-gray-900">Limited Time: Free Shipping on All Orders</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
            Ready to Upgrade?
          </h2>
          <p className="text-xl text-gray-600">
            Join 50,000+ drivers who've gone wireless. 30-day returns. 2-year warranty. Risk-free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/catalog">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white text-lg px-12 py-6 shadow-lg shadow-purple-500/30">
                <Rocket className="w-5 h-5 mr-2" />
                Shop Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-2 border-gray-300 text-lg px-12 py-6 hover:border-purple-600 hover:text-purple-600">
              Compare All Models
            </Button>
          </div>
          <p className="text-sm text-gray-500 pt-4">
            🔒 Secure checkout • 💳 All major cards • 📦 Ships in 24h • 🌟 12K+ 5-star reviews
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                CarPlay Connect
              </div>
              <p className="text-gray-400 text-sm">
                The future of wireless CarPlay.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-4">Products</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/catalog"><a className="hover:text-white transition">All Adapters</a></Link></li>
                <li><a href="#compare" className="hover:text-white transition">Compare</a></li>
                <li><a href="#tech" className="hover:text-white transition">Technology</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Support</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Installation</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Company</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#reviews" className="hover:text-white transition">Reviews</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping</a></li>
                <li><a href="#" className="hover:text-white transition">Warranty</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 CarPlay Connect. Powered by innovation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
