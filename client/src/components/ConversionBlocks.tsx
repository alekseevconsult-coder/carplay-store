import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { 
  Search, CheckCircle, Clock, DollarSign, Scale, 
  Star, MapPin, Play, ChevronRight, Shield, 
  TrendingUp, Award, Users, Zap
} from 'lucide-react';

// Block 1: Interactive Car Compatibility Finder
export function CarCompatibilityFinder() {
  const [carMake, setCarMake] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [isCompatible, setIsCompatible] = useState<boolean | null>(null);
  const [recommendedProduct, setRecommendedProduct] = useState<string | null>(null);

  const makes = ['Toyota', 'Honda', 'Ford', 'BMW', 'Mercedes', 'Audi', 'Tesla', 'Chevrolet'];
  const models = ['Camry', 'Accord', 'F-150', '3 Series', 'C-Class', 'A4', 'Model 3', 'Silverado'];
  const years = Array.from({ length: 10 }, (_, i) => (2024 - i).toString());

  const checkMutation = trpc.conversion.checkCompatibility.useMutation({
    onSuccess: (data) => {
      setIsCompatible(data.isCompatible);
      setRecommendedProduct(data.recommendedProduct);
    },
  });

  const checkCompatibility = () => {
    if (carMake && carModel && carYear) {
      checkMutation.mutate({
        make: carMake,
        model: carModel,
        year: parseInt(carYear),
      });
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      
      <div className="container relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-4">
            <Search className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Instant Compatibility Check</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Will It Work With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Your Car?</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Check compatibility with 2,000+ car models in seconds. No guesswork, just facts.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto bg-slate-800/50 border-slate-700 backdrop-blur-xl p-8">
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Car Make</label>
              <select
                value={carMake}
                onChange={(e) => setCarMake(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select Make</option>
                {makes.map(make => <option key={make} value={make}>{make}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Model</label>
              <select
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select Model</option>
                {models.map(model => <option key={model} value={model}>{model}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Year</label>
              <select
                value={carYear}
                onChange={(e) => setCarYear(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select Year</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
            </div>
          </div>

          <Button 
            onClick={checkCompatibility}
            className="w-full h-14 text-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all"
            disabled={!carMake || !carModel || !carYear || checkMutation.isPending}
          >
            <Search className="w-5 h-5 mr-2" />
            {checkMutation.isPending ? 'Checking...' : 'Check Compatibility'}
          </Button>

          {isCompatible !== null && (
            <div className={`mt-6 p-6 rounded-xl border-2 ${
              isCompatible 
                ? 'bg-green-500/10 border-green-500/50' 
                : 'bg-red-500/10 border-red-500/50'
            } animate-in fade-in slide-in-from-bottom-4 duration-500`}>
              <div className="flex items-start gap-4">
                {isCompatible ? (
                  <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
                ) : (
                  <Shield className="w-8 h-8 text-red-500 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {isCompatible ? '✅ Perfect Match!' : '⚠️ Limited Compatibility'}
                  </h3>
                  <p className="text-slate-300 mb-4">
                    {isCompatible 
                      ? `Your ${carYear} ${carMake} ${carModel} is fully compatible with our wireless CarPlay adapters!`
                      : `Your ${carYear} ${carMake} ${carModel} may have limited compatibility. Contact our support team for alternatives.`
                    }
                  </p>
                  {isCompatible && recommendedProduct && (
                    <div className="bg-slate-700/50 rounded-lg p-4 border border-primary/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-white">Recommended for You:</span>
                      </div>
                      <p className="text-primary text-lg font-bold">{recommendedProduct}</p>
                      <Button className="mt-3 bg-primary hover:bg-primary/90">
                        View Product <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            ✓ Compatible with 98% of cars manufactured after 2016 • ✓ Instant verification • ✓ Free compatibility support
          </p>
        </div>
      </div>
    </section>
  );
}

// Block 2: Real-Time Installation Simulator
export function InstallationSimulator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const steps = [
    { title: 'Plug into USB Port', time: '5s', icon: '🔌', description: 'Simply connect the adapter to your car\'s USB port' },
    { title: 'Wait for Pairing', time: '10s', icon: '📡', description: 'Adapter automatically enters pairing mode' },
    { title: 'Connect Your Phone', time: '10s', icon: '📱', description: 'Select "CarPlay Wireless" in your phone\'s WiFi settings' },
    { title: 'Done! Enjoy Wireless', time: '5s', icon: '✅', description: 'CarPlay launches automatically - you\'re ready to drive!' }
  ];

  useEffect(() => {
    if (isPlaying && currentStep < steps.length) {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            if (currentStep < steps.length - 1) {
              setCurrentStep(currentStep + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return 100;
            }
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(timer);
    }
  }, [isPlaying, currentStep, progress]);

  const startSimulation = () => {
    setCurrentStep(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 border border-green-200 rounded-full px-4 py-2 mb-4">
            <Clock className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">30-Second Setup</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Installation Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Ridiculously Easy</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Watch how simple it is. No tools, no technical knowledge required. Just plug and play.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-200">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Visual Simulator */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl flex items-center justify-center overflow-hidden relative">
                  <div className="text-8xl animate-pulse">{steps[currentStep].icon}</div>
                  {isPlaying && (
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-700">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-100"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
                
                <div className="mt-4 text-center">
                  <Button
                    onClick={startSimulation}
                    disabled={isPlaying}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    {isPlaying ? 'Installing...' : 'Watch Installation'}
                  </Button>
                </div>
              </div>

              {/* Steps List */}
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      index === currentStep
                        ? 'bg-primary/10 border-primary scale-105'
                        : index < currentStep
                        ? 'bg-green-50 border-green-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        index < currentStep ? 'bg-green-500' : index === currentStep ? 'bg-primary' : 'bg-slate-300'
                      }`}>
                        {index < currentStep ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <span className="text-white font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-bold text-slate-900">{step.title}</h4>
                          <span className="text-sm font-medium text-slate-500">{step.time}</span>
                        </div>
                        <p className="text-sm text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">30s</div>
                  <div className="text-sm text-slate-600">Total Setup Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-1">0</div>
                  <div className="text-sm text-slate-600">Tools Required</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                  <div className="text-sm text-slate-600">Plug & Play</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Block 3: Money-Back Guarantee Calculator
export function GuaranteeCalculator() {
  const [daysUsed, setDaysUsed] = useState(15);
  const [savingsPerMonth] = useState(12); // vs cable wear and tear
  const totalSavings = (savingsPerMonth * 12).toFixed(0);
  const guaranteeDaysLeft = 30 - daysUsed;

  return (
    <section className="py-24 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-600 text-white rounded-full px-4 py-2 mb-4">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Risk-Free Guarantee</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Try It <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">100% Risk-Free</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Not satisfied? Get a full refund within 30 days. No questions asked. Plus, see how much you'll save.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Guarantee Progress */}
          <Card className="p-8 bg-white border-2 border-green-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Your 30-Day Protection</h3>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Days Used</span>
                <span className="font-bold text-slate-900">{daysUsed} / 30</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={daysUsed}
                onChange={(e) => setDaysUsed(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
            </div>

            <div className={`p-6 rounded-xl ${
              guaranteeDaysLeft > 0 ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
            }`}>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  {guaranteeDaysLeft > 0 ? (
                    <span className="text-green-600">{guaranteeDaysLeft} Days Left</span>
                  ) : (
                    <span className="text-red-600">Expired</span>
                  )}
                </div>
                <p className="text-slate-600 mb-4">
                  {guaranteeDaysLeft > 0 
                    ? 'You can still return for a full refund'
                    : 'Guarantee period has ended'
                  }
                </p>
                {guaranteeDaysLeft > 0 && (
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    Request Refund
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>No questions asked</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Free return shipping</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Full refund within 3-5 business days</span>
              </div>
            </div>
          </Card>

          {/* ROI Calculator */}
          <Card className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-2 border-primary/50">
            <h3 className="text-2xl font-bold mb-6">Your Annual Savings</h3>
            
            <div className="space-y-6">
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-300">Cable Replacement Cost</span>
                  <span className="text-2xl font-bold">${(savingsPerMonth * 12).toFixed(0)}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-full animate-pulse" />
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <span className="text-lg font-semibold">Total 1-Year Benefit</span>
                </div>
                <div className="text-5xl font-bold text-green-400 mb-2">${totalSavings}</div>
                <p className="text-slate-300 text-sm">
                  No more broken cables, no more fumbling with wires while driving
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">$0</div>
                  <div className="text-xs text-slate-400">Maintenance Cost</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-secondary mb-1">∞</div>
                  <div className="text-xs text-slate-400">Convenience Value</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Block 4: Expert Comparison Tool
export function ExpertComparisonTool() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['pro', 'netflix']);

  const products = {
    pro: {
      name: 'Pro Wireless Adapter',
      price: 119.99,
      rating: 4.8,
      speed: '5GHz',
      latency: '<50ms',
      features: ['Multi-device', 'Auto-connect', 'Firmware updates'],
      bestFor: 'Daily commuters'
    },
    netflix: {
      name: 'Netflix Streaming Adapter',
      price: 129.99,
      rating: 4.9,
      speed: '5.8GHz',
      latency: '<30ms',
      features: ['Netflix built-in', 'YouTube', 'Voice control'],
      bestFor: 'Entertainment lovers'
    },
    compact: {
      name: 'Ultra-Compact Dongle',
      price: 54.99,
      rating: 4.6,
      speed: '2.4GHz',
      latency: '<100ms',
      features: ['Ultra-mini', 'Budget-friendly', 'Basic features'],
      bestFor: 'Budget-conscious buyers'
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-4">
            <Scale className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Expert Analysis</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Perfect Match</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Compare features side-by-side. Our experts have tested them all.
          </p>
        </div>

        <Card className="max-w-6xl mx-auto p-8 bg-white">
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(products).map(([key, product]) => (
              <div
                key={key}
                className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedProducts.includes(key)
                    ? 'border-primary bg-primary/5 scale-105'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => {
                  if (selectedProducts.includes(key)) {
                    setSelectedProducts(selectedProducts.filter(p => p !== key));
                  } else if (selectedProducts.length < 3) {
                    setSelectedProducts([...selectedProducts, key]);
                  }
                }}
              >
                <div className="text-center mb-4">
                  <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                  <div className="text-3xl font-bold text-primary mb-2">${product.price}</div>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{product.rating}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Speed:</span>
                    <span className="font-semibold">{product.speed}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Latency:</span>
                    <span className="font-semibold">{product.latency}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="text-sm text-slate-600 mb-2">Best for:</div>
                  <div className="font-semibold text-primary">{product.bestFor}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-600 mb-4">
              Selected {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} to compare
            </p>
            <Button className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg">
              <Zap className="w-5 h-5 mr-2" />
              Get Expert Recommendation
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

// Block 5: Live Customer Success Stories
export function LiveSuccessStories() {
  const [filterCar, setFilterCar] = useState('All');
  
  const testimonials = [
    {
      name: 'Michael Chen',
      car: 'Tesla Model 3',
      state: 'California',
      rating: 5,
      image: '👨‍💼',
      text: 'Game changer! No more fumbling with cables while driving. Setup took literally 30 seconds.',
      verified: true,
      date: '2 days ago'
    },
    {
      name: 'Sarah Johnson',
      car: 'Honda Accord',
      state: 'Texas',
      rating: 5,
      image: '👩‍🦰',
      text: 'I was skeptical at first, but this adapter works flawlessly. My morning commute is so much better now.',
      verified: true,
      date: '1 week ago'
    },
    {
      name: 'David Martinez',
      car: 'Ford F-150',
      state: 'Florida',
      rating: 4,
      image: '👨‍🔧',
      text: 'Solid product. Works great with my truck. Customer service was excellent when I had questions.',
      verified: true,
      date: '3 days ago'
    }
  ];

  const cars = ['All', 'Tesla Model 3', 'Honda Accord', 'Ford F-150'];

  const filteredTestimonials = filterCar === 'All' 
    ? testimonials 
    : testimonials.filter(t => t.car === filterCar);

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-100 border border-purple-200 rounded-full px-4 py-2 mb-4">
            <Users className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Real Customer Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">50,000+ Happy Drivers</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            Real stories from real customers. 100% verified purchases.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {cars.map(car => (
              <button
                key={car}
                onClick={() => setFilterCar(car)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filterCar === car
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {car}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mb-12">
          {filteredTestimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-6 bg-white hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    {testimonial.verified && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <div className="text-sm text-slate-600">{testimonial.car}</div>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-slate-700 mb-4 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{testimonial.state}</span>
                </div>
                <span>{testimonial.date}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Card className="inline-block p-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">2,847</div>
                <div className="text-purple-100">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">4.8★</div>
                <div className="text-purple-100">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">98%</div>
                <div className="text-purple-100">Would Recommend</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
