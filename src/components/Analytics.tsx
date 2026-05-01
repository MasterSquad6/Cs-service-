import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  Clock, 
  Star, 
  Activity, 
  ShieldCheck, 
  ArrowUpRight,
  Target,
  Trophy
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CUSTOMER_PROFILES } from '@/src/data/customers';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7D');

  // Realistic mock data based on CUSTOMER_PROFILES
  const statsData = useMemo(() => {
    const data = [
      { day: 'Mon', tickets: 45, csat: 4.2 },
      { day: 'Tue', tickets: 52, csat: 4.5 },
      { day: 'Wed', tickets: 48, csat: 4.8 },
      { day: 'Thu', tickets: 61, csat: 4.1 },
      { day: 'Fri', tickets: 55, csat: 4.6 },
      { day: 'Sat', tickets: 42, csat: 4.9 },
      { day: 'Sun', tickets: 38, csat: 4.7 },
    ];
    return data;
  }, []);

  const issueData = useMemo(() => {
    const counts: Record<string, number> = {};
    CUSTOMER_PROFILES.forEach(p => {
      counts[p.issueType] = (counts[p.issueType] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8 pb-32 bg-slate-50/30">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Operational Intelligence</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">System Metrics</h2>
        </div>
        <div className="flex gap-1 p-1 bg-white rounded-2xl shadow-sm border border-slate-100">
          {['1D', '7D', '30D'].map(r => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={cn(
                "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                timeRange === r ? "bg-slate-900 text-white shadow-lg" : "text-slate-400 hover:text-slate-600"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900 p-6 rounded-[32px] text-white shadow-2xl relative overflow-hidden ring-1 ring-white/10"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Target className="w-16 h-16 text-emerald-400" />
          </div>
          <p className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-1">Target Achievement</p>
          <h4 className="text-3xl font-black mb-2 tracking-tighter">98.2%</h4>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '98.2%' }}
                className="h-full bg-emerald-500" 
              />
            </div>
            <span className="text-[10px] font-black text-emerald-400">+2.4%</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Trophy className="w-16 h-16 text-blue-600" />
          </div>
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Elite Score</p>
          <h4 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter">4.92</h4>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} className="w-2.5 h-2.5 text-amber-500 fill-amber-500 shadow-sm" />
            ))}
            <span className="text-[9px] font-black text-emerald-600 ml-1">TOP 1%</span>
          </div>
        </motion.div>
      </div>

      {/* Main Chart - Traffic Trends */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-xl space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Traffic Velocity</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Inbound Session Volume</p>
          </div>
          <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3" />
            +18% SINCE MON
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={statsData}>
              <defs>
                <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fontWeight: 900, fill: '#94a3b8'}}
                dy={10}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                  fontWeight: '900'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="tickets" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorTickets)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Grid: Issue Distribution & Top Performers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Issue Distribution */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-xl space-y-6"
        >
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Issue Breakdown</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Profile categorization</p>
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={issueData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {issueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {issueData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-tight truncate">{item.name}</span>
                <span className="text-[9px] font-black text-slate-900 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Rapid Performance Stats */}
        <div className="space-y-4">
          {[
            { label: 'Avg Latency', val: '0.4s', icon: Clock, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { label: 'Resolution', val: '8m 32s', icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Agent Load', val: 'High', icon: Users, color: 'text-rose-500', bg: 'bg-rose-50' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-[28px] border border-slate-100 shadow-md flex items-center gap-4"
            >
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0", stat.bg, stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-slate-900 truncate tracking-tight">{stat.val}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-200" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pulse Security Footer */}
      <div className="flex items-center justify-center gap-4 py-4 opacity-30 grayscale">
        <ShieldCheck className="w-4 h-4" />
        <span className="text-[9px] font-black uppercase tracking-[0.5em]">Global Audit Sync Active</span>
      </div>
    </div>
  );
}
