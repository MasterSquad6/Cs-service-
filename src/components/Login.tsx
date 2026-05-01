import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Zap, User, ChevronRight } from 'lucide-react';

interface LoginProps {
  onLogin: (name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [name, setName] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    onLogin(name || 'Agent');
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-50 font-sans p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-white to-blue-500/10 z-0" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white/80 backdrop-blur-xl rounded-[48px] p-10 md:p-14 shadow-[0_32px_80px_rgba(0,0,0,0.1)] border border-white text-center relative overflow-hidden">
          {/* Accent Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
          
          <motion.div 
            initial={{ rotate: -15, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-[32px] bg-gradient-to-br from-emerald-500 to-emerald-700 mb-10 shadow-2xl shadow-emerald-500/30 border-4 border-white"
          >
            <Zap className="w-10 h-10 text-white fill-current shadow-lg" />
          </motion.div>

          <div className="space-y-4 mb-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">
              ShopBD <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Support</span>
            </h1>
            <div className="flex items-center justify-center gap-2">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
               <p className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.4em]">Nexus Terminal Access</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-emerald-500">
                <User className="w-5.5 h-5.5" />
              </div>
              <input
                type="text"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Agent Identity..."
                className="w-full bg-slate-100/50 border-2 border-transparent rounded-[24px] pl-16 pr-8 py-5 text-slate-900 font-black placeholder:text-slate-400/50 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all text-base shadow-inner"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98, y: 0 }}
              type="submit"
              className="w-full bg-slate-900 text-white font-black py-5 rounded-[24px] shadow-2xl shadow-slate-900/30 transition-all flex items-center justify-center gap-4 text-base relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 text-[11px] uppercase tracking-[0.4em]">Initialize Session</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-50 relative">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
              Authorized Personnel Only
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
