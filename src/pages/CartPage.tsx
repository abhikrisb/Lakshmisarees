import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';

type CartPageProps = {
  onNavigate: (page: string) => void;
};

export default function CartPage({ onNavigate }: CartPageProps) {
  const { cart, removeFromCart, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSendDetails = async () => {
    if (!customerName || !customerPhone) {
      alert('Please fill all customer details');
      return;
    }

    setSubmitting(true);

    try {
      for (const item of cart) {
        await supabase.from('cart_items').insert({
          product_id: item.id,
          product_name: item.name,
          product_colour: item.colour,
          product_fabric: item.fabric,
          product_price: item.price,
          customer_name: customerName,
          customer_phone: customerPhone,
          status: 'view_only', // since no checkout
        });
      }

      alert('Details sent successfully! We will contact you soon.');
      clearCart();
      setCustomerName('');
      setCustomerPhone('');
      setShowForm(false);
      onNavigate('home');
    } catch (error) {
      alert('Error sending details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-12 w-12 text-amber-700" />
          </div>
          <h2 className="text-3xl font-serif text-gray-900 mb-3 font-bold">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Explore our beautiful collection and add your favourites.</p>
          <button
            onClick={() => onNavigate('categories')}
            className="bg-gradient-to-r from-red-900 to-red-800 text-white px-8 py-3 rounded-lg hover:from-red-800 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <h1 className="text-5xl font-serif text-red-900 mb-2 font-bold">Shopping Cart</h1>
          <p className="text-gray-600">
            <span className="font-semibold text-red-900">{cart.length}</span> item{cart.length !== 1 ? 's' : ''} added
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex items-center gap-4 p-6 border-b last:border-b-0 hover:bg-amber-50 transition-colors"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg overflow-hidden flex-shrink-0 border border-amber-200">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-8 w-8 text-amber-600" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Fabric:</span> {item.fabric}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Colour:</span> {item.colour}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-2xl font-bold bg-gradient-to-r from-red-900 to-amber-700 bg-clip-text text-transparent">
                      ₹{item.price.toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition-all mt-2"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-red-900 to-red-800 rounded-xl shadow-lg p-8 text-white sticky top-4">
              <h3 className="text-lg font-bold mb-6">Summary</h3>

              <div className="space-y-3 mb-6 pb-6 border-b border-red-700">
                <div className="flex justify-between text-sm">
                  <span className="text-red-100">Items</span>
                  <span className="font-semibold">{cart.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-red-100">Total Value</span>
                  <span className="font-semibold">₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 rounded-lg font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Send Details
              </button>
            </div>
          </div>
        </div>

        {/* USER DETAILS FORM */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="mb-8">
              <h2 className="text-3xl font-serif text-red-900 mb-2 font-bold">Customer Contact</h2>
              <p className="text-gray-600">Dear Customer the details are asked respectively for us to call and ship the order.Hence make sure the details are right. Thankyou!! Happy Shopping!!!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-colors"
              >
                Back
              </button>

              <button
                onClick={handleSendDetails}
                disabled={submitting}
                className="flex-1 bg-gradient-to-r from-red-900 to-red-800 text-white py-3 rounded-lg font-bold hover:from-red-800 hover:to-red-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
              >
                {submitting ? 'Sending...' : 'Submit Details'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
