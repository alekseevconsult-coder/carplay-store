import { useEffect, useState } from "react";
import { X, Shield, Truck, RotateCcw, Headset, Star, TrendingUp, Clock, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

// Real-time Activity Feed
export function ActivityFeed() {
  const [activities, setActivities] = useState<Array<{id: number, name: string, location: string, product: string, time: string}>>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const sampleActivities = [
    { id: 1, name: "Michael", location: "Texas", product: "Motorola MA1", time: "2 minutes ago" },
    { id: 2, name: "Sarah", location: "California", product: "Ottocast U2-Air Pro", time: "5 minutes ago" },
    { id: 3, name: "David", location: "Florida", product: "Carlinkit 5.0", time: "8 minutes ago" },
    { id: 4, name: "Jennifer", location: "New York", product: "AAWireless", time: "12 minutes ago" },
    { id: 5, name: "Robert", location: "Illinois", product: "Carsifi 3", time: "15 minutes ago" },
    { id: 6, name: "Lisa", location: "Ohio", product: "Ottocast U2-X Pro", time: "18 minutes ago" },
  ];

  useEffect(() => {
    setActivities(sampleActivities);
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sampleActivities.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (activities.length === 0) return null;

  const current = activities[currentIndex];

  return (
    <div className="fixed bottom-24 left-4 z-40 animate-in slide-in-from-left duration-500">
      <div className="glass-strong rounded-lg p-4 max-w-sm glow-primary">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center glow-primary">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">
              <span className="font-bold">{current.name}</span> from <span className="text-primary">{current.location}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Just purchased <span className="text-secondary">{current.product}</span>
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {current.time}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Trust Badges
export function TrustBadges() {
  const badges = [
    { icon: Shield, text: "Secure Checkout", subtext: "SSL Encrypted" },
    { icon: Truck, text: "Free Shipping", subtext: "Orders over $50" },
    { icon: RotateCcw, text: "30-Day Returns", subtext: "Money-back guarantee" },
    { icon: Headset, text: "24/7 AI Support", subtext: "Instant help" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="glass rounded-lg p-4 text-center hover-lift glow-hover"
        >
          <badge.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
          <p className="font-semibold text-sm text-foreground">{badge.text}</p>
          <p className="text-xs text-muted-foreground mt-1">{badge.subtext}</p>
        </div>
      ))}
    </div>
  );
}

// Stock Indicator
export function StockIndicator({ stock, total = 20 }: { stock: number; total?: number }) {
  const percentage = (stock / total) * 100;
  const isLow = percentage < 30;
  const isMedium = percentage >= 30 && percentage < 60;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Stock Level</span>
        <span className={`font-semibold ${isLow ? 'text-destructive' : isMedium ? 'text-yellow-500' : 'text-green-500'}`}>
          {isLow ? '🔥 Low Stock!' : isMedium ? '⚡ Selling Fast' : '✓ In Stock'}
        </span>
      </div>
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            isLow ? 'bg-destructive glow-hover' : isMedium ? 'bg-yellow-500' : 'bg-green-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {isLow && `Only ${stock} left in stock!`}
        {isMedium && `${stock} units remaining`}
        {!isLow && !isMedium && `${stock} units available`}
      </p>
    </div>
  );
}

// Countdown Timer
export function CountdownTimer({ endTime }: { endTime: Date }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <div className="glass-strong rounded-lg p-4 neon-border">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5 text-destructive animate-pulse" />
        <span className="text-sm font-semibold text-destructive">Limited Time Offer!</span>
      </div>
      <div className="flex gap-2 justify-center">
        {[
          { value: timeLeft.hours, label: 'Hours' },
          { value: timeLeft.minutes, label: 'Mins' },
          { value: timeLeft.seconds, label: 'Secs' },
        ].map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-primary/20 rounded-lg px-3 py-2 min-w-[60px] glow-primary">
              <span className="text-2xl font-bold gradient-text">{String(item.value).padStart(2, '0')}</span>
            </div>
            <span className="text-xs text-muted-foreground mt-1">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Exit Intent Popup
export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="glass-strong rounded-2xl p-8 max-w-md w-full relative neon-border animate-in zoom-in duration-300">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 glow-primary">
            <Star className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2 gradient-text">Wait! Don't Leave Empty-Handed</h2>
          <p className="text-muted-foreground mb-6">
            Get <span className="text-primary font-bold text-xl">10% OFF</span> your first order + free shipping!
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              <span>30-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="w-4 h-4 text-primary" />
              <span>Free 2-Day Shipping</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-primary" />
              <span>4.8★ Rating (1,247 Reviews)</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <Button className="w-full glow-primary pulse-glow" size="lg">
              Claim My 10% Discount
            </Button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              No thanks, I'll pay full price
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Social Proof Counter
export function SocialProofCounter() {
  const [count, setCount] = useState(2847);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3));
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-lg p-4 flex items-center gap-3 glow-hover hover-lift">
      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center glow-primary">
        <Users className="w-6 h-6 text-primary" />
      </div>
      <div>
        <p className="text-2xl font-bold gradient-text">{count.toLocaleString()}+</p>
        <p className="text-sm text-muted-foreground">Happy Customers</p>
      </div>
    </div>
  );
}

// Trending Badge
export function TrendingBadge() {
  return (
    <Badge className="bg-destructive/20 text-destructive border-destructive/50 glow-hover animate-pulse">
      <TrendingUp className="w-3 h-3 mr-1" />
      Trending
    </Badge>
  );
}
