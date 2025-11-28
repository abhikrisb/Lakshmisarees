import { useEffect, useState } from 'react';
import { supabase, Category, Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';

type CategoriesPageProps = {
  searchQuery: string;
};

export default function CategoriesPage({ searchQuery }: CategoriesPageProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [fabricFilter, setFabricFilter] = useState<string>('all');
  const [colourFilter, setColourFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, priceRange, fabricFilter, colourFilter, searchQuery]);

  const loadCategories = async () => {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .order('display_order');
    if (data) setCategories(data);
  };

  const loadProducts = async () => {
    const { data } = await supabase.from('products').select('*');
    if (data) setProducts(data);
  };

  const filterProducts = () => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category_id === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.colour.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.fabric.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priceRange !== 'all') {
      if (priceRange === 'under5000') {
        filtered = filtered.filter((p) => p.price < 5000);
      } else if (priceRange === '5000-10000') {
        filtered = filtered.filter((p) => p.price >= 5000 && p.price <= 10000);
      } else if (priceRange === 'above10000') {
        filtered = filtered.filter((p) => p.price > 10000);
      }
    }

    if (fabricFilter !== 'all') {
      filtered = filtered.filter((p) => p.fabric.toLowerCase() === fabricFilter.toLowerCase());
    }

    if (colourFilter !== 'all') {
      filtered = filtered.filter((p) => p.colour.toLowerCase().includes(colourFilter.toLowerCase()));
    }

    setFilteredProducts(filtered);
  };

  const fabrics = Array.from(new Set(products.map((p) => p.fabric)));
  const colours = Array.from(new Set(products.map((p) => p.colour)));

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-amber-700 font-semibold text-sm uppercase tracking-wider mb-2">
            Discover Elegance
          </p>
          <h1 className="text-5xl sm:text-6xl font-serif text-red-900 mb-4 font-bold">
            Our Collection
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse through our curated selection of premium sarees and ethnic wear
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-red-900 to-amber-700 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-amber-400 hover:shadow-md'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-red-900 to-amber-700 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-amber-400 hover:shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-900 to-red-800 text-white rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105 font-semibold"
          >
            <Filter className="h-5 w-5" />
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
        </div>

        {showFilters && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-10 border border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Price Range
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent bg-white font-medium"
                >
                  <option value="all">All Prices</option>
                  <option value="under5000">Under ₹5,000</option>
                  <option value="5000-10000">₹5,000 - ₹10,000</option>
                  <option value="above10000">Above ₹10,000</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Fabric Type
                </label>
                <select
                  value={fabricFilter}
                  onChange={(e) => setFabricFilter(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent bg-white font-medium"
                >
                  <option value="all">All Fabrics</option>
                  {fabrics.map((fabric) => (
                    <option key={fabric} value={fabric}>
                      {fabric}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Colour
                </label>
                <select
                  value={colourFilter}
                  onChange={(e) => setColourFilter(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent bg-white font-medium"
                >
                  <option value="all">All Colours</option>
                  {colours.map((colour) => (
                    <option key={colour} value={colour}>
                      {colour}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-xl text-gray-600 font-semibold">No products found matching your criteria.</p>
            <p className="text-gray-500 mt-2">Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <div>
            <p className="text-sm text-gray-600 font-semibold mb-6">
              Showing <span className="text-red-900 font-bold">{filteredProducts.length}</span> products
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
