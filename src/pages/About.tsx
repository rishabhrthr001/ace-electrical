import { motion } from 'motion/react';
import { Target, Eye, Settings, Users, Factory, Award, ShieldCheck, Zap, Globe, Sparkles, Building2 } from 'lucide-react';

const values = [
  { icon: Target, title: 'Customer-Centricity', description: 'Delivering international-standard products while building lasting stakeholder relationships through cost-effective solutions.' },
  { icon: Sparkles, title: 'Innovation', description: 'Prioritizing continuous improvement, modern technology, and operational precision in every electrical assembly.' },
  { icon: Eye, title: 'Transparency', description: 'Building enduring client relationships through total transparency and consistent, reliable performance.' },
];

const pillars = [
  { icon: Zap, label: "Market Expertise", sub: "Leaders in electrical, instrumentation, and sheet metal solutions." },
  { icon: ShieldCheck, label: "Quality First", sub: "Operational precision meeting extreme industrial standards." },
  { icon: Globe, label: "Sustainable Growth", sub: "Investing in workforce development for future industry demands." }
];

export function About() {
  return (
    <div className="pt-20 bg-white">
      {/* Visual Header */}
      <section className="relative h-[65vh] min-h-[500px] flex items-center bg-ink overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1544724569-5f546fa66075?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40 brightness-50"
            alt="Advanced Energy Infrastructure"
          />
          <div className="absolute inset-0 industrial-grid opacity-10" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand mb-6 inline-block bg-white/10 px-4 py-2 rounded-full backdrop-blur">Our Legacy & Future</span>
            <h1 className="text-6xl md:text-[100px] font-bold tracking-tighter text-white uppercase italic leading-[0.8] mb-8">
              Energizing <br /><span className="text-brand outline-text">The Vision.</span>
            </h1>
            <p className="text-xl text-white/50 font-light max-w-2xl leading-relaxed">
              Ace Electrical India Ltd. aspires to be a premier industry leader and preferred partner for integrated electrical, instrumentation, and sheet metal solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
            <div className="lg:col-span-7">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand mb-4 block">Established 2007</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase italic text-ink mb-12 leading-[1.1]">
                Welcome To <span className="text-brand">Ace Electrical</span>
              </h2>
              <div className="space-y-8 text-ink/70 text-lg font-light leading-relaxed">
                <p>
                  ACE ELECTRICAL INDIA LTD. was Energized with an idea of an Electrical Engineer in Year 2007 as proprietary firm with a small capital of Rs. 10,00,000/- and with the great objective to spread their spark to the Electrical & Instrumentation field. Today, we are enjoying a status of a ‘Pvt Ltd. Company’ since year 2016.
                </p>
                <p>
                  We are practicing the most modern methods of Project Management skills suitable to Indian Standards. We have In-House designing, quality checking facilities and latest erection & testing equipment.
                </p>
                <div className="bg-paper p-8 rounded-3xl border border-line border-l-4 border-l-brand italic shadow-sm">
                  "Our mission centers on delivering international-standard products while building lasting stakeholder relationships."
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 space-y-8">
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                  {pillars.map((p, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-8 border border-line rounded-[32px] bg-white shadow-xl shadow-ink/5 group hover:border-brand transition-all"
                    >
                       <p.icon size={32} className="text-brand mb-6 group-hover:scale-110 transition-transform" />
                       <h4 className="text-base font-black uppercase tracking-widest mb-2">{p.label}</h4>
                       <p className="text-sm text-ink/40 font-medium">{p.sub}</p>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20 bg-paper border-y border-line">
         <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24">
               <div className="max-w-2xl">
                 <h3 className="text-5xl font-black italic uppercase tracking-tighter text-ink mb-6">Manufacturing <span className="text-brand outline-text">Excellence</span></h3>
                 <p className="text-ink/50 text-lg font-light">
                   Our manufacturing facility at UPSIDC Industrial area, Greater Noida, is where we engineer high-criticality assets from scratch.
                 </p>
               </div>
               <div className="flex gap-8">
                  <div className="text-center">
                    <p className="text-4xl font-black italic text-ink">10L</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Initial Seed</p>
                  </div>
                  <div className="w-[1px] h-12 bg-line" />
                  <div className="text-center">
                    <p className="text-4xl font-black italic text-brand">2016</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Incorporated</p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { title: "Turnkey Projects", img: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=800&auto=format&fit=crop" },
                 { title: "Switchboard Assembly", img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=800&auto=format&fit=crop" },
                 { title: "Sheet Metal Fab", img: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=800&auto=format&fit=crop" }
               ].map((item, i) => (
                 <div key={i} className="group relative h-[450px] rounded-[40px] overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt={item.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    <div className="absolute bottom-10 left-10">
                       <h4 className="text-2xl font-bold uppercase italic text-white tracking-tighter">{item.title}</h4>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Expertise Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div className="space-y-12">
                 <h2 className="text-4xl font-black italic uppercase tracking-tighter text-ink leading-tight">Total SITC Specialization</h2>
                 <p className="text-ink/60 text-lg font-light leading-relaxed">
                   We are specialized into total Supply, Installation, Testing & Commissioning (SITC) of mid-size Plant Electrical Packages and electrification System, from internal point wiring to External distribution system, LT & HT (33kv/11kv) Industrial Electrical System, EHV (66 kV/132 kV/220 Kv) Switchyards, AC/DC Side works for Solar Projects.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    <div className="flex gap-5">
                       <Building2 className="text-brand shrink-0" />
                       <p className="text-xs font-bold uppercase tracking-widest text-ink/40">Industrial Automation</p>
                    </div>
                    <div className="flex gap-5">
                       <Zap className="text-brand shrink-0" />
                       <p className="text-xs font-bold uppercase tracking-widest text-ink/40">EHV Switchyards</p>
                    </div>
                    <div className="flex gap-5">
                       <Users className="text-brand shrink-0" />
                       <p className="text-xs font-bold uppercase tracking-widest text-ink/40">Expert Technicians</p>
                    </div>
                    <div className="flex gap-5">
                       <Settings className="text-brand shrink-0" />
                       <p className="text-xs font-bold uppercase tracking-widest text-ink/40">Precision Tools</p>
                    </div>
                 </div>
              </div>
              <div className="bg-ink p-12 rounded-[50px] text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 rounded-full blur-[100px]" />
                 <h3 className="text-3xl font-bold italic uppercase tracking-tighter mb-8 border-b border-white/10 pb-6">Core Mission Pillars</h3>
                 <ul className="space-y-8">
                    {values.map((v, i) => (
                      <li key={i} className="flex gap-8 group/item">
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand shrink-0 group-hover/item:bg-brand group-hover/item:text-white transition-all">
                            <v.icon size={20} />
                         </div>
                         <div>
                            <h5 className="font-bold uppercase tracking-widest text-sm mb-2">{v.title}</h5>
                            <p className="text-white/40 text-xs leading-relaxed font-light">{v.description}</p>
                         </div>
                      </li>
                    ))}
                 </ul>
              </div>
           </div>
        </div>
      </section>

      {/* Global Sector Reach */}
      <section className="py-24 bg-paper border-t border-line overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-ink/30">Vertical Integration Across Sectors</span>
        </div>
        <div className="flex gap-20 items-center justify-around overflow-x-auto pb-10 scrollbar-none px-6">
           {["Cement", "Power", "Steel", "Petrochemical", "Sugar", "Solar", "Hospitality", "Mining", "Oil & Gas"].map(sector => (
             <span key={sector} className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-ink/10 whitespace-nowrap hover:text-brand transition-colors cursor-default">
               {sector}
             </span>
           ))}
        </div>
      </section>
    </div>
  );
}

