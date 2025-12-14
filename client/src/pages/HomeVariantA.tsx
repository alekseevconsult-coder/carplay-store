import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Shield, Truck, Zap, Smartphone, Car, Wifi } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect } from "react";

/**
 * Design Variant A: Minimalist Premium
 * 
 * Style: Clean white background, Swiss typography, product-focused
 * Color Palette: White (#FFFFFF), Light Gray (#F8F9FA), Blue (#2563EB), Dark Gray (#1F2937)
 * Typography: Inter (sans-serif), clean and modern
 * Approach: Lots of whitespace, subtle shadows, minimal distractions
 */

export default function HomeVariantA() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Michael R.",
      location: "Texas",
      rating: 5,
      text: "Game changer! No more fumbling with cables. Connects instantly every time I start my car.",
      product: "Motorola MA1"
    },
    {
      name: "Sarah L.",
      location: "California",
      rating: 5,
      text: "Best $50 I've spent on my car. The convenience is worth every penny.",
      product: "Ottocast U2-Air Pro"
    },
    {
      name: "David K.",
      location: "Florida",
      rating: 5,
      text: "Installation took 30 seconds. Works flawlessly with my 2020 Honda Accord.",
      product: "Carlinkit 5.0"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="text-2xl font-bold text-gray-900">CarPlay Connect</a>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition">How It Works</a>
              <a href="#brands" className="text-sm text-gray-600 hover:text-gray-900 transition">Brands</a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 transition">FAQ</a>
              <Link href="/catalog">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge className="bg-blue-50 text-blue-700 border-blue-200">
              Free Shipping on All Orders
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Go Wireless.<br />
              Drive Smarter.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transform your factory wired CarPlay into a seamless wireless experience. 
              No cables. No hassle. Just plug in and drive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
                  Shop Adapters
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Take Compatibility Quiz
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">4.8/5 from 12,000+ reviews</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-50 to-gray-50 rounded-3xl p-12 flex items-center justify-center">
              <img 
                src="/images/hero-product.png" 
                alt="Wireless CarPlay Adapter"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-gray-100 bg-gray-50 py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">2-Year Warranty</span>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Free Shipping</span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">30-Day Returns</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">12K+ Reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">
            Tired of Fumbling with Cables Every Time You Drive?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Your car has CarPlay, but you're still stuck with a cable. Every. Single. Time. 
            There's a better way—and it takes just 30 seconds to set up.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 mt-16 max-w-5xl mx-auto">
          <Card className="p-8 border-2 border-red-100 bg-red-50/30">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">❌</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Old Way</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Dig phone out of pocket/bag every time</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Fumble with cable while trying to drive</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Cable wears out, needs replacing</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Messy cables all over dashboard</span>
                </li>
              </ul>
            </div>
          </Card>
          <Card className="p-8 border-2 border-green-200 bg-green-50/30">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The New Way</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-600">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Phone stays in pocket—connects automatically</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Start car, CarPlay appears instantly</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>No cables to break or replace</span>
                </li>
                <li className="flex items-start gap-3 text-gray-600">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Clean, clutter-free interior</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">How Wireless CarPlay Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple technology that makes your drive better. Here's the science behind the magic.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 bg-white border-0 shadow-sm">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-blue-600">STEP 1</div>
                  <h3 className="text-xl font-bold text-gray-900">Bluetooth Handshake</h3>
                  <p className="text-gray-600">
                    Your iPhone and adapter pair via Bluetooth in under 2 seconds, establishing the initial connection.
                  </p>
                </div>
              </div>
            </Card>
            <Card className="p-8 bg-white border-0 shadow-sm">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Wifi className="w-8 h-8 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-blue-600">STEP 2</div>
                  <h3 className="text-xl font-bold text-gray-900">WiFi Takes Over</h3>
                  <p className="text-gray-600">
                    WiFi Direct creates a fast, stable peer-to-peer network for streaming music, maps, and calls.
                  </p>
                </div>
              </div>
            </Card>
            <Card className="p-8 bg-white border-0 shadow-sm">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Car className="w-8 h-8 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-blue-600">STEP 3</div>
                  <h3 className="text-xl font-bold text-gray-900">Seamless Experience</h3>
                  <p className="text-gray-600">
                    Your CarPlay interface appears on your dashboard. Phone stays in your pocket the entire drive.
                  </p>
                </div>
              </div>
            </Card>
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              Connection time: 5-15 seconds • Audio quality: Identical to wired • Works with iPhone 5 or newer
            </p>
          </div>
        </div>
      </section>

      {/* Brand Comparison */}
      <section id="brands" className="container mx-auto px-6 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Choose Your Perfect Adapter</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            All adapters work great. Pick based on your priorities: speed, price, or features.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Motorola MA1</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Ottocast U2-Air Pro</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Carlinkit 5.0</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-6 py-4 text-sm text-gray-600">Price</td>
                <td className="px-6 py-4 text-center text-sm font-semibold text-gray-900">$49.99</td>
                <td className="px-6 py-4 text-center text-sm font-semibold text-gray-900">$89.99</td>
                <td className="px-6 py-4 text-center text-sm font-semibold text-gray-900">$69.99</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-600">Connection Speed</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">8-10s</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">
                  <span className="inline-flex items-center gap-1">
                    <Zap className="w-4 h-4 text-green-600" />
                    &lt;5s
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">10-12s</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-600">Rating</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">⭐ 4.8/5</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">⭐ 4.7/5</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">⭐ 4.6/5</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-600">Best For</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">Reliability</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">Speed</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">Value</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-600">Warranty</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">2 years</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">2 years</td>
                <td className="px-6 py-4 text-center text-sm text-gray-900">1 year</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="text-center mt-12">
          <Link href="/catalog">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              View All Adapters
            </Button>
          </Link>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-blue-600 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Join 50,000+ Happy Drivers
              </h2>
              <div className="flex items-center justify-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-white/90">4.8/5 from 12,000+ reviews</span>
              </div>
            </div>
            <Card className="p-8 bg-white">
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonials[currentTestimonial].location}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Verified Purchase: {testimonials[currentTestimonial].product}
                  </Badge>
                </div>
              </div>
            </Card>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition ${
                    index === currentTestimonial ? 'bg-white w-8' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know before you buy.
            </p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "Will this work with my car?",
                a: "If your car has factory wired CarPlay (usually 2016 or newer), yes! Look for the CarPlay icon on your USB port. Not sure? Use our free compatibility checker above."
              },
              {
                q: "Does it drain my phone battery?",
                a: "Slightly more than wired (WiFi uses more power than USB), but most users don't notice. We recommend adding a wireless charging pad to your car for the ultimate cable-free experience."
              },
              {
                q: "How long does it take to connect?",
                a: "5-15 seconds depending on the adapter. Premium models like the Ottocast U2-Air Pro connect in under 5 seconds. After the first pairing, it's automatic every time you start your car."
              },
              {
                q: "Can I still use my phone while driving?",
                a: "Yes! CarPlay runs in the background. You can use other apps, take calls, or even leave your phone in your bag—it all works wirelessly."
              },
              {
                q: "What if I have multiple iPhones in the car?",
                a: "The adapter connects to the last paired phone automatically. You can manually switch between phones in the adapter settings if needed."
              },
              {
                q: "Is the audio quality the same as wired?",
                a: "Yes, identical. Both wired and wireless CarPlay use the same audio codec, so there's no quality difference."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 border-0 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Go Wireless?
            </h2>
            <p className="text-xl text-blue-100">
              Free shipping. 30-day returns. 2-year warranty. What are you waiting for?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50 text-lg px-8 py-6">
                  Shop Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                Check Compatibility
              </Button>
            </div>
            <p className="text-sm text-blue-100 pt-4">
              🔒 Secure checkout • 💳 All major cards accepted • 📦 Ships within 24 hours
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-bold mb-4">CarPlay Connect</div>
              <p className="text-gray-400 text-sm">
                The easiest way to upgrade your car to wireless CarPlay.
              </p>
            </div>
            <div>
              <div className="font-semibold mb-4">Shop</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/catalog"><a className="hover:text-white transition">All Adapters</a></Link></li>
                <li><a href="#brands" className="hover:text-white transition">Compare Brands</a></li>
                <li><a href="#" className="hover:text-white transition">Compatibility Checker</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Support</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Installation Guide</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-4">Company</div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition">Warranty</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 CarPlay Connect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
