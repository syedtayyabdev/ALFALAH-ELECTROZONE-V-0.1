
import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, User, Menu, X, Star, Heart, Send, Sparkles, ChevronRight, Zap, CheckCircle2, Plus, Minus, Trash2, LayoutGrid, ArrowLeft, Shield, Info, Truck, Award, ThumbsUp, MessageSquare, RefreshCcw, GitCompare, Scale, ZoomIn, Box, Smartphone, Headphones, Tablet, Laptop, Watch, Speaker, CreditCard, Calendar, Calculator, Check, Maximize2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, CATEGORIES, FEATURES, getIcon } from './constants';
import { Product, Message, CartItem } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [compareItems, setCompareItems] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Welcome to Alfalah Electrozone! How can I help you today?', sender: 'ai', timestamp: new Date() }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = (e.currentTarget.elements.namedItem('chatInput') as HTMLInputElement).value;
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    e.currentTarget.reset();

    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Expert sales advisor for Alfalah Electrozone. User: ${input}. Mention 0% installments and genuine warranty.`,
        config: {
          systemInstruction: "Alfalah Electrozone Branding: Bold Red 'A'. Fast delivery, easy installments, premium tech."
        }
      });
      
      const aiMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        text: response.text || "I'm here to help you choose the best electronics!", 
        sender: 'ai', 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const filteredProducts = PRODUCTS.filter(p => 
    (activeCategory === 'all' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const ProductDetailPage = ({ product }: { product: Product }) => {
    const [activeImg, setActiveImg] = useState(product.image);
    const [selectedTenure, setSelectedTenure] = useState(12);
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
    const [isZooming, setIsZooming] = useState(false);

    const galleryImages = [
      product.image,
      `https://picsum.photos/seed/${product.id}-1/800/800`,
      `https://picsum.photos/seed/${product.id}-2/800/800`,
      `https://picsum.photos/seed/${product.id}-3/800/800`,
      `https://picsum.photos/seed/${product.id}-4/800/800`,
    ];

    const installmentPlans = [
      { months: 3, processingFee: 0, label: '3 Months' },
      { months: 6, processingFee: 250, label: '6 Months' },
      { months: 12, processingFee: 500, label: '12 Months' },
    ];

    const currentPlan = installmentPlans.find(p => p.months === selectedTenure) || installmentPlans[2];
    const totalCost = product.price + currentPlan.processingFee;
    const monthlyPayment = Math.ceil(totalCost / selectedTenure);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
      const x = ((e.pageX - left - window.scrollX) / width) * 100;
      const y = ((e.pageY - top - window.scrollY) / height) * 100;
      setZoomPos({ x, y });
    };

    return (
      <div className="animate-in fade-in duration-500 w-full max-w-[1400px] mx-auto px-4 md:px-8 py-6 md:py-12 space-y-8 md:space-y-12">
        <nav className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest overflow-x-auto no-scrollbar py-2">
          <span className="cursor-pointer hover:text-red-600 transition-colors whitespace-nowrap" onClick={() => setSelectedProduct(null)}>Home</span>
          <ChevronRight size={12} className="shrink-0" />
          <span className="cursor-pointer hover:text-red-600 transition-colors whitespace-nowrap" onClick={() => { setActiveCategory(product.category); setSelectedProduct(null); }}>{product.category}</span>
          <ChevronRight size={12} className="shrink-0" />
          <span className="text-slate-900 line-clamp-1 whitespace-nowrap">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Gallery Area */}
          <div className="lg:col-span-6 space-y-6">
            <div 
              className="bg-white rounded-[32px] border-2 border-slate-100 aspect-square flex items-center justify-center p-6 relative overflow-hidden shadow-sm group cursor-crosshair"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={activeImg} 
                alt={product.name} 
                className={`w-full h-full object-contain transition-opacity duration-300 ${isZooming ? 'opacity-0' : 'opacity-100'}`} 
              />
              {isZooming && (
                <div 
                  className="absolute inset-0 pointer-events-none z-10 hidden md:block"
                  style={{
                    backgroundImage: `url(${activeImg})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: '250%',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
              )}
              <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
                <div className="bg-red-600 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">-{product.discount}</div>
                <div className="hidden md:flex bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest items-center gap-2 border border-slate-200">
                  <Maximize2 size={12} /> Hover to Zoom
                </div>
              </div>
            </div>
            <div className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar py-2 px-1">
              {galleryImages.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImg(img)} 
                  className={`w-16 h-16 md:w-24 md:h-24 bg-white rounded-2xl border-2 shrink-0 p-2 transition-all overflow-hidden ${activeImg === img ? 'border-red-600 shadow-md scale-105' : 'border-slate-100 opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Area */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-1.5 bg-red-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">
                    <Award size={14} /> Official Warranty
                 </div>
              </div>
              <h1 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className={`fill-yellow-400 ${s <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-slate-200'}`} />)}
                  <span className="ml-2 text-sm font-black text-slate-800">{product.rating}</span>
                </div>
              </div>
            </div>

            {/* Installment Section */}
            <div className="bg-white rounded-[40px] border border-slate-200 p-6 md:p-10 space-y-6 md:space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-bl-[100px] pointer-events-none"></div>
              
              <div className="space-y-1">
                <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest">Special Price</p>
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">Rs {product.price.toLocaleString()}</span>
                  <span className="text-green-600 text-[10px] md:text-xs font-black bg-green-50 px-2 py-1 rounded-lg border border-green-100 uppercase">Save {product.discount}</span>
                </div>
              </div>

              {/* Calculator UI */}
              <div className="bg-[#f8f9fa] p-5 md:p-8 rounded-[32px] border border-slate-100 space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/50 pb-4">
                  <Calculator size={20} className="text-red-600" />
                  <h4 className="text-[11px] md:text-sm font-black text-slate-900 uppercase tracking-widest">Installment Calculator</h4>
                </div>
                
                <div className="grid grid-cols-3 gap-2 md:gap-4">
                  {installmentPlans.map((plan) => (
                    <button 
                      key={plan.months} 
                      onClick={() => setSelectedTenure(plan.months)} 
                      className={`py-3 md:py-4 rounded-2xl border-2 text-[10px] md:text-xs font-black uppercase transition-all flex flex-col items-center gap-0.5 ${selectedTenure === plan.months ? 'border-red-600 bg-red-50 text-red-600 shadow-sm' : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'}`}
                    >
                      <span className="text-[8px] md:text-[9px] opacity-60">Months</span>
                      {plan.months}
                    </button>
                  ))}
                </div>

                <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest">Monthly Payment</span>
                    <span className="text-lg md:text-2xl font-black text-red-600">Rs {monthlyPayment.toLocaleString()}</span>
                  </div>
                  <div className="h-px bg-slate-100 w-full"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Processing Fee</span>
                      <span className="text-xs md:text-sm font-black text-slate-900">Rs {currentPlan.processingFee.toLocaleString()}</span>
                    </div>
                    <div className="space-y-1 text-right">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Total Cost</span>
                      <span className="text-xs md:text-sm font-black text-slate-900">Rs {totalCost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest justify-center">
                  <CheckCircle2 size={12} className="text-green-500" />
                  No hidden charges • 0% interest on selected banks
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button 
                  onClick={() => addToCart(product)} 
                  className="flex-1 bg-red-600 text-white py-5 rounded-[24px] font-black text-sm md:text-base shadow-xl hover:bg-red-700 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-3"
                >
                  <ShoppingCart size={20} strokeWidth={3} /> Add to Cart
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                <Shield className="text-green-500" size={20} />
                <div>
                  <p className="text-[10px] font-black text-slate-900 uppercase">Secure</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase leading-none">Checkout</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                <Truck className="text-blue-500" size={20} />
                <div>
                  <p className="text-[10px] font-black text-slate-900 uppercase">Express</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase leading-none">Shipping</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#f1f3f6] ${isCartOpen || isCompareOpen ? 'overflow-hidden' : ''} overflow-x-hidden w-full`}>
      <div className="bg-[#1a1a1a] text-white text-[9px] md:text-xs py-3 text-center font-black tracking-widest uppercase overflow-hidden shrink-0 w-full">
        <div className="animate-marquee whitespace-nowrap flex gap-10">
          <span>OFFICIAL BRAND WARRANTY • FASTEST DELIVERY NATIONWIDE • 100% GENUINE PRODUCTS</span>
          <span className="text-red-600">EASY 0% INSTALLMENT PLANS AVAILABLE NOW ON ALL MOBILES</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm shrink-0 w-full">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-6">
          <div className="flex items-center gap-1.5 cursor-pointer shrink-0" onClick={() => {setActiveCategory('all'); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' });}}>
            <div className="text-2xl md:text-3xl font-black tracking-tighter flex items-center leading-none">
              <span className="text-red-600">A</span>
              <span className="text-slate-900 uppercase">LFALAH</span>
            </div>
          </div>
          <div className="flex-1 max-w-2xl relative hidden sm:block">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full bg-[#f8f9fa] border-2 border-transparent rounded-2xl py-3 pl-5 pr-12 text-sm font-bold focus:bg-white focus:border-red-600/20 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-6 shrink-0">
            <button className="flex flex-col items-center gap-0.5 group" onClick={() => compareItems.length > 0 && setIsCompareOpen(true)}>
               <div className={`p-2 rounded-xl md:rounded-2xl transition-all ${compareItems.length > 0 ? 'bg-red-600 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}`}>
                 <Scale size={20} className="md:w-5 md:h-5" />
               </div>
            </button>
            <button className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-slate-50 text-slate-700 hover:bg-slate-100 transition-all relative shadow-sm" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart size={20} className="md:w-5 md:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] md:text-[9px] font-black w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="sm:hidden p-2 rounded-xl bg-slate-50 text-slate-900 active:bg-slate-100"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full overflow-x-hidden">
        {selectedProduct ? (
          <ProductDetailPage product={selectedProduct} />
        ) : (
          <div className="w-full">
            <div className="sm:hidden px-4 pt-4">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search Mobiles, AirPods..." 
                    className="w-full bg-white border border-slate-200 rounded-2xl py-3.5 pl-6 pr-12 text-sm font-bold shadow-sm outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600" />
               </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 space-y-12">
              <section className="relative h-64 sm:h-72 md:h-[500px] rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl bg-gradient-to-br from-red-600 via-red-700 to-slate-900 flex items-center justify-center md:justify-start">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10 px-8 sm:px-16 md:px-24 text-center md:text-left space-y-6 md:space-y-10">
                  <div className="inline-flex items-center gap-2 bg-yellow-400 text-slate-900 px-5 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest animate-subtle-pulse shadow-2xl mx-auto md:mx-0">
                    <Zap size={16} className="fill-current" /> Pay with Easy Monthly Installments
                  </div>
                  <h2 className="text-4xl sm:text-6xl md:text-8xl font-black leading-tight drop-shadow-2xl tracking-tighter text-white">
                    Latest Tech. <br/><span className="text-red-200">Easy Plans.</span>
                  </h2>
                  <div className="flex gap-4 justify-center md:justify-start">
                    <button className="bg-white text-red-700 px-10 md:px-16 py-4 md:py-6 rounded-3xl font-black text-xs md:text-xl hover:scale-105 transition-all shadow-2xl active:scale-95 uppercase tracking-widest">
                      Explore Deals
                    </button>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {FEATURES.map((f, i) => (
                  <div key={i} className="bg-white p-5 md:p-8 rounded-[32px] flex flex-col sm:flex-row items-center gap-4 border border-slate-100 shadow-sm transition-all hover:shadow-xl group text-center sm:text-left">
                    <div className="w-10 h-10 md:w-16 md:h-16 rounded-[20px] bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-red-50 group-hover:text-red-600 transition-colors shadow-inner">
                      {React.cloneElement(f.icon as React.ReactElement, { size: 24, className: "md:w-9 md:h-9" })}
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs md:text-base font-black text-slate-900 uppercase tracking-widest leading-tight mb-1 truncate">{f.title}</h5>
                      <p className="text-[9px] md:text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none truncate">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <section className="space-y-10 pb-20">
                <div className="flex items-center justify-between border-b-4 border-slate-100 pb-6">
                  <div className="space-y-1">
                    <p className="text-red-600 font-black text-[10px] md:text-xs uppercase tracking-[0.4em] leading-none mb-1">Elite Selection</p>
                    <h3 className="text-2xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase">Featured Gadgets</h3>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                  {filteredProducts.map(product => {
                    const monthly = Math.ceil(product.price / 12);
                    return (
                      <div 
                        key={product.id} 
                        className="bg-white rounded-[32px] md:rounded-[56px] border border-slate-50 overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col h-full cursor-pointer relative group" 
                        onClick={() => { setSelectedProduct(product); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      >
                        <div className="relative aspect-square p-4 md:p-8 bg-slate-50/50 flex items-center justify-center overflow-hidden">
                          <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out" />
                          <div className="absolute top-4 left-4">
                             <div className="bg-red-600 text-white text-[8px] md:text-[10px] font-black px-2 md:px-4 py-1.5 md:py-2 rounded-full uppercase tracking-wider shadow-2xl">-{product.discount}</div>
                          </div>
                        </div>
                        <div className="p-4 md:p-10 flex flex-col flex-1 bg-white relative">
                          <div className="flex items-center justify-between mb-2 md:mb-5">
                            <span className="text-[8px] md:text-[10px] font-black text-slate-300 uppercase tracking-widest truncate">{product.brand}</span>
                            <div className="flex items-center gap-1 bg-yellow-400/10 px-1.5 py-0.5 rounded-lg shrink-0">
                               <Star size={10} className="fill-yellow-400 text-yellow-400 md:w-3 md:h-3" />
                               <span className="text-[9px] md:text-[10px] font-black text-yellow-700">{product.rating}</span>
                            </div>
                          </div>
                          <h4 className="text-[11px] md:text-xl font-black text-slate-800 line-clamp-2 leading-tight md:leading-snug mb-3 md:mb-5 h-8 md:h-16 group-hover:text-red-600 transition-colors">{product.name}</h4>
                          <div className="mt-auto space-y-3 md:space-y-6">
                            <div className="flex flex-col gap-1 md:gap-2">
                               <span className="text-base md:text-3xl font-black text-slate-900 tracking-tighter leading-none">Rs {product.price.toLocaleString()}</span>
                               <div className="bg-red-50/50 border border-red-100 text-red-600 px-2 py-1 md:py-2 md:px-3 rounded-xl flex items-center justify-between text-[10px] md:text-sm font-black shadow-inner overflow-hidden">
                                  <span className="text-[7px] md:text-[10px] opacity-60 uppercase tracking-widest whitespace-nowrap">Monthly</span>
                                  <span className="text-[10px] md:text-sm whitespace-nowrap ml-1 md:ml-2">Rs {monthly.toLocaleString()}</span>
                               </div>
                            </div>
                            <button 
                              onClick={(e) => { e.stopPropagation(); addToCart(product); }} 
                              className="w-full bg-slate-900 text-white py-3 md:py-5 rounded-2xl md:rounded-[32px] text-[10px] md:text-sm font-black uppercase tracking-widest hover:bg-red-600 transition-all active:scale-95 shadow-xl group-hover:shadow-red-200"
                            >
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-100 pt-16 md:pt-20 pb-16 px-6 shrink-0 w-full overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-24">
          <div className="space-y-6 md:space-y-8">
            <div className="text-4xl font-black tracking-tighter flex items-center leading-none">
              <span className="text-red-600">A</span><span className="text-slate-900 uppercase">LFALAH</span>
            </div>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-tight leading-relaxed opacity-80">Pakistan's Premium tech destination. Fast delivery, 0% installments, and genuine official products.</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h5 className="font-black mb-6 md:mb-8 text-[11px] uppercase tracking-[0.4em] text-slate-900 border-b-4 border-red-600 w-fit pb-3">Expert Support</h5>
              <div className="bg-slate-900 text-white p-6 md:p-10 rounded-[40px] shadow-2xl space-y-4">
                 <p className="text-red-400 text-[10px] font-black uppercase tracking-widest">24/7 Helpline</p>
                 <p className="text-2xl md:text-3xl font-black tracking-tighter">021-111-ALF-786</p>
              </div>
            </div>
            <div className="space-y-6">
               <h5 className="font-black text-[11px] uppercase tracking-[0.4em] text-slate-900">Information</h5>
               <ul className="space-y-4 text-slate-400 text-xs font-black uppercase tracking-widest">
                  <li className="hover:text-red-600 cursor-pointer transition-colors">Installment Plans</li>
                  <li className="hover:text-red-600 cursor-pointer transition-colors">Warranty Policy</li>
               </ul>
            </div>
          </div>
        </div>
      </footer>

      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)} 
          className="fixed bottom-8 right-8 w-14 h-14 md:w-24 md:h-24 bg-red-600 text-white rounded-[24px] md:rounded-[40px] shadow-[0_30px_60px_-15px_rgba(220,38,38,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 border-[4px] md:border-[6px] border-white group"
        >
          <Sparkles size={24} className="md:w-10 md:h-10 group-hover:rotate-12 transition-transform duration-500" />
        </button>
      )}

      {isChatOpen && (
        <div className="fixed bottom-0 right-0 md:bottom-10 md:right-10 w-full md:w-[450px] h-full md:h-[600px] bg-white md:rounded-[48px] shadow-2xl z-[60] flex flex-col overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-10 duration-700">
          <div className="p-6 md:p-8 bg-slate-900 text-white flex items-center justify-between shadow-2xl shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center border border-white/20">
                <Sparkles size={20} className="animate-pulse md:w-6 md:h-6" />
              </div>
              <div>
                <h4 className="font-black text-sm md:text-base uppercase tracking-widest leading-none mb-1">Shopping Advisor</h4>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">Always Online</span>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:bg-white/10 rounded-2xl transition-colors"><X size={24} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 md:p-5 rounded-[24px] md:rounded-[28px] text-xs md:text-sm font-bold shadow-sm leading-relaxed ${m.sender === 'user' ? 'bg-red-600 text-white rounded-tr-none shadow-red-200 shadow-lg' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isAiLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-[24px] shadow-sm border border-slate-100 flex gap-2">
                   <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce delay-100"></div>
                   <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={handleSendMessage} className="p-4 md:p-8 bg-white border-t border-slate-50 shrink-0">
            <div className="flex gap-2 md:gap-3 bg-slate-50 p-2 rounded-2xl md:rounded-[28px] border border-slate-100 shadow-inner">
              <input name="chatInput" type="text" placeholder="Type..." className="flex-1 bg-transparent py-2 md:py-3 px-3 md:px-5 text-xs md:text-sm font-bold outline-none text-slate-900" autoComplete="off" />
              <button type="submit" className="bg-red-600 text-white w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl hover:bg-red-700 active:scale-90 transition-all shadow-xl flex items-center justify-center shrink-0">
                <Send size={18} md:size={22} />
              </button>
            </div>
          </form>
        </div>
      )}

      {isCartOpen && (
        <>
          <div className="fixed inset-0 bg-slate-900/60 z-[70] backdrop-blur-sm animate-in fade-in duration-500" onClick={() => setIsCartOpen(false)}></div>
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[80] flex flex-col animate-in slide-in-from-right duration-500 rounded-l-[24px] md:rounded-l-[48px] border-l border-slate-100 overflow-hidden">
            <div className="p-5 md:p-10 border-b flex items-center justify-between bg-white shrink-0">
               <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-xl shadow-red-100">
                    <ShoppingCart size={20} md:size={28} strokeWidth={3} />
                  </div>
                  <div>
                    <h2 className="text-lg md:text-2xl font-black text-slate-900 leading-none mb-1 uppercase tracking-tight">Your Cart</h2>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{cartCount} Items</p>
                  </div>
               </div>
               <button onClick={() => setIsCartOpen(false)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:bg-red-50 hover:text-red-600 rounded-xl md:rounded-2xl transition-all border border-slate-100">
                <X size={20} md:size={24} strokeWidth={3} className="text-slate-900" />
               </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 bg-white/50">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 md:space-y-8 opacity-20">
                  <ShoppingCart size={48} md:size={80} strokeWidth={1} />
                  <p className="font-black uppercase tracking-widest text-xs md:text-sm">Cart is Empty</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.product.id} className="flex gap-4 md:gap-6 items-center bg-white p-4 md:p-6 rounded-[20px] md:rounded-[32px] border border-slate-100 shadow-sm hover:border-red-100 transition-all group">
                    <div className="w-14 h-14 md:w-20 md:h-20 bg-slate-50 rounded-xl md:rounded-2xl p-2 shrink-0 overflow-hidden shadow-inner flex items-center justify-center">
                      <img src={item.product.image} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[10px] md:text-sm font-black text-slate-900 line-clamp-1 mb-1 uppercase tracking-tight">{item.product.name}</h4>
                      <p className="text-red-600 font-black text-xs md:text-base leading-none">Rs {item.product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3 md:gap-4 mt-2 md:mt-3">
                        <div className="flex items-center gap-2 md:gap-3 bg-slate-100 p-1 rounded-lg md:rounded-xl border border-slate-200">
                           <button onClick={() => updateQuantity(item.product.id, -1)} className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center hover:bg-white rounded-lg text-slate-900 transition-colors"><Minus size={10} /></button>
                           <span className="w-4 md:w-6 text-center text-[10px] md:text-sm font-black text-slate-900">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.product.id, 1)} className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center hover:bg-white rounded-lg text-slate-900 transition-colors"><Plus size={10} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-slate-300 hover:text-red-600 p-1"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="p-5 md:p-10 border-t bg-slate-50 space-y-4 md:space-y-6 shrink-0">
                <div className="flex justify-between items-end">
                  <span className="font-black text-slate-400 uppercase text-[9px] md:text-xs tracking-widest">Total Payable</span>
                  <span className="text-xl md:text-3xl font-black text-slate-900 tracking-tighter leading-none">Rs {cartTotal.toLocaleString()}</span>
                </div>
                <button className="w-full bg-red-600 text-white py-4 md:py-6 rounded-2xl md:rounded-[32px] font-black uppercase text-xs md:text-base shadow-2xl shadow-red-200 hover:bg-red-700 active:scale-95 transition-all">Proceed to Checkout</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default App;
