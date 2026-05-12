import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Factory, Award, Globe, MoveRight, Download, Send, CheckCircle, Flame, Boxes, Building2, Sun, Settings } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from '../lib/utils';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image_url: string;
}

const features = [
  { icon: ShieldCheck, title: 'Uncompromising Safety', description: 'Our products exceed international fire and electrical safety standards.' },
  { icon: Factory, title: 'Advanced Manufacturing', description: 'State-of-the-art facility utilizing precision automation and lean manufacturing.' },
  { icon: Zap, title: 'Energy Efficiency', description: 'Engineered for low loss and maximum output efficiency across all load profiles.' },
  { icon: Award, title: 'Certified Quality', description: 'ISO 9001:2015 certified processes ensuring consistent product excellence.' },
];

const categories = [
  { name: 'Substation structure', count: '500+ Tons', img: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?q=80&w=600&auto=format&fit=crop' },
  { name: 'PEB Structure', count: '1.2M SqFt', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop' },
  { name: 'Rural electrification Works', count: '150+ Sites', img: 'https://images.unsplash.com/photo-1558485940-8eeedbf29d71?q=80&w=600&auto=format&fit=crop' },
];

const Reveal = ({ children, width = "fit-content" }: { children: ReactNode, width?: "fit-content" | "100%" }) => {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export function Home() {
  const containerRef = useRef(null);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.slice(0, 3)))
      .catch(err => console.error('Failed to load featured products', err));
  }, []);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroImageY = useTransform(scrollYProgress, [0, 0.5], [0, 200]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center bg-ink overflow-hidden">
        <motion.div 
          style={{ y: heroImageY }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale"
            alt="Manufacturing Facility"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
          <div className="absolute inset-0 industrial-grid opacity-10" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span 
              initial={{ opacity: 0, tracking: "0.2em", y: -20 }}
              animate={{ opacity: 1, tracking: "0.5em", y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="inline-block text-[10px] font-bold uppercase text-brand mb-6"
            >
              Precision Engineering & Power Solutions
            </motion.span>
            <h1 className="text-5xl sm:text-7xl md:text-[8vw] font-bold tracking-[-0.05em] text-white mb-8 leading-[0.9] italic uppercase">
              POWERING THE<br />
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-brand inline-block"
              >
                NEXT ERA
              </motion.span>
            </h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-white/50 font-light mb-12"
            >
              ACE ELECTRICAL delivers premier integrated electrical, instrumentation, and sheet metal solutions, empowering heavy industry and urban development with unmatched reliability since 2007.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <NavLink to="/products" className="group relative px-10 py-5 bg-brand text-white font-bold uppercase tracking-widest text-xs flex items-center gap-3 overflow-hidden rounded">
                <motion.div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">Explore Catalog</span> 
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <NavLink to="/about" className="px-10 py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded transition-all hover:bg-white hover:text-ink">
                Our Capabilities
              </NavLink>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold">Initiate Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand to-transparent" />
        </motion.div>
      </section>

      {/* Partners Marquee */}
      <section className="py-12 bg-white border-b border-line overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-8">
           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-ink/20">The Global Elite Trusting Ace Electrical</span>
        </div>
        <div className="flex select-none">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-20 items-center justify-around min-w-full shrink-0"
          >
            {[
              "General Dynamics", "Siemens Industrial", "Northrop Grumman", "Mitsubishi Heavy", 
              "Schneider Electric", "ABB Robotics", "Atlas Copco", "Honeywell Aerospace",
              "Lockheed Martin", "Tesla Energy", "Boeing Applied", "Rio Tinto"
            ].map((p, i) => (
              <span key={i} className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-ink/10 whitespace-nowrap hover:text-brand transition-colors cursor-default">
                {p}
              </span>
            ))}
          </motion.div>
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-20 items-center justify-around min-w-full shrink-0"
          >
            {[
              "General Dynamics", "Siemens Industrial", "Northrop Grumman", "Mitsubishi Heavy", 
              "Schneider Electric", "ABB Robotics", "Atlas Copco", "Honeywell Aerospace",
              "Lockheed Martin", "Tesla Energy", "Boeing Applied", "Rio Tinto"
            ].map((p, i) => (
              <span key={i} className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-ink/10 whitespace-nowrap hover:text-brand transition-colors cursor-default">
                {p}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Intro Section - Reveal on Scroll */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <Reveal>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-brand mb-4 block">Engineered for Performance</span>
              </Reveal>
              <Reveal>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight italic uppercase text-ink">
                  A Legacy of <span className="text-brand outline-text">Precision</span>
                </h2>
              </Reveal>
              <Reveal>
                <p className="text-ink/60 text-lg mb-8 leading-relaxed font-light">
                  Ace Electrical India Ltd. was founded with a great objective to spread their spark to the Electrical & Instrumentation field. For nearly two decades, we have been at the forefront of the manufacturing sector, delivering solutions that power cities, industrial plants, and renewable energy sectors.
                </p>
              </Reveal>
              
              <div className="grid grid-cols-2 gap-12 mb-12">
                <Reveal>
                  <div>
                    <h3 className="text-5xl font-black text-ink mb-1">17+</h3>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">Years of Spark</p>
                  </div>
                </Reveal>
                <Reveal>
                  <div>
                    <h3 className="text-5xl font-black text-brand mb-1">42</h3>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40">Countries Served</p>
                  </div>
                </Reveal>
              </div>

              <Reveal>
                <NavLink to="/about" className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-ink hover:text-brand transition-colors">
                  Full Capabilities <MoveRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </NavLink>
              </Reveal>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]"
            >
              <img 
                src="https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
                alt="Working on Electrical Panel"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] mb-4 text-brand">Quality Assurance</p>
                <h4 className="text-2xl font-bold uppercase italic tracking-tight">Zero-Tolerance Manufacturing Standards</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Ecosystem */}
      <section className="py-20 bg-ink text-white relative">
        <div className="absolute inset-0 bg-brand/5 industrial-grid opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between gap-10 mb-24">
            <div>
              <Reveal>
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand">The Ecosystem</span>
              </Reveal>
              <Reveal>
                <h2 className="text-6xl font-bold tracking-tighter italic uppercase mt-4">Core Technology</h2>
              </Reveal>
            </div>
            <Reveal>
              <NavLink to="/products" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-4">
                Full Catalogue <ArrowRight size={14} />
              </NavLink>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <NavLink
                key={cat.name}
                to="/products"
                className="group relative h-[500px] overflow-hidden rounded-2xl bg-white/5 border border-white/10"
              >
                <img 
                  src={cat.img} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 blur-[2px] group-hover:blur-0" 
                  alt={cat.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute bottom-12 left-12 text-white transform group-hover:-translate-y-4 transition-transform duration-500">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand block mb-2">{cat.count}</span>
                  <h3 className="text-4xl font-bold tracking-tighter uppercase italic">{cat.name}</h3>
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     <span className="text-[10px] font-black uppercase tracking-widest border-b-2 border-brand pb-1 text-brand">View Hardware Pool</span>
                  </div>
                </div>
              </NavLink>
            ))}
          </div>

          {/* Actual Products Grid */}
          <div className="mt-20">
             <div className="flex items-center justify-between mb-16">
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">Production <span className="text-brand">Lineup</span></h3>
                <div className="hidden md:flex gap-4">
                   <div className="w-12 h-[1px] bg-white/10 self-center" />
                   <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">Latest Deployable Assets</p>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map((p, i) => (
                  <motion.div 
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white/5 border border-white/5 rounded-3xl p-8 hover:bg-white/10 transition-all group"
                  >
                     <img src={p.image_url} alt={p.name} className="w-full aspect-video object-cover rounded-xl mb-8 grayscale group-hover:grayscale-0 transition-all duration-500" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-brand mb-4 block">{p.category}</span>
                     <h4 className="text-xl font-bold uppercase italic tracking-tight mb-4">{p.name}</h4>
                     <p className="text-sm text-white/40 font-light mb-8 line-clamp-2">{p.description}</p>
                     <Link to={`/products/${p.id}`} className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all text-white hover:text-brand">
                        Technical Specs <ArrowRight size={14} />
                     </Link>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Technical Advantages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-32">
             <Reveal width="100%">
               <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand">The ACE Edge</span>
             </Reveal>
             <Reveal width="100%">
               <h2 className="text-5xl md:text-6xl font-bold tracking-tighter italic uppercase mt-6 text-ink">Built for the Heavy Industrial Load</h2>
             </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <motion.div 
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.6 }}
                  className="w-24 h-24 bg-paper border border-line rounded-3xl flex items-center justify-center mx-auto mb-10 text-ink group-hover:bg-brand group-hover:text-white transition-colors duration-300 shadow-xl shadow-ink/5"
                >
                  <feature.icon size={36} />
                </motion.div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4">{feature.title}</h4>
                <p className="text-sm text-ink/50 font-light leading-relaxed px-4">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Impact */}
      <section className="py-20 bg-paper border-y border-line overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <Reveal>
             <div className="space-y-10">
                <h2 className="text-[8vw] font-black italic uppercase leading-[0.7] tracking-tighter text-ink/5">
                  GLOBAL<br />FOOTPRINT
                </h2>
                <div className="flex items-center gap-8">
                  <div className="p-4 bg-white rounded-2xl shadow-xl border border-line">
                     <Globe size={40} className="text-brand" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold italic uppercase">Worldwide Reliability</h4>
                    <p className="text-sm text-ink/60 font-light">Deploying custom grid solutions across 4 continents.</p>
                  </div>
                </div>
             </div>
          </Reveal>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
            {[
              { val: "2.4k", lab: "MW Powered" },
              { val: "1.2k", lab: "Corporate Clients" },
              { val: "0% ", lab: "Failure Rate" },
              { val: "24h ", lab: "Support Grid" },
              { val: "150+", lab: "Patents Held" },
              { val: "MTBF", lab: "Industry High" },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-2xl md:text-3xl font-black italic text-brand mb-1">{stat.val}</p>
                <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-ink/40">{stat.lab}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Cater For */}
      <section className="py-16 bg-paper relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-5" />
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-6 text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand">Sector Diversification</span>
              <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-ink mt-3">
                Industries We <span className="text-brand outline-text">Cater For</span>
              </h2>
            </motion.div>
          </div>

          <div className="flex select-none">
            {[1, 2].map((group) => (
              <motion.div
                key={group}
                animate={{ x: ["0%", "-100%"] }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="flex gap-4 px-2"
              >
                {[
                  { name: "Cement", icon: Factory },
                  { name: "Power", icon: Zap },
                  { name: "Hospitality", icon: Globe },
                  { name: "Instrumentation", icon: Settings },
                  { name: "Steel", icon: ShieldCheck },
                  { name: "Power Infra", icon: Building2 },
                  { name: "Oil & Gas", icon: Flame },
                  { name: "Sugar & Distillery", icon: Award },
                  { name: "Metal & Mining", icon: Boxes },
                  { name: "Renewable Energy", icon: Sun }
                ].map((sector, i) => (
                  <div
                    key={`${group}-${i}`}
                    className="w-[160px] md:w-[200px] bg-white border border-line p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-brand hover:shadow-2xl shadow-ink/5 transition-all shrink-0"
                  >
                    <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center text-ink/20 group-hover:text-brand group-hover:bg-brand/5 transition-all mb-4">
                       <sector.icon size={24} />
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-ink">{sector.name}</h4>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Briefing Form */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-[0.03]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <Reveal>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand">Secure Transmission</span>
              </Reveal>
              <Reveal>
                <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-ink mt-6 leading-[0.9]">
                  Initiate <br />Technical <span className="text-brand outline-text">Briefing</span>
                </h2>
              </Reveal>
              <Reveal>
                <p className="text-ink/50 text-lg mt-10 font-light leading-relaxed max-w-md">
                  Ready to upgrade your infrastructure? Provide your project parameters and our master engineers will coordinate a solution.
                </p>
              </Reveal>
              
              <div className="mt-16 flex flex-col gap-8">
                {[
                  { label: "Technical Hotline", val: "+91 (124) ACE-POWER" },
                  { label: "Secure Server", val: "hq@ace-electrical.com" }
                ].map((item, i) => (
                  <div key={i}>
                    <Reveal>
                      <div className="flex gap-6 items-center">
                         <div className="w-12 h-12 rounded-xl bg-paper border border-line flex items-center justify-center text-brand">
                            <Zap size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-ink/30">{item.label}</p>
                            <p className="text-lg font-bold italic">{item.val}</p>
                         </div>
                      </div>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-paper border border-line p-8 md:p-12 rounded-[40px] shadow-2xl shadow-ink/5"
            >
              <HomeContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-brand py-20 relative overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 -right-10 w-96 h-96 bg-white/10 rounded-full blur-[120px]" 
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <Reveal width="100%">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white uppercase italic leading-[0.9] mb-10">
              Ready to Solidify Your<br /><span className="text-ink">Power Infrastructure?</span>
            </h2>
          </Reveal>
          <Reveal width="100%">
            <p className="text-white/70 max-w-xl mx-auto mb-16 font-medium text-lg lg:text-xl">
              Connect with our master engineers for a comprehensive technical landscape assessment.
            </p>
          </Reveal>
          <Reveal width="100%">
            <div className="flex flex-col sm:flex-row gap-6">
               <NavLink to="/contact" className="px-12 py-6 bg-ink text-white font-black uppercase tracking-[0.2em] text-xs rounded shadow-2xl hover:bg-white hover:text-brand transition-all flex items-center gap-4">
                 Get Engineering Quote <ArrowRight size={18} />
               </NavLink>
               <NavLink to="/products" className="px-12 py-6 border-2 border-white text-white font-black uppercase tracking-[0.2em] text-xs rounded hover:bg-white/10 transition-all">
                 Technical Catalogue
               </NavLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function HomeContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Project inquiry:', data);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={40} />
          </div>
          <h4 className="text-2xl font-bold uppercase italic tracking-tighter mb-2">Node Locked</h4>
          <p className="text-xs text-ink/40 font-medium">Briefing received. Engineering lead will contact within 24h.</p>
          <button onClick={() => setSubmitted(false)} className="mt-8 text-[10px] font-black uppercase text-brand border-b border-brand">New Entry</button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Full Name</label>
            <input 
              {...register('name', { required: true })}
              className={cn(
                "w-full px-6 py-4 bg-white border rounded-2xl text-sm focus:outline-none transition-all",
                errors.name ? "border-rose-500" : "border-line focus:border-brand"
              )}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Corporate Email</label>
            <input 
              {...register('email', { required: true })}
              className={cn(
                "w-full px-6 py-4 bg-white border rounded-2xl text-sm focus:outline-none transition-all",
                errors.email ? "border-rose-500" : "border-line focus:border-brand"
              )}
              placeholder="operator@company.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Operational Requirements</label>
            <textarea 
              {...register('message', { required: true })}
              rows={4}
              className={cn(
                "w-full px-6 py-4 bg-white border rounded-2xl text-sm focus:outline-none transition-all resize-none",
                errors.message ? "border-rose-500" : "border-line focus:border-brand"
              )}
              placeholder="Identify load specs, site conditions..."
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-5 bg-brand text-white font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl flex items-center justify-center gap-3 hover:bg-ink transition-all disabled:opacity-50"
          >
            {isSubmitting ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>Transmit Briefing <Send size={14} /></>}
          </button>
        </form>
      )}
    </AnimatePresence>
  );
}
