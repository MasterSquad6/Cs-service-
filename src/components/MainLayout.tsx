import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Search, 
  MessageSquare, 
  BarChart3, 
  LogOut,
  Settings,
  Users,
  Zap,
  Menu,
  X,
  History
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface MainLayoutProps {
  user: { name: string };
  activeNav: string;
  onNavChange: (nav: string) => void;
  onLogout: () => void;
  children: ReactNode;
  hideChrome?: boolean;
  hideHeader?: boolean;
}

export default function MainLayout({ user, activeNav, onNavChange, onLogout, children, hideChrome, hideHeader }: MainLayoutProps) {
  const navItems = [
    { label: 'Home', icon: Zap, view: 'dashboard' },
    { label: 'Inbox', icon: MessageSquare, view: 'chat' },
    { label: 'Archives', icon: History, view: 'archive' },
    { label: 'Stats', icon: BarChart3, view: 'analytics' },
    { label: 'Team', icon: Users, view: 'team' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-50 font-sans overflow-hidden text-slate-900 flex justify-center">
      {/* Mobile Container - Full width on mobile, max-width on desktop */}
      <div className="w-full md:max-w-md bg-white flex flex-col relative md:shadow-2xl md:my-4 md:rounded-[40px] md:border border-slate-100 h-full md:h-[calc(100vh-32px)] overflow-hidden">
        
        {/* Top Header */}
        <AnimatePresence>
          {!hideChrome && !hideHeader && (
            <motion.header 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="h-16 px-6 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-xl border-b border-slate-100 z-50 sticky top-0 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
              
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
                  <Zap className="w-5 h-5 text-emerald-400 fill-current" />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-base font-black text-slate-900 tracking-tighter leading-none">ShopBD</h1>
                  <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest mt-1">Premium Partner</span>
                </div>
              </div>

              <div className="flex items-center gap-2 relative z-10">
                <div className="flex flex-col items-end mr-1 hidden xs:flex">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Status</span>
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-black text-xs shadow-md">
                  {user.name[0]}
                </div>
                <button 
                  onClick={() => onNavChange('settings')}
                  className="p-2 text-slate-400 hover:text-indigo-500 transition-all active:scale-90"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <button 
                  onClick={onLogout}
                  className="p-2 text-slate-400 hover:text-rose-500 transition-all active:scale-90"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className={cn(
          "flex-1 flex flex-col relative z-10 overflow-hidden",
          !hideChrome && "pb-16"
        )}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNav}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Compact Bottom Navigation */}
        <AnimatePresence>
          {!hideChrome && (
            <motion.nav 
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              exit={{ y: 80 }}
              className="h-16 bg-white/95 backdrop-blur-xl border-t border-slate-100 flex items-center justify-around px-2 z-50 absolute bottom-0 left-0 right-0 md:rounded-b-[40px]"
            >
              {navItems.map((item) => (
                <button 
                  key={item.label}
                  onClick={() => onNavChange(item.view)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 transition-all relative group flex-1",
                    activeNav === item.view ? "text-emerald-600" : "text-slate-400"
                  )}
                >
                  <div className={cn(
                    "p-1.5 rounded-xl transition-all duration-300",
                    activeNav === item.view ? "bg-emerald-50 shadow-inner" : "bg-transparent group-hover:bg-slate-50"
                  )}>
                    <item.icon className={cn(
                      "w-4 h-4 transition-all",
                      activeNav === item.view ? "scale-110" : "group-active:scale-95"
                    )} />
                  </div>
                  <span className="text-[7px] font-black uppercase tracking-widest">
                    {item.label}
                  </span>
                  {activeNav === item.view && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute -top-1 w-1 h-1 bg-emerald-600 rounded-full"
                    />
                  )}
                </button>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
