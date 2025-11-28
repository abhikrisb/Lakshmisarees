import { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, Gift, ChevronRight } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

type HomePageProps = {
  onNavigate: (page: string) => void;
};

export default function HomePage({ onNavigate }: HomePageProps) {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const { data: arrivals } = await supabase
      .from('products')
      .select('*')
      .eq('is_new_arrival', true)
      .limit(4);

    const { data: sellers } = await supabase
      .from('products')
      .select('*')
      .eq('is_best_seller', true)
      .limit(4);

    if (arrivals) setNewArrivals(arrivals);
    if (sellers) setBestSellers(sellers);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white">
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/95 via-amber-800/90 to-red-900/95"></div>
        <div className="absolute inset-0 bg-[url('https://legitimate-olive-uh03kltosj-8ue2dekf1k.edgeone.dev/WhatsApp%20Image%202025-11-28%20at%2014.12.05_66c50308.jpg')] bg-cover bg-center opacity-20"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-6 inline-block">
            <span className="bg-amber-300/20 border border-amber-300 text-amber-100 px-4 py-2 rounded-full text-sm font-semibold">
              The Cool Cotton Hub
            </span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-white mb-6 font-bold drop-shadow-lg leading-tight">
            Lakshmi's Sarees
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-amber-100 mb-4 font-light">
            Where Tradition Meets Elegance
          </p>
          <p className="text-lg text-amber-200 mb-10 max-w-2xl mx-auto">
            Discover exquisite handpicked sarees crafted by master weavers. Every piece tells a story of heritage and luxury.
          </p>
          <button
            onClick={() => onNavigate('categories')}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105 flex items-center space-x-2 mx-auto group"
          >
            <span>Explore Collection</span>
            <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Sparkles className="h-8 w-8 text-amber-600" />
              <h2 className="text-3xl sm:text-4xl font-serif text-red-900">New Arrivals</h2>
            </div>
            <button
              onClick={() => onNavigate('categories')}
              className="text-red-900 hover:text-red-700 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {bestSellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-green-700" />
              <h2 className="text-3xl sm:text-4xl font-serif text-red-900">Best Sellers</h2>
            </div>
            <button
              onClick={() => onNavigate('categories')}
              className="text-red-900 hover:text-red-700 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-gradient-to-r from-red-900 to-amber-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-amber-50">
              <Gift className="h-12 w-12 mx-auto mb-4 text-amber-300" />
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-amber-100">Handpicked collection of finest sarees</p>
            </div>
            <div className="text-amber-50">
              <Sparkles className="h-12 w-12 mx-auto mb-4 text-amber-300" />
              <h3 className="text-xl font-semibold mb-2">Exclusive Designs</h3>
              <p className="text-amber-100">Unique patterns from master weavers</p>
            </div>
            <div className="text-amber-50">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-amber-300" />
              <h3 className="text-xl font-semibold mb-2">Trusted by Hundreads</h3>
              <p className="text-amber-100">Making celebrations memorable since decades</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
