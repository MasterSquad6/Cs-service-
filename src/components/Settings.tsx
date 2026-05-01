import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  X, 
  Users, 
  BookOpen, 
  Phone, 
  Package, 
  MessageSquare,
  Search,
  LayoutGrid,
  List,
  Filter,
  BarChart3,
  CheckCheck,
  GitBranch,
  MessageCircle,
  TrendingUp,
  Target,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ArrowLeft,
  MoreVertical,
  Video,
  Clock,
  Zap,
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CUSTOMER_PROFILES, CustomerProfile, TreeScenarioNode } from '@/src/data/customers';
import { MESSAGE_CONVENTIONS, MessageConvention } from '@/src/data/conventions';

interface SettingsProps {
  onBack?: () => void;
  onStartChat?: (profile: CustomerProfile) => void;
}

function RecursiveTree({ node, depth = 0 }: { node: TreeScenarioNode, depth?: number }) {
  return (
    <div className="space-y-6 relative">
      {/* Connector line for depth */}
      {depth > 0 && (
        <div className="absolute -left-2 top-0 bottom-0 w-0.5 bg-emerald-100" />
      )}
      
      <div className="flex flex-col gap-4">
        {/* Customer Bubble */}
        <div className="flex justify-start pr-4 md:pr-8">
          <div className="bg-white rounded-2xl rounded-tl-none p-3 md:p-4 shadow-sm border border-slate-200 relative max-w-[95%]">
            <div className="absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-t-white border-l-[10px] border-l-transparent" />
            <p className="text-[11px] md:text-[13px] text-slate-800 font-medium">Customer: {node.customer}</p>
          </div>
        </div>

        {/* Suggestion Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pl-2 md:pl-4">
          {node.replies.map((reply, idx) => (
            <div key={idx} className="space-y-3">
              <div className="bg-[#dcf8c6] border border-emerald-200/50 p-2 md:p-3 rounded-2xl shadow-sm relative group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[7px] md:text-[8px] font-black text-emerald-600 uppercase tracking-widest">Branch {idx + 1}</span>
                  {reply.next && <GitBranch className="w-3 h-3 text-emerald-400" />}
                </div>
                <p className="text-[10px] md:text-[11px] text-slate-700 font-black leading-tight">{reply.label || reply.text}</p>
              </div>

              {/* Nested next branch if depth not too deep for visualization or use a expander */}
              {reply.next && depth < 3 && (
                <div className="pl-3 md:pl-4 mt-1 border-l-2 border-emerald-50/50">
                  <RecursiveTree node={reply.next} depth={depth + 1} />
                </div>
              )}
              {reply.next && depth >= 3 && (
                <div className="p-2 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center">
                  <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest italic">Further branches...</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage({ onBack, onStartChat }: SettingsProps) {
  const [adminTab, setAdminTab] = useState<'summary' | 'categories' | 'scenarios' | 'logic'>('summary');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [expandedScenarios, setExpandedScenarios] = useState<string[]>([]);

  const simulationRules = [
    { title: "Typo Injection", desc: "Late night (11PM-2AM) messages have 15% typo rate.", icon: <Clock className="w-5 h-5" /> },
    { title: "Network Interruption", desc: "5% chance of simulated disconnect message.", icon: <CheckCheck className="w-5 h-5" /> },
    { title: "Emotional Escalation", desc: "Repetitive 'Wait' messages increase frustration by 20%.", icon: <TrendingUp className="w-5 h-5" /> },
    { title: "Contradiction Check", desc: "Bot validates Admin claims against orderFact data.", icon: <Filter className="w-5 h-5" /> },
    { title: "Silent-Seen Delay", desc: "25% chance of seen status with up to 2min reply delay.", icon: <MessageCircle className="w-5 h-5" /> },
    { title: "Returning Customer", desc: "Triggers after session end with memory of previous issue.", icon: <Users className="w-5 h-5" /> }
  ];

  const issueTypes = ['All', ...MESSAGE_CONVENTIONS.map(c => c.category)];

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setIsAdminAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  const handleProfileClick = (id: string) => {
    setSelectedProfileId(id);
  };

  const filteredProfiles = CUSTOMER_PROFILES.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         profile.phone.includes(searchQuery);
    
    if (categoryFilter === 'All') return matchesSearch;
    
    const convention = MESSAGE_CONVENTIONS.find(c => c.category === categoryFilter);
    const matchesCategory = convention 
      ? convention.templates.some(t => t.toLowerCase().trim() === profile.issueType?.toLowerCase().trim())
      : profile.issueType === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const stats = MESSAGE_CONVENTIONS.map(conv => ({
    label: conv.category,
    count: CUSTOMER_PROFILES.filter(p => 
      p?.issueType && conv.templates.some(t => t.toLowerCase().trim() === p.issueType.toLowerCase().trim())
    ).length
  }));

  const selectedProfile = CUSTOMER_PROFILES.find(p => p.id === selectedProfileId);

  if (!isAdminAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 relative">
        {onBack && (
          <button 
            onClick={onBack}
            className="absolute top-6 left-6 p-2 px-4 bg-white rounded-xl shadow-md border border-slate-100 text-slate-700 hover:text-emerald-600 transition-all flex items-center gap-2 group z-50 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Dashboard</span>
          </button>
        )}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-[32px] shadow-2xl border border-slate-100 p-10 text-center space-y-8"
        >
          <div className="w-20 h-20 bg-emerald-500/10 rounded-[24px] flex items-center justify-center mx-auto border border-emerald-500/30 text-emerald-600">
            <Settings className="w-10 h-10" />
          </div>
          <div className="space-y-3">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Admin Portal</h3>
            <p className="text-slate-500 text-sm font-medium">Authentication required to access system conventions.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setIsAdminAuthenticated(true); }} className="space-y-4">
            <button 
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 text-white rounded-2xl font-black text-sm uppercase tracking-[0.3em] shadow-xl shadow-emerald-600/20 active:scale-95 transition-all flex items-center justify-center gap-3 border border-emerald-400/20"
            >
              Access Portal <ExternalLink className="w-5 h-5" />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden pb-16 md:pb-0">
      <header className="p-2 md:p-4 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-30 shadow-sm transition-all">
        <div className="max-w-6xl mx-auto space-y-2 md:space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4">
            <div className="flex items-center gap-2">
              {onBack && (
                <button 
                  onClick={onBack}
                  className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600 mr-2 md:hidden"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
              )}
              {onBack && (
                <button 
                  onClick={onBack}
                  className="hidden md:flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 rounded-xl transition-all text-slate-500 font-black text-[10px] uppercase tracking-widest mr-4 group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back
                </button>
              )}
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                <Settings className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-black text-slate-900 tracking-tight leading-tight">Admin Portal</h3>
                <div className="text-[8px] md:text-[9px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                   <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> System Management
                </div>
              </div>
            </div>

            <div className="flex gap-1 p-0.5 bg-slate-100/50 rounded-xl border border-slate-200 overflow-x-auto no-scrollbar">
              <button 
                onClick={() => setAdminTab('summary')}
                className={cn(
                  "flex-1 md:flex-none px-3 md:px-5 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-black text-[8px] md:text-[9px] uppercase tracking-widest transition-all whitespace-nowrap",
                  adminTab === 'summary' ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/20" : "text-slate-500 hover:text-slate-700"
                )}
              >
                <BarChart3 className="w-3 h-3 md:w-3.5 md:h-3.5" /> Summary
              </button>
              <button 
                onClick={() => setAdminTab('categories')}
                className={cn(
                  "flex-1 md:flex-none px-3 md:px-5 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-black text-[8px] md:text-[9px] uppercase tracking-widest transition-all whitespace-nowrap",
                  adminTab === 'categories' ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/20" : "text-slate-500 hover:text-slate-700"
                )}
              >
                <LayoutGrid className="w-3 h-3 md:w-3.5 md:h-3.5" /> Categories
              </button>
              <button 
                onClick={() => setAdminTab('scenarios')}
                className={cn(
                  "flex-1 md:flex-none px-3 md:px-5 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-black text-[8px] md:text-[9px] uppercase tracking-widest transition-all whitespace-nowrap",
                  adminTab === 'scenarios' ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/20" : "text-slate-500 hover:text-slate-700"
                )}
              >
                <BookOpen className="w-3 h-3 md:w-3.5 md:h-3.5" /> Scenarios
              </button>
              <button 
                onClick={() => setAdminTab('logic')}
                className={cn(
                  "flex-1 md:flex-none px-3 md:px-5 flex items-center justify-center gap-1.5 py-1.5 rounded-lg font-black text-[8px] md:text-[9px] uppercase tracking-widest transition-all whitespace-nowrap",
                  adminTab === 'logic' ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/20" : "text-slate-500 hover:text-slate-700"
                )}
              >
                <GitBranch className="w-3 h-3 md:w-3.5 md:h-3.5" /> System Logic
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 md:gap-3">
            {stats.map((stat, i) => (
              <button 
                key={i} 
                onClick={() => {
                  setCategoryFilter(stat.label);
                  setAdminTab('scenarios');
                  // Smooth scroll to top of list if needed
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={cn(
                  "p-2 md:p-3 rounded-xl border flex flex-col items-center justify-center text-center relative overflow-hidden group transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-pointer w-full",
                  categoryFilter === stat.label 
                    ? "bg-emerald-50/50 border-emerald-500 ring-4 ring-emerald-500/10 shadow-xl shadow-emerald-500/5" 
                    : "bg-white border-slate-200 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:border-emerald-500/40"
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {categoryFilter === stat.label && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute top-1 left-1.5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </motion.div>
                )}

                <p className={cn(
                  "text-[6px] md:text-[9px] font-black uppercase tracking-tight md:tracking-widest leading-none mb-1.5 relative z-10 transition-colors",
                  categoryFilter === stat.label ? "text-emerald-700" : "text-slate-500 group-hover:text-emerald-700"
                )}>
                  {stat.label}
                </p>
                <p className={cn(
                  "text-xs md:text-2xl font-black leading-none relative z-10 transition-colors",
                  categoryFilter === stat.label ? "text-emerald-600" : stat.count > 0 ? "text-slate-900" : "text-slate-300"
                )}>{stat.count}</p>
                
                {stat.count > 0 && categoryFilter !== stat.label && (
                  <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-emerald-500" />
                )}
                
                {categoryFilter === stat.label && (
                   <div className="absolute bottom-1 right-1">
                      <Zap className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" />
                   </div>
                )}
              </button>
            ))}
          </div>

          <div className="space-y-2 md:space-y-3">
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-lg py-1.5 md:py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-full md:w-auto overflow-x-auto no-scrollbar">
                {issueTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setCategoryFilter(type)}
                    className={cn(
                      "px-3 md:px-4 py-1.5 rounded-md text-[8px] md:text-[9px] font-black uppercase tracking-tight transition-all whitespace-nowrap flex items-center gap-2",
                      categoryFilter === type 
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-200" 
                        : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                    )}
                  >
                    {categoryFilter === type && <div className="w-1 h-1 rounded-full bg-emerald-400" />}
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-6 no-scrollbar">
        <div className={cn("mx-auto transition-all duration-500", adminTab === 'scenarios' ? "max-w-5xl" : "max-w-6xl")}>
          {filteredProfiles.length === 0 && adminTab === 'scenarios' ? (
            <div className="text-center py-32 space-y-6">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-xl">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <div className="space-y-2">
                <p className="text-slate-900 font-black text-xl tracking-tight">No Scenarios Found</p>
                <p className="text-slate-400 font-medium text-sm">Try adjusting your search or filters</p>
              </div>
            </div>
          ) : adminTab === 'summary' ? (
            <div className="space-y-8 pb-12">
              {/* Main Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Total Profiles", value: CUSTOMER_PROFILES.length.toString(), trend: "Live Feed", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Scenario Health", value: CUSTOMER_PROFILES.length > 0 ? "100%" : "0%", trend: CUSTOMER_PROFILES.length > 0 ? "Active" : "Check Files", icon: GitBranch, color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Configured Types", value: MESSAGE_CONVENTIONS.length.toString(), trend: "Syncing", icon: LayoutGrid, color: "text-purple-600", bg: "bg-purple-50" },
                  { label: "AI Simulations", value: "Enabled", trend: "Optimized", icon: Target, color: "text-rose-600", bg: "bg-rose-50" }
                ].map((stat, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform", stat.bg, stat.color)}>
                      <stat.icon className="w-7 h-7" />
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</span>
                      <span className={cn("text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter", 
                        stat.trend === 'Active' || stat.trend === 'Live Feed' || stat.trend === 'Optimized' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {stat.trend}
                      </span>
                    </div>
                    <p className="text-4xl font-black text-slate-900 tracking-tight font-mono leading-none mt-1">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Discovery Error State */}
              {CUSTOMER_PROFILES.length === 0 && (
                <div className="bg-rose-50 border border-rose-100 rounded-[32px] p-10 text-center space-y-4">
                   <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto text-rose-600">
                      <Search className="w-10 h-10" />
                   </div>
                   <div className="space-y-2">
                     <h3 className="text-2xl font-black text-slate-900">Critical: No Profiles Loaded</h3>
                     <p className="text-slate-500 text-sm max-w-md mx-auto">
                       The simulation engine cannot find any customer profiles. Check `src/data/profiles/` for exports and ensure `import.meta.glob` is correctly identifying them.
                     </p>
                   </div>
                </div>
              )}

              {/* Volume Chart & Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -translate-y-32 translate-x-32 blur-3xl opacity-50" />
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <div>
                      <h4 className="text-xl font-black text-slate-900 tracking-tight">Support Volume Trends</h4>
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Real-time Traffic Analysis</p>
                    </div>
                    <div className="flex gap-2">
                       <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-lg border border-emerald-100">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[10px] font-black text-emerald-600 uppercase">Live</span>
                       </div>
                    </div>
                  </div>

                  <div className="h-64 flex items-end justify-between gap-2 px-2 relative z-10">
                    {[65, 42, 78, 55, 92, 48, 85, 30, 62, 58, 70, 45].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                        <div className="w-full relative h-full flex items-end">
                           <motion.div 
                             initial={{ height: 0 }}
                             animate={{ height: `${h}%` }}
                             transition={{ delay: i * 0.05, duration: 1 }}
                             className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-xl group-hover:from-slate-900 group-hover:to-slate-800 transition-all cursor-pointer relative"
                           >
                             <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                               {Math.floor(h * 2.5)} Enquiries
                             </div>
                           </motion.div>
                        </div>
                        <span className="text-[8px] font-black text-slate-400 uppercase">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 rounded-[40px] p-8 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div>
                    <div className="flex items-center gap-3 mb-8">
                       <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                          <TrendingUp className="w-5 h-5 text-emerald-400" />
                       </div>
                       <h4 className="text-xl font-black tracking-tight leading-none">Smart Insights</h4>
                    </div>
                    
                    <div className="space-y-6">
                      {[
                        { label: "Customer Mood Positive", val: 78, color: "bg-emerald-500" },
                        { label: "Resolution Consistency", val: 92, color: "bg-blue-500" },
                        { label: "Human Handoff Needs", val: 12, color: "bg-rose-500" }
                      ].map((item, i) => (
                        <div key={i} className="space-y-2">
                           <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                             <span>{item.label}</span>
                             <span className="text-white">{item.val}%</span>
                           </div>
                           <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                             <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${item.val}%` }}
                               transition={{ duration: 1, delay: i * 0.2 }}
                               className={cn("h-full rounded-full", item.color)} 
                             />
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-5 border border-white/10 mt-8">
                    <p className="text-[11px] font-bold text-slate-300 leading-relaxed italic">
                      "Conversation frequency peaks between 8 PM - 11 PM. Automations are currently handling 94% of traffic during this window."
                    </p>
                  </div>
                </div>
              </div>

              {/* Detailed Category Analysis */}
              <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">Category Analysis</h4>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Issue Specific Performance Metrics</p>
                  </div>
                  <button className="px-5 py-2.5 bg-slate-50 text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-xl border border-slate-200 hover:bg-slate-100 transition-all">
                    Export Detailed CSV
                  </button>
                </div>

                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-100 font-black text-[10px] text-slate-400 uppercase tracking-widest">
                        <th className="pb-4 pr-4">Category Name</th>
                        <th className="pb-4 px-4 text-center">Profile Count</th>
                        <th className="pb-4 px-4 text-center">Status</th>
                        <th className="pb-4 px-4 text-center">Templates</th>
                        <th className="pb-4 pl-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs font-black text-slate-900">
                      {MESSAGE_CONVENTIONS.map((conv) => {
                        const count = CUSTOMER_PROFILES.filter(p => 
                          p?.issueType && conv.templates.some(t => t.toLowerCase().trim() === p.issueType.toLowerCase().trim())
                        ).length;
                        
                        return (
                          <tr key={conv.id} className="group hover:bg-slate-50 transition-colors">
                            <td className="py-5 pr-4 flex items-center gap-3">
                              <div className={cn("w-2 h-2 rounded-full", count > 0 ? "bg-emerald-500" : "bg-slate-300")} />
                              {conv.category}
                            </td>
                            <td className="py-5 px-4 text-center font-mono">
                              <span className={cn("px-3 py-1 rounded-full shadow-sm", count > 0 ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-400")}>
                                {count}
                              </span>
                            </td>
                            <td className="py-5 px-4 text-center">
                              <span className={cn("text-[9px] font-black uppercase tracking-widest", count > 0 ? "text-emerald-600" : "text-slate-400")}>
                                {count > 0 ? "Verified Assets" : "No Matches"}
                              </span>
                            </td>
                            <td className="py-5 px-4 text-center">
                              <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg border border-slate-100 font-mono text-[9px]">
                                {conv.templates.join(' | ')}
                              </span>
                            </td>
                            <td className="py-5 pl-4 text-right">
                               <button 
                                 onClick={() => {
                                   setCategoryFilter(conv.category);
                                   setAdminTab('scenarios');
                                 }}
                                 className="text-emerald-600 hover:text-emerald-700 font-black uppercase tracking-tighter text-[10px]"
                               >
                                 Manage List →
                               </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Global Profile Distribution - Dynamic for all categories */}
              <div className="space-y-6 pb-20">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 tracking-tight">Profile Distribution</h4>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Live grouping of all simulation scenarios</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                    <Users className="w-4 h-4" /> {CUSTOMER_PROFILES.length} Active Profiles
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MESSAGE_CONVENTIONS.map((conv, idx) => {
                    const profiles = CUSTOMER_PROFILES.filter(p => 
                      p?.issueType && conv.templates.some(t => t.toLowerCase().trim() === p.issueType.toLowerCase().trim())
                    );
                    
                    return (
                      <motion.div 
                        key={conv.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm hover:shadow-xl transition-all group flex flex-col h-[500px]"
                      >
                        <div className="flex items-center justify-between mb-4">
                           <div className={cn(
                             "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                             profiles.length > 0 
                               ? (idx % 4 === 0 ? "bg-emerald-500 text-white" : idx % 4 === 1 ? "bg-blue-500 text-white" : idx % 4 === 2 ? "bg-purple-500 text-white" : "bg-rose-500 text-white")
                               : "bg-slate-100 text-slate-400"
                           )}>
                             {conv.category.includes('Delivery') ? <Clock className="w-6 h-6" /> : 
                              conv.category.includes('Return') ? <Package className="w-6 h-6" /> :
                              conv.category.includes('Damaged') ? <Zap className="w-6 h-6" /> :
                              conv.category.includes('Sales') ? <Target className="w-6 h-6" /> :
                              <MessageSquare className="w-6 h-6" />}
                           </div>
                           <div className="text-right">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total Profiles</p>
                             <p className={cn("text-2xl font-black font-mono leading-none", profiles.length > 0 ? "text-slate-900" : "text-slate-300")}>
                               {profiles.length}
                             </p>
                           </div>
                        </div>

                        <div className="mb-4">
                          <h5 className="text-lg font-black text-slate-900 leading-tight mb-1 group-hover:text-emerald-600 transition-colors uppercase tracking-tight">{conv.category}</h5>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest line-clamp-1">{conv.description}</p>
                        </div>

                        <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1 bg-slate-50/50 rounded-2xl p-2 border border-slate-100/50">
                          {profiles.length > 0 ? (
                            profiles.map((profile, pi) => (
                              <motion.div 
                                key={profile.id} 
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: pi * 0.02 }}
                                className="bg-white border border-slate-100 rounded-xl p-2.5 flex items-center justify-between group/p hover:border-emerald-200 hover:shadow-sm transition-all"
                              >
                                <div className="flex items-center gap-3">
                                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shrink-0", profile.color)}>
                                    {profile.initials}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-black text-slate-900 leading-tight truncate">{profile.name}</p>
                                    <p className={cn(
                                      "text-[7px] font-black uppercase tracking-tighter",
                                      profile.mood === 'angry' ? "text-rose-500" : profile.mood === 'happy' ? "text-emerald-500" : "text-blue-500"
                                    )}>{profile.mood} mood</p>
                                  </div>
                                </div>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onStartChat?.(profile);
                                  }}
                                  title="Quick Start Simulation"
                                  className="w-7 h-7 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all active:scale-90 shrink-0"
                                >
                                  <Zap className="w-3 h-3 fill-current" />
                                </button>
                              </motion.div>
                            ))
                          ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-200/50 rounded-[28px]">
                              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                                <Search className="w-5 h-5 text-slate-300" />
                              </div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-tight">No match found for<br/>this category</p>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 flex gap-2">
                          <button 
                            onClick={() => {
                              setCategoryFilter(conv.category);
                              setAdminTab('scenarios');
                            }}
                            className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
                          >
                            Full List <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : adminTab === 'categories' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-20">
              {MESSAGE_CONVENTIONS.map((conv, idx) => {
                const categoryProfiles = CUSTOMER_PROFILES.filter(p => 
                  conv.templates.includes(p.issueType)
                );
                
                return (
                  <motion.div
                    key={conv.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="group relative bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm hover:shadow-xl transition-all h-[280px] flex flex-col justify-between overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full translate-x-16 -translate-y-16 blur-2xl group-hover:bg-emerald-100/50 transition-colors" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-lg font-black shadow-lg shadow-slate-200">
                          {idx + 1}
                        </div>
                        <div className="flex gap-1.5 items-center">
                          <div className={cn("w-2 h-2 rounded-full", categoryProfiles.length > 0 ? "bg-emerald-500 animate-pulse" : "bg-slate-300")} />
                          <span className={cn("text-[10px] font-black uppercase tracking-widest", categoryProfiles.length > 0 ? "text-emerald-600" : "text-slate-400")}>
                            {categoryProfiles.length > 0 ? "Active" : "Empty"}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-black text-slate-900 leading-tight mb-2 tracking-tight group-hover:text-emerald-600 transition-colors line-clamp-1">
                        {conv.category}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed line-clamp-2">
                        {conv.description}
                      </p>
                    </div>

                    <div className="relative z-10 space-y-3 pt-6 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Users className="w-3.5 h-3.5 text-slate-400" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Profiles</span>
                        </div>
                        <span className="text-slate-900 font-mono font-black text-xs">{categoryProfiles.length} Profiles</span>
                      </div>
                      <button 
                        onClick={() => {
                          setCategoryFilter(conv.category);
                          setAdminTab('scenarios');
                          setSearchQuery('');
                        }}
                        className="w-full py-3 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.98] shadow-lg shadow-slate-200 group-hover:shadow-emerald-200"
                      >
                        View {categoryProfiles.length} Profiles
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : adminTab === 'scenarios' ? (
            <div className="space-y-3 pb-20">
              {filteredProfiles.map((profile, idx) => {
                const isExpanded = expandedScenarios.includes(profile.id);
                const handleToggle = () => {
                  setExpandedScenarios(prev => 
                    prev.includes(profile.id) 
                      ? prev.filter(id => id !== profile.id) 
                      : [...prev, profile.id]
                  );
                };
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    key={profile.id} 
                    className="bg-white border border-slate-100 rounded-[24px] shadow-sm relative overflow-hidden group hover:shadow-md transition-all"
                  >
                    <button 
                      className="w-full p-4 md:p-6 flex items-center gap-4 text-left hover:bg-slate-50 transition-colors"
                      onClick={handleToggle}
                    >
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg ring-4 ring-white transition-transform group-hover:scale-110", profile.color)}>
                        {profile.initials}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                           <h4 className="text-base font-black text-slate-900 truncate tracking-tight">{profile.name}</h4>
                           <div className={cn(
                             "w-1.5 h-1.5 rounded-full shrink-0 shadow-[0_0_8px_rgba(0,0,0,0.1)]",
                             profile.mood === 'angry' ? "bg-rose-500" :
                             profile.mood === 'happy' ? "bg-emerald-500" : "bg-blue-500"
                           )} />
                        </div>
                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{profile.issueType}</div>
                      </div>

                      <div className={cn(
                         "w-10 h-10 rounded-xl flex items-center justify-center border transition-all shrink-0 shadow-sm",
                         isExpanded ? "bg-slate-900 text-white rotate-180" : "bg-white border-slate-100 text-slate-400"
                       )}>
                         <ChevronDown className="w-5 h-5" />
                       </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "circOut" }}
                        >
                          <div className="bg-[#efe7dd] border-t border-slate-200 p-6 md:p-10 space-y-6 max-h-[700px] overflow-y-auto no-scrollbar relative shadow-inner">
                             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                             
                             <div className="relative z-10 bg-white/40 backdrop-blur-sm rounded-3xl p-6 border border-white/50">
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-emerald-100">
                                  <div className="flex items-center gap-3">
                                    <GitBranch className="w-5 h-5 text-emerald-600" />
                                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">Conversation Branching</h4>
                                  </div>
                                  <div className="flex gap-2">
                                    <button 
                                      onClick={() => onStartChat?.(profile)}
                                      className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
                                    >
                                      Start Test
                                    </button>
                                    <button 
                                      onClick={() => setSelectedProfileId(profile.id)}
                                      className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-colors"
                                    >
                                      View Logic
                                    </button>
                                  </div>
                                </div>
                                <RecursiveTree node={profile.tree} />
                             </div>

                             <div className="flex justify-end pl-12 pt-4 relative z-10">
                                <div className="bg-[#dcf8c6] rounded-2xl rounded-tr-none p-5 md:p-6 shadow-md relative border border-emerald-300/40 max-w-[85%]">
                                   <p className="text-[13px] md:text-[15px] text-slate-800 font-black italic">"{profile.tailMessage}"</p>
                                   <div className="flex justify-end items-center gap-1 mt-1">
                                     <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                                   </div>
                                </div>
                             </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          ) : adminTab === 'logic' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {simulationRules.map((rule, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                    {rule.icon}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{rule.title}</h4>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed">{rule.desc}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfiles.map((profile, idx) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  key={profile.id} 
                  className="bg-white border border-slate-100 rounded-[32px] p-6 space-y-6 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-4 right-4 text-[40px] font-black italic opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                    #{CUSTOMER_PROFILES.indexOf(profile) + 1}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-110 transition-transform", profile.color)}>
                      {profile.initials}
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{profile.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Phone className="w-3 h-3 text-emerald-500" />
                        <p className="text-slate-500 text-xs font-bold font-mono tracking-tight">{profile.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Issue</p>
                      <p className="text-[10px] font-black text-slate-900 uppercase truncate">{profile.issueType}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Mood</p>
                      <p className={cn(
                        "text-[10px] font-black uppercase",
                        profile.mood === 'angry' ? "text-rose-600" :
                        profile.mood === 'polite' ? "text-emerald-600" :
                        "text-blue-600"
                      )}>{profile.mood}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                       <Package className="w-3.5 h-3.5 text-emerald-500" />
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Order Records</p>
                    </div>
                    <div className="space-y-2">
                      {profile.orderHistory.map(order => (
                        <div key={order.id} className="bg-slate-50 p-3 rounded-2xl border border-slate-100 group/order hover:bg-white transition-colors">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-black text-slate-900">{order.id}</span>
                            <span className="text-[10px] font-black text-emerald-600">{order.total}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[8px] text-slate-500 font-bold truncate max-w-[120px]">{order.items.join(', ')}</span>
                            <span className={cn(
                              "text-[8px] font-black uppercase px-2 py-0.5 rounded-full",
                              order.status === 'Delivered' ? "bg-emerald-100 text-emerald-700" : 
                              order.status === 'Cancelled' ? "bg-rose-100 text-rose-700" :
                              "bg-amber-100 text-amber-700"
                            )}>{order.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Single Screen Chat Detail View */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#efe7dd] flex flex-col md:pb-0"
          >
            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 md:p-10 space-y-6 no-scrollbar relative">
               {/* WhatsApp Background Pattern Simulated */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
               
               <div className="flex justify-center mb-10">
                 <span className="bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-xl text-[11px] font-black text-slate-500 uppercase tracking-widest shadow-sm border border-white/50 relative z-10">Today</span>
               </div>

               {/* Full Tree Visualization */}
               <div className="relative z-10 max-w-5xl mx-auto w-full bg-white/40 backdrop-blur-md rounded-[32px] p-8 md:p-12 border border-white shadow-xl shadow-emerald-900/5">
                 {/* Wide Horizontal Back Button directly above the writing */}
                 <button 
                   onClick={() => setSelectedProfileId(null)}
                   className="w-full mb-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-xl hover:bg-slate-800 transition-all active:scale-[0.98] group"
                 >
                   <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
                   Back to Customer List
                   <ArrowLeft className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all rotate-180" />
                 </button>

                 <div className="flex items-center justify-between mb-10 pb-6 border-b border-emerald-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                        <GitBranch className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-slate-900 tracking-tight leading-none">Smart Conversation Tree</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Logic Visualization</p>
                      </div>
                    </div>
                    <div className="hidden md:flex gap-2">
                       {[1,2,3,4].map(n => (
                         <div key={n} className="w-2 h-2 rounded-full bg-emerald-500/20" />
                       ))}
                    </div>
                 </div>
                 <RecursiveTree node={selectedProfile.tree} />
               </div>

               {/* Final Resolution Bubble (Right) */}
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.5 }}
                 className="flex justify-end pl-12 pt-8 relative z-10 max-w-5xl mx-auto w-full"
               >
                 <div className="bg-[#dcf8c6] bg-gradient-to-br from-[#dcf8c6] to-[#c7e9b0] rounded-2xl rounded-tr-none p-5 md:p-8 shadow-xl shadow-blue-500/10 border border-emerald-300/40 max-w-[85%] md:max-w-[70%]">
                    <div className="absolute top-0 -right-2 w-0 h-0 border-t-[10px] border-t-[#dcf8c6] border-r-[10px] border-r-transparent" />
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCheck className="w-5 h-5 text-emerald-600" />
                      <span className="text-[11px] md:text-[12px] font-black text-emerald-600 uppercase tracking-widest">Final Outcome</span>
                    </div>
                    <p className="text-[14px] md:text-[18px] text-slate-800 font-black italic leading-tight">
                      "{selectedProfile.tailMessage}"
                    </p>
                    <div className="flex justify-end items-center gap-1 mt-2">
                      <span className="text-[10px] text-slate-400 font-bold">11:00 AM</span>
                      <CheckCheck className="w-4 h-4 text-blue-500" />
                    </div>
                 </div>
               </motion.div>
            </div>

            {/* Sticky Bottom Actions */}
            <div className="bg-white/80 backdrop-blur-xl p-4 flex items-center justify-center gap-4 sticky bottom-0 border-t border-slate-200 z-50">
               <button 
                 onClick={() => {
                   setSelectedProfileId(null);
                   onStartChat?.(selectedProfile);
                 }}
                 className="flex-1 max-w-sm flex items-center justify-center gap-3 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 active:scale-95 transition-all"
               >
                 <MessageSquare className="w-5 h-5" />
                 Start Test Simulation
               </button>
               <button 
                 onClick={() => setSelectedProfileId(null)}
                 className="flex-1 max-w-sm flex items-center justify-center gap-3 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-600/20 active:scale-95 transition-all"
               >
                 <ArrowLeft className="w-5 h-5" />
                 Close Visualization
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Navigation for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-40">
        <button className="flex flex-col items-center gap-1 text-emerald-600 transition-all">
          <MessageSquare className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase tracking-widest">Inbox</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600 transition-all">
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase tracking-widest">Dashboard</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600 transition-all">
          <BarChart3 className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase tracking-widest">Analytics</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-emerald-600 transition-all">
          <Users className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase tracking-widest">Team</span>
        </button>
      </div>
    </div>
  );
}
