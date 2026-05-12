import { NavLink } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ink text-white/90 pt-20 pb-10 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 relative">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Zap size={24} className="text-brand" />
            <span className="text-xl font-bold tracking-tighter uppercase italic">Ace Electrical</span>
          </div>
          <p className="text-sm text-white/50 leading-relaxed font-light">
            Premier integrated electrical, instrumentation, and sheet metal solutions provider. Delivering excellence through innovation and trust since 2007.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-white/40">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-sm font-medium">
            <li><NavLink to="/" className="hover:text-brand transition-colors">Home</NavLink></li>
            <li><NavLink to="/products" className="hover:text-brand transition-colors">Our Products</NavLink></li>
            <li><NavLink to="/about" className="hover:text-brand transition-colors">Our Story</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-brand transition-colors">Contact Us</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-white/40">Our Products</h4>
          <ul className="flex flex-col gap-4 text-sm text-white/60">
            <li>Power Transformers</li>
            <li>Industrial Switchgear</li>
            <li>Circuit Breakers</li>
            <li>Power Backup Systems</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-white/40">Contact Info</h4>
          <ul className="flex flex-col gap-6">
            <li className="flex gap-3 items-start">
              <MapPin size={18} className="text-brand shrink-0" />
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-white/40 uppercase">Corporate Office</span>
                <span className="text-xs text-white/60 leading-relaxed">
                  First Floor, Swaroopa Market Salarpur Bhangel, DSC Road Sector 102, Noida, UP 201306
                </span>
              </div>
            </li>
            <li className="flex gap-3 items-center">
              <Phone size={18} className="text-brand" />
              <span className="text-sm text-white/60">+91 (124) ADVANT-E</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={18} className="text-brand" />
              <span className="text-sm text-white/60">info@advant-energy.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] text-white/30 uppercase tracking-widest text-center md:text-left">
          &copy; {new Date().getFullYear()} Ace Electrical India Ltd. All Rights Reserved.
        </p>
        <div className="flex gap-8 items-center">
          <a href="#" className="text-[10px] text-white/30 uppercase tracking-widest hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-[10px] text-white/30 uppercase tracking-widest hover:text-white transition-colors">Terms of Service</a>
          <NavLink to="/admin" className="text-[8px] text-white/5 uppercase tracking-[0.3em] hover:text-white/20 transition-colors ml-4">Admin</NavLink>
        </div>
      </div>
      
      {/* Visual Identity Stamp */}
      <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-[0.03]">
         <h3 className="text-[20vw] font-black italic uppercase leading-none text-white tracking-widest">ACE</h3>
      </div>
    </footer>
  );
}
