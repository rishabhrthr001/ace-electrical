import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Trash2, LogOut, Package, Image as ImageIcon, 
  LayoutDashboard, Settings, ExternalLink, X, Save,
  BarChart3, Users, MessageSquare as MsgIcon
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  specs: string;
  image_url: string;
}

export function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  useEffect(() => {
    const token = localStorage.getItem('ace_electric_admin_token');
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchProducts();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error('Fetch error:', err);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ace_electric_admin_token');
    navigate('/admin');
  };

  const onDelete = async (id: number) => {
    if (!confirm('Permanently remove this hardware entry from the database?')) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      alert('Deletion failed');
    }
  };

  const onSubmit = async (data: any) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setIsAddModalOpen(false);
        reset();
        fetchProducts();
      }
    } catch (err) {
      alert('Post failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-ink text-white flex flex-col p-6 fixed h-full z-20">
        <div className="flex items-center gap-3 mb-12 border-b border-white/10 pb-8">
          <div className="w-8 h-8 bg-brand rounded flex items-center justify-center">
            <LayoutDashboard size={18} />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest italic">Core OS</span>
        </div>

        <nav className="flex-grow space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3 bg-brand text-white rounded-lg text-xs font-bold uppercase tracking-wider">
            <Package size={18} /> Catalog
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors">
            <MsgIcon size={18} /> Testimonials
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors">
            <Users size={18} /> Users
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 text-white/40 hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors">
            <Settings size={18} /> Settings
          </button>
        </nav>

        <div className="mt-auto pt-8 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 transition-colors text-xs font-bold uppercase tracking-wider"
          >
            <LogOut size={18} /> Terminate
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-8">
        <header className="flex items-center justify-between mb-8">
          <div>
             <h1 className="text-3xl font-bold tracking-tighter uppercase italic text-ink">Product Master</h1>
             <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ink/30 mt-1">Industrial Inventory Management System</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-brand text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl shadow-brand/20 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={16} /> Provision NEW Item
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
           {[
             { label: 'Total Units', value: products.length, icon: Package },
             { label: 'Active Queries', value: 12, icon: MsgIcon },
             { label: 'System Load', value: '0.04%', icon: BarChart3 }
           ].map((stat, i) => (
             <div key={i} className="bg-white p-6 rounded-2xl border border-line flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-ink/30 mb-1">{stat.label}</p>
                   <p className="text-2xl font-bold italic tracking-tighter">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center text-ink/20">
                   <stat.icon size={24} />
                </div>
             </div>
           ))}
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-3xl border border-line shadow-sm overflow-hidden">
           <table className="w-full text-left border-collapse">
              <thead className="bg-paper border-b border-line">
                 <tr>
                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-ink/40">Hardware Entry</th>
                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-ink/40">Category</th>
                    <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-ink/40 text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-line">
                 {loading ? (
                   <tr>
                      <td colSpan={3} className="px-8 py-20 text-center">
                         <div className="w-8 h-8 border-2 border-brand/20 border-t-brand rounded-full animate-spin mx-auto mb-4" />
                         <p className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Fetching Master Data...</p>
                      </td>
                   </tr>
                 ) : products.map((p) => (
                   <tr key={p.id} className="group hover:bg-paper transition-colors">
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-paper border border-line">
                               <img src={p.image_url} className="w-full h-full object-cover" alt="" />
                            </div>
                            <div>
                               <p className="text-[11px] font-bold uppercase italic tracking-tight">{p.name}</p>
                               <p className="text-[10px] text-ink/40 font-medium truncate max-w-xs">{p.description}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <span className="px-3 py-1 bg-ink text-white text-[9px] font-bold uppercase tracking-widest rounded leading-none">
                            {p.category}
                         </span>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center justify-end gap-2">
                            <button 
                              className="p-2 text-ink/20 hover:text-brand transition-colors rounded-lg hover:bg-white"
                              title="View Public Link"
                            >
                               <ExternalLink size={16} />
                            </button>
                            <button 
                              onClick={() => onDelete(p.id)}
                              className="p-2 text-ink/20 hover:text-red-500 transition-colors rounded-lg hover:bg-white"
                              title="Full Wipe"
                            >
                               <Trash2 size={16} />
                            </button>
                         </div>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </main>

      {/* Add Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="bg-paper px-8 py-6 border-b border-line flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tighter uppercase italic">Manual Provisioning</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-ink/30 hover:text-ink"><X size={24} /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Model Name</label>
                    <input {...register('name', { required: true })} className="w-full px-4 py-3 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand" placeholder="e.g. Transformer XT-1" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Designation</label>
                    <select {...register('category')} className="w-full px-4 py-3 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand">
                      <option>Transformers</option>
                      <option>Switchgear</option>
                      <option>Power Backup</option>
                      <option>Industrial Components</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Technical Overview</label>
                  <textarea {...register('description')} rows={3} className="w-full px-4 py-3 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand resize-none" placeholder="General description..." />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Visual Reference (URL)</label>
                  <div className="relative">
                    <ImageIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
                    <input {...register('image_url')} className="w-full pl-12 pr-4 py-3 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand" placeholder="https://..." />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand text-white font-black uppercase tracking-[0.3em] text-[10px] rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-brand/20 transition-all hover:bg-ink"
                >
                   {isSubmitting ? 'Writing to Disk...' : <><Save size={16} /> Commit to Database</>}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
