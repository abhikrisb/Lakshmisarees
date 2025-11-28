import { Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';

type FooterProps = {
  onNavigate: (page: string) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-red-600 rounded-full flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-amber-400">Lakshmi Sarees</h3>
            </div>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Celebrating the timeless beauty of traditional sarees with premium craftsmanship. Every piece is a testament to heritage and elegance.
            </p>
            <p className="text-xs text-gray-500 font-semibold">Since 1995</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">Shop</h4>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('home')}
                className="block text-gray-400 hover:text-amber-300 transition-colors text-sm font-medium"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('categories')}
                className="block text-gray-400 hover:text-amber-300 transition-colors text-sm font-medium"
              >
                Collections
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="block text-gray-400 hover:text-amber-300 transition-colors text-sm font-medium"
              >
                About Us
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="block text-gray-400 hover:text-amber-300 transition-colors text-sm font-medium"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">Why Choose Us</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex items-center space-x-2">
                <span className="text-amber-400">✓</span>
                <span>Premium Quality</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="text-amber-400">✓</span>
                <span>Authentic Designs</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="text-amber-400">✓</span>
                <span>Best Prices</span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="text-amber-400">✓</span>
                <span>Fast Service</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-400">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="tel:+919876543210"
                className="flex items-center space-x-3 text-gray-400 hover:text-amber-300 transition-colors group"
              >
                <div className="p-2 bg-red-900/30 rounded-lg group-hover:bg-amber-600/30">
                  <Phone className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Call Us</p>
                  <p className="text-sm font-semibold">+91 9962636916</p>
                </div>
              </a>
              <a
                href="mailto:info@lakshmisarees.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-amber-300 transition-colors group"
              >
                <div className="p-2 bg-red-900/30 rounded-lg group-hover:bg-amber-600/30">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm font-semibold">lakshmissarees25@gmail.com</p>
                </div>
              </a>
              <div className="flex items-center space-x-3 text-gray-400">
                <div className="p-2 bg-red-900/30 rounded-lg">
                  <MapPin className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Visit Us</p>
                  <p className="text-sm font-semibold">No. 19/7C, 8th Street, (Near Sidney Hospital), Nanganallur, Chennai - 61.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 sm:mb-0 flex items-center space-x-1">
              <span>© 2024 Lakshmi Sarees. All rights reserved.</span>
            </p>
            <div className="flex items-center space-x-6">
              <button
                onClick={() => onNavigate('admin')}
                className="text-gray-600 hover:text-amber-400 text-xs transition-colors font-semibold"
              >
                Admin Portal
              </button>
              <p className="text-gray-600 text-xs flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="h-3 w-3 text-red-500 fill-red-500" />
                <span>in Chennai</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
