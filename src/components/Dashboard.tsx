import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Search, 
  MessageSquare, 
  BarChart3, 
  LogOut,
  Clock,
  Filter,
  ChevronRight,
  Zap,
  LayoutGrid,
  History,
  Settings,
  Users,
  Inbox,
  Menu,
  X,
  TrendingUp,
  Activity,
  Star,
  ShieldCheck,
  ArrowUpRight,
  Cpu,
  Globe,
  Radio,
  RefreshCcw,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CUSTOMER_PROFILES } from '@/src/data/customers';

import { Message } from '../App';

interface DashboardProps {
  user: { name: string };
  onLogout: () => void;
  onSelectChat: () => void;
  onSelectArchive: () => void;
  chatHistories: Record<string, { messages: Message[], step: number, completed: boolean }>;
  unreadCounts: Record<string, number>;
}

const formatRelativeTime = (timestamp: number) => {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 60) return 'Just Now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' });
};

export default function Dashboard({ user, onSelectChat, onSelectArchive, chatHistories, unreadCounts }: DashboardProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [logs, setLogs] = useState<any[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1800);
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Map existing chat histories to logs
    const activeLogs = Object.entries(chatHistories)
      .filter(([_, history]) => history && history.messages && history.messages.length > 0)
      .map(([id, history]) => {
        const profile = CUSTOMER_PROFILES.find(p => p.id === id);
        const messages = history.messages || [];
        const lastMsg = messages[messages.length - 1];
        
        if (!lastMsg) return null;

        return {
          id,
          name: profile?.name || 'Unknown',
          initials: profile?.initials || '??',
          color: profile?.color || 'bg-slate-500',
          time: formatRelativeTime(lastMsg.timestamp),
          timestamp: lastMsg.timestamp,
          preview: lastMsg.text,
          unread: unreadCounts[id] || 0,
          priority: profile?.mood === 'angry' ? 'high' : 'medium'
        };
      })
      .filter((x): x is any => x !== null)
      .sort((a: any, b: any) => b.timestamp - a.timestamp)
      .slice(0, 10);

    setLogs(activeLogs);
    return () => clearInterval(timer);
  }, [chatHistories, unreadCounts]);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8 scroll-smooth pb-24 md:pb-6 bg-slate-50/50">
      {/* Premium Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Header Profile Section */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center shadow-2xl ring-1 ring-white/20"
          >
            <Cpu className="w-6 h-6 text-emerald-400" />
          </motion.div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Operational Node</p>
            <p className="text-sm font-black text-slate-900 tracking-tight">OS-ALPHA-9</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-500 transition-colors shadow-sm"
          >
            <Bell className="w-5 h-5" />
          </motion.button>
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
        </div>
      </div>

      {/* Welcome & Time */}
      <div className="flex flex-col gap-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="space-y-1"
        >
          <div className="flex items-center gap-2">
            <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
            <span className="text-[9px] font-black text-emerald-600 uppercase tracking-[0.4em]">BdShop Command Center</span>
          </div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none py-1">
            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-600 to-slate-900 bg-[length:200%_auto] animate-gradient-slow">{user.name.split(' ')[0]}</span>
          </h2>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <p className="text-slate-400 font-bold text-xs tracking-tight">
              Security Level: <span className="text-emerald-600 font-black tracking-widest">ELITE-CLEARANCE</span>
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative overflow-hidden bg-slate-950 p-6 rounded-[32px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.4)] ring-1 ring-white/10"
        >
          {/* Animated Scanning Line */}
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[60px] bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent pointer-events-none z-0"
          />
          
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Globe className="w-24 h-24 text-emerald-400 rotate-12" />
          </div>

          <div className="flex flex-col gap-5 relative z-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-[0.3em] opacity-80">System Live Sync</span>
              </div>
              
              <div className="flex items-baseline gap-2 text-white">
                <div className="flex items-center gap-1 font-mono text-5xl font-black tracking-tighter tabular-nums leading-none">
                  <motion.span key={`hour-${currentTime.getHours()}`} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', hour12: true }).split(' ')[0].split(':')[0]}
                  </motion.span>
                  <span className="animate-pulse opacity-30 mx-[-2px]">:</span>
                  <motion.span key={`min-${currentTime.getMinutes()}`} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
                    {currentTime.getMinutes().toString().padStart(2, '0')}
                  </motion.span>
                  <span className="animate-pulse opacity-30 mx-[-2px]">:</span>
                  <motion.span key={`sec-${currentTime.getSeconds()}`} className="text-emerald-500">
                    {currentTime.getSeconds().toString().padStart(2, '0')}
                  </motion.span>
                </div>
                <div className="text-lg font-black text-slate-500 uppercase tracking-widest leading-none">
                  {currentTime.toLocaleTimeString([], { hour12: true }).split(' ')[1]}
                </div>
              </div>

              {/* Compact Metrics */}
              <div className="flex gap-6 py-2">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-[7px] font-black text-slate-500 uppercase tracking-widest">
                    <span>Neural Load</span>
                    <span className="text-emerald-400">42%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: ['40%', '45%', '42%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="h-full bg-emerald-500" 
                    />
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-[7px] font-black text-slate-500 uppercase tracking-widest">
                    <span>Stability</span>
                    <span className="text-blue-400">99.9%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-full bg-blue-500" 
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Location Access</span>
                <span className="text-[10px] font-black text-white uppercase tracking-tight">Dhaka Node-7</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest mb-0.5">Sync Date</span>
                <span className="text-[10px] font-black text-white uppercase tracking-tight">
                  {currentTime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Advanced Pulse Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden bg-white/40 backdrop-blur-xl border border-white/60 rounded-[32px] p-6 shadow-xl shadow-slate-200/50"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl shadow-slate-900/20">
              <Zap className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Quantum Engine</p>
              <p className="text-base font-black text-slate-900">Neural Sync: 98.4%</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-black text-emerald-600">Active</p>
            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">System Load</p>
          </div>
        </div>
        
        <div className="flex items-end gap-1.5 h-12 px-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: [`${Math.random() * 40 + 20}%`, `${Math.random() * 60 + 40}%`, `${Math.random() * 40 + 20}%`],
                opacity: [0.3, 1, 0.3],
                backgroundColor: i % 4 === 0 ? '#10b981' : '#e2e8f0'
              }}
              transition={{ 
                duration: 2 + Math.random(), 
                repeat: Infinity, 
                delay: i * 0.05 
              }}
              className="flex-1 rounded-full"
            />
          ))}
        </div>
      </motion.div>

      {/* Glassmorphic Stats Grid */}
      <div className="grid grid-cols-2 gap-4 relative z-10">
        {[
          { label: 'Avg Speed', val: '0.8s', icon: Zap, color: 'text-blue-500', trend: '+12%' },
          { label: 'Efficiency', val: '99.9%', icon: ShieldCheck, color: 'text-emerald-500', trend: 'Stable' },
          { label: 'Loyalty', val: '94/100', icon: Star, color: 'text-amber-500', trend: '+5' },
          { label: 'Network', val: 'Global', icon: Globe, color: 'text-indigo-500', trend: 'Active' }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white/80 backdrop-blur-md p-6 rounded-[32px] border border-white/20 shadow-lg shadow-slate-200/50 group"
          >
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", stat.color, "bg-slate-50")}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">{stat.trend}</span>
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tight">{stat.val}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Premium Traffic Feed */}
      <div className="space-y-6 relative z-10">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Live Operations</h3>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-900/20"
          >
            Filter Logs
          </motion.button>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-[40px] border border-white shadow-2xl overflow-hidden ring-1 ring-slate-100 min-h-[200px] flex flex-col">
          <div className="divide-y divide-slate-50 flex-1">
            {logs.length > 0 ? logs.map((log, idx) => {
              const isUnread = log.unread > 0;
              return (
                <motion.div 
                  key={log.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={onSelectChat}
                  className={cn(
                    "group flex items-center gap-5 p-6 cursor-pointer transition-all active:bg-emerald-50 relative overflow-hidden",
                    isUnread ? "bg-emerald-50/20 hover:bg-emerald-100/30" : "hover:bg-slate-50/50"
                  )}
                >
                  {/* Status Indicator Bar */}
                  {isUnread && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 shadow-[2px_0_10px_rgba(16,185,129,0.3)] animate-pulse" />
                  )}

                  <div className="relative">
                    <div className={cn(
                      "w-16 h-16 rounded-[24px] flex items-center justify-center text-white font-black text-lg shadow-xl shrink-0 transition-all group-hover:scale-105 group-hover:rotate-6",
                      log.color
                    )}>
                      {log.initials}
                    </div>
                    {isUnread && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-black shadow-lg animate-bounce">
                        {log.unread}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={cn(
                        "text-base truncate tracking-tight py-0 leading-none",
                        isUnread ? "font-black text-slate-900" : "font-bold text-slate-700"
                      )}>
                        {log.name}
                      </h4>
                      <div className="flex items-center gap-2">
                        {isUnread && (
                          <span className="text-[8px] font-black text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded uppercase tracking-widest animate-pulse">New Signal</span>
                        )}
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{log.time}</span>
                      </div>
                    </div>
                    <p className={cn(
                      "font-medium truncate text-sm tracking-tight transition-opacity",
                      isUnread ? "text-slate-800 opacity-100" : "text-slate-500 opacity-60 group-hover:opacity-100"
                    )}>
                      {log.preview}
                    </p>
                  </div>

                  <div className={cn(
                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all",
                    isUnread ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-slate-50 text-slate-300 group-hover:text-emerald-600 group-hover:bg-white group-hover:shadow-md"
                  )}>
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </motion.div>
              );
            }) : (
              <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="relative mb-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center border border-white shadow-inner relative z-10 overflow-hidden">
                    <AnimatePresence mode="wait">
                      {isRefreshing ? (
                        <motion.div
                          key="refreshing"
                          initial={{ opacity: 0, rotate: 180 }}
                          animate={{ opacity: 1, rotate: 0 }}
                          exit={{ opacity: 0, rotate: -180 }}
                          className="flex flex-col items-center"
                        >
                          <RefreshCcw className="w-10 h-10 text-emerald-500 animate-spin" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="static"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.2 }}
                        >
                          <History className="w-10 h-10 text-slate-300" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Animated background pulse when refreshing */}
                    <AnimatePresence>
                      {isRefreshing && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-emerald-500/5 animate-pulse"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {/* Outer rings */}
                  <div className="absolute inset-x-0 inset-y-0 -m-4 border border-slate-100 rounded-[48px] border-dashed animate-[spin_20s_linear_infinite]" />
                </div>

                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">No Active Operations</h3>
                <p className="text-sm font-bold text-slate-400 max-w-[220px] mb-8">Waiting for new signals from the neural network...</p>
                
                <motion.button 
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl",
                    isRefreshing 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none" 
                      : "bg-slate-900 text-white shadow-slate-900/20 hover:bg-emerald-600 hover:shadow-emerald-600/20"
                  )}
                >
                  <RefreshCcw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
                  {isRefreshing ? 'Synchronizing...' : 'Neural Refresh'}
                </motion.button>
              </div>
            )}
          </div>
          <button 
            onClick={onSelectArchive}
            className="w-full py-8 bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.5em] hover:bg-emerald-50 hover:text-emerald-600 transition-all border-t border-slate-50"
          >
            Secure Node Archive
          </button>
        </div>
      </div>

      {/* Premium Toast / Bottom Popup */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 100, x: '-50%' }}
            animate={{ opacity: 1, y: -24, x: '-50%' }}
            exit={{ opacity: 0, y: 100, x: '-50%' }}
            className="fixed bottom-0 left-1/2 z-[100] w-[90%] max-w-[400px] bg-slate-900 text-white rounded-[32px] p-1 shadow-2xl border border-white/10 overflow-hidden"
          >
            <div className="relative py-4 px-6 flex items-center gap-4 bg-gradient-to-br from-slate-900 to-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
              
              <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 shadow-inner">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              
              <div className="flex-1">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">Success</p>
                <p className="text-sm font-black tracking-tight">Neural Sync Complete</p>
              </div>
              
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Status</span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Optimized</span>
              </div>
            </div>
            
            {/* Animated progress bar at bottom of toast */}
            <motion.div 
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3, ease: 'linear' }}
              className="h-1 bg-emerald-500"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
