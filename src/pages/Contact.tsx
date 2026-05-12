import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Smartphone, Globe, ShieldAlert, Zap, Building2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Contact form data:', data);
    setSubmitted(true);
  };

  const contactOptions = [
    { icon: Phone, label: "Technical Hotline", val: "+91 (124) ACE-POWER", sub: "Mon-Sat 09:00 - 18:00 IST" },
    { icon: Mail, label: "Project Inquiries", val: "solutions@ace-electrical.com", sub: "Response within 1 business day" },
    { icon: MapPin, label: "Corporate Office", val: "Swaroopa Market Sector 102, Noida", sub: "UP, India 201306" }
  ];

  return (
    <div className="pt-24 pb-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 industrial-grid opacity-[0.05]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand block mb-4"
          >
            Direct Channel
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-ink leading-tight"
          >
            Connect <span className="text-brand outline-text">The Grid</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-ink/40 mt-8 text-xl font-light"
          >
            Our expert engineering team is standing by to provide technical consultation for your complex infrastructure requirements.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Information Column */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-10">
              {contactOptions.map((opt, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-8 group"
                >
                  <div className="w-16 h-16 rounded-3xl bg-white border border-line flex items-center justify-center text-ink shrink-0 group-hover:bg-brand group-hover:text-white transition-all duration-300 shadow-xl shadow-ink/5">
                    <opt.icon size={28} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/30 mb-2">{opt.label}</p>
                    <p className="text-xl font-bold italic tracking-tight">{opt.val}</p>
                    <p className="text-sm text-ink/40 font-light mt-1">{opt.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Registered Office Callout */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-10 bg-paper border border-line rounded-3xl relative overflow-hidden group"
            >
              <Building2 className="absolute -top-10 -right-10 w-40 h-40 opacity-[0.03] group-hover:rotate-12 transition-transform duration-1000" />
              <h4 className="text-xl font-bold uppercase italic tracking-tighter mb-4 relative z-10 text-ink">Registered Office</h4>
              <p className="text-ink/40 text-sm font-medium leading-relaxed relative z-10 mb-8">
                H.No. 44, Tulsi Nagar, PO Dankaur, <br />Distt-G.B.Nagar Uttar Pradesh 203201
              </p>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-brand">
                 Official Jurisdictional Address
              </div>
            </motion.div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 md:p-14 border border-line rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden"
            >
               <AnimatePresence mode="wait">
                 {submitted ? (
                   <motion.div 
                     key="success"
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     className="py-24 text-center"
                   >
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-24 h-24 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-10"
                      >
                         <CheckCircle size={48} />
                      </motion.div>
                      <h3 className="text-4xl font-bold italic uppercase mb-4">Node Connected</h3>
                      <p className="text-ink/50 text-sm font-medium max-w-sm mx-auto leading-relaxed">
                        Your technical briefing has been successfully transmitted. An area lead will connect via your secure portal shortly.
                      </p>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="mt-12 text-[10px] font-black uppercase tracking-[0.4em] text-brand border-b-2 border-brand pb-1 active:scale-95 transition-transform"
                      >
                        Transmit New File
                      </button>
                   </motion.div>
                 ) : (
                   <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Operator Name</label>
                          <input 
                             {...register('name', { required: true })}
                             className={cn(
                               "w-full px-8 py-5 bg-paper/50 border border-transparent rounded-2xl text-sm font-medium focus:outline-none transition-all focus:bg-white focus:border-brand/40",
                               errors.name && "border-rose-500/50 bg-rose-50"
                             )}
                             placeholder="E.g., Alexander Cole"
                          />
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Secure Email</label>
                          <input 
                             {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                             className={cn(
                               "w-full px-8 py-5 bg-paper/50 border border-transparent rounded-2xl text-sm font-medium focus:outline-none transition-all focus:bg-white focus:border-brand/40",
                               errors.email && "border-rose-500/50 bg-rose-50"
                             )}
                             placeholder="corp@domain.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Objective Category</label>
                        <div className="relative">
                          <select 
                            {...register('subject')}
                            className="w-full px-8 py-5 bg-paper/50 border border-transparent rounded-2xl text-sm font-bold uppercase tracking-widest focus:outline-none focus:border-brand/40 appearance-none transition-all"
                          >
                            <option>System Infrastructure Design</option>
                            <option>Precision Maintenance</option>
                            <option>OEM Hardware Procurement</option>
                            <option>Emergency Grid Support</option>
                          </select>
                          <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                             <Zap size={16} />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-ink/30 ml-2">Technical Briefing</label>
                        <textarea 
                          {...register('message', { required: true })}
                          rows={6}
                          className={cn(
                            "w-full px-8 py-5 bg-paper/50 border border-transparent rounded-2xl text-sm font-medium focus:outline-none transition-all focus:bg-white focus:border-brand/40 resize-none",
                            errors.message && "border-rose-500/50 bg-rose-50"
                          )}
                          placeholder="Provide detailed load specs, site conditions, or project timeline..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group w-full py-6 bg-brand text-white font-black uppercase tracking-[0.4em] text-xs rounded-2xl shadow-xl shadow-brand/20 flex items-center justify-center gap-4 hover:bg-ink transition-all disabled:opacity-50 relative overflow-hidden"
                      >
                        <motion.div 
                          className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                        />
                        {isSubmitting ? (
                          <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                          <span className="relative z-10 flex items-center gap-4">
                            Send Secure Request <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </span>
                        )}
                      </button>
                   </form>
                 )}
               </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background Graphic */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
