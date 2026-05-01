import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  History, 
  Filter, 
  ChevronRight, 
  MessageSquare,
  Package,
  Calendar,
  User,
  ArrowLeft,
  Download,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CUSTOMER_PROFILES } from '@/src/data/customers';
import { Message } from '../App';

interface ConversationsProps {
  chatHistories: Record<string, { messages: Message[], step: number, completed: boolean }>;
}

export default function Conversations({ chatHistories }: ConversationsProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allConversations = useMemo(() => {
    return Object.entries(chatHistories)
      .map(([id, history]) => {
        const profile = CUSTOMER_PROFILES.find(p => p.id === id);
        return {
          id,
          profile,
          messages: history.messages,
          completed: history.completed,
          lastMsg: history.messages[history.messages.length - 1],
          msgCount: history.messages.length
        };
      })
      .filter(chat => chat.messages.length > 0)
      .filter(chat => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return (
          chat.profile?.name.toLowerCase().includes(q) ||
          chat.id.toLowerCase().includes(q) ||
          chat.messages.some(m => m.text.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => (b.lastMsg?.timestamp || 0) - (a.lastMsg?.timestamp || 0));
  }, [chatHistories, searchQuery]);

  const selectedConversation = useMemo(() => {
    if (!selectedChatId) return null;
    return allConversations.find(c => c.id === selectedChatId);
  }, [allConversations, selectedChatId]);

  if (selectedChatId && selectedConversation) {
    return (
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden h-full">
        {/* Header */}
        <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedChatId(null)}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h3 className="text-sm font-black text-slate-900 leading-none">{selectedConversation.profile?.name}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Chat ID: {selectedChatId}</p>
            </div>
          </div>
          <button className="p-2 bg-slate-900 text-white rounded-xl shadow-lg ring-1 ring-white/20 active:scale-95 transition-all">
            <Download className="w-4 h-4" />
          </button>
        </div>

        {/* Transcript Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 premium-scrollbar bg-[#efe7dd] relative">
           {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          
          <div className="relative z-10 flex flex-col gap-4">
            {selectedConversation.messages.map((msg, idx) => (
              <div 
                key={msg.id}
                className={cn(
                  "max-w-[85%] p-3 rounded-2xl shadow-sm relative group",
                  msg.sender === 'customer' 
                    ? "bg-white text-slate-800 self-start rounded-bl-none" 
                    : "bg-emerald-500 text-white self-end rounded-br-none"
                )}
              >
                <p className="text-[13px] font-medium leading-relaxed">{msg.text}</p>
                <span className={cn(
                  "text-[8px] font-black uppercase tracking-tighter mt-1 block opacity-50",
                  msg.sender === 'customer' ? "text-slate-400" : "text-white"
                )}>
                  {msg.time}
                </span>
              </div>
            ))}
            
            {selectedConversation.completed && (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-2 opacity-40">
                <ShieldCheck className="w-8 h-8 text-slate-400" />
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Session Secured & Archived</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden h-full">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <History className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Communication Logs</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Archives</h2>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-emerald-400 shadow-xl">
             <FileText className="w-5 h-5" />
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search all conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-11 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* List Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {allConversations.length > 0 ? (
          <div className="divide-y divide-slate-100 bg-white">
            {allConversations.map((chat) => (
              <motion.div
                key={chat.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setSelectedChatId(chat.id)}
                className="p-5 flex items-center gap-4 hover:bg-slate-50 cursor-pointer active:bg-slate-100 transition-colors group"
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-lg group-hover:scale-105 transition-transform",
                  chat.profile?.color || 'bg-slate-400'
                )}>
                  {chat.profile?.initials || '??'}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className="text-sm font-black text-slate-900 truncate">{chat.profile?.name}</h4>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      {chat.lastMsg ? new Date(chat.lastMsg.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }) : 'N/A'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 truncate group-hover:text-slate-900 transition-colors">
                    {chat.lastMsg?.text}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-slate-300" />
                      <span className="text-[9px] font-black text-slate-400">{chat.msgCount} total</span>
                    </div>
                    {chat.completed && (
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Closed</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
            <History className="w-12 h-12 text-slate-100 mb-4" />
            <p className="text-sm font-black text-slate-300 uppercase tracking-widest">No matching logs found</p>
          </div>
        )}
      </div>
    </div>
  );
}
