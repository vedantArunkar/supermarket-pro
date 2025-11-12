import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  Edit, 
  Trash2,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  User,
  Receipt,
  Filter,
  Download,
  Calendar,
  Eye,
  EyeOff,
  Store
} from 'lucide-react';

// Sample data with Indian pricing
const sampleProducts = [
  { id: 1, name: 'Coca Cola 330ml', category: 'Beverages', price: 40, stock: 150, barcode: '8901030865721', supplier: 'Coca Cola India' },
  { id: 2, name: 'White Bread Loaf', category: 'Bakery', price: 35, stock: 85, barcode: '1234567890123', supplier: 'Modern Bread Ltd' },
  { id: 3, name: 'Organic Bananas 1kg', category: 'Fruits', price: 60, stock: 45, barcode: '2345678901234', supplier: 'Fresh Fruits Co' },
  { id: 4, name: 'Amul Taza Milk 1L', category: 'Dairy', price: 56, stock: 120, barcode: '3456789012345', supplier: 'Amul Dairy' },
  { id: 5, name: 'Chicken Breast 500g', category: 'Meat', price: 180, stock: 35, barcode: '4567890123456', supplier: 'Fresh Meat Co' },
  { id: 6, name: 'Fresh Tomatoes 1kg', category: 'Vegetables', price: 25, stock: 67, barcode: '5678901234567', supplier: 'Local Farmers' },
  { id: 7, name: 'Tata Tea Premium 1kg', category: 'Beverages', price: 450, stock: 90, barcode: '6789012345678', supplier: 'Tata Consumer' },
  { id: 8, name: 'Britannia Good Day Cookies', category: 'Snacks', price: 30, stock: 200, barcode: '7890123456789', supplier: 'Britannia Industries' }
];

const sampleCustomers = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh.kumar@gmail.com', phone: '+91-9876543210', totalPurchases: 4500, lastVisit: '2024-08-20' },
  { id: 2, name: 'Priya Sharma', email: 'priya.sharma@gmail.com', phone: '+91-9876543211', totalPurchases: 7800, lastVisit: '2024-08-19' },
  { id: 3, name: 'Amit Singh', email: 'amit.singh@gmail.com', phone: '+91-9876543212', totalPurchases: 2300, lastVisit: '2024-08-18' }
];

const sampleTransactions = [
  { id: 1, date: '2024-08-21', time: '14:30', customer: 'Rajesh Kumar', total: 245, items: 5, cashier: 'Sneha Patel' },
  { id: 2, date: '2024-08-21', time: '14:25', customer: 'Guest', total: 180, items: 3, cashier: 'Rohit Verma' },
  { id: 3, date: '2024-08-21', time: '14:20', customer: 'Priya Sharma', total: 560, items: 8, cashier: 'Sneha Patel' }
];

export default function SupermarketManagementSystem() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', username: 'admin', email: 'admin@supermarket.com', password: 'Admin@123', role: 'Store Manager' }
  ]);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [products, setProducts] = useState(sampleProducts);
  const [customers, setCustomers] = useState(sampleCustomers);
  const [transactions, setTransactions] = useState(sampleTransactions);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Password strength validation
  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
      errors: [
        password.length < minLength && 'At least 8 characters',
        !hasUpperCase && 'At least one uppercase letter',
        !hasLowerCase && 'At least one lowercase letter', 
        !hasNumbers && 'At least one number',
        !hasSpecialChar && 'At least one special character'
      ].filter(Boolean)
    };
  };

  // Login/Signup Component
  const AuthScreen = () => {
    const [formData, setFormData] = useState({
      name: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleLogin = () => {
      const user = users.find(u => 
        (u.username === formData.username || u.email === formData.username) && 
        u.password === formData.password
      );
      
      if (user) {
        setCurrentUser(user);
        setIsLoggedIn(true);
        setFormData({ name: '', username: '', email: '', password: '', confirmPassword: '' });
        setErrors({});
      } else {
        setErrors({ login: 'Invalid username/email or password' });
      }
    };

    const handleSignUp = () => {
      const newErrors = {};
      
      // Basic validation
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.username.trim()) newErrors.username = 'Username is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!formData.password) newErrors.password = 'Password is required';
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (formData.email && !emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      
      // Check if username or email already exists
      if (users.find(u => u.username === formData.username)) {
        newErrors.username = 'Username already exists';
      }
      if (users.find(u => u.email === formData.email)) {
        newErrors.email = 'Email already exists';
      }
      
      // Password validation
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        newErrors.password = passwordValidation.errors.join(', ');
      }
      
      // Confirm password
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      
      // Create new user
      const newUser = {
        id: users.length + 1,
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: 'Staff Member'
      };
      
      setUsers([...users, newUser]);
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      setFormData({ name: '', username: '', email: '', password: '', confirmPassword: '' });
      setErrors({});
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">SuperMarket Pro</h1>
            <p className="text-gray-600">Indian Retail Management System</p>
          </div>

          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => {
                setIsSignUp(false);
                setErrors({});
                setFormData({ name: '', username: '', email: '', password: '', confirmPassword: '' });
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                !isSignUp 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsSignUp(true);
                setErrors({});
                setFormData({ name: '', username: '', email: '', password: '', confirmPassword: '' });
              }}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isSignUp 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="space-y-4">
            {isSignUp && (
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
            )}

            <div>
              <input
                type="text"
                placeholder={isSignUp ? "Username" : "Username or Email"}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.username || errors.login ? 'border-red-500' : 'border-gray-300'
                }`}
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
              {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
            </div>

            {isSignUp && (
              <div>
                <input
                  type="email"
                  placeholder="Gmail Address"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12 ${
                  errors.password || errors.login ? 'border-red-500' : 'border-gray-300'
                }`}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {isSignUp && (
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12 ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                  }`}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>
            )}

            {errors.login && <p className="text-red-500 text-sm">{errors.login}</p>}

            <button
              onClick={isSignUp ? handleSignUp : handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              {isSignUp ? 'Create Account' : 'Login'}
            </button>
          </div>

          {!isSignUp && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Demo Credentials:</p>
              <p className="text-xs text-gray-500">Username: <span className="font-medium">admin</span></p>
              <p className="text-xs text-gray-500">Password: <span className="font-medium">Admin@123</span></p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Calculate dashboard metrics
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
  const lowStockItems = products.filter(p => p.stock < 50);
  const todaySales = transactions.length;

  // POS System Component
  const POSSystem = () => {
    const [customerName, setCustomerName] = useState('');
    const [cartTotal, setCartTotal] = useState(0);

    useEffect(() => {
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      setCartTotal(total);
    }, [cart]);

    const addToCart = (product) => {
      const existingItem = cart.find(item => item.id === product.id);
      if (existingItem) {
        setCart(cart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        setCart([...cart, { ...product, quantity: 1 }]);
      }
    };

    const removeFromCart = (productId) => {
      setCart(cart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, quantity) => {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        setCart(cart.map(item => 
          item.id === productId 
            ? { ...item, quantity: quantity }
            : item
        ));
      }
    };

    const processPayment = () => {
      if (cart.length === 0) return;
      
      const newTransaction = {
        id: transactions.length + 1,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
        customer: customerName || 'Guest',
        total: cartTotal,
        items: cart.reduce((sum, item) => sum + item.quantity, 0),
        cashier: currentUser.name
      };

      setTransactions([newTransaction, ...transactions]);
      
      // Update inventory
      const updatedProducts = products.map(product => {
        const cartItem = cart.find(item => item.id === product.id);
        if (cartItem) {
          return { ...product, stock: product.stock - cartItem.quantity };
        }
        return product;
      });
      setProducts(updatedProducts);
      
      setCart([]);
      setCustomerName('');
      alert(`Payment processed successfully! Total: ₹${cartTotal.toFixed(2)}`);
    };

    const filteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm)
    );

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Product Selection */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Point of Sale</h2>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products or scan barcode..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => addToCart(product)}
              >
                <h3 className="font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-1">Category: {product.category}</p>
                <p className="text-lg font-bold text-blue-600">₹{product.price}</p>
                <p className="text-sm text-gray-500">Stock: {product.stock}</p>
              </div>
            ))}
          </div>
        </div>
        

        {/* Shopping Cart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Shopping Cart</h3>
          
          <div className="mb-4">
            <input
              type="text"
              placeholder="Customer name (optional)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
                  <p className="text-sm text-gray-600">₹{item.price} each</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-6 h-6 bg-gray-200 rounded text-sm font-bold hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-6 h-6 bg-gray-200 rounded text-sm font-bold hover:bg-gray-300"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-2xl font-bold text-blue-600">₹{cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={processPayment}
              disabled={cart.length === 0}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Process Payment
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Inventory Management Component
  const InventoryManagement = () => {
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
      setFilteredProducts(
        products.filter(product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }, [searchTerm, products]);

    const ProductForm = ({ product, onClose, onSave }) => {
      const [formData, setFormData] = useState(product || {
        name: '', category: '', price: '', stock: '', barcode: '', supplier: ''
      });

      const handleSubmit = () => {
        if (!formData.name || !formData.category || !formData.price || !formData.stock || !formData.barcode || !formData.supplier) {
          alert('Please fill in all fields');
          return;
        }
        const newProduct = {
          ...formData,
          id: product ? product.id : Date.now(),
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock)
        };
        onSave(newProduct);
      };

      return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-bold mb-4">{product ? 'Edit Product' : 'Add New Product'}</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Product Name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="">Select Category</option>
                <option value="Beverages">Beverages</option>
                <option value="Bakery">Bakery</option>
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Dairy">Dairy</option>
                <option value="Meat">Meat</option>
                <option value="Snacks">Snacks</option>
              </select>
              <input
                type="number"
                step="0.01"
                placeholder="Price (₹)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
              <input
                type="number"
                placeholder="Stock Quantity"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
              />
              <input
                type="text"
                placeholder="Barcode"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.barcode}
                onChange={(e) => setFormData({...formData, barcode: e.target.value})}
              />
              <input
                type="text"
                placeholder="Supplier"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={formData.supplier}
                onChange={(e) => setFormData({...formData, supplier: e.target.value})}
              />
              <div className="flex space-x-3">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  {product ? 'Update' : 'Add'} Product
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    };

    const handleSaveProduct = (productData) => {
      if (selectedProduct) {
        setProducts(products.map(p => p.id === selectedProduct.id ? productData : p));
      } else {
        setProducts([...products, productData]);
      }
      setSelectedProduct(null);
      setShowAddProduct(false);
    };

    const handleDeleteProduct = (productId) => {
      if (window.confirm('Are you sure you want to delete this product?')) {
        setProducts(products.filter(p => p.id !== productId));
      }
    };

    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
          <button
            onClick={() => setShowAddProduct(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </button>
        </div>

        <div className="mb-6 flex space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Product Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Supplier</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <div className="font-medium text-gray-800">{product.name}</div>
                      <div className="text-sm text-gray-500">{product.barcode}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{product.category}</td>
                  <td className="px-4 py-3 font-semibold text-blue-600">₹{product.price}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-medium ${
                      product.stock < 50 
                        ? 'bg-red-100 text-red-800' 
                        : product.stock < 100 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{product.supplier}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {(showAddProduct || selectedProduct) && (
          <ProductForm
            product={selectedProduct}
            onClose={() => {
              setShowAddProduct(false);
              setSelectedProduct(null);
            }}
            onSave={handleSaveProduct}
          />
        )}
      </div>
    );
  };

  // Sales Reporting Component
  const SalesReporting = () => {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Sales Reports</h2>
            <div className="flex space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Date Range</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Today's Sales</p>
                  <p className="text-2xl font-bold text-blue-800">{todaySales}</p>
                </div>
                <Receipt className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm font-medium">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-800">₹{totalRevenue.toFixed(2)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-600 text-sm font-medium">Avg. Transaction</p>
                  <p className="text-2xl font-bold text-purple-800">₹{(totalRevenue / todaySales || 0).toFixed(2)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-600 text-sm font-medium">Low Stock Items</p>
                  <p className="text-2xl font-bold text-orange-800">{lowStockItems.length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h3>
            <table className="w-full table-auto">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Transaction ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date & Time</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Items</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Total</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Cashier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {transactions.map(transaction => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">#{transaction.id.toString().padStart(4, '0')}</td>
                    <td className="px-4 py-3 text-gray-600">{transaction.date} {transaction.time}</td>
                    <td className="px-4 py-3 text-gray-600">{transaction.customer}</td>
                    <td className="px-4 py-3 text-gray-600">{transaction.items}</td>
                    <td className="px-4 py-3 font-semibold text-green-600">₹{transaction.total.toFixed(2)}</td>
                    <td className="px-4 py-3 text-gray-600">{transaction.cashier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Customer Management Component
  const CustomerManagement = () => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Customer Management</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Customer</span>
          </button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Contact Info</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Total Purchases</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Last Visit</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.map(customer => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="font-medium text-gray-800">{customer.name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <div className="text-gray-600">{customer.email}</div>
                      <div className="text-gray-500">{customer.phone}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-green-600">₹{customer.totalPurchases.toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-600">{customer.lastVisit}</td>
                  <td className="px-4 py-3">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Dashboard Component
  const Dashboard = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Today's Sales</p>
                <p className="text-3xl font-bold">{todaySales}</p>
                <p className="text-blue-100 text-sm">+12% from yesterday</p>
              </div>
              <Receipt className="h-12 w-12 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Revenue</p>
                <p className="text-3xl font-bold">₹{totalRevenue.toFixed(2)}</p>
                <p className="text-green-100 text-sm">This month</p>
              </div>
              <DollarSign className="h-12 w-12 text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Total Products</p>
                <p className="text-3xl font-bold">{products.length}</p>
                <p className="text-purple-100 text-sm">In inventory</p>
              </div>
              <Package className="h-12 w-12 text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Low Stock Alerts</p>
                <p className="text-3xl font-bold">{lowStockItems.length}</p>
                <p className="text-orange-100 text-sm">Need attention</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-orange-200" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Low Stock Items</h3>
            <div className="space-y-3">
              {lowStockItems.slice(0, 5).map(item => (
                <div key={item.id} className="flex justify-between items-center p-3 border border-orange-200 rounded-lg bg-orange-50">
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-600">{item.stock} left</p>
                    <p className="text-sm text-gray-500">Reorder needed</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.slice(0, 5).map(transaction => (
                <div key={transaction.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">#{transaction.id.toString().padStart(4, '0')}</p>
                    <p className="text-sm text-gray-600">{transaction.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">₹{transaction.total.toFixed(2)}</p>
                    <p className="text-sm text-gray-500">{transaction.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main Navigation
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'pos', name: 'Point of Sale', icon: ShoppingCart },
    { id: 'inventory', name: 'Inventory', icon: Package },
    { id: 'sales', name: 'Sales Reports', icon: TrendingUp },
    { id: 'customers', name: 'Customers', icon: Users },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  // Render current module
  const renderCurrentModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POSSystem />;
      case 'inventory':
        return <InventoryManagement />;
      case 'sales':
        return <SalesReporting />;
      case 'customers':
        return <CustomerManagement />;
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Settings</h2>
            <p className="text-gray-600">System settings and configuration options will be available here.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentModule('dashboard');
    setCart([]);
  };

  // Show login screen if not logged in
  if (!isLoggedIn) {
    return <AuthScreen />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">SuperMarket Pro</h1>
          <p className="text-sm text-gray-600">Indian Retail Management</p>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setCurrentModule(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      currentModule === item.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-800">{currentUser.name}</p>
              <p className="text-sm text-gray-600">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {navigation.find(nav => nav.id === currentModule)?.name || 'Dashboard'}
            </h2>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                {new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {renderCurrentModule()}
        </main>
      </div>
    </div>
  );
}