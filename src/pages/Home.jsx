import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Heart, Star, Globe, Package, ShoppingBag, X, ChevronRight, ChevronLeft, Menu } from 'lucide-react';

const Instagram = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import initialProducts from '../data/products.json';

// Components
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-beryl-pink rounded-full flex items-center justify-center">
        <Heart className="text-beryl-text fill-beryl-text" size={20} />
      </div>
      <h1 className="text-xl font-bold tracking-tight text-beryl-text">Beryl Crochet</h1>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium">
      <a href="#home" className="hover:text-beryl-accent transition-colors font-semibold">Home</a>
      <a href="#catalogue" className="hover:text-beryl-accent transition-colors font-semibold">Catalogue</a>
      <a href="#about" className="hover:text-beryl-accent transition-colors font-semibold">About</a>
    </div>
    <div className="flex items-center gap-4">
       <a href="/admin" className="text-[10px] uppercase font-bold text-beryl-text/30 hover:text-beryl-text transition-colors">Admin</a>
       <button className="p-2 md:hidden">
         <Menu size={24} />
       </button>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <img src="/images/hero_bg.png" alt="Background" className="w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-beryl-cream/50 via-transparent to-beryl-cream" />
    </div>
    
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-2xl"
    >
      <span className="inline-block px-4 py-1.5 bg-beryl-pink text-beryl-text text-xs font-bold rounded-full mb-6 uppercase tracking-[0.2em]">Handmade with Love</span>
      <h2 className="text-5xl md:text-7xl font-bold text-beryl-text mb-6 leading-tight">
        Beryl Crochet
      </h2>
      <p className="text-lg md:text-xl text-beryl-text/80 mb-10 leading-relaxed font-light">
        Where yarn takes shape. Handmade Crochet Creations crafted with patience and precision.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href="#catalogue" 
          className="px-10 py-4 bg-beryl-text text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all"
        >
          Browse Collection
        </a>
        <a 
          href="https://instagram.com/berylcrochet_" 
          target="_blank"
          className="px-10 py-4 border-2 border-beryl-text text-beryl-text rounded-full font-semibold hover:bg-beryl-text hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <Instagram size={20} />
          Follow Us
        </a>
      </div>
    </motion.div>
  </section>
);

const TrustBadge = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center p-6 text-center">
    <div className="w-16 h-16 bg-beryl-lavender rounded-3xl flex items-center justify-center mb-4 rotate-3 hover:rotate-0 transition-transform shadow-sm">
      <Icon className="text-beryl-accent" size={32} />
    </div>
    <h4 className="font-bold text-beryl-text mb-1">{title}</h4>
    <p className="text-sm text-beryl-text/60">{desc}</p>
  </div>
);

const Trust = () => (
  <section className="py-20 px-6 bg-white/30 backdrop-blur-sm">
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
      <TrustBadge icon={Heart} title="Handmade with care" desc="Every piece is uniquely crafted" />
      <TrustBadge icon={Star} title="Custom orders" desc="Made specifically for you" />
      <TrustBadge icon={Globe} title="Worldwide shipping" desc="Delivering love globally" />
      <TrustBadge icon={Package} title="No COD" desc="Safe & Secure prepaid orders" />
    </div>
  </section>
);

const ProductCard = ({ product, onClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
    onClick={() => onClick(product)}
  >
    <div className="aspect-[4/5] overflow-hidden">
      <img 
        src={product.images[0]} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase text-beryl-text tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Quick View
      </div>
    </div>
    <div className="p-6">
      <p className="text-[10px] uppercase tracking-widest text-beryl-accent font-bold mb-2">{product.category}</p>
      <h3 className="text-lg font-bold text-beryl-text mb-2 line-clamp-1">{product.name}</h3>
      <div className="flex justify-between items-center">
        <p className="text-beryl-text font-semibold">{product.price}</p>
        <div className="w-8 h-8 rounded-full bg-beryl-pink flex items-center justify-center text-beryl-text group-hover:bg-beryl-accent group-hover:text-white transition-colors">
          <ChevronRight size={16} />
        </div>
      </div>
    </div>
  </motion.div>
);

const ProductModal = ({ product, onClose }) => {
  const [activeImg, setActiveImg] = useState(0);
  
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-beryl-text/40 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl bg-beryl-cream rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-beryl-text hover:bg-white shadow-sm transition-all"
        >
          <X size={20} />
        </button>

        <div className="md:w-3/5 relative bg-white">
          <div className="h-[40vh] md:h-[70vh] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImg}
                src={product.images[activeImg]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {product.images.map((_, i) => (
              <button 
                key={i}
                onClick={(e) => { e.stopPropagation(); setActiveImg(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${activeImg === i ? 'bg-beryl-accent w-8' : 'bg-beryl-text/20'}`}
              />
            ))}
          </div>
        </div>

        <div className="md:w-2/5 p-8 sm:p-12 overflow-y-auto custom-scrollbar flex flex-col">
          <div className="mb-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-beryl-accent mb-4 block">{product.category}</span>
            <h2 className="text-3xl font-bold text-beryl-text mb-4">{product.name}</h2>
            <p className="text-2xl text-beryl-text/60 mb-8 font-light">{product.price}</p>
            
            <div className="space-y-6 mb-10">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-beryl-text/40 mb-2 text-[10px]">Description</h4>
                <p className="text-beryl-text/80 leading-relaxed">{product.description}</p>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-beryl-pink/30 rounded-2xl border border-beryl-pink/50">
                <Package className="text-beryl-accent" size={20} />
                <p className="text-sm font-medium text-beryl-text">Custom made: <span className="font-bold">{product.deliveryTime}</span></p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <p className="text-[10px] text-center text-beryl-accent font-bold uppercase tracking-widest animate-pulse">Only few slots available for this month!</p>
            <a 
              href={`https://instagram.com/berylcrochet_`}
              target="_blank"
              className="w-full py-5 bg-beryl-text text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-beryl-text/20 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Instagram size={22} />
              Message to Order
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState(initialProducts);

  useEffect(() => {
    // Load custom products from local storage if any
    const customProducts = JSON.parse(localStorage.getItem('beryl_products') || '[]');
    if (customProducts.length > 0) {
      setProducts([...initialProducts, ...customProducts]);
    }
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProduct]);

  return (
    <div className="bg-beryl-cream min-h-screen text-beryl-text selection:bg-beryl-pink selection:text-beryl-text font-sans">
      <Navbar />
      <Hero />
      <Trust />
      
      <section id="catalogue" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-beryl-text mb-4">Our Collection</h2>
          <p className="text-beryl-text/60 max-w-md mx-auto">Discover our handcrafted pieces, each made with passion and precision.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} onClick={setSelectedProduct} />
          ))}
        </div>
      </section>

      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative">
            <div className="w-full aspect-square bg-beryl-pink rounded-[3rem] rotate-3" />
            <div className="absolute inset-0 w-full aspect-square bg-beryl-lavender rounded-[3rem] -rotate-3 overflow-hidden shadow-2xl">
               <img src="/images/crochet_bunny.png" alt="About" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:w-1/2">
            <span className="text-beryl-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Story</span>
            <h2 className="text-4xl font-bold text-beryl-text mb-6">Handmade with Love, Woven with Care.</h2>
            <div className="space-y-4 text-beryl-text/70 leading-relaxed text-lg">
              <p>Beryl Crochet started as a small dream to bring the warmth of handmade art into modern homes. Every stitch we make is a testament to the slow-fashion movement.</p>
              <p>Based in India, we ship our creations Pan India and Worldwide. Whether it's a cozy cardigan or a cute plushie, we ensure it's made exactly how you imagined.</p>
            </div>
            <div className="mt-10 flex gap-8">
              <div>
                <p className="text-3xl font-bold text-beryl-text">500+</p>
                <p className="text-sm text-beryl-text/50 uppercase tracking-widest font-bold">Happy Clients</p>
              </div>
              <div className="w-px h-12 bg-beryl-text/10" />
              <div>
                <p className="text-3xl font-bold text-beryl-text">100%</p>
                <p className="text-sm text-beryl-text/50 uppercase tracking-widest font-bold">Handmade</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto bg-beryl-text rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-beryl-accent/20 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-beryl-pink/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Have a custom idea?</h2>
            <p className="text-white/70 text-xl mb-10 max-w-xl mx-auto">Let’s create it together 💜 Whether it's a specific color or a unique pattern, we're here to bring your vision to life.</p>
            <a 
              href="https://instagram.com/berylcrochet_" 
              target="_blank"
              className="inline-flex items-center gap-3 px-10 py-5 bg-beryl-pink text-beryl-text rounded-2xl font-bold text-lg hover:bg-white hover:scale-105 transition-all"
            >
              <Instagram size={24} />
              Message on Instagram
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-beryl-text/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Heart className="text-beryl-accent fill-beryl-accent" size={20} />
            <span className="font-bold text-beryl-text text-xl">Beryl Crochet</span>
          </div>
          <div className="flex gap-6 text-sm font-semibold text-beryl-text/60">
            <a href="https://instagram.com/berylcrochet_" className="hover:text-beryl-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-beryl-accent transition-colors">WhatsApp</a>
          </div>
          <p className="text-sm text-beryl-text/40">© 2024 Beryl Crochet. All rights reserved.</p>
        </div>
      </footer>

      <motion.a 
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        href="https://instagram.com/berylcrochet_"
        target="_blank"
        className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/30"
      >
        <Instagram size={30} />
      </motion.a>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
