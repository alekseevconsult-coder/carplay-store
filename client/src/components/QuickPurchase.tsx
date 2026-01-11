import { createContext, useContext, useState, ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Zap, Check, Phone, User } from 'lucide-react';

interface QuickPurchaseContextType {
  openQuickPurchase: (product: any, quantity?: number) => void;
}

const QuickPurchaseContext = createContext<QuickPurchaseContextType | undefined>(undefined);

export function useQuickPurchase() {
  const context = useContext(QuickPurchaseContext);
  if (!context) {
    throw new Error('useQuickPurchase must be used within QuickPurchaseProvider');
  }
  return context;
}

export function QuickPurchaseProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openQuickPurchase = (prod: any, qty: number = 1) => {
    setProduct(prod);
    setQuantity(qty);
    setIsOpen(true);
    setSubmitted(false);
    setName('');
    setPhone('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: Send to backend API
    const orderData = {
      product: product.id,
      productName: product.name,
      quantity,
      price: product.price,
      total: product.price * quantity,
      customerName: name,
      customerPhone: phone,
      timestamp: new Date().toISOString()
    };

    console.log('Quick Purchase Order:', orderData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setSubmitted(true);
    
    // Close modal after 3 seconds
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
    }, 3000);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSubmitted(false);
  };

  if (!isOpen || !product) return <>{children}</>;

  return (
    <QuickPurchaseContext.Provider value={{ openQuickPurchase }}>
      {children}
      
      {/* Modal Overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        {submitted ? (
          // Success State
          <Card className="max-w-md w-full p-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Заказ принят!</h3>
            <p className="text-slate-600 mb-6">
              Мы позвоним вам по номеру <span className="font-semibold">{phone}</span> в течение 15 минут для подтверждения заказа.
            </p>
            <p className="text-sm text-slate-500">
              Номер заказа: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </Card>
        ) : (
          // Form State
          <Card className="max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Быстрая покупка</h3>
              <p className="text-slate-600">Оставьте контакты, мы перезвоним</p>
            </div>

            {/* Product Info */}
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-4">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 line-clamp-2">{product.name}</h4>
                  <p className="text-sm text-slate-600">Количество: {quantity}</p>
                  <p className="text-lg font-bold text-primary mt-1">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Ваше имя
                </label>
                <Input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Иван Иванов"
                  className="h-12 text-base"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Номер телефона
                </label>
                <Input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="h-12 text-base"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-base shadow-lg"
              >
                <Zap className="w-5 h-5 mr-2" />
                Подтвердить заказ
              </Button>
            </form>

            <p className="text-xs text-center text-slate-500 mt-4">
              Нажимая кнопку, вы соглашаетесь получить звонок от нашего менеджера
            </p>
          </Card>
        )}
      </div>
    </QuickPurchaseContext.Provider>
  );
}

// Quick Purchase Button Component
export function QuickPurchaseButton({ 
  product, 
  quantity = 1,
  variant = 'default',
  className = ''
}: { 
  product: any; 
  quantity?: number;
  variant?: 'default' | 'icon' | 'compact';
  className?: string;
}) {
  const { openQuickPurchase } = useQuickPurchase();

  if (variant === 'icon') {
    return (
      <Button
        onClick={() => openQuickPurchase(product, quantity)}
        size="icon"
        className={`bg-green-600 hover:bg-green-700 ${className}`}
        title="Быстрая покупка"
      >
        <Zap className="w-5 h-5" />
      </Button>
    );
  }

  if (variant === 'compact') {
    return (
      <Button
        onClick={() => openQuickPurchase(product, quantity)}
        size="sm"
        className={`bg-green-600 hover:bg-green-700 ${className}`}
      >
        <Zap className="w-4 h-4 mr-1" />
        Купить
      </Button>
    );
  }

  return (
    <Button
      onClick={() => openQuickPurchase(product, quantity)}
      className={`bg-green-600 hover:bg-green-700 h-12 ${className}`}
    >
      <Zap className="w-5 h-5 mr-2" />
      Быстрая покупка
    </Button>
  );
}
