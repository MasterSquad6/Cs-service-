import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  X,
  Shield,
  Zap,
  Target,
  Trophy,
  BrainCircuit,
  Search,
  Network,
  User,
  ChevronDown,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { BDSHOP_MANAGEMENT, ManagementMember } from '@/src/data/management';

interface TeamManagementProps {
  onStartInternalChat?: (member: ManagementMember) => void;
}

interface ManagementNodeProps {
  member: ManagementMember;
  allMembers: ManagementMember[];
  onChat?: (m: ManagementMember) => void;
  key?: string | number;
}

function ManagementNode({ 
  member, 
  allMembers, 
  onChat 
}: ManagementNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const children = allMembers.filter(m => m.parentId === member.id);
  const hasChildren = children.length > 0;

  return (
    <div className="space-y-4">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className={cn(
          "relative flex items-center gap-4 p-4 rounded-[24px] border transition-all group",
          member.level === 0 ? "bg-slate-900 text-white border-slate-800 shadow-2xl" : 
          member.level === 1 ? "bg-white border-slate-200 shadow-lg" :
          "bg-white/60 border-slate-100 shadow-sm"
        )}
      >
        {/* Toggle Button for Children */}
        {hasChildren && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-md border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-500 transition-colors z-10"
          >
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        )}

        <div className="relative">
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-xl",
            member.color
          )}>
            {member.initials}
          </div>
          {member.isOnline && (
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className={cn(
              "text-sm font-black tracking-tight",
              member.level === 0 ? "text-white" : "text-slate-900"
            )}>{member.name}</h4>
            <span className={cn(
              "px-1.5 py-0.5 rounded-lg text-[7px] font-black uppercase tracking-widest border",
              member.level === 0 ? "bg-white/10 border-white/10 text-emerald-400" : "bg-slate-50 border-slate-100 text-slate-400"
            )}>{member.role}</span>
          </div>
          <p className={cn(
            "text-[10px] font-bold mt-0.5",
            member.level === 0 ? "text-slate-400" : "text-slate-500"
          )}>{member.position}</p>
        </div>

        <button 
          onClick={() => onChat?.(member)}
          className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90",
            member.level === 0 ? "bg-white/10 hover:bg-emerald-500 text-white" : "bg-emerald-50 hover:bg-emerald-500 text-emerald-600 hover:text-white"
          )}
        >
          <MessageSquare className="w-4 h-4" />
        </button>
      </motion.div>

      {hasChildren && isExpanded && (
        <div className="pl-4 space-y-4 border-l border-slate-100 ml-5">
          {children.map(child => (
            <ManagementNode 
              key={child.id} 
              member={child} 
              allMembers={allMembers} 
              onChat={onChat}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TeamManagement({ onStartInternalChat }: TeamManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const rootMembers = BDSHOP_MANAGEMENT.filter(m => !m.parentId);
  const filteredHierarchy = BDSHOP_MANAGEMENT.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8 pb-32 bg-slate-50/30">
      {/* Dynamic Header */}
      <div className="relative group p-8 bg-slate-900 rounded-[40px] text-white shadow-2xl overflow-hidden ring-1 ring-white/10">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Network className="w-24 h-24 text-emerald-400 rotate-12" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[9px] font-black uppercase tracking-[0.4em]">Internal Hierarchy</span>
          </div>
          <h2 className="text-4xl font-black tracking-tighter leading-none">Management Tree</h2>
          <div className="flex items-center gap-4 pt-2">
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Active Personnel</span>
              <span className="text-xl font-black text-emerald-400">{BDSHOP_MANAGEMENT.length}</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Org Health</span>
              <span className="text-xl font-black text-white">Optimal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative z-10 bg-white/60 backdrop-blur-md border border-white/40 rounded-3xl p-2 flex items-center gap-3 shadow-xl shadow-slate-200/50">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search Manager, Position or Role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent pl-11 pr-4 py-3 text-sm font-bold text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Hierarchy View */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Operational Structure</h3>
          <div className="h-[1px] flex-1 mx-4 bg-slate-100" />
        </div>

        <div className="space-y-8 max-w-2xl mx-auto">
          {searchQuery ? (
            <div className="grid gap-4">
              {filteredHierarchy.map(member => (
                <ManagementNode 
                  key={member.id} 
                  member={member} 
                  allMembers={BDSHOP_MANAGEMENT} 
                  onChat={onStartInternalChat}
                />
              ))}
            </div>
          ) : (
            rootMembers.map(root => (
              <ManagementNode 
                key={root.id} 
                member={root} 
                allMembers={BDSHOP_MANAGEMENT} 
                onChat={onStartInternalChat}
              />
            ))
          )}
        </div>
      </div>

      {/* Security Footer */}
      <div className="flex items-center justify-center gap-4 py-8 opacity-20 grayscale">
        <Shield className="w-4 h-4" />
        <span className="text-[9px] font-black uppercase tracking-[0.5em]">Confidential Management Portal</span>
      </div>
    </div>
  );
}
