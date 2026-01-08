import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  X, Clock, Flame, TrendingUp, Shield, Star, 
  Users, Gift, Zap, Tag, AlertCircle, Check,
  Phone, Mail, MessageCircle, ExternalLink,
  Package, Truck, CreditCard, Lock
} from 'lucide-react';

// 1. Exit-Intent Popup
export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isVisible) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <Card className="max-w-lg w-full bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-primary p-8 relative">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-3">Wait! Don't Miss Out</h3>
          <p className="text-xl text-slate-300">Get 10% OFF your first order + Free Shipping Guide</p>
        </div>

        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 bg-slate-800 border-slate-700 text-white"
          />
          <Button className="w-full h-12 bg-gradient-to-r from-primary to-secondary text-white text-lg">
            Claim My 10% Discount
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-1">
            <Check className="w-4 h-4 text-green-500" />
            No spam
          </span>
          <span className="flex items-center gap-1">
            <Check className="w-4 h-4 text-green-500" />
            Unsubscribe anytime
          </span>
        </div>
      </Card>
    </div>
  );
}

// 2. Urgency & Scarcity Banner
export function UrgencyBanner() {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 23, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white py-3 sticky top-0 z-40">
      <div className="container flex items-center justify-center gap-4 flex-wrap">
        <Flame className="w-5 h-5 animate-pulse" />
        <span className="font-bold">🔥 FLASH SALE:</span>
        <span>Save 20% on all products - Ends in</span>
        <div className="flex items-center gap-2 bg-black/30 px-4 py-1 rounded-full font-mono font-bold">
          <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
          <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
          <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
        </div>
        <Button size="sm" className="bg-white text-red-600 hover:bg-slate-100">
          Shop Now
        </Button>
      </div>
    </div>
  );
}

// 3. Stock Indicator
export function StockIndicator({ stock }: { stock: number }) {
  const isLowStock = stock <= 10;
  const percentage = Math.min((stock / 50) * 100, 100);

  return (
    <div className={`p-4 rounded-lg border-2 ${
      isLowStock ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`font-semibold ${isLowStock ? 'text-red-700' : 'text-green-700'}`}>
          {isLowStock ? '⚠️ Low Stock!' : '✅ In Stock'}
        </span>
        <span className={`text-sm ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
          {stock} units left
        </span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all ${isLowStock ? 'bg-red-500' : 'bg-green-500'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {isLowStock && (
        <p className="text-sm text-red-600 mt-2 font-medium">
          🔥 Hurry! Only {stock} left - Order now before it's gone!
        </p>
      )}
    </div>
  );
}

// 4. Recent Purchases Notification
export function RecentPurchaseNotification() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(0);

  const notifications = [
    { name: 'John from Texas', product: 'Pro Wireless Adapter', time: '5 minutes ago' },
    { name: 'Sarah from California', product: 'Netflix Streaming Adapter', time: '12 minutes ago' },
    { name: 'Mike from Florida', product: 'Ultra-Compact Dongle', time: '18 minutes ago' },
  ];

  useEffect(() => {
    const showNotification = () => {
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 5000);
      setCurrentNotification(prev => (prev + 1) % notifications.length);
    };

    const interval = setInterval(showNotification, 10000);
    showNotification(); // Show immediately

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const notification = notifications[currentNotification];

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-in slide-in-from-left duration-500">
      <Card className="p-4 bg-white shadow-2xl border-2 border-green-200 max-w-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0">
            <Check className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">
              {notification.name} just purchased
            </p>
            <p className="text-sm text-slate-600">{notification.product}</p>
            <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// 5. Trust Badges Bar
export function TrustBadgesBar() {
  return (
    <div className="bg-slate-50 py-6 border-y border-slate-200">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="font-bold text-slate-900">30-Day Guarantee</div>
              <div className="text-sm text-slate-600">Money back promise</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Free Shipping</div>
              <div className="text-sm text-slate-600">On orders $50+</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="font-bold text-slate-900">Secure Payment</div>
              <div className="text-sm text-slate-600">SSL encrypted</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="font-bold text-slate-900">50K+ Customers</div>
              <div className="text-sm text-slate-600">Trusted worldwide</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. Live Chat Widget (Placeholder)
export function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-t-2xl text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold">Live Support</div>
                  <div className="text-xs opacity-90">We're online • Reply in ~2 min</div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50">
            <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
              <p className="text-sm text-slate-700">
                👋 Hi! How can we help you today?
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Average response time: 2 minutes
              </p>
            </div>
            
            <div className="space-y-3">
              <button className="w-full text-left bg-white hover:bg-slate-50 rounded-lg p-3 text-sm border border-slate-200 transition-colors">
                📦 Track my order
              </button>
              <button className="w-full text-left bg-white hover:bg-slate-50 rounded-lg p-3 text-sm border border-slate-200 transition-colors">
                🚗 Check compatibility
              </button>
              <button className="w-full text-left bg-white hover:bg-slate-50 rounded-lg p-3 text-sm border border-slate-200 transition-colors">
                💰 Ask about discounts
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1"
              />
              <Button className="bg-primary">
                Send
              </Button>
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
              <button className="hover:text-primary flex items-center gap-1">
                <Phone className="w-3 h-3" />
                Call us
              </button>
              <button className="hover:text-primary flex items-center gap-1">
                <Mail className="w-3 h-3" />
                Email
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// 7. Product Bundle Offer
export function ProductBundleOffer({ productId }: { productId: string }) {
  const bundles = [
    {
      title: 'Complete Setup Bundle',
      items: ['Pro Wireless Adapter', 'Premium USB Cable', 'Car Mount'],
      originalPrice: 179.97,
      bundlePrice: 149.99,
      savings: 29.98
    }
  ];

  const bundle = bundles[0];

  return (
    <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Package className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-slate-900">{bundle.title}</h3>
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              SAVE ${bundle.savings}
            </span>
          </div>
          <ul className="space-y-1 mb-4">
            {bundle.items.map((item, idx) => (
              <li key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500 line-through">${bundle.originalPrice}</div>
              <div className="text-2xl font-bold text-green-600">${bundle.bundlePrice}</div>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              Add Bundle to Cart
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

// 8. FAQ Accordion
export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: 'Free standard shipping (5-7 business days) on orders $50+. Express shipping (2-3 days) available for $9.99.'
    },
    {
      question: 'What if it doesn\'t work with my car?',
      answer: '30-day money-back guarantee, no questions asked. We also offer free compatibility check before purchase.'
    },
    {
      question: 'Is installation difficult?',
      answer: 'No tools required! Simply plug into your car\'s USB port and connect via WiFi. Takes less than 30 seconds.'
    },
    {
      question: 'Do you offer warranty?',
      answer: 'Yes! All products come with 1-year manufacturer warranty. Extended warranty available for purchase.'
    },
    {
      question: 'Can I return if I change my mind?',
      answer: 'Absolutely! 30-day return policy. Free return shipping. Full refund within 3-5 business days.'
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-slate-600">
            Everything you need to know before buying
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className={`overflow-hidden transition-all ${
                openIndex === index ? 'ring-2 ring-primary' : ''
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-lg text-slate-900">{faq.question}</span>
                <div className={`transform transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}>
                  <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600 animate-in slide-in-from-top-2 duration-200">
                  {faq.answer}
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Still have questions?</p>
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" className="gap-2">
              <Phone className="w-4 h-4" />
              Call: 1-800-CARPLAY
            </Button>
            <Button variant="outline" className="gap-2">
              <Mail className="w-4 h-4" />
              Email Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// 9. Shipping Calculator
export function ShippingCalculator() {
  const [zipCode, setZipCode] = useState('');
  const [shippingCost, setShippingCost] = useState<number | null>(null);
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);

  const calculateShipping = () => {
    // Mock calculation
    setShippingCost(0); // Free shipping
    const date = new Date();
    date.setDate(date.getDate() + 5);
    setDeliveryDate(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  };

  return (
    <Card className="p-6 bg-blue-50 border-2 border-blue-200">
      <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
        <Truck className="w-5 h-5 text-blue-600" />
        Check Shipping & Delivery
      </h3>
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Enter ZIP code"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
          className="flex-1"
        />
        <Button onClick={calculateShipping} className="bg-blue-600">
          Calculate
        </Button>
      </div>
      {shippingCost !== null && (
        <div className="bg-white rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Shipping Cost:</span>
            <span className="font-bold text-green-600">FREE</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Estimated Delivery:</span>
            <span className="font-bold text-slate-900">{deliveryDate}</span>
          </div>
        </div>
      )}
    </Card>
  );
}

// 10. Referral Program Banner
export function ReferralBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
            <Gift className="w-5 h-5" />
            <span className="font-semibold">Referral Program</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Give $10, Get $10
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Refer a friend and you both get $10 OFF your next purchase!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-slate-100">
              Get Your Referral Link
            </Button>
            <span className="text-sm opacity-75">Already referred 2,847 friends</span>
          </div>
        </div>
      </div>
    </section>
  );
}
