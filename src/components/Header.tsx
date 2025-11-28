import { ShoppingCart, Phone, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

type HeaderProps = {
  onNavigate: (page: string) => void;
  currentPage: string;
  onSearchChange?: (query: string) => void;
};

export default function Header({ onNavigate, currentPage, onSearchChange }: HeaderProps) {
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-amber-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="mr-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-900 to-amber-700 rounded-full flex items-center justify-center">
                <span className="text-white font-serif font-bold text-lg">LS</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-red-900 via-amber-700 to-red-900 font-bold group-hover:opacity-80 transition-opacity">
                Lakshmi Sarees
              </h1>
              <p className="text-xs text-amber-700 font-medium">Premium Ethnic Wear</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {['Home', 'Categories', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  currentPage === item.toLowerCase()
                    ? 'text-white bg-gradient-to-r from-red-900 to-amber-700 shadow-md'
                    : 'text-gray-700 hover:bg-amber-50'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2.5 text-red-900 hover:bg-amber-100 rounded-full transition-all duration-200 group"
            >
              <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-red-900 to-red-700 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
            <a
              href="tel:+919876543210"
              className="hidden sm:flex p-2.5 text-red-900 hover:bg-amber-100 rounded-full transition-all duration-200 group"
            >
              <Phone className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 text-red-900 hover:bg-amber-100 rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-amber-50 rounded-lg mb-4 p-3 space-y-2">
            {['Home', 'Categories', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                className={`block w-full text-left px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  currentPage === item.toLowerCase()
                    ? 'text-white bg-gradient-to-r from-red-900 to-amber-700'
                    : 'text-gray-700 hover:bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        )}

        {currentPage === 'categories' && onSearchChange && (
          <div className="pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search sarees, blouses..."
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border-2 border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent bg-white"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
