import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ArrowRight, Download, PackageOpen, LayoutGrid, List, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  specs: string;
  image_url: string;
}

const CATEGORIES = [
  'All', 
  'Substation structure', 
  'Earthing materials', 
  'Rural electrification Works', 
  'Cable Tray perforated, ladder & Raceway', 
  'PEB Structure', 
  'Foundation bolts'
];

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load products', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = products;
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredProducts(result);
  }, [activeCategory, searchQuery, products]);

  return (
    <div className="pt-24 pb-20 min-h-screen industrial-grid bg-paper">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="max-w-2xl">
             <motion.span 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand mb-4 block"
             >
               Industrial Catalogue
             </motion.span>
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-5xl sm:text-7xl font-black italic uppercase tracking-tighter text-ink leading-[0.8]"
             >
               Precision <br /><span className="text-brand outline-text">Hardware</span>
             </motion.h1>
          </div>
          <div className="flex items-center gap-2 p-1 bg-white border border-line rounded-xl">
             <button 
               onClick={() => setViewMode('grid')}
               className={cn("p-3 rounded-lg transition-all", viewMode === 'grid' ? "bg-brand text-white shadow-lg" : "text-ink/30 hover:text-ink")}
             >
               <LayoutGrid size={18} />
             </button>
             <button 
               onClick={() => setViewMode('list')}
               className={cn("p-3 rounded-lg transition-all", viewMode === 'list' ? "bg-brand text-white shadow-lg" : "text-ink/30 hover:text-ink")}
             >
               <List size={18} />
             </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white border border-line rounded-3xl p-4 lg:p-6 mb-16 shadow-sm flex flex-col lg:flex-row gap-6 items-center justify-between">
          <div className="flex overflow-x-auto scrollbar-none w-full lg:w-auto gap-2 pb-2 lg:pb-0">
            <div className="flex gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all border whitespace-nowrap",
                    activeCategory === cat 
                      ? "bg-brand border-brand text-white shadow-lg shadow-brand/20" 
                      : "bg-paper border-transparent text-ink/40 hover:bg-ink hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full lg:w-96">
            <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-ink/30" />
            <input 
              type="text" 
              placeholder="Query technical database..."
              className="w-full pl-14 pr-6 py-4 bg-paper/50 border border-transparent rounded-2xl text-sm focus:outline-none focus:border-brand focus:bg-white transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               className="relative"
             >
               <Zap size={48} className="text-brand" />
               <motion.div 
                 animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute inset-0 bg-brand/30 rounded-full blur-2xl"
               />
             </motion.div>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-ink/30 animate-pulse">Synchronizing Enterprise Database...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div 
            layout
            className={cn(
              "grid gap-8",
              viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
            )}
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: i * 0.05,
                    ease: [0.215, 0.61, 0.355, 1] 
                  }}
                  whileHover={{ y: -10 }}
                  className={cn(
                    "group bg-white border border-line rounded-3xl overflow-hidden hover:border-brand hover:shadow-2xl shadow-ink/5 transition-all duration-500",
                    viewMode === 'list' && "flex flex-col sm:flex-row sm:items-center"
                  )}
                >
                  <div className={cn(
                    "relative overflow-hidden bg-paper",
                    viewMode === 'grid' ? "aspect-square" : "w-full sm:w-64 h-64 flex-shrink-0"
                  )}>
                    <img 
                      src={p.image_url} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={p.name}
                    />
                    <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-brand shadow-xl">
                      {p.category}
                    </div>
                  </div>

                  <div className="p-6 md:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-ink/20">Ref: #{p.id.toString().padStart(6, '0')}</span>
                         <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <Link to={`/products/${p.id}`}>
                        <h3 className="text-3xl font-bold tracking-tighter mb-4 uppercase italic leading-tight hover:text-brand transition-colors cursor-pointer">{p.name}</h3>
                      </Link>
                      <p className="text-sm text-ink/50 font-light mb-8 line-clamp-3 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-line">
                      <Link 
                        to={`/products/${p.id}`}
                        className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-brand group-hover:gap-5 transition-all"
                      >
                        Technical Specs <ArrowRight size={16} />
                      </Link>
                      <button className="p-3 bg-paper rounded-xl text-ink/30 hover:text-brand hover:bg-brand/5 transition-all" title="Download Data Sheet">
                        <Download size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-48 gap-8 opacity-30 text-center">
            <PackageOpen size={96} className="text-ink" />
            <div className="space-y-2">
               <h3 className="text-3xl font-bold uppercase italic tracking-tighter">No Hardware Found</h3>
               <p className="text-sm font-medium tracking-widest">RESET QUERY PARAMETERS TO VIEW ENTIRE CATALOGUE</p>
            </div>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="px-10 py-4 bg-ink text-white font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-brand transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Side Decorative Elements */}
      <div className="fixed top-1/2 left-6 -translate-y-1/2 hidden xl:block overflow-hidden pointer-events-none">
         <div className="writing-mode-vertical text-[10px] font-black uppercase tracking-[0.5em] text-ink/5 rotate-180">
            Ace Electrical Industrial Manufacturing Ecosystem
         </div>
      </div>
    </div>
  );
}
