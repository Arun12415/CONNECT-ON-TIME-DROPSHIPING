import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Truck, Shield, Clock, Star, ChevronRight, Heart, User, Package, LogIn, LogOut, Plus, Edit, Trash2, Download, Upload, Settings, BarChart3, Users, DollarSign, TrendingUp, Eye, Filter, RefreshCw, Link as LinkIcon, AlertCircle, Check } from 'lucide-react';

const ConnectOnTime = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState('home');
  const [adminView, setAdminView] = useState('dashboard');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importSource, setImportSource] = useState('');
  const [notification, setNotification] = useState(null);

  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: 'electronics',
    stock: '',
    image: '📦',
    rating: 4.5,
    reviews: 0,
    description: '',
    supplier: 'manual',
    supplierUrl: ''
  });

  const categories = [
    { id: 'all', name: 'All Products', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'fashion', name: 'Fashion', icon: '👕' },
    { id: 'home', name: 'Home & Living', icon: '🏠' },
    { id: 'sports', name: 'Sports & Outdoors', icon: '⚽' },
    { id: 'beauty', name: 'Beauty & Health', icon: '💄' }
  ];

  const [products, setProducts] = useState([
    { id: 1, name: 'Wireless Earbuds Pro', price: 89.99, category: 'electronics', image: '🎧', rating: 4.5, reviews: 234, stock: 45, description: 'Premium wireless earbuds with noise cancellation', supplier: 'manual' },
    { id: 2, name: 'Smart Watch Series 6', price: 299.99, category: 'electronics', image: '⌚', rating: 4.8, reviews: 567, stock: 23, description: 'Advanced fitness tracking smartwatch', supplier: 'manual' },
    { id: 3, name: 'Designer Backpack', price: 79.99, category: 'fashion', image: '🎒', rating: 4.6, reviews: 189, stock: 67, description: 'Stylish and durable backpack', supplier: 'manual' },
    { id: 4, name: 'Yoga Mat Premium', price: 49.99, category: 'sports', image: '🧘', rating: 4.7, reviews: 423, stock: 89, description: 'Eco-friendly yoga mat with carrying strap', supplier: 'manual' },
    { id: 5, name: 'LED Desk Lamp', price: 45.99, category: 'home', image: '💡', rating: 4.4, reviews: 156, stock: 34, description: 'Adjustable LED desk lamp with USB charging', supplier: 'manual' },
    { id: 6, name: 'Portable Blender', price: 39.99, category: 'home', image: '🥤', rating: 4.3, reviews: 298, stock: 56, description: 'Rechargeable portable blender for smoothies', supplier: 'manual' },
  ]);

  const [orders, setOrders] = useState([
    { id: 1, orderNumber: 'ORD-001', customer: 'John Doe', total: 179.98, status: 'shipped', date: '2024-02-15', items: 2 },
    { id: 2, orderNumber: 'ORD-002', customer: 'Jane Smith', total: 89.99, status: 'pending', date: '2024-02-17', items: 1 },
    { id: 3, orderNumber: 'ORD-003', customer: 'Bob Johnson', total: 149.98, status: 'delivered', date: '2024-02-16', items: 3 },
  ]);

  const importSources = [
    { id: 'amazon', name: 'Amazon', icon: '🛒', color: '#FF9900', description: 'Import products from Amazon marketplace' },
    { id: 'aliexpress', name: 'AliExpress', icon: '🏪', color: '#E62E04', description: 'Import from AliExpress suppliers' },
    { id: 'shopify', name: 'Shopify', icon: '🏬', color: '#96BF48', description: 'Connect your Shopify store' },
    { id: 'ebay', name: 'eBay', icon: '🛍️', color: '#E53238', description: 'Import from eBay listings' },
    { id: 'walmart', name: 'Walmart', icon: '🏪', color: '#0071CE', description: 'Walmart marketplace integration' },
    { id: 'etsy', name: 'Etsy', icon: '🎨', color: '#F56400', description: 'Handmade and vintage items from Etsy' },
    { id: 'csv', name: 'CSV Upload', icon: '📄', color: '#4CAF50', description: 'Bulk upload via CSV file' },
    { id: 'api', name: 'Custom API', icon: '🔌', color: '#9C27B0', description: 'Connect to any API endpoint' },
  ];

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Demo login - In production, verify against backend
    if (loginForm.email === 'admin@connectontime.com' && loginForm.password === 'admin123') {
      setIsAdmin(true);
      setShowLogin(false);
      setView('admin');
      showNotification('Welcome back, Admin!');
    } else {
      showNotification('Invalid credentials', 'error');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setView('home');
    showNotification('Logged out successfully');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const newProduct = {
      id: products.length + 1,
      ...productForm,
      price: parseFloat(productForm.price),
      stock: parseInt(productForm.stock),
      reviews: 0
    };
    setProducts([...products, newProduct]);
    setShowAddProduct(false);
    setProductForm({
      name: '', price: '', category: 'electronics', stock: '', image: '📦',
      rating: 4.5, reviews: 0, description: '', supplier: 'manual', supplierUrl: ''
    });
    showNotification('Product added successfully!');
  };

  const handleEditProduct = (e) => {
    e.preventDefault();
    setProducts(products.map(p => 
      p.id === editingProduct.id ? { ...editingProduct } : p
    ));
    setEditingProduct(null);
    showNotification('Product updated successfully!');
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
      showNotification('Product deleted successfully!');
    }
  };

  const handleImportProducts = (source) => {
    setImportSource(source);
    showNotification(`Connecting to ${source}...`, 'info');
    // Simulate import - In production, this would call your backend API
    setTimeout(() => {
      showNotification(`Successfully connected to ${source}!`);
      setShowImportModal(false);
    }, 2000);
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showNotification(`${product.name} added to cart!`);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Admin Stats
  const stats = {
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    totalOrders: orders.length,
    totalProducts: products.length,
    lowStock: products.filter(p => p.stock < 20).length,
  };

  return (
    <div style={{
      fontFamily: '"Space Grotesk", "Archivo", -apple-system, sans-serif',
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#ffffff'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Archivo:wght@400;600;700;900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 157, 0.3); }
          50% { box-shadow: 0 0 40px rgba(0, 255, 157, 0.6); }
        }

        .animate-slide-down {
          animation: slideDown 0.5s ease-out;
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.4s ease-out;
        }

        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 255, 157, 0.2);
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .gradient-text {
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .neon-border {
          border: 2px solid transparent;
          background: linear-gradient(#0a0a0a, #0a0a0a) padding-box,
                      linear-gradient(135deg, #00ff9d, #00b8ff) border-box;
        }

        .cyber-grid {
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        button {
          cursor: pointer;
          border: none;
          outline: none;
        }

        input:focus, select:focus, textarea:focus {
          outline: none;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #1a1a1a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #00ff9d, #00b8ff);
          border-radius: 5px;
        }
      `}</style>

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: notification.type === 'error' ? '#ef4444' : notification.type === 'info' ? '#3b82f6' : '#10b981',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          animation: 'slideDown 0.3s ease-out'
        }}>
          {notification.type === 'success' && <Check size={20} />}
          {notification.type === 'error' && <AlertCircle size={20} />}
          {notification.type === 'info' && <AlertCircle size={20} />}
          <span style={{ fontWeight: '600' }}>{notification.message}</span>
        </div>
      )}

      {/* Header */}
      <header className="glass-effect" style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '1rem 2rem',
        borderBottom: '1px solid rgba(0, 255, 157, 0.1)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '-0.02em' }}>
              <Clock className="gradient-text" size={32} />
              <span className="gradient-text">Connect on Time</span>
            </h1>
          </div>

          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {!isAdmin && (
              <>
                <button onClick={() => setView('home')} style={{ background: 'none', fontWeight: '600', color: view === 'home' ? '#00ff9d' : '#888', transition: 'color 0.3s' }}>Home</button>
                <button onClick={() => setView('products')} style={{ background: 'none', fontWeight: '600', color: view === 'products' ? '#00ff9d' : '#888', transition: 'color 0.3s' }}>Products</button>
                <button onClick={() => setView('about')} style={{ background: 'none', fontWeight: '600', color: view === 'about' ? '#00ff9d' : '#888', transition: 'color 0.3s' }}>About</button>
                <button style={{ background: 'none', color: '#888', position: 'relative' }}>
                  <Heart size={24} fill={favorites.length > 0 ? '#ef4444' : 'none'} color={favorites.length > 0 ? '#ef4444' : '#888'} />
                  {favorites.length > 0 && (
                    <span style={{
                      position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444',
                      color: 'white', borderRadius: '50%', width: '20px', height: '20px',
                      fontSize: '0.7rem', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontWeight: '600'
                    }}>{favorites.length}</span>
                  )}
                </button>
              </>
            )}
            
            {isAdmin ? (
              <button 
                onClick={handleLogout}
                style={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            ) : (
              <>
                <button 
                  onClick={() => setShowLogin(true)}
                  style={{
                    background: 'none',
                    color: '#888',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#00ff9d';
                    e.currentTarget.style.color = '#00ff9d';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = '#888';
                  }}
                >
                  <LogIn size={20} />
                  <span>Admin Login</span>
                </button>
                <button 
                  onClick={() => setShowCart(!showCart)}
                  style={{
                    background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                    color: '#0a0a0a',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 15px rgba(0, 255, 157, 0.3)',
                    transition: 'all 0.3s',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <ShoppingCart size={20} />
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span style={{
                      background: '#0a0a0a',
                      color: '#00ff9d',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      marginLeft: '0.25rem'
                    }}>{cartCount}</span>
                  )}
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)'
        }} onClick={() => setShowLogin(false)}>
          <div className="glass-effect neon-border animate-scale-in" style={{
            maxWidth: '400px',
            width: '90%',
            padding: '2rem',
            borderRadius: '16px',
            position: 'relative'
          }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowLogin(false)} style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'none',
              color: '#888'
            }}>
              <X size={24} />
            </button>
            
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
              <span className="gradient-text">Admin Login</span>
            </h2>
            <p style={{ color: '#888', marginBottom: '2rem' }}>Access the admin dashboard</p>
            
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                  placeholder="admin@connectontime.com"
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '1rem'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Password</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '1rem'
                  }}
                />
              </div>
              
              <button type="submit" style={{
                width: '100%',
                background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                color: '#0a0a0a',
                padding: '1rem',
                borderRadius: '8px',
                fontWeight: '700',
                fontSize: '1rem',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Login to Dashboard
              </button>
              
              <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.85rem', textAlign: 'center' }}>
                Demo: admin@connectontime.com / admin123
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && !isAdmin && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '400px',
          background: '#1a1a1a',
          boxShadow: '-4px 0 20px rgba(0,0,0,0.5)',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.3s ease-out'
        }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Your Cart</h2>
            <button onClick={() => setShowCart(false)} style={{ background: 'none', color: '#888' }}>
              <X size={24} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#666' }}>
                <ShoppingCart size={64} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                <p style={{ fontSize: '1.1rem' }}>Your cart is empty</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="glass-effect" style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  marginBottom: '1rem',
                  display: 'flex',
                  gap: '1rem'
                }}>
                  <div style={{ fontSize: '3rem' }}>{item.image}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{item.name}</h3>
                    <p className="gradient-text" style={{ fontWeight: '700', fontSize: '1.1rem' }}>${item.price}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', alignItems: 'center' }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          background: 'rgba(255,255,255,0.1)',
                          width: '30px',
                          height: '30px',
                          borderRadius: '6px',
                          fontWeight: '700',
                          color: '#00ff9d'
                        }}
                      >-</button>
                      <span style={{ fontWeight: '600', minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          background: 'rgba(255,255,255,0.1)',
                          width: '30px',
                          height: '30px',
                          borderRadius: '6px',
                          fontWeight: '700',
                          color: '#00ff9d'
                        }}
                      >+</button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          marginLeft: 'auto',
                          fontWeight: '600',
                          fontSize: '0.85rem'
                        }}
                      >Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '700' }}>
                <span>Total:</span>
                <span className="gradient-text">${cartTotal.toFixed(2)}</span>
              </div>
              <button style={{
                width: '100%',
                background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                color: '#0a0a0a',
                padding: '1rem',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: '1.1rem',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="cyber-grid" style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        {/* ADMIN DASHBOARD */}
        {isAdmin && view === 'admin' && (
          <div>
            {/* Admin Navigation */}
            <div className="glass-effect" style={{
              padding: '1.5rem',
              borderRadius: '16px',
              marginBottom: '2rem',
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              {[
                { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 size={20} /> },
                { id: 'products', name: 'Products', icon: <Package size={20} /> },
                { id: 'orders', name: 'Orders', icon: <ShoppingCart size={20} /> },
                { id: 'import', name: 'Import Products', icon: <Download size={20} /> },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setAdminView(item.id)}
                  style={{
                    padding: '0.875rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    background: adminView === item.id ? 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)' : 'rgba(255,255,255,0.05)',
                    color: adminView === item.id ? '#0a0a0a' : '#fff',
                    transition: 'all 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {item.icon}
                  {item.name}
                </button>
              ))}
            </div>

            {/* Dashboard View */}
            {adminView === 'dashboard' && (
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '2rem' }}>
                  <span className="gradient-text">Admin Dashboard</span>
                </h2>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                  {[
                    { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: <DollarSign size={32} />, color: '#00ff9d' },
                    { label: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart size={32} />, color: '#00b8ff' },
                    { label: 'Products', value: stats.totalProducts, icon: <Package size={32} />, color: '#a855f7' },
                    { label: 'Low Stock', value: stats.lowStock, icon: <AlertCircle size={32} />, color: '#ef4444' },
                  ].map((stat, idx) => (
                    <div key={idx} className="glass-effect hover-lift" style={{
                      padding: '2rem',
                      borderRadius: '16px',
                      borderLeft: `4px solid ${stat.color}`
                    }}>
                      <div style={{ color: stat.color, marginBottom: '1rem' }}>{stat.icon}</div>
                      <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{stat.value}</h3>
                      <p style={{ color: '#888', fontSize: '0.9rem' }}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Orders */}
                <div className="glass-effect" style={{ padding: '2rem', borderRadius: '16px' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Recent Orders</h3>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Order #</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Customer</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Items</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Total</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Status</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(order => (
                          <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '1rem', fontWeight: '600' }}>{order.orderNumber}</td>
                            <td style={{ padding: '1rem' }}>{order.customer}</td>
                            <td style={{ padding: '1rem' }}>{order.items}</td>
                            <td style={{ padding: '1rem', fontWeight: '700' }} className="gradient-text">${order.total}</td>
                            <td style={{ padding: '1rem' }}>
                              <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                fontWeight: '600',
                                background: order.status === 'delivered' ? 'rgba(16, 185, 129, 0.2)' : 
                                           order.status === 'shipped' ? 'rgba(59, 130, 246, 0.2)' : 
                                           'rgba(251, 191, 36, 0.2)',
                                color: order.status === 'delivered' ? '#10b981' : 
                                       order.status === 'shipped' ? '#3b82f6' : 
                                       '#fbbf24'
                              }}>
                                {order.status}
                              </span>
                            </td>
                            <td style={{ padding: '1rem', color: '#888' }}>{order.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Products Management */}
            {adminView === 'products' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <h2 style={{ fontSize: '2.5rem', fontWeight: '700' }}>
                    <span className="gradient-text">Products Management</span>
                  </h2>
                  <button
                    onClick={() => setShowAddProduct(true)}
                    style={{
                      background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                      color: '#0a0a0a',
                      padding: '1rem 2rem',
                      borderRadius: '8px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'transform 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <Plus size={20} />
                    Add Product
                  </button>
                </div>

                {/* Products Table */}
                <div className="glass-effect" style={{ padding: '2rem', borderRadius: '16px' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Product</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Category</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Price</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Stock</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Rating</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Supplier</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(product => (
                          <tr key={product.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontSize: '2rem' }}>{product.image}</span>
                                <span style={{ fontWeight: '600' }}>{product.name}</span>
                              </div>
                            </td>
                            <td style={{ padding: '1rem', color: '#888' }}>{product.category}</td>
                            <td style={{ padding: '1rem', fontWeight: '700' }} className="gradient-text">${product.price}</td>
                            <td style={{ padding: '1rem' }}>
                              <span style={{
                                color: product.stock < 20 ? '#ef4444' : '#10b981',
                                fontWeight: '600'
                              }}>
                                {product.stock}
                              </span>
                            </td>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <Star size={16} fill="#fbbf24" color="#fbbf24" />
                                <span>{product.rating}</span>
                              </div>
                            </td>
                            <td style={{ padding: '1rem', color: '#888', textTransform: 'capitalize' }}>{product.supplier || 'manual'}</td>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                  onClick={() => setEditingProduct({...product})}
                                  style={{
                                    background: 'rgba(59, 130, 246, 0.2)',
                                    color: '#3b82f6',
                                    padding: '0.5rem',
                                    borderRadius: '6px'
                                  }}
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  style={{
                                    background: 'rgba(239, 68, 68, 0.2)',
                                    color: '#ef4444',
                                    padding: '0.5rem',
                                    borderRadius: '6px'
                                  }}
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Import Products */}
            {adminView === 'import' && (
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                  <span className="gradient-text">Import Products</span>
                </h2>
                <p style={{ color: '#888', marginBottom: '2rem', fontSize: '1.1rem' }}>
                  Connect to various marketplaces and import products instantly
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                  {importSources.map(source => (
                    <div 
                      key={source.id} 
                      className="glass-effect hover-lift"
                      onClick={() => handleImportProducts(source.name)}
                      style={{
                        padding: '2rem',
                        borderRadius: '16px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        border: '2px solid transparent',
                        transition: 'all 0.3s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = source.color}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{source.icon}</div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.5rem', color: source.color }}>
                        {source.name}
                      </h3>
                      <p style={{ color: '#888', fontSize: '0.9rem' }}>{source.description}</p>
                      <button style={{
                        marginTop: '1rem',
                        background: `${source.color}20`,
                        color: source.color,
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                      }}>
                        <LinkIcon size={16} />
                        Connect
                      </button>
                    </div>
                  ))}
                </div>

                {/* Integration Instructions */}
                <div className="glass-effect" style={{ padding: '2rem', borderRadius: '16px', marginTop: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                    How to Import Products
                  </h3>
                  <div style={{ color: '#888', lineHeight: 1.8 }}>
                    <p style={{ marginBottom: '1rem' }}>
                      <strong style={{ color: '#00ff9d' }}>1. Select a marketplace:</strong> Choose from Amazon, AliExpress, or other supported platforms.
                    </p>
                    <p style={{ marginBottom: '1rem' }}>
                      <strong style={{ color: '#00ff9d' }}>2. Connect your account:</strong> Enter your API credentials or connect via OAuth.
                    </p>
                    <p style={{ marginBottom: '1rem' }}>
                      <strong style={{ color: '#00ff9d' }}>3. Import products:</strong> Search and select products to import to your store.
                    </p>
                    <p>
                      <strong style={{ color: '#00ff9d' }}>4. Customize pricing:</strong> Set your markup and pricing strategy automatically.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Management */}
            {adminView === 'orders' && (
              <div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '2rem' }}>
                  <span className="gradient-text">Orders Management</span>
                </h2>

                <div className="glass-effect" style={{ padding: '2rem', borderRadius: '16px' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Order #</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Customer</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Items</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Total</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Status</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Date</th>
                          <th style={{ padding: '1rem', textAlign: 'left', color: '#888', fontWeight: '600' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(order => (
                          <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '1rem', fontWeight: '600' }}>{order.orderNumber}</td>
                            <td style={{ padding: '1rem' }}>{order.customer}</td>
                            <td style={{ padding: '1rem' }}>{order.items}</td>
                            <td style={{ padding: '1rem', fontWeight: '700' }} className="gradient-text">${order.total}</td>
                            <td style={{ padding: '1rem' }}>
                              <select
                                value={order.status}
                                onChange={(e) => {
                                  const newOrders = orders.map(o => 
                                    o.id === order.id ? {...o, status: e.target.value} : o
                                  );
                                  setOrders(newOrders);
                                  showNotification(`Order ${order.orderNumber} status updated!`);
                                }}
                                style={{
                                  padding: '0.5rem 1rem',
                                  borderRadius: '6px',
                                  border: '1px solid rgba(255,255,255,0.1)',
                                  background: 'rgba(255,255,255,0.05)',
                                  color: 'white',
                                  fontWeight: '600'
                                }}
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td style={{ padding: '1rem', color: '#888' }}>{order.date}</td>
                            <td style={{ padding: '1rem' }}>
                              <button style={{
                                background: 'rgba(59, 130, 246, 0.2)',
                                color: '#3b82f6',
                                padding: '0.5rem 1rem',
                                borderRadius: '6px',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                              }}>
                                <Eye size={16} />
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Add/Edit Product Modal */}
        {(showAddProduct || editingProduct) && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            padding: '2rem'
          }} onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}>
            <div className="glass-effect neon-border animate-scale-in" style={{
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              borderRadius: '16px',
              position: 'relative'
            }} onClick={(e) => e.stopPropagation()}>
              <button onClick={() => { setShowAddProduct(false); setEditingProduct(null); }} style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                color: '#888'
              }}>
                <X size={24} />
              </button>
              
              <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem' }}>
                <span className="gradient-text">{editingProduct ? 'Edit Product' : 'Add New Product'}</span>
              </h2>
              
              <form onSubmit={editingProduct ? handleEditProduct : handleAddProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Product Name *</label>
                    <input
                      type="text"
                      value={editingProduct ? editingProduct.name : productForm.name}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, name: e.target.value}) :
                        setProductForm({...productForm, name: e.target.value})
                      }
                      required
                      placeholder="Enter product name"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={editingProduct ? editingProduct.price : productForm.price}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, price: e.target.value}) :
                        setProductForm({...productForm, price: e.target.value})
                      }
                      required
                      placeholder="0.00"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Stock *</label>
                    <input
                      type="number"
                      value={editingProduct ? editingProduct.stock : productForm.stock}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, stock: e.target.value}) :
                        setProductForm({...productForm, stock: e.target.value})
                      }
                      required
                      placeholder="0"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Category *</label>
                    <select
                      value={editingProduct ? editingProduct.category : productForm.category}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, category: e.target.value}) :
                        setProductForm({...productForm, category: e.target.value})
                      }
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    >
                      {categories.filter(c => c.id !== 'all').map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Emoji Icon</label>
                    <input
                      type="text"
                      value={editingProduct ? editingProduct.image : productForm.image}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, image: e.target.value}) :
                        setProductForm({...productForm, image: e.target.value})
                      }
                      placeholder="📦"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem',
                        textAlign: 'center'
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Supplier</label>
                    <select
                      value={editingProduct ? editingProduct.supplier : productForm.supplier}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, supplier: e.target.value}) :
                        setProductForm({...productForm, supplier: e.target.value})
                      }
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    >
                      <option value="manual">Manual Entry</option>
                      <option value="amazon">Amazon</option>
                      <option value="aliexpress">AliExpress</option>
                      <option value="shopify">Shopify</option>
                      <option value="ebay">eBay</option>
                      <option value="walmart">Walmart</option>
                    </select>
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Supplier URL (Optional)</label>
                    <input
                      type="url"
                      value={editingProduct ? editingProduct.supplierUrl || '' : productForm.supplierUrl}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, supplierUrl: e.target.value}) :
                        setProductForm({...productForm, supplierUrl: e.target.value})
                      }
                      placeholder="https://..."
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem'
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#aaa', fontSize: '0.9rem', fontWeight: '600' }}>Description</label>
                    <textarea
                      value={editingProduct ? editingProduct.description : productForm.description}
                      onChange={(e) => editingProduct ? 
                        setEditingProduct({...editingProduct, description: e.target.value}) :
                        setProductForm({...productForm, description: e.target.value})
                      }
                      placeholder="Product description..."
                      rows="4"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  </div>
                </div>
                
                <button type="submit" style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                  color: '#0a0a0a',
                  padding: '1rem',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  marginTop: '1.5rem',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CUSTOMER VIEWS */}
        {!isAdmin && view === 'home' && (
          <>
            {/* Hero Section */}
            <div className="glass-effect neon-border animate-fade-in" style={{
              padding: '4rem 3rem',
              marginBottom: '3rem',
              borderRadius: '24px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div>
                <h2 style={{ fontSize: '4rem', fontWeight: '900', marginBottom: '1rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                  Shop the<br />
                  <span className="gradient-text">Future</span>
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#888', marginBottom: '2rem', lineHeight: 1.6 }}>
                  Lightning-fast delivery. Unbeatable prices. The future of e-commerce is here.
                </p>
                <button 
                  onClick={() => setView('products')}
                  style={{
                    background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                    color: '#0a0a0a',
                    padding: '1.25rem 3rem',
                    borderRadius: '8px',
                    fontWeight: '700',
                    fontSize: '1.1rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    transition: 'transform 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  Explore Now <ChevronRight size={24} />
                </button>
              </div>
              <div style={{ fontSize: '20rem', textAlign: 'center', opacity: 0.8 }}>🚀</div>
            </div>

            {/* Features */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
              {[
                { icon: <Truck size={48} />, title: 'Fast Delivery', desc: 'Get your orders within 3-5 business days' },
                { icon: <Shield size={48} />, title: 'Secure Payment', desc: 'Your transactions are 100% secure' },
                { icon: <Package size={48} />, title: 'Easy Returns', desc: '30-day hassle-free return policy' }
              ].map((feature, idx) => (
                <div key={idx} className="glass-effect hover-lift neon-border animate-fade-in" style={{
                  padding: '2.5rem',
                  borderRadius: '16px',
                  textAlign: 'center',
                  animationDelay: `${idx * 0.1}s`
                }}>
                  <div className="gradient-text" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '0.75rem' }}>{feature.title}</h3>
                  <p style={{ color: '#888' }}>{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Featured Products */}
            <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '2rem', textAlign: 'center', letterSpacing: '-0.02em' }}>
              <span className="gradient-text">Featured Products</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {products.slice(0, 4).map((product, idx) => (
                <div key={product.id} className="glass-effect hover-lift neon-border animate-scale-in" style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  animationDelay: `${idx * 0.1}s`
                }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    padding: '2rem',
                    textAlign: 'center',
                    fontSize: '6rem',
                    position: 'relative'
                  }}>
                    {product.image}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(10,10,10,0.8)',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Heart size={20} fill={favorites.includes(product.id) ? '#ef4444' : 'none'} color={favorites.includes(product.id) ? '#ef4444' : '#888'} />
                    </button>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{product.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span style={{ fontWeight: '600' }}>{product.rating}</span>
                      <span style={{ color: '#666', fontSize: '0.9rem' }}>({product.reviews})</span>
                    </div>
                    <p className="gradient-text" style={{ fontWeight: '700', fontSize: '1.8rem', marginBottom: '1rem' }}>${product.price}</p>
                    <button 
                      onClick={() => addToCart(product)}
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                        color: '#0a0a0a',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        fontWeight: '700',
                        transition: 'transform 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!isAdmin && view === 'products' && (
          <>
            {/* Search and Filter */}
            <div style={{ marginBottom: '2rem' }}>
              <div className="glass-effect neon-border" style={{
                padding: '2rem',
                borderRadius: '16px',
                marginBottom: '2rem'
              }}>
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                  <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#666' }} size={20} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem 1rem 1rem 3rem',
                      borderRadius: '12px',
                      border: '2px solid rgba(0, 255, 157, 0.2)',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'white',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#00ff9d'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(0, 255, 157, 0.2)'}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      style={{
                        padding: '0.875rem 1.5rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        background: selectedCategory === cat.id ? 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)' : 'rgba(255,255,255,0.05)',
                        color: selectedCategory === cat.id ? '#0a0a0a' : '#fff',
                        transition: 'all 0.3s',
                        border: selectedCategory === cat.id ? 'none' : '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span style={{ fontSize: '1.2rem' }}>{cat.icon}</span>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#888' }}>
                Showing <span className="gradient-text">{filteredProducts.length}</span> products
              </p>
            </div>

            {/* Products Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {filteredProducts.map((product, idx) => (
                <div key={product.id} className="glass-effect hover-lift neon-border animate-fade-in" style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  animationDelay: `${(idx % 8) * 0.05}s`
                }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    padding: '2rem',
                    textAlign: 'center',
                    fontSize: '6rem',
                    position: 'relative'
                  }}>
                    {product.image}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(10,10,10,0.8)',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Heart size={20} fill={favorites.includes(product.id) ? '#ef4444' : 'none'} color={favorites.includes(product.id) ? '#ef4444' : '#888'} />
                    </button>
                    {product.stock < 30 && (
                      <div style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        background: 'rgba(239, 68, 68, 0.8)',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '700'
                      }}>
                        Low Stock
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '1rem' }}>{product.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <Star size={16} fill="#fbbf24" color="#fbbf24" />
                      <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{product.rating}</span>
                      <span style={{ color: '#666', fontSize: '0.85rem' }}>({product.reviews})</span>
                    </div>
                    <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                      {product.stock} in stock
                    </p>
                    <p className="gradient-text" style={{ fontWeight: '700', fontSize: '1.8rem', marginBottom: '1rem' }}>${product.price}</p>
                    <button 
                      onClick={() => addToCart(product)}
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)',
                        color: '#0a0a0a',
                        padding: '0.875rem',
                        borderRadius: '8px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'transform 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!isAdmin && view === 'about' && (
          <div className="glass-effect neon-border animate-fade-in" style={{
            padding: '4rem 3rem',
            borderRadius: '24px'
          }}>
            <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '2rem', letterSpacing: '-0.03em' }}>
              About <span className="gradient-text">Connect on Time</span>
            </h2>
            <div style={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#888', marginBottom: '2rem' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                Welcome to the future of e-commerce. Connect on Time is revolutionizing online shopping with cutting-edge technology and unparalleled service.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Our mission: deliver exceptional products at lightning speed. We believe shopping should be seamless, exciting, and absolutely hassle-free.
              </p>
              <h3 style={{ fontSize: '2rem', fontWeight: '700', marginTop: '3rem', marginBottom: '1rem' }}>
                <span className="gradient-text">Why Choose Us?</span>
              </h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  'Curated selection of premium products',
                  'Competitive pricing with regular deals',
                  'Lightning-fast worldwide shipping',
                  'Award-winning customer service',
                  'Military-grade payment security',
                  '30-day money-back guarantee'
                ].map((item, idx) => (
                  <li key={idx} className="glass-effect" style={{
                    padding: '1.25rem',
                    marginBottom: '0.75rem',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%)'
                    }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="glass-effect" style={{
        borderTop: '1px solid rgba(0, 255, 157, 0.1)',
        padding: '3rem 2rem',
        marginTop: '4rem'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Clock size={32} />
            <span className="gradient-text">Connect on Time</span>
          </h3>
          <p style={{ marginBottom: '2rem', color: '#888' }}>Shop the Future, Delivered Today</p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms of Service', 'Contact Us', 'FAQ'].map(link => (
              <a key={link} href="#" style={{ color: '#888', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#00ff9d'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#888'}
              >{link}</a>
            ))}
          </div>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>© 2026 Connect on Time. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ConnectOnTime;
