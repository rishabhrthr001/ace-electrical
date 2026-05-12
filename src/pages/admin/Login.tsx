import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { Zap, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export function AdminLogin() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      const result = await res.json();
      
      if (res.ok) {
        localStorage.setItem('ace_electric_admin_token', result.token);
        navigate('/admin/dashboard');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection to server failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper industrial-grid px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-brand text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-brand/40">
            <Zap size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase italic">Control Panel</h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-ink/40 mt-2">Authorized Personnel Only</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-line shadow-2xl shadow-ink/5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-xs font-semibold">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Admin Identifier</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/20" />
                <input 
                  {...register('email', { required: true })}
                  type="email"
                  placeholder="admin@ace-electric.com"
                  className="w-full pl-12 pr-6 py-4 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-ink/40">Security Clearance</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/20" />
                <input 
                  {...register('password', { required: true })}
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-12 pr-6 py-4 bg-paper border border-line rounded-xl text-sm focus:outline-none focus:border-brand transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-ink text-white font-black uppercase tracking-[0.3em] text-xs rounded-xl flex items-center justify-center gap-3 hover:bg-brand transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Authenticating...' : (
                <>Initialize Session <ArrowRight size={16} /></>
              )}
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-line text-center">
            <p className="text-[9px] text-ink/30 uppercase tracking-[0.2em] leading-relaxed">
              System monitoring active. Unauthorized access attempts are logged and reported to network security.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
