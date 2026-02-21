const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File upload configuration
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// In-memory data (replace with database in production)
let products = [
  { id: 1, name: 'Wireless Earbuds Pro', price: 89.99, category: 'electronics', stock: 45, image: '🎧', rating: 4.5, reviews: 234, description: 'Premium wireless earbuds', supplier: 'manual' },
  { id: 2, name: 'Smart Watch Series 6', price: 299.99, category: 'electronics', stock: 23, image: '⌚', rating: 4.8, reviews: 567, description: 'Advanced fitness tracking', supplier: 'manual' },
];

let orders = [];
let users = [
  { 
    id: 1, 
    email: 'admin@connectontime.com', 
    password: bcrypt.hashSync('admin123', 10), 
    role: 'admin',
    name: 'Admin User'
  }
];
let productId = products.length + 1;
let orderId = 1;

// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token required' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Admin-only middleware
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  next();
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
  
  res.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    }
  });
});

// Register (for customers)
app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, message: 'Email already registered' });
  }
  
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword,
    name,
    role: 'customer'
  };
  
  users.push(newUser);
  
  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
  
  res.status(201).json({
    success: true,
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role
    }
  });
});

// ============================================
// PRODUCT ROUTES
// ============================================

// Get all products
app.get('/api/products', (req, res) => {
  const { category, search, minPrice, maxPrice, sortBy, supplier } = req.query;
  
  let filtered = [...products];
  
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }
  
  if (search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (minPrice) {
    filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  if (supplier) {
    filtered = filtered.filter(p => p.supplier === supplier);
  }
  
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'popular') {
    filtered.sort((a, b) => b.reviews - a.reviews);
  }
  
  res.json({
    success: true,
    count: filtered.length,
    products: filtered
  });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    product
  });
});

// Add product (admin only)
app.post('/api/products', authenticateToken, requireAdmin, (req, res) => {
  const { name, price, category, stock, image, description, supplier, supplierUrl } = req.body;
  
  if (!name || !price || !category || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    });
  }
  
  const newProduct = {
    id: productId++,
    name,
    price: parseFloat(price),
    category,
    stock: parseInt(stock),
    image: image || '📦',
    description: description || '',
    supplier: supplier || 'manual',
    supplierUrl: supplierUrl || '',
    rating: 4.5,
    reviews: 0,
    createdAt: new Date().toISOString()
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Product added successfully',
    product: newProduct
  });
});

// Update product (admin only)
app.put('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  const updatedProduct = {
    ...products[productIndex],
    ...req.body,
    id: products[productIndex].id,
    updatedAt: new Date().toISOString()
  };
  
  products[productIndex] = updatedProduct;
  
  res.json({
    success: true,
    message: 'Product updated successfully',
    product: updatedProduct
  });
});

// Delete product (admin only)
app.delete('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Product deleted successfully'
  });
});

// ============================================
// PRODUCT IMPORT ROUTES
// ============================================

// Import from Amazon (requires Amazon API credentials)
app.post('/api/import/amazon', authenticateToken, requireAdmin, async (req, res) => {
  const { asin, accessKey, secretKey, associateTag } = req.body;
  
  try {
    // In production, use Amazon Product Advertising API
    // This is a simulation
    const mockAmazonProduct = {
      id: productId++,
      name: `Amazon Product ${asin}`,
      price: 99.99,
      category: 'electronics',
      stock: 50,
      image: '📦',
      description: 'Imported from Amazon',
      supplier: 'amazon',
      supplierUrl: `https://amazon.com/dp/${asin}`,
      rating: 4.5,
      reviews: 100,
      asin: asin
    };
    
    products.push(mockAmazonProduct);
    
    res.json({
      success: true,
      message: 'Product imported from Amazon successfully',
      product: mockAmazonProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to import from Amazon',
      error: error.message
    });
  }
});

// Import from AliExpress
app.post('/api/import/aliexpress', authenticateToken, requireAdmin, async (req, res) => {
  const { productUrl, apiKey } = req.body;
  
  try {
    // In production, use AliExpress API or web scraping
    const mockAliExpressProduct = {
      id: productId++,
      name: 'AliExpress Imported Product',
      price: 49.99,
      category: 'fashion',
      stock: 100,
      image: '🛍️',
      description: 'Imported from AliExpress',
      supplier: 'aliexpress',
      supplierUrl: productUrl,
      rating: 4.3,
      reviews: 250
    };
    
    products.push(mockAliExpressProduct);
    
    res.json({
      success: true,
      message: 'Product imported from AliExpress successfully',
      product: mockAliExpressProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to import from AliExpress',
      error: error.message
    });
  }
});

// Import from Shopify
app.post('/api/import/shopify', authenticateToken, requireAdmin, async (req, res) => {
  const { shopDomain, accessToken } = req.body;
  
  try {
    // In production, use Shopify Admin API
    const response = await axios.get(
      `https://${shopDomain}/admin/api/2024-01/products.json`,
      {
        headers: {
          'X-Shopify-Access-Token': accessToken
        }
      }
    );
    
    const importedProducts = response.data.products.map(p => ({
      id: productId++,
      name: p.title,
      price: parseFloat(p.variants[0].price),
      category: p.product_type || 'general',
      stock: p.variants[0].inventory_quantity || 0,
      image: '🏬',
      description: p.body_html,
      supplier: 'shopify',
      supplierUrl: `https://${shopDomain}/products/${p.handle}`,
      rating: 4.5,
      reviews: 0
    }));
    
    products.push(...importedProducts);
    
    res.json({
      success: true,
      message: `${importedProducts.length} products imported from Shopify`,
      products: importedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to import from Shopify',
      error: error.message
    });
  }
});

// Import from eBay
app.post('/api/import/ebay', authenticateToken, requireAdmin, async (req, res) => {
  const { itemId, accessToken } = req.body;
  
  try {
    // In production, use eBay Finding API
    const mockEbayProduct = {
      id: productId++,
      name: `eBay Item ${itemId}`,
      price: 79.99,
      category: 'general',
      stock: 25,
      image: '🛍️',
      description: 'Imported from eBay',
      supplier: 'ebay',
      supplierUrl: `https://ebay.com/itm/${itemId}`,
      rating: 4.4,
      reviews: 75
    };
    
    products.push(mockEbayProduct);
    
    res.json({
      success: true,
      message: 'Product imported from eBay successfully',
      product: mockEbayProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to import from eBay',
      error: error.message
    });
  }
});

// Import via CSV
app.post('/api/import/csv', authenticateToken, requireAdmin, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file uploaded'
    });
  }
  
  const importedProducts = [];
  
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (row) => {
      const product = {
        id: productId++,
        name: row.name || row.Name,
        price: parseFloat(row.price || row.Price),
        category: row.category || row.Category || 'general',
        stock: parseInt(row.stock || row.Stock) || 0,
        image: row.image || row.Image || '📦',
        description: row.description || row.Description || '',
        supplier: 'csv',
        rating: 4.5,
        reviews: 0
      };
      importedProducts.push(product);
      products.push(product);
    })
    .on('end', () => {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      
      res.json({
        success: true,
        message: `${importedProducts.length} products imported from CSV`,
        products: importedProducts
      });
    })
    .on('error', (error) => {
      res.status(500).json({
        success: false,
        message: 'Failed to parse CSV',
        error: error.message
      });
    });
});

// Import from Custom API
app.post('/api/import/custom-api', authenticateToken, requireAdmin, async (req, res) => {
  const { apiUrl, apiKey, method = 'GET' } = req.body;
  
  try {
    const response = await axios({
      method,
      url: apiUrl,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    
    // Assume response.data.products is an array of product objects
    const importedProducts = response.data.products.map(p => ({
      id: productId++,
      name: p.name || p.title,
      price: parseFloat(p.price),
      category: p.category || 'general',
      stock: parseInt(p.stock || p.inventory) || 0,
      image: p.image || '📦',
      description: p.description || '',
      supplier: 'custom-api',
      supplierUrl: apiUrl,
      rating: 4.5,
      reviews: 0
    }));
    
    products.push(...importedProducts);
    
    res.json({
      success: true,
      message: `${importedProducts.length} products imported from custom API`,
      products: importedProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to import from custom API',
      error: error.message
    });
  }
});

// Bulk update pricing (apply markup to imported products)
app.post('/api/products/bulk-pricing', authenticateToken, requireAdmin, (req, res) => {
  const { supplier, markupPercent, markupFixed } = req.body;
  
  let updated = 0;
  products.forEach(product => {
    if (!supplier || product.supplier === supplier) {
      if (markupPercent) {
        product.price = product.price * (1 + markupPercent / 100);
      }
      if (markupFixed) {
        product.price = product.price + markupFixed;
      }
      product.price = Math.round(product.price * 100) / 100; // Round to 2 decimals
      updated++;
    }
  });
  
  res.json({
    success: true,
    message: `Pricing updated for ${updated} products`,
    markupPercent,
    markupFixed
  });
});

// ============================================
// ORDER ROUTES
// ============================================

// Create order
app.post('/api/orders', (req, res) => {
  const { customerName, email, phone, address, items, total, paymentMethod } = req.body;
  
  if (!customerName || !email || !items || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    });
  }
  
  // Check stock
  for (let item of items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: `Product ${item.productId} not found`
      });
    }
    if (product.stock < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${product.name}`
      });
    }
  }
  
  const order = {
    id: orderId++,
    orderNumber: `ORD-${Date.now()}`,
    customerName,
    email,
    phone,
    address,
    items,
    total,
    paymentMethod,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  // Update stock
  items.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    product.stock -= item.quantity;
  });
  
  orders.push(order);
  
  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order
  });
});

// Get all orders (admin)
app.get('/api/orders', authenticateToken, requireAdmin, (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    orders
  });
});

// Get single order
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  res.json({
    success: true,
    order
  });
});

// Update order status (admin)
app.patch('/api/orders/:id/status', authenticateToken, requireAdmin, (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid status'
    });
  }
  
  order.status = status;
  order.updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    message: 'Order status updated',
    order
  });
});

// ============================================
// ANALYTICS & STATS
// ============================================

app.get('/api/admin/stats', authenticateToken, requireAdmin, (req, res) => {
  const stats = {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    lowStockProducts: products.filter(p => p.stock < 20).length,
    categories: [...new Set(products.map(p => p.category))].length,
    productsBySupplier: products.reduce((acc, p) => {
      acc[p.supplier] = (acc[p.supplier] || 0) + 1;
      return acc;
    }, {}),
    averageOrderValue: orders.length > 0 ? 
      orders.reduce((sum, o) => sum + o.total, 0) / orders.length : 0
  };
  
  res.json({
    success: true,
    stats
  });
});

// ============================================
// SUPPLIER MANAGEMENT
// ============================================

app.get('/api/suppliers', authenticateToken, requireAdmin, (req, res) => {
  const suppliers = [...new Set(products.map(p => p.supplier))].map(supplier => ({
    name: supplier,
    productCount: products.filter(p => p.supplier === supplier).length,
    totalValue: products
      .filter(p => p.supplier === supplier)
      .reduce((sum, p) => sum + (p.price * p.stock), 0)
  }));
  
  res.json({
    success: true,
    suppliers
  });
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Connect on Time API - Enhanced Edition',
    version: '2.0.0',
    features: [
      'Product Import (Amazon, AliExpress, Shopify, eBay, CSV, Custom API)',
      'Admin Authentication',
      'Bulk Pricing Updates',
      'Advanced Analytics'
    ],
    endpoints: {
      auth: '/api/auth/login, /api/auth/register',
      products: '/api/products',
      import: '/api/import/{amazon,aliexpress,shopify,ebay,csv,custom-api}',
      orders: '/api/orders',
      admin: '/api/admin/stats',
      health: '/health'
    }
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Connect on Time API Enhanced running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 Admin login: admin@connectontime.com / admin123`);
  console.log(`📦 Import endpoints available for Amazon, AliExpress, Shopify, eBay, CSV, and Custom API`);
});

module.exports = app;
