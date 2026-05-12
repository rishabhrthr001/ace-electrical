import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Download, ShieldCheck, Zap, Factory, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProductSpec {
  label: string;
  value: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  specs: string;
  image_url: string;
}

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load product', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-40 min-h-screen flex flex-col items-center justify-center gap-6">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Zap size={48} className="text-brand" />
        </motion.div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-ink/30 animate-pulse">Accessing technical database...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-40 min-h-screen flex flex-col items-center justify-center gap-6">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter">Product Not Found</h2>
        <Link to="/products" className="text-brand font-bold uppercase tracking-widest text-xs border-b border-brand">Back to Catalogue</Link>
      </div>
    );
  }

  const specs: ProductSpec[] = product.specs ? JSON.parse(product.specs) : [];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-4 mb-12 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
           <Link to="/products" className="hover:text-brand transition-colors">Catalogue</Link>
           <ChevronRight size={12} />
           <span className="text-ink/20">{product.category}</span>
           <ChevronRight size={12} />
           <span className="text-brand italic">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Image Section */}
          <div className="lg:col-span-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl shadow-ink/10"
            >
              <img 
                src={product.image_url} 
                className="w-full h-full object-cover"
                alt={product.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
            </motion.div>
          </div>

          {/* Info Section */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand block mb-6">{product.category}</span>
              <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter text-ink leading-tight mb-8">
                {product.name}
              </h1>
              <p className="text-lg text-ink/60 font-light leading-relaxed mb-12">
                {product.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                 <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-brand/5 rounded-xl flex items-center justify-center text-brand shrink-0">
                       <ShieldCheck size={20} />
                    </div>
                    <div>
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-ink mb-1">Compliance</h4>
                       <p className="text-xs text-ink/40">Certified Industrial Standards (IS / ISO)</p>
                    </div>
                 </div>
                 <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-brand/5 rounded-xl flex items-center justify-center text-brand shrink-0">
                       <Factory size={20} />
                    </div>
                    <div>
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-ink mb-1">Manufacturing</h4>
                       <p className="text-xs text-ink/40">Precision Engineered in Ace Electrical Facilities</p>
                    </div>
                 </div>
              </div>

              <div className="flex items-center gap-6">
                 <button className="px-10 py-5 bg-brand text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-xl shadow-brand/20 hover:bg-ink transition-all flex items-center gap-3">
                    Request Quote <Zap size={16} />
                 </button>
                 <button className="p-5 border border-line rounded-2xl text-ink/40 hover:text-brand hover:border-brand transition-all">
                    <Download size={20} />
                 </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Technical Data Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
           <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-10 pb-6 border-b border-line">Technical Specification Matrix</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-6">
              {specs.map((spec, i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-line/50">
                  <span className="text-[10px] font-black uppercase tracking-widest text-ink/40">{spec.label}</span>
                  <span className="text-sm font-bold text-ink italic">{spec.value}</span>
                </div>
              ))}
           </div>
        </motion.div>

        {/* Safety Disclaimer */}
        <div className="mt-20 p-10 bg-paper border border-line rounded-3xl flex flex-col md:flex-row items-center gap-10">
           <div className="w-16 h-16 bg-white border border-line rounded-2xl flex items-center justify-center text-brand shrink-0">
              <ShieldCheck size={32} />
           </div>
           <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-2">Safety Protocols & Installation</h4>
              <p className="text-xs text-ink/50 leading-relaxed font-medium">
                This hardware must only be installed and maintained by qualified electrical personnel. Improper handling of industrial electrical components can lead to catastrophic failure. Ace Electrical provides on-site engineering supervision upon request.
              </p>
           </div>
           <Link to="/contact" className="px-8 py-4 border-2 border-ink text-ink font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-ink hover:text-white transition-all whitespace-nowrap">
              Contact Engineering Team
           </Link>
        </div>
      </div>
    </div>
  );
}
