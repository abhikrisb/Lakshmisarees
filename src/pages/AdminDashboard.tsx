import { useState, useEffect } from 'react';
import { supabase, Category, Product, CartItem } from '../lib/supabase';
import {
  Plus,
  Edit2,
  Trash2,
  Package,
  ShoppingCart,
  FolderOpen,
  LogOut,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { logoutAdmin } from '../lib/auth';
import CSVUploader from '../components/CSVUploader';

type AdminDashboardProps = {
  onLogout: () => void;
};

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'orders'>('orders');
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    colour: '',
    fabric: '',
    description: '',
    image_url: '',
    category_id: '',
    is_new_arrival: false,
    is_best_seller: false,
    special_offer: '',
  });

  const [categoryForm, setCategoryForm] = useState({
    name: '',
    display_order: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: cats } = await supabase.from('categories').select('*').order('display_order');
    const { data: prods } = await supabase.from('products').select('*');
    const { data: items } = await supabase
      .from('cart_items')
      .select('*, products(*)')
      .order('created_at', { ascending: false });

    if (cats) setCategories(cats);
    if (prods) setProducts(prods);
    if (items) setCartItems(items);
  };

  const handleLogout = () => {
    logoutAdmin();
    onLogout();
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      ...productForm,
      price: parseFloat(productForm.price),
      special_offer: productForm.special_offer || null,
    };

    if (editingProduct) {
      await supabase.from('products').update(data).eq('id', editingProduct.id);
    } else {
      await supabase.from('products').insert(data);
    }

    resetProductForm();
    loadData();
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name: categoryForm.name,
      display_order: parseInt(categoryForm.display_order),
    };

    if (editingCategory) {
      await supabase.from('categories').update(data).eq('id', editingCategory.id);
    } else {
      await supabase.from('categories').insert(data);
    }

    resetCategoryForm();
    loadData();
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      price: '',
      colour: '',
      fabric: '',
      description: '',
      image_url: '',
      category_id: '',
      is_new_arrival: false,
      is_best_seller: false,
      special_offer: '',
    });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const resetCategoryForm = () => {
    setCategoryForm({ name: '', display_order: '' });
    setEditingCategory(null);
    setShowCategoryForm(false);
  };

  const deleteProduct = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await supabase.from('products').delete().eq('id', id);
      loadData();
    }
  };

  const deleteCategory = async (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      await supabase.from('categories').delete().eq('id', id);
      loadData();
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from('cart_items').update({ status }).eq('id', id);
    loadData();
  };

  const editProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      colour: product.colour,
      fabric: product.fabric,
      description: product.description,
      image_url: product.image_url,
      category_id: product.category_id,
      is_new_arrival: product.is_new_arrival,
      is_best_seller: product.is_best_seller,
      special_offer: product.special_offer || '',
    });
    setShowProductForm(true);
  };

  const editCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      display_order: category.display_order.toString(),
    });
    setShowCategoryForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-red-900 to-amber-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-serif">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-red-900 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Orders</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-red-900 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Package className="h-5 w-5" />
            <span>Products</span>
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'categories'
                ? 'bg-red-900 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FolderOpen className="h-5 w-5" />
            <span>Categories</span>
          </button>
        </div>

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Customer Orders</h2>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.products?.name}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                        <p>
                          <span className="font-medium">Customer:</span> {item.customer_name}
                        </p>
                        <p>
                          <span className="font-medium">Phone:</span> {item.customer_phone}
                        </p>
                        <p className="sm:col-span-2">
                          <span className="font-medium">Address:</span> {item.customer_address}
                        </p>
                        <p>
                          <span className="font-medium">Price:</span> ₹{item.products?.price}
                        </p>
                        <p>
                          <span className="font-medium">Date:</span>{' '}
                          {new Date(item.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-2 ml-4">
                      {item.status === 'pending' ? (
                        <>
                          <span className="flex items-center space-x-1 text-amber-600 bg-amber-50 px-3 py-1 rounded-full text-sm">
                            <Clock className="h-4 w-4" />
                            <span>Pending</span>
                          </span>
                          <button
                            onClick={() => updateOrderStatus(item.id, 'ready_for_pickup')}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                          >
                            Mark Ready
                          </button>
                        </>
                      ) : (
                        <span className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm">
                          <CheckCircle className="h-4 w-4" />
                          <span>Ready</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {cartItems.length === 0 && (
                <p className="text-center text-gray-500 py-8">No orders yet</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Products</h2>
              <button
                onClick={() => setShowProductForm(true)}
                className="flex items-center space-x-2 bg-red-900 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>Add Product</span>
              </button>
            </div>

            <CSVUploader onUploadComplete={loadData} categories={categories} />

            {showProductForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                    <input
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Colour</label>
                    <input
                      type="text"
                      value={productForm.colour}
                      onChange={(e) => setProductForm({ ...productForm, colour: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Fabric</label>
                    <input
                      type="text"
                      value={productForm.fabric}
                      onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={productForm.category_id}
                      onChange={(e) =>
                        setProductForm({ ...productForm, category_id: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image URL
                    </label>
                    <input
                      type="text"
                      value={productForm.image_url}
                      onChange={(e) =>
                        setProductForm({ ...productForm, image_url: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      placeholder="https://images.pexels.com/..."
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Offer
                    </label>
                    <input
                      type="text"
                      value={productForm.special_offer}
                      onChange={(e) =>
                        setProductForm({ ...productForm, special_offer: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      placeholder="e.g., 20% OFF"
                    />
                  </div>

                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={productForm.is_new_arrival}
                        onChange={(e) =>
                          setProductForm({ ...productForm, is_new_arrival: e.target.checked })
                        }
                        className="w-4 h-4 text-red-900 rounded focus:ring-red-900"
                      />
                      <span className="text-sm font-medium text-gray-700">New Arrival</span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={productForm.is_best_seller}
                        onChange={(e) =>
                          setProductForm({ ...productForm, is_best_seller: e.target.checked })
                        }
                        className="w-4 h-4 text-red-900 rounded focus:ring-red-900"
                      />
                      <span className="text-sm font-medium text-gray-700">Best Seller</span>
                    </label>
                  </div>

                  <div className="md:col-span-2 flex space-x-4">
                    <button
                      type="submit"
                      className="bg-red-900 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition-colors"
                    >
                      {editingProduct ? 'Update' : 'Add'} Product
                    </button>
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-3 overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    ₹{product.price} • {product.fabric}
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => editProduct(product)}
                      className="flex-1 flex items-center justify-center space-x-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Edit2 className="h-4 w-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="flex-1 flex items-center justify-center space-x-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Categories</h2>
              <button
                onClick={() => setShowCategoryForm(true)}
                className="flex items-center space-x-2 bg-red-900 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>Add Category</span>
              </button>
            </div>

            {showCategoryForm && (
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
                </h3>
                <form onSubmit={handleCategorySubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={categoryForm.name}
                      onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={categoryForm.display_order}
                      onChange={(e) =>
                        setCategoryForm({ ...categoryForm, display_order: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-900"
                      required
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="bg-red-900 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition-colors"
                    >
                      {editingCategory ? 'Update' : 'Add'} Category
                    </button>
                    <button
                      type="button"
                      onClick={resetCategoryForm}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Display Order
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {categories.map((category) => (
                    <tr key={category.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {category.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {category.display_order}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => editCategory(category)}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          <Edit2 className="h-5 w-5 inline" />
                        </button>
                        <button
                          onClick={() => deleteCategory(category.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-5 w-5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
