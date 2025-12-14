export interface Product {
  id: string;
  name: string;
  category: "Budget" | "Mid-Range" | "Premium";
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  features: string[];
  rating: number;
  reviews: number;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "prod_006",
    name: "Netflix Streaming CarPlay Adapter",
    category: "Mid-Range",
    description: "Unlock the full potential of your car's screen. Stream Netflix, YouTube, and more directly to your dashboard. The ultimate entertainment upgrade for long trips and waiting times.",
    price: 129.99,
    originalPrice: 159.99,
    image: "/images/category-aibox.png",
    features: ["Netflix & YouTube Built-in", "Wireless CarPlay & Android Auto", "Plug & Play Installation", "HD Video Output"],
    rating: 4.9,
    reviews: 128,
    badge: "Best Seller"
  },
  {
    id: "prod_004",
    name: "Pro Wireless CarPlay Adapter",
    category: "Mid-Range",
    description: "Professional-grade connectivity with zero lag. Features a dual-core processor for instant connection and seamless switching between multiple devices.",
    price: 119.99,
    originalPrice: 149.99,
    image: "/images/category-adapter.png",
    features: ["Instant 5GHz Connection", "Multi-Device Switching", "Zero Lag Technology", "Premium Carbon Finish"],
    rating: 4.8,
    reviews: 342,
    badge: "Pro Choice"
  },
  {
    id: "prod_008",
    name: "Carlinkit Tbox Plus AI Box",
    category: "Premium",
    description: "The most powerful AI box on the market. Powered by Android 13 with 8GB RAM and 128GB storage. It's not just an adapter, it's a full computer for your car.",
    price: 399.99,
    originalPrice: 449.99,
    image: "/images/category-aibox.png",
    features: ["Android 13 OS", "8GB RAM + 128GB Storage", "4G LTE SIM Slot", "Split Screen Multitasking"],
    rating: 5.0,
    reviews: 89,
    badge: "Premium"
  },
  {
    id: "prod_003",
    name: "Ultra-Compact Wireless Dongle",
    category: "Budget",
    description: "Invisible design, powerful performance. The smallest wireless adapter that disappears into your USB port while delivering rock-solid connectivity.",
    price: 54.99,
    originalPrice: 69.99,
    image: "/images/category-adapter.png",
    features: ["Ultra-Mini Design", "Auto-Connect", "OEM Steering Control", "Universal Compatibility"],
    rating: 4.6,
    reviews: 56,
    badge: "New Arrival"
  },
  {
    id: "prod_007",
    name: "AI Box Lite - Streaming Edition",
    category: "Premium",
    description: "Smart entertainment for every car. Access the Google Play Store, stream movies, and use any Android app on your car screen.",
    price: 249.99,
    originalPrice: 299.99,
    image: "/images/category-aibox.png",
    features: ["Android OS", "Google Play Store", "Wireless Mirroring", "Quad-Core Processor"],
    rating: 4.7,
    reviews: 112
  },
  {
    id: "prod_001",
    name: "Mini Wireless CarPlay Adapter",
    category: "Budget",
    description: "The perfect entry-level upgrade. Convert your wired CarPlay to wireless in seconds. Simple, reliable, and affordable.",
    price: 59.99,
    originalPrice: 79.99,
    image: "/images/category-adapter.png",
    features: ["2-in-1 Functionality", "Plug & Play", "5.8GHz WiFi", "Compact Size"],
    rating: 4.5,
    reviews: 890,
    badge: "Value Pick"
  },
  {
    id: "prod_002",
    name: "Premium Metal Wireless Adapter",
    category: "Budget",
    description: "Built to last. Features a durable zinc-alloy housing for better heat dissipation and a premium feel that matches luxury car interiors.",
    price: 69.99,
    originalPrice: 89.99,
    image: "/images/category-adapter.png",
    features: ["Zinc-Alloy Body", "Heat Dissipation Design", "Fast Boot Up", "USB-C & USB-A"],
    rating: 4.7,
    reviews: 230
  },
  {
    id: "prod_005",
    name: "3-in-1 Smart Adapter Box",
    category: "Mid-Range",
    description: "One device, three functions. Wireless CarPlay, Wireless Android Auto, and Mirror Link. The most versatile adapter for multi-phone households.",
    price: 99.99,
    originalPrice: 129.99,
    image: "/images/category-aibox.png",
    features: ["3-in-1 System", "Screen Mirroring", "YouTube Support", "Universal Fit"],
    rating: 4.6,
    reviews: 145
  }
];
