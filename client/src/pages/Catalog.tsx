import { Footer, Navbar, ProductCard } from "@/components/StoreComponents";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { Filter, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  
  const categories = ["All", "Budget", "Mid-Range", "Premium"];
  
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 font-display">PRODUCT CATALOG</h1>
              <p className="text-muted-foreground">Browse our premium selection of wireless adapters.</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-card/50 border border-white/10 rounded-lg p-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeCategory === cat 
                        ? "bg-primary text-primary-foreground shadow-sm" 
                        : "text-muted-foreground hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <Button variant="outline" size="icon" className="border-white/10 text-muted-foreground hover:text-white">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
