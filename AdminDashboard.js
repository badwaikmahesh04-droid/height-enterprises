import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, Settings, LogOut, Plus, Edit, Trash2, 
  X, Save, Home, Mail, Instagram, Facebook, Twitter, 
  ShoppingCart, ExternalLink 
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin');
    }
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const [productsRes, settingsRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/products`),
        axios.get(`${BACKEND_URL}/api/settings`)
      ]);
      setProducts(productsRes.data);
      setSettings(settingsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    toast.success('Logged out successfully');
    navigate('/admin');
  };

  const handleSaveProduct = async (productData) => {
    try {
      const token = localStorage.getItem('admin_token');
      if (editingProduct) {
        await axios.put(
          `${BACKEND_URL}/api/products/${editingProduct.id}`,
          productData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success('Product updated successfully');
      } else {
        await axios.post(
          `${BACKEND_URL}/api/products`,
          productData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success('Product added successfully');
      }
      setShowProductModal(false);
      setEditingProduct(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to save product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const token = localStorage.getItem('admin_token');
      await axios.delete(`${BACKEND_URL}/api/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Product deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleSaveSettings = async (updatedSettings) => {
    try {
      const token = localStorage.getItem('admin_token');
      await axios.put(`${BACKEND_URL}/api/settings`, updatedSettings, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Settings updated successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to update settings');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#2C4A3B]/20 border-t-[#2C4A3B] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F0E7] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2C4A3B] text-white p-6 fixed h-full overflow-y-auto" data-testid="admin-sidebar">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <p className="text-white/70 text-sm mt-1">Height Enterprises</p>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('products')}
            data-testid="products-tab"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'products' ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            <Package className="w-5 h-5" />
            Products
          </button>
          <button
            onClick={() => setActiveTab('home')}
            data-testid="home-settings-tab"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'home' ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            <Home className="w-5 h-5" />
            Home Content
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            data-testid="contact-settings-tab"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'contact' ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            <Mail className="w-5 h-5" />
            Contact Info
          </button>
          <button
            onClick={() => setActiveTab('social')}
            data-testid="social-settings-tab"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'social' ? 'bg-white/10' : 'hover:bg-white/5'
            }`}
          >
            <Instagram className="w-5 h-5" />
            Social Links
          </button>
        </nav>

        <button
          onClick={handleLogout}
          data-testid="logout-button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors mt-8"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        {activeTab === 'products' && (
          <ProductsTab
            products={products}
            onAdd={() => {
              setEditingProduct(null);
              setShowProductModal(true);
            }}
            onEdit={(product) => {
              setEditingProduct(product);
              setShowProductModal(true);
            }}
            onDelete={handleDeleteProduct}
          />
        )}

        {activeTab === 'home' && settings && (
          <HomeSettingsTab settings={settings.home_content} onSave={handleSaveSettings} />
        )}

        {activeTab === 'contact' && settings && (
          <ContactSettingsTab settings={settings.contact_info} onSave={handleSaveSettings} />
        )}

        {activeTab === 'social' && settings && (
          <SocialSettingsTab settings={settings.social_links} onSave={handleSaveSettings} />
        )}
      </main>

      {/* Product Modal */}
      {showProductModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => {
            setShowProductModal(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
};

// Products Tab Component
const ProductsTab = ({ products, onAdd, onEdit, onDelete }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#2C4A3B]" data-testid="products-management-title">Products Management</h1>
          <p className="text-[#5A5A5A] mt-1">Manage your product catalog</p>
        </div>
        <button
          onClick={onAdd}
          data-testid="add-product-button"
          className="flex items-center gap-2 px-6 py-3 bg-[#2C4A3B] text-white rounded-lg hover:bg-[#1e3329] transition-colors shadow-md"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden" data-testid={`product-item-${product.id}`}>
            <img
              src={product.images[0]?.url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc'}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-[#2C4A3B] mb-1">{product.name}</h3>
              <p className="text-[#5A5A5A] text-sm mb-2">{product.category}</p>
              <p className="text-2xl font-bold text-[#2C4A3B] mb-4">₹{product.price.toLocaleString()}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(product)}
                  data-testid={`edit-product-${product.id}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#C86B4E] text-white rounded-lg hover:bg-[#b35e42] transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  data-testid={`delete-product-${product.id}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-20 bg-white rounded-lg">
          <Package className="w-16 h-16 mx-auto mb-4 text-[#5A5A5A]" />
          <h3 className="text-xl font-semibold text-[#2C4A3B] mb-2">No products yet</h3>
          <p className="text-[#5A5A5A]">Start by adding your first product</p>
        </div>
      )}
    </div>
  );
};

// Product Modal Component
const ProductModal = ({ product, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || 'furniture',
    description: product?.description || '',
    price: product?.price || '',
    availability: product?.availability || 'in_stock',
    images: product?.images || [{ url: '', alt: '' }],
    specifications: product?.specifications || [{ key: '', value: '' }]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      price: parseFloat(formData.price),
      images: formData.images.filter(img => img.url),
      specifications: formData.specifications.filter(spec => spec.key && spec.value)
    });
  };

  const addImage = () => {
    setFormData({
      ...formData,
      images: [...formData.images, { url: '', alt: '' }]
    });
  };

  const updateImage = (index, field, value) => {
    const newImages = [...formData.images];
    newImages[index][field] = value;
    setFormData({ ...formData, images: newImages });
  };

  const removeImage = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index)
    });
  };

  const addSpec = () => {
    setFormData({
      ...formData,
      specifications: [...formData.specifications, { key: '', value: '' }]
    });
  };

  const updateSpec = (index, field, value) => {
    const newSpecs = [...formData.specifications];
    newSpecs[index][field] = value;
    setFormData({ ...formData, specifications: newSpecs });
  };

  const removeSpec = (index) => {
    setFormData({
      ...formData,
      specifications: formData.specifications.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" data-testid="product-modal">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#2C4A3B]">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="text-[#5A5A5A] hover:text-[#2C4A3B]">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Product Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="product-name-input"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                data-testid="product-category-select"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
              >
                <option value="furniture">Furniture</option>
                <option value="kitchens">Kitchens</option>
                <option value="hardware">Hardware</option>
                <option value="cloth">Cloth</option>
                <option value="general">General</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Price (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                data-testid="product-price-input"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Availability</label>
              <select
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                data-testid="product-availability-select"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
              >
                <option value="in_stock">In Stock</option>
                <option value="limited">Limited</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              data-testid="product-description-input"
              rows="4"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-[#2C4A3B]">Product Images</label>
              <button
                type="button"
                onClick={addImage}
                data-testid="add-image-button"
                className="text-sm text-[#C86B4E] hover:text-[#b35e42]"
              >
                + Add Image
              </button>
            </div>
            <div className="space-y-3">
              {formData.images.map((image, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="url"
                    value={image.url}
                    onChange={(e) => updateImage(index, 'url', e.target.value)}
                    placeholder="Image URL"
                    data-testid={`image-url-${index}`}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                  />
                  <input
                    type="text"
                    value={image.alt}
                    onChange={(e) => updateImage(index, 'alt', e.target.value)}
                    placeholder="Alt text"
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-[#2C4A3B]">Specifications</label>
              <button
                type="button"
                onClick={addSpec}
                data-testid="add-specification-button"
                className="text-sm text-[#C86B4E] hover:text-[#b35e42]"
              >
                + Add Specification
              </button>
            </div>
            <div className="space-y-3">
              {formData.specifications.map((spec, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => updateSpec(index, 'key', e.target.value)}
                    placeholder="Key (e.g., Material)"
                    data-testid={`spec-key-${index}`}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => updateSpec(index, 'value', e.target.value)}
                    placeholder="Value (e.g., Solid Wood)"
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpec(index)}
                    className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              data-testid="save-product-button"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#2C4A3B] text-white rounded-lg hover:bg-[#1e3329] transition-colors"
            >
              <Save className="w-5 h-5" />
              Save Product
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-200 text-[#5A5A5A] rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Home Settings Tab
const HomeSettingsTab = ({ settings, onSave }) => {
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ home_content: formData });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2C4A3B] mb-8" data-testid="home-settings-title">Home Content Settings</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-3xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Hero Title</label>
          <input
            type="text"
            value={formData.hero_title}
            onChange={(e) => setFormData({ ...formData, hero_title: e.target.value })}
            data-testid="hero-title-input"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Hero Subtitle</label>
          <textarea
            value={formData.hero_subtitle}
            onChange={(e) => setFormData({ ...formData, hero_subtitle: e.target.value })}
            data-testid="hero-subtitle-input"
            rows="3"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">About Preview</label>
          <textarea
            value={formData.about_preview}
            onChange={(e) => setFormData({ ...formData, about_preview: e.target.value })}
            data-testid="about-preview-input"
            rows="3"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <button
          type="submit"
          data-testid="save-home-settings-button"
          className="flex items-center gap-2 px-6 py-3 bg-[#2C4A3B] text-white rounded-lg hover:bg-[#1e3329] transition-colors"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </form>
    </div>
  );
};

// Contact Settings Tab
const ContactSettingsTab = ({ settings, onSave }) => {
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ contact_info: formData });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2C4A3B] mb-8" data-testid="contact-settings-title">Contact Information</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-3xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            data-testid="contact-email-input"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">WhatsApp Number</label>
          <input
            type="text"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            data-testid="contact-whatsapp-input"
            placeholder="7972803708"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Address</label>
          <textarea
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            data-testid="contact-address-input"
            rows="3"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
          />
        </div>

        <button
          type="submit"
          data-testid="save-contact-settings-button"
          className="flex items-center gap-2 px-6 py-3 bg-[#2C4A3B] text-white rounded-lg hover:bg-[#1e3329] transition-colors"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </form>
    </div>
  );
};

// Social Settings Tab
const SocialSettingsTab = ({ settings, onSave }) => {
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ social_links: formData });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#2C4A3B] mb-8" data-testid="social-settings-title">Social Media & Marketplace Links</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-3xl space-y-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-[#2C4A3B]">Social Media</h3>
          
          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Instagram URL</label>
            <input
              type="url"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              data-testid="social-instagram-input"
              placeholder="https://instagram.com/yourprofile"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Facebook URL</label>
            <input
              type="url"
              value={formData.facebook}
              onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
              data-testid="social-facebook-input"
              placeholder="https://facebook.com/yourpage"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Twitter URL</label>
            <input
              type="url"
              value={formData.twitter}
              onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
              data-testid="social-twitter-input"
              placeholder="https://twitter.com/yourprofile"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t">
          <h3 className="font-semibold text-[#2C4A3B]">Marketplace Links</h3>
          
          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Flipkart URL</label>
            <input
              type="url"
              value={formData.flipkart}
              onChange={(e) => setFormData({ ...formData, flipkart: e.target.value })}
              data-testid="social-flipkart-input"
              placeholder="https://flipkart.com/your-store"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Amazon URL</label>
            <input
              type="url"
              value={formData.amazon}
              onChange={(e) => setFormData({ ...formData, amazon: e.target.value })}
              data-testid="social-amazon-input"
              placeholder="https://amazon.in/your-store"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Meesho URL</label>
            <input
              type="url"
              value={formData.meesho}
              onChange={(e) => setFormData({ ...formData, meesho: e.target.value })}
              data-testid="social-meesho-input"
              placeholder="https://meesho.com/your-store"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C4A3B] mb-2">Myntra URL</label>
            <input
              type="url"
              value={formData.myntra}
              onChange={(e) => setFormData({ ...formData, myntra: e.target.value })}
              data-testid="social-myntra-input"
              placeholder="https://myntra.com/your-store"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-[#2C4A3B] focus:ring-2 focus:ring-[#2C4A3B]/20 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          data-testid="save-social-settings-button"
          className="flex items-center gap-2 px-6 py-3 bg-[#2C4A3B] text-white rounded-lg hover:bg-[#1e3329] transition-colors"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default AdminDashboard;
