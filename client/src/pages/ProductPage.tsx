import { useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { Navbar, Footer } from '@/components/StoreComponents';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Star, Heart, Share2, ShoppingCart, Zap, Shield, Truck,
  Check, ChevronLeft, ChevronRight, Play, X, Phone, User,
  Package, TrendingUp, MessageCircle, ThumbsUp, Verified
} from 'lucide-react';
import { products } from '@/lib/products';
import { StockIndicator, ProductBundleOffer } from '@/components/ConversionOptimization';

export default function ProductPage() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const product = products.find(p => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showQuickBuy, setShowQuickBuy] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState('');

  if (!product) {
    return <div>Product not found</div>;
  }

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80',
    'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80',
    'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80'
  ];

  const reviews = [
    {
      id: 1,
      author: 'Michael Chen',
      rating: 5,
      date: '2 days ago',
      verified: true,
      title: 'Best upgrade I\'ve made to my car!',
      content: 'Setup was incredibly easy - literally took 30 seconds. The connection is rock solid, no lag whatsoever. Netflix streaming works flawlessly. Highly recommend!',
      helpful: 124,
      images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&q=80']
    },
    {
      id: 2,
      author: 'Sarah Johnson',
      rating: 5,
      date: '1 week ago',
      verified: true,
      title: 'Works perfectly with my BMW',
      content: 'I was skeptical at first, but this adapter exceeded my expectations. Audio quality is crystal clear, and I love being able to use all my apps wirelessly.',
      helpful: 89,
      images: []
    },
    {
      id: 3,
      author: 'David Martinez',
      rating: 4,
      date: '2 weeks ago',
      verified: true,
      title: 'Great product, minor setup issue',
      content: 'Works great once set up. Had a small issue initially but customer support was very helpful. Now it works perfectly every time I start my car.',
      helpful: 56,
      images: []
    }
  ];

  const specifications = [
    { label: 'Compatibility', value: 'iOS 10+ & Android 11+' },
    { label: 'Connection', value: 'WiFi 5GHz + Bluetooth 5.0' },
    { label: 'Resolution', value: 'Up to 4K (vehicle dependent)' },
    { label: 'Latency', value: '<50ms ultra-low lag' },
    { label: 'Power', value: 'USB powered (no battery)' },
    { label: 'Dimensions', value: '2.4" x 1.2" x 0.5"' },
    { label: 'Weight', value: '1.2 oz (34g)' },
    { label: 'Warranty', value: '1 year manufacturer warranty' }
  ];

  const relatedProducts = products.filter(p => p.id !== id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container max-w-7xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-8">
            <button onClick={() => setLocation('/')} className="hover:text-primary">Home</button>
            <ChevronRight className="w-4 h-4" />
            <button onClick={() => setLocation('/catalog')} className="hover:text-primary">Catalog</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 font-semibold">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Left: Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square bg-slate-100 rounded-2xl overflow-hidden group">
                <img 
                  src={images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.badge && (
                    <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {product.badge}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Play Video Button */}
                <button
                  onClick={() => {
                    setSelectedVideo('https://www.youtube.com/embed/dQw4w9WgXcQ');
                    setShowVideoModal(true);
                  }}
                  className="absolute bottom-4 right-4 w-16 h-16 bg-primary/90 hover:bg-primary rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Play className="w-8 h-8 text-white ml-1" />
                </button>
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx 
                        ? 'border-primary scale-105' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-slate-600">4.9 (1,243 reviews)</span>
                  <span className="text-green-600 font-semibold flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    Trending
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-2xl text-slate-500 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>

                {/* Stock */}
                <div className="mb-6">
                  <StockIndicator stock={12} />
                </div>
              </div>

              {/* Key Features */}
              <div className="bg-slate-50 rounded-xl p-6 space-y-3">
                <h3 className="font-bold text-lg text-slate-900 mb-4">Key Features</h3>
                {[
                  'Wireless CarPlay & Android Auto',
                  'Ultra-low latency (<50ms)',
                  '4K video streaming support',
                  'Plug & play - 30 second setup',
                  'Compatible with 98% of vehicles',
                  'Netflix, YouTube, Spotify streaming'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-slate-700 font-semibold">Quantity:</span>
                <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-slate-200 rounded"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-slate-200 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button className="w-full h-14 bg-gradient-to-r from-primary to-secondary text-white text-lg font-bold">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </Button>
                
                <Button
                  onClick={() => setShowQuickBuy(true)}
                  className="w-full h-14 bg-green-600 hover:bg-green-700 text-white text-lg font-bold"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Quick Purchase
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-12">
                    <Heart className="w-5 h-5 mr-2" />
                    Wishlist
                  </Button>
                  <Button variant="outline" className="h-12">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900">30-Day</div>
                  <div className="text-xs text-slate-600">Money Back</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900">Free Shipping</div>
                  <div className="text-xs text-slate-600">On orders $50+</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Package className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900">1-Year</div>
                  <div className="text-xs text-slate-600">Warranty</div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <Card className="p-8 mb-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews (1,243)</TabsTrigger>
                <TabsTrigger value="videos">Videos</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-6">
                <div className="prose max-w-none">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Transform Your Driving Experience</h2>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Say goodbye to tangled cables and hello to seamless wireless connectivity. Our Pro Wireless CarPlay Adapter brings the future of in-car entertainment to your vehicle in just 30 seconds.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-slate-900 mb-3">🚗 Universal Compatibility</h3>
                      <p className="text-slate-700">
                        Works with any vehicle manufactured after 2016 with factory wired CarPlay or Android Auto. Compatible with iPhone 6 and newer, Android 11+.
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-slate-900 mb-3">⚡ Lightning Fast</h3>
                      <p className="text-slate-700">
                        Ultra-low latency under 50ms ensures smooth navigation, crystal-clear audio, and lag-free video streaming. Experience true wireless freedom.
                      </p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4">What's in the Box</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>1x Pro Wireless CarPlay Adapter</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>1x USB-C to USB-A Cable</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>1x Quick Start Guide</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>1-Year Warranty Card</span>
                    </li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="specifications">
                <div className="grid md:grid-cols-2 gap-6">
                  {specifications.map((spec, idx) => (
                    <div key={idx} className="flex items-center justify-between py-4 border-b border-slate-200">
                      <span className="font-semibold text-slate-700">{spec.label}</span>
                      <span className="text-slate-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                {/* Review Summary */}
                <div className="bg-slate-50 rounded-xl p-8 mb-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-slate-900 mb-2">4.9</div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div className="text-slate-600">Based on 1,243 reviews</div>
                    </div>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map(rating => (
                        <div key={rating} className="flex items-center gap-3">
                          <span className="text-sm text-slate-600 w-12">{rating} star</span>
                          <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-yellow-400"
                              style={{ width: rating === 5 ? '85%' : rating === 4 ? '12%' : '3%' }}
                            />
                          </div>
                          <span className="text-sm text-slate-600 w-12 text-right">
                            {rating === 5 ? '1,056' : rating === 4 ? '149' : '38'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {reviews.map(review => (
                    <Card key={review.id} className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {review.author.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-bold text-slate-900">{review.author}</span>
                            {review.verified && (
                              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                                <Verified className="w-3 h-3" />
                                Verified Purchase
                              </span>
                            )}
                            <span className="text-sm text-slate-500">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-1 mb-3">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${
                                  i < review.rating 
                                    ? 'fill-yellow-400 text-yellow-400' 
                                    : 'text-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                          <h4 className="font-bold text-slate-900 mb-2">{review.title}</h4>
                          <p className="text-slate-700 mb-4">{review.content}</p>
                          {review.images.length > 0 && (
                            <div className="flex gap-2 mb-4">
                              {review.images.map((img, idx) => (
                                <img 
                                  key={idx}
                                  src={img} 
                                  alt="Review"
                                  className="w-24 h-24 object-cover rounded-lg"
                                />
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 text-slate-600 hover:text-primary">
                              <ThumbsUp className="w-4 h-4" />
                              <span className="text-sm">Helpful ({review.helpful})</span>
                            </button>
                            <button className="flex items-center gap-2 text-slate-600 hover:text-primary">
                              <MessageCircle className="w-4 h-4" />
                              <span className="text-sm">Reply</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="videos" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { title: 'Product Demo', thumbnail: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80' },
                    { title: 'Installation Guide', thumbnail: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&q=80' },
                    { title: 'Customer Review - Tesla', thumbnail: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80' },
                    { title: 'Feature Showcase', thumbnail: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80' }
                  ].map((video, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedVideo('https://www.youtube.com/embed/dQw4w9WgXcQ');
                        setShowVideoModal(true);
                      }}
                      className="relative aspect-video rounded-xl overflow-hidden group"
                    >
                      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                          <Play className="w-8 h-8 text-primary ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <h4 className="text-white font-semibold">{video.title}</h4>
                      </div>
                    </button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Frequently Bought Together */}
          <div className="mb-16">
            <ProductBundleOffer productId={id!} />
          </div>

          {/* Customers Also Viewed */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Customers Also Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(relatedProduct => (
                <Card 
                  key={relatedProduct.id}
                  className="group overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                  onClick={() => setLocation(`/product/${relatedProduct.id}`)}
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{relatedProduct.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-primary">${relatedProduct.price.toFixed(2)}</span>
                      {relatedProduct.originalPrice && (
                        <span className="text-sm text-slate-500 line-through">${relatedProduct.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Quick Purchase Modal */}
      {showQuickBuy && (
        <QuickPurchaseModal
          product={product}
          quantity={quantity}
          onClose={() => setShowQuickBuy(false)}
        />
      )}

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-slate-300"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                src={selectedVideo}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

// Quick Purchase Modal Component
function QuickPurchaseModal({ 
  product, 
  quantity, 
  onClose 
}: { 
  product: any; 
  quantity: number; 
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Send order to backend
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-3">Order Received!</h3>
          <p className="text-slate-600 mb-6">
            We'll call you at {phone} within 15 minutes to confirm your order.
          </p>
          <p className="text-sm text-slate-500">
            Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Quick Purchase</h3>
          <p className="text-slate-600">We'll call you to confirm your order</p>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-4">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900">{product.name}</h4>
              <p className="text-sm text-slate-600">Quantity: {quantity}</p>
              <p className="text-lg font-bold text-primary">${(product.price * quantity).toFixed(2)}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              <User className="w-4 h-4 inline mr-2" />
              Your Name
            </label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="h-12"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              <Phone className="w-4 h-4 inline mr-2" />
              Phone Number
            </label>
            <Input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="h-12"
            />
          </div>
          <Button type="submit" className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold">
            Confirm Order
          </Button>
        </form>

        <p className="text-xs text-center text-slate-500 mt-4">
          By confirming, you agree to receive a call from our team
        </p>
      </Card>
    </div>
  );
}
