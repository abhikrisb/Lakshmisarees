import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { Product, supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

type ProductDetailModalProps = {
  product: Product;
  onClose: () => void;
};

type ProductImage = {
  id: string;
  image_url: string;
  display_order: number;
};

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProductImages();
  }, [product.id]);

  const loadProductImages = async () => {
    const { data } = await supabase
      .from('product_images')
      .select('*')
      .eq('product_id', product.id)
      .order('display_order', { ascending: true });

    if (data && data.length > 0) {
      setImages(data);
    } else if (product.image_url) {
      setImages([{ id: 'main', image_url: product.image_url, display_order: 0 }]);
    }
    setLoading(false);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onClose();
  };

  const nextImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const currentImage = images[currentImageIndex]?.image_url;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b flex items-center justify-between p-6 z-10">
          <h2 className="text-2xl font-serif text-gray-900">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
          <div className="flex flex-col gap-4">
            {loading ? (
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-gray-400">Loading images...</div>
              </div>
            ) : currentImage ? (
              <>
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                  <img
                    src={currentImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full transition-all shadow-lg z-10"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full transition-all shadow-lg z-10"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img, idx) => (
                      <button
                        key={img.id}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex
                            ? 'border-red-900 shadow-md'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={img.image_url}
                          alt={`View ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-gray-400">No image available</div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-baseline gap-2 mb-4">
                <p className="text-4xl font-bold text-red-900">₹{product.price.toLocaleString()}</p>
                {product.special_offer && (
                  <span className="bg-red-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.special_offer}
                  </span>
                )}
              </div>

              <div className="space-y-3 text-gray-700">
                {product.fabric && (
                  <div>
                    <p className="font-medium text-gray-900">Fabric</p>
                    <p className="text-gray-600">{product.fabric}</p>
                  </div>
                )}
                {product.colour && (
                  <div>
                    <p className="font-medium text-gray-900">Colour</p>
                    <p className="text-gray-600">{product.colour}</p>
                  </div>
                )}
                {product.description && (
                  <div>
                    <p className="font-medium text-gray-900">Description</p>
                    <p className="text-gray-600 leading-relaxed">{product.description}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm font-medium text-gray-600 mb-4">Quantity</p>
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Minus className="h-4 w-4 text-gray-600" />
                </button>
                <span className="text-2xl font-semibold text-gray-900 w-8 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Plus className="h-4 w-4 text-gray-600" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-red-900 to-red-800 text-white py-3 rounded-lg font-semibold hover:from-red-800 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Add {quantity} to Cart
              </button>
            </div>

            {product.is_new_arrival && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-amber-900">New Arrival</p>
                <p className="text-xs text-amber-700 mt-1">Recently added to our collection</p>
              </div>
            )}

            {product.is_best_seller && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-green-900">Best Seller</p>
                <p className="text-xs text-green-700 mt-1">Highly popular with our customers</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
