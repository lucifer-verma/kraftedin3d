import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, X, Plus, Minus, Trash2, 
  Package, Zap, CheckCircle, ChevronRight, Box,
  Trophy, Calendar, PlayCircle, MonitorPlay, Award, Star, Video
} from 'lucide-react';
import Auth from './Auth';
import { storeProducts } from './data/products';

// Dictionary mapping major Indian states to their respective major cities
const STATE_CITY_MAP = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Tirupati"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Gandhinagar"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Noida"],
  "West Bengal": ["Kolkata", "Howrah", "Asansol", "Siliguri", "Durgapur"]
};


const UPGRADE_PRODUCTS = [
  {
    id: 'u1',
    name: 'Ultrasonic Sensor Snap-Lock Mount',
    price: 349,
    description: 'Perfectly angled dual-eye housing for the HC-SR04. Snaps directly onto the core chassis.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    category: 'Sensors & Mounts'
  },
  {
    id: 'u2',
    name: 'Heavy-Duty Tank Treads',
    price: 599,
    description: '3D printed interlocking TPU treads for maximum traction on rough outdoor terrain.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800',
    category: 'Mobility'
  }
];

const ASSEMBLY_GUIDES = [
  { id: 'g1', title: 'Attaching the Snap-Lock Mount', duration: '5 mins', level: 'Beginner' },
  { id: 'g2', title: 'Wiring Your New Servo Motors', duration: '12 mins', level: 'Intermediate' }
];

const LIVE_CLASSES = [
  { id: 'c1', title: 'ESP32 Sensor Logic Basics', date: 'This Saturday, 4:00 PM', instructor: 'Tech Team' },
  { id: 'c2', title: 'Fusion 360: Modifying Your Rover', date: 'Next Tuesday, 6:00 PM', instructor: 'Design Lab' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('store'); // store | upgrades | academy
  const [cart, setCart] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState('idle');  // idle | details | processing | success
  const [user, setUser] = useState(null);

  const [customerDetails, setCustomerDetails] = useState({
    name: '', email: '', phone: '', street: '', city: '', state: '', zip: ''
  });
  const [phoneError, setPhoneError] = useState('');

  // Prevent body scroll when cart or modal is open
  useEffect(() => {
    if (isCartOpen || checkoutStatus !== 'idle') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isCartOpen, checkoutStatus]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutStatus('details');
    setIsCartOpen(false); // Close sidebar so the modal takes center stage
  };

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    
    // Strict Indian phone number validation: exactly 10 digits, starting with 6-9
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(customerDetails.phone)) {
      setPhoneError('Please enter a valid 10-digit Indian phone number.');
      return;
    }

    setCheckoutStatus('processing');
    // Simulate API call and securely routing details
    setTimeout(() => {
      setCheckoutStatus('success');
      setCart([]);
      setCustomerDetails({ name: '', email: '', phone: '', street: '', city: '', state: '', zip: '' });
      setPhoneError('');
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'state') {
      // Reset city when state changes to avoid mismatched data
      setCustomerDetails(prev => ({ ...prev, state: value, city: '' }));
    } else {
      setCustomerDetails(prev => ({ ...prev, [name]: value }));
    }

    if (name === 'phone' && phoneError) {
      setPhoneError('');
    }
  };

  const closeCheckoutModal = () => {
    setCheckoutStatus('idle');
  };

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 pb-10">
      
      {/* Highly Visible Navigation Bar */}
{/* Top Navigation */}
   <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo & Brand */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('store')}>
              
              <img 
                src="/logo-animated.gif" 
                alt="KraftedIn3D Logo" 
                className="h-16 w-22 object-contain drop-shadow-lg" 
              />
              
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight leading-none">KraftedIn3D</h1>
                <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">Engineered Elegance</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button 
                onClick={() => setActiveTab('store')} 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'store' ? 'bg-slate-800 text-teal-400 shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                Store
              </button>
              <button 
                onClick={() => setActiveTab('upgrades')} 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'upgrades' ? 'bg-slate-800 text-teal-400 shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                Upgrades
              </button>
              <button 
                onClick={() => setActiveTab('academy')} 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'academy' ? 'bg-slate-800 text-teal-400 shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                Academy
              </button>
            </div>

            {/* Cart & Authentication */}
            <div className="flex items-center gap-2">
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-slate-400 hover:text-teal-400 transition-colors">
                <ShoppingCart size={24} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-teal-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                    {cart.length}
                  </span>
                )}
              </button>

              {/* Vertical Divider */}
              <div className="h-6 w-px bg-slate-700 mx-2 hidden sm:block"></div>

              {/* User Greeting OR Login Button */}
              {user ? (
                <div className="hidden sm:flex items-center gap-2 text-slate-300 font-medium px-2 py-2">
                  <span className="text-teal-400 capitalize">Hi, {user.name}</span>
                </div>
              ) : (
                <button 
                  onClick={() => setShowAuth(true)}
                  className="hidden sm:block text-slate-400 hover:text-teal-400 font-medium px-2 py-2 transition-colors"
                >
                  Login
                </button>
              )}
            </div>

          </div>
        </div>
      </nav>
      <main className="min-h-[calc(100vh-80px)]">
        
        {/* === STORE TAB (DEFAULT) === */}
        {activeTab === 'store' && (
          <div className="animate-in fade-in duration-500">
            <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 -z-10"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-cyan-300 mb-6">
                  Engineering & Elegance,<br /> Crafted in 3D.
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
                  Explore our flagship STEM robotics kits and bespoke 3D-printed gifts.
                </p>
              </div>
            </section>

            <section className="py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               {/* Inside the Store Tab Section */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {storeProducts.map((product) => (
    <div key={product.id} className="bg-slate-900 rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-700 shadow-sm">
          {product.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h3>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center text-amber-400">
            <Star size={16} fill="currentColor" />
            <span className="ml-1 text-sm font-bold text-gray-400">{product.rating}</span>
          </div>
          <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
        </div>

        <p className="text-gray-600 text-sm mb-6 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Price</span>
            <span className="text-2xl font-black text-gray-400">₹{product.price}</span>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="bg-slate-900 hover:bg-teal-600 text-slate-400 px-5 py-3 rounded-xl font-bold transition-colors shadow-md shadow-slate-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
              </div>
            </section>
          </div>
        )}

        {/* === UPGRADES TAB === */}
        {activeTab === 'upgrades' && (
          <div className="animate-in fade-in duration-500 pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Maker of the Week Banner */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900/80 to-slate-900 border border-indigo-500/30 rounded-3xl p-8 md:p-12 mb-16 shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Trophy className="w-64 h-64 text-indigo-300" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="w-40 h-40 rounded-full border-4 border-amber-400 overflow-hidden shadow-[0_0_30px_rgba(251,191,36,0.3)] flex-shrink-0 bg-slate-800">
                    <img src="https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=400" alt="Krishna" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-400 text-sm font-bold mb-4 uppercase">
                      <Award className="w-4 h-4 mr-2" /> Maker of the Week
                    </div>
                    <h2 className="text-4xl font-black text-white mb-4">Meet Krishna & His 'Obstacle Crusher'</h2>
                    <p className="text-lg text-indigo-200 max-w-2xl leading-relaxed">
                      Krishna (Age 12) modified his core chassis with custom-designed tank treads and dual ultrasonic sensors to autonomously navigate rough terrain. He won this week's community challenge!
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <Zap className="w-8 h-8 mr-3 text-cyan-400" /> Snap-Lock Ecosystem Upgrades
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {UPGRADE_PRODUCTS.map(product => (
                  <div key={product.id} className="group flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all">
                    <div className="relative h-48 overflow-hidden bg-slate-800">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                      <p className="text-sm text-slate-400 mb-6 flex-grow">{product.description}</p>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-2xl font-black text-cyan-400">₹{product.price.toLocaleString('en-IN')}</span>
                        <button onClick={() => addToCart(product)} className="px-4 py-2 bg-slate-800 hover:bg-cyan-600 border border-slate-700 rounded-xl transition-colors font-bold">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === ACADEMY TAB === */}
        {activeTab === 'academy' && (
          <div className="animate-in fade-in duration-500 pt-8 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-black text-white mb-4">Tinkerer Academy</h1>
                <p className="text-xl text-slate-400">Master the engineering behind your prints.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Assembly Guides */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold mb-6 flex items-center">
                    <Video className="w-6 h-6 mr-3 text-indigo-400" /> Assembly Guides
                  </h3>
                  <div className="space-y-4">
                    {ASSEMBLY_GUIDES.map(guide => (
                      <div key={guide.id} className="flex items-center p-4 bg-slate-950 border border-slate-800 rounded-2xl cursor-pointer hover:border-indigo-500/50">
                        <PlayCircle className="w-10 h-10 text-indigo-400 mr-4" />
                        <div>
                          <h4 className="font-bold text-slate-200">{guide.title}</h4>
                          <p className="text-xs text-slate-500">{guide.level} • {guide.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Classes */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold mb-6 flex items-center">
                    <MonitorPlay className="w-6 h-6 mr-3 text-cyan-400" /> Live Interactive Training
                  </h3>
                  <div className="space-y-4">
                    {LIVE_CLASSES.map(cls => (
                      <div key={cls.id} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl">
                        <div className="flex items-center text-cyan-400 text-sm font-bold mb-2">
                          <Calendar className="w-4 h-4 mr-2" /> {cls.date}
                        </div>
                        <h4 className="font-bold text-lg text-slate-100">{cls.title}</h4>
                        <p className="text-sm text-slate-500 mt-1 mb-4">Instructor: {cls.instructor}</p>
                        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-colors">
                          Book Spot
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Cart Sidebar Backdrop */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setIsCartOpen(false)} />
      )}

      {/* Cart Sidebar */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-96 bg-slate-900 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="text-2xl font-bold flex items-center">
            <ShoppingCart className="w-6 h-6 mr-3 text-indigo-400" /> Cart
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <p className="text-slate-500 text-center mt-10">Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-4 bg-slate-800 rounded-xl">
                <div className="flex-1">
                  <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                  <p className="text-indigo-400 font-bold text-sm mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                  <div className="flex items-center mt-3 bg-slate-900 rounded-lg w-max border border-slate-700">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 px-2 hover:text-indigo-400"><Minus className="w-3 h-3" /></button>
                    <span className="px-2 text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 px-2 hover:text-indigo-400"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-rose-400 hover:text-rose-300">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-800 bg-slate-950">
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Total:</span>
              <span className="text-indigo-400">₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <button onClick={handleCheckout} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-white transition-colors">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {/* Checkout Modals */}
      {checkoutStatus === 'details' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl my-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold flex items-center">
                <Package className="w-6 h-6 mr-3 text-indigo-400" /> Shipping Details
              </h3>
              <button onClick={closeCheckoutModal} className="text-slate-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleCustomerSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                  <input required type="text" name="name" value={customerDetails.name} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                  <input required type="email" name="email" value={customerDetails.email} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500" placeholder="john@example.com" />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-1">Phone Number (10 Digits)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-slate-500">+91</span>
                    <input required type="tel" name="phone" value={customerDetails.phone} onChange={handleInputChange} maxLength="10" className={`w-full bg-slate-950 border ${phoneError ? 'border-rose-500' : 'border-slate-800'} rounded-xl pl-12 pr-4 py-3 outline-none focus:border-indigo-500`} placeholder="9876543210" />
                  </div>
                  {phoneError && <p className="text-rose-500 text-xs mt-1">{phoneError}</p>}
                </div>

                {/* Single set of address fields */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-1">Street Address</label>
                  <input required type="text" name="street" value={customerDetails.street} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500" placeholder="123 Maker St" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">State</label>
                  <select required name="state" value={customerDetails.state} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="" disabled>Select a State</option>
                    {Object.keys(STATE_CITY_MAP).sort().map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">City</label>
                  <select required name="city" value={customerDetails.city} onChange={handleInputChange} disabled={!customerDetails.state} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 disabled:opacity-50 cursor-pointer">
                    <option value="" disabled>Select a City</option>
                    {customerDetails.state && STATE_CITY_MAP[customerDetails.state].sort().map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-1">ZIP / Postal Code</label>
                  <input required type="text" name="zip" value={customerDetails.zip} onChange={handleInputChange} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-500" placeholder="600001" />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={closeCheckoutModal} className="px-6 py-3 bg-slate-800 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-white flex items-center">
                  Place Order <ChevronRight className="w-5 h-5 ml-1" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {checkoutStatus === 'processing' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 p-8 rounded-3xl text-center border border-indigo-500/30">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-bold mb-2">Processing Order...</h3>
            <p className="text-slate-400 text-sm">Securely routing your details.</p>
          </div>
        </div>
      )}

      {checkoutStatus === 'success' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 p-8 rounded-3xl text-center max-w-sm w-full border border-indigo-500/30">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Order Confirmed!</h3>
            <p className="text-slate-400 mb-6">Your customized parts will be printed soon.</p>
            <button onClick={closeCheckoutModal} className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold">
              Return to Store
            </button>
          </div>
        </div>
      )}
	{showAuth && (
        <Auth 
          onClose={() => setShowAuth(false)} 
          onLogin={(userData) => setUser(userData)} 
        />
      )}
    </div>
  );
}