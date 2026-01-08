import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  ShoppingCart as CartIcon, X, Plus, Minus, 
  CreditCard, Lock, Truck, Tag, ArrowRight 
} from 'lucide-react';
import { useLocation } from 'wouter';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

// Cart Context (simplified - in production use React Context or Zustand)
const cartStore = {
  items: [] as CartItem[],
  listeners: new Set<() => void>(),
  
  addItem(item: CartItem) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push(item);
    }
    this.notify();
  },
  
  removeItem(id: string) {
    this.items = this.items.filter(i => i.id !== id);
    this.notify();
  },
  
  updateQuantity(id: string, quantity: number) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.notify();
    }
  },
  
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },
  
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },
  
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },
  
  notify() {
    this.listeners.forEach(listener => listener());
  }
};

// Floating Cart Button
export function FloatingCartButton() {
  const [itemCount, setItemCount] = useState(0);
  const [, setLocation] = useLocation();

  useState(() => {
    return cartStore.subscribe(() => {
      setItemCount(cartStore.getItemCount());
    });
  });

  if (itemCount === 0) return null;

  return (
    <button
      onClick={() => setLocation('/cart')}
      className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
    >
      <CartIcon className="w-8 h-8 text-white" />
      <div className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
        {itemCount}
      </div>
    </button>
  );
}

// Cart Page
export function CartPage() {
  const [items, setItems] = useState<CartItem[]>(cartStore.items);
  const [couponCode, setCouponCode] = useState('');
  const [, setLocation] = useLocation();

  useState(() => {
    return cartStore.subscribe(() => {
      setItems([...cartStore.items]);
    });
  });

  const subtotal = cartStore.getTotal();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const discount = couponCode === 'WELCOME10' ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-24">
        <div className="container max-w-2xl text-center">
          <div className="w-32 h-32 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <CartIcon className="w-16 h-16 text-slate-400" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Your cart is empty</h1>
          <p className="text-slate-600 mb-8">Add some awesome products to get started!</p>
          <Button onClick={() => setLocation('/catalog')} size="lg">
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container max-w-6xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <Card key={item.id} className="p-6">
                <div className="flex gap-6">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{item.name}</h3>
                    <p className="text-2xl font-bold text-primary mb-4">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                        <button
                          onClick={() => cartStore.updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 rounded"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => cartStore.updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => cartStore.removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span className="font-semibold">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t pt-4 flex justify-between text-xl font-bold text-slate-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button variant="outline">
                    Apply
                  </Button>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Try: WELCOME10 for 10% off
                </p>
              </div>

              {/* Checkout Button */}
              <Button 
                onClick={() => setLocation('/checkout')}
                className="w-full h-14 bg-gradient-to-r from-primary to-secondary text-white text-lg font-bold mb-4"
              >
                <Lock className="w-5 h-5 mr-2" />
                Secure Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              {/* Trust Badges */}
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-green-600" />
                  <span>Free shipping on orders $50+</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-blue-600" />
                  <span>Secure SSL encrypted payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-purple-600" />
                  <span>30-day money-back guarantee</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Checkout Page
export function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const total = cartStore.getTotal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Process payment
      alert('Order placed successfully! (Demo)');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12">
          {[1, 2, 3].map(num => (
            <div key={num} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= num 
                  ? 'bg-primary text-white' 
                  : 'bg-slate-200 text-slate-400'
              }`}>
                {num}
              </div>
              <div className={`flex-1 h-1 mx-4 ${
                step > num ? 'bg-primary' : 'bg-slate-200'
              }`} />
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="p-8">
            {/* Step 1: Contact Info */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="you@example.com"
                    className="h-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      First Name
                    </label>
                    <Input
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Last Name
                    </label>
                    <Input
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className="h-12"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Shipping */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Shipping Address</h2>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Street Address
                  </label>
                  <Input
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="h-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      City
                    </label>
                    <Input
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      ZIP Code
                    </label>
                    <Input
                      required
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                      className="h-12"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Payment Information</h2>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Card Number
                  </label>
                  <Input
                    required
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                    className="h-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Expiry Date
                    </label>
                    <Input
                      required
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      CVV
                    </label>
                    <Input
                      required
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                      className="h-12"
                    />
                  </div>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-semibold mb-1">Your payment is secure</p>
                    <p>We use industry-standard SSL encryption to protect your data.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                type="submit"
                className="ml-auto bg-gradient-to-r from-primary to-secondary text-white px-8"
              >
                {step === 3 ? `Pay $${total.toFixed(2)}` : 'Continue'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </Card>
        </form>

        {/* Order Summary Sidebar */}
        <Card className="mt-6 p-6 bg-slate-100">
          <h3 className="font-bold text-lg mb-4">Order Total: ${total.toFixed(2)}</h3>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span>Visa, Mastercard, Amex accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span>Free shipping on this order</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export { cartStore };
