import { useState } from 'react';
import { ShoppingCart, Tag } from 'lucide-react';
import { Product } from '../lib/supabase';
import ProductDetailModal from './ProductDetailModal';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <>
      <div
        onClick={() => setShowDetail(true)}
        className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-gray-100 hover:border-amber-300"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 to-rose-50 aspect-square">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-100">
              <Tag className="h-20 w-20" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute top-3 right-3 space-y-2">
            {product.special_offer && (
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform -rotate-3">
                {product.special_offer}
              </div>
            )}
          </div>

          <div className="absolute top-3 left-3">
            {product.is_new_arrival && (
              <div className="bg-gradient-to-r from-amber-400 to-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                New
              </div>
            )}
            {product.is_best_seller && !product.is_new_arrival && (
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                Best Seller
              </div>
            )}
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-900 transition-colors">
            {product.name}
          </h3>
          <div className="space-y-1.5 mb-4">
            <p className="text-xs text-gray-600">
              <span className="font-semibold text-gray-800">Fabric:</span> {product.fabric}
            </p>
            <p className="text-xs text-gray-600">
              <span className="font-semibold text-gray-800">Colour:</span> {product.colour}
            </p>
            {product.description && (
              <p className="text-xs text-gray-500 line-clamp-2 italic">{product.description}</p>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <p className="text-2xl font-bold bg-gradient-to-r from-red-900 to-amber-700 bg-clip-text text-transparent">
                ₹{product.price.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Inclusive of all taxes</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDetail(true);
              }}
              className="bg-gradient-to-r from-red-900 to-red-800 text-white px-4 py-2 rounded-lg hover:from-red-800 hover:to-red-700 transition-all duration-200 flex items-center space-x-1 shadow-md hover:shadow-lg transform group-hover:scale-105"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm font-semibold">View</span>
            </button>
          </div>
        </div>
      </div>

      {showDetail && (
        <ProductDetailModal product={product} onClose={() => setShowDetail(false)} />
      )}
    </>
  );
}
