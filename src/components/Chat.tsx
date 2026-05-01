import { useState, useEffect, useRef, FormEvent, useCallback, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  ArrowLeft, 
  MoreVertical, 
  X, 
  Pin, 
  Check,
  CheckCheck,
  Phone,
  Video,
  Mail,
  MapPin,
  Package,
  History,
  Info,
  ChevronRight,
  Zap,
  LayoutDashboard,
  FileText,
  Search,
  Smile,
  Paperclip,
  Mic,
  Send,
  Star,
  Clock,
  Tag,
  Frown,
  AlertCircle,
  MessageSquare,
  Users
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { CUSTOMER_PROFILES, CustomerProfile } from '@/src/data/customers';
import { SimulationState, DELAYED_EXCUSES } from '@/src/data/simulationData';
import { generateResponse, getInitialOpener, getReturningOpener } from '@/src/data/simulationEngine';
import { getGeminiResponse, isAIAvailable, getRemainingUsage } from '@/src/services/geminiService';

interface ChatProps {
  onBack: () => void;
  onChatStateChange?: (isActive: boolean) => void;
  chatHistories: Record<string, { messages: Message[], step: number, path: string, completed: boolean }>;
  setChatHistories: (val: any) => void;
  availableChats: CustomerProfile[];
  setAvailableChats: (val: any) => void;
  allPool: CustomerProfile[];
  setAllPool: (val: any) => void;
  unreadCounts: Record<string, number>;
  setUnreadCounts: (val: any) => void;
  typingState: Record<string, boolean>;
  setTypingState: (val: any) => void;
}

export interface Message {
  id: string;
  text: string;
  sender: 'customer' | 'admin';
  time: string;
  seen?: boolean;
  isTail?: boolean;
  timestamp: number;
}

const getTreeStats = (profile: CustomerProfile, path: string) => {
  if (!profile.tree) return { total: 0, current: 0 };
  
  const countLayers = (node: any): number => {
    if (!node.replies || node.replies.length === 0) return 1;
    let maxChild = 0;
    for (const r of node.replies) {
      if (r.next) maxChild = Math.max(maxChild, countLayers(r.next));
    }
    return 1 + maxChild;
  };

  const total = countLayers(profile.tree);
  const current = path ? path.split(',').length + 1 : 1;
  
  return { total, current };
};

export default function Chat({ 
  onBack, 
  onChatStateChange,
  chatHistories,
  setChatHistories,
  availableChats,
  unreadCounts,
  setUnreadCounts,
  setAvailableChats,
  typingState,
  setTypingState
}: ChatProps) {
  const [selectedChat, setSelectedChat] = useState<CustomerProfile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [longPressId, setLongPressId] = useState<string | null>(null);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Function to handle deleting a chat
  const handleDeleteChat = useCallback((e: MouseEvent, customerId: string) => {
    e.stopPropagation();
    setAvailableChats((prev: CustomerProfile[]) => prev.filter(c => c.id !== customerId));
    setChatHistories((prev: any) => {
      const updated = { ...prev };
      delete updated[customerId];
      return updated;
    });
    setUnreadCounts((prev: any) => {
      const updated = { ...prev };
      delete updated[customerId];
      return updated;
    });
    setDeleteConfirmId(null);
    if (selectedChat?.id === customerId) setSelectedChat(null);
  }, [selectedChat, setAvailableChats, setChatHistories, setUnreadCounts]);

  const handlePointerDown = (customerId: string) => {
    longPressTimer.current = setTimeout(() => {
      setDeleteConfirmId(customerId);
      // Vibrate if available
      if ('vibrate' in navigator) navigator.vibrate(50);
    }, 600); // 600ms for long press
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  };
  const [currentStep, setCurrentStep] = useState(0);
  const [currentPath, setCurrentPath] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const sendSound = useRef<HTMLAudioElement | null>(null);
  const receiveSound = useRef<HTMLAudioElement | null>(null);
  const [lastAdminActivity, setLastAdminActivity] = useState<number>(Date.now());
  const nudgeTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    sendSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3');
    receiveSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3');
    
    // Set volumes
    if (sendSound.current) sendSound.current.volume = 0.5;
    if (receiveSound.current) receiveSound.current.volume = 0.5;
  }, []);

  // Clear unread and restore messages for selected chat
  useEffect(() => {
    if (selectedChat) {
      localStorage.setItem('cs_sim_selected_id_synced', selectedChat.id);
      
      // Clear unread count for this customer
      setUnreadCounts(prev => ({ ...prev, [selectedChat.id]: 0 }));

      const saved = chatHistories[selectedChat.id];
      if (saved) {
        setMessages(saved.messages);
        setCurrentStep(saved.step);
        setCurrentPath(saved.path || '');
        setIsCompleted(saved.completed);
        
        // Only show replies if the last message is from customer and we are not currently typing
        const messages = saved.messages || [];
        const lastMsg = messages.length > 0 ? messages[messages.length - 1] : null;
        setShowReplies(lastMsg?.sender === 'customer' && !typingState[selectedChat.id]);
      } else {
        setMessages([]);
        setCurrentStep(0);
        setCurrentPath('');
        setIsCompleted(false);
        setShowReplies(false); // New chat: wait for opener
      }
    } else {
      localStorage.removeItem('cs_sim_selected_id_synced');
      setMessages([]);
      setCurrentStep(0);
      setIsCompleted(false);
    }
  }, [selectedChat, chatHistories]);

  // Load selected from persistence on mount
  useEffect(() => {
    const savedId = localStorage.getItem('cs_sim_selected_id_synced');
    if (savedId) {
      const found = availableChats.find(c => c.id === savedId);
      if (found) setSelectedChat(found);
    }
  }, []);

  // Sync back to central histories
  const syncHistory = useCallback(() => {
    if (selectedChat) {
      setChatHistories(prev => ({
        ...prev,
        [selectedChat.id]: { messages, step: currentStep, path: currentPath, completed: isCompleted }
      }));
    }
  }, [selectedChat, messages, currentStep, currentPath, isCompleted, setChatHistories]);

  // Helper: Traverse Tree to current node
  const getCurrentNode = useCallback((profile: CustomerProfile, path: string) => {
    if (!profile.tree) return null;
    if (!path) return profile.tree;

    const indices = path.split(',').filter(Boolean).map(Number);
    let node = profile.tree;
    for (const idx of indices) {
      if (node.replies[idx] && node.replies[idx].next) {
        node = node.replies[idx].next!;
      } else {
        // Return current deepest reachable
      }
    }
    return node;
  }, []);

  const currentNode = selectedChat ? getCurrentNode(selectedChat, currentPath) : null;
  const suggestions = currentNode?.replies?.slice(0, 4) || [];

  useEffect(() => {
    sendSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3');
  }, []);

  // Enhanced End Chat Logic
  const handleEndChat = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const finalMsg: Message = {
      id: 'end-session-' + Date.now(),
      text: "এই চ্যাটটি এখন বন্ধ করা হয়েছে। আমাদের সাথে থাকার জন্য ধন্যবাদ!",
      sender: 'admin',
      time,
      isTail: true,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, finalMsg]);
    setChatHistories(prev => {
        const current = prev[selectedChat?.id || ''] || { messages: [], step: 0, completed: false };
        return {
            ...prev,
            [selectedChat?.id || '']: { ...current, messages: [...current.messages, finalMsg], completed: true }
        };
    });
  };

  useEffect(() => {
    onChatStateChange?.(!!selectedChat);
  }, [selectedChat, onChatStateChange]);

  const [showAdminInfo, setShowAdminInfo] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const isCustomerTyping = selectedChat ? typingState[selectedChat.id] : false;
  const [showReplies, setShowReplies] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [simState, setSimState] = useState<SimulationState | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyQueue = useRef<string[]>([]);
  const isReplying = useRef(false);
  const typingLocks = useRef<Record<string, boolean>>({});

  const processBurstMessages = useCallback(async (texts: string[], targetCustomer?: CustomerProfile) => {
    const customer = targetCustomer || selectedChat;
    if (!customer || typingLocks.current[customer.id]) return;
    
    // Check if chat is already completed
    if (chatHistories[customer.id]?.completed) return;
    
    typingLocks.current[customer.id] = true;
    setTypingState(prev => ({ ...prev, [customer.id]: true }));

    for (const text of texts) {
      const words = text.split(' ').length;
      let typingTime = Math.min(3500, Math.max(800, words * 180));
      
      // Real typing feel
      await new Promise(r => setTimeout(r, typingTime));
      
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const msg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        text,
        sender: 'customer',
        time,
        timestamp: Date.now()
      };
      
      // Update the main messages view ONLY if this customer is currently selected
      if (selectedChat?.id === customer.id) {
        setMessages(prev => [...prev, msg]);
      }
      
      // Update the per-customer history map
      setChatHistories(prev => {
        const current = prev[customer.id] || { messages: [], step: 0, completed: false };
        return {
          ...prev,
          [customer.id]: {
            ...current,
            messages: [...current.messages, msg],
            step: current.step + 1
          }
        };
      });

      // Notifications logic
      receiveSound.current?.play().catch(() => {});
      if (!selectedChat || selectedChat.id !== customer.id || document.hidden) {
        setUnreadCounts(prev => ({ ...prev, [customer.id]: (prev[customer.id] || 0) + 1 }));
      }
      
      // Delay between burst messages
      const isLast = text === texts[texts.length - 1];
      if (!isLast) {
        // user requested 10s delay between sequential messages
        await new Promise(r => setTimeout(r, 10000));
      }
    }
    
    typingLocks.current[customer.id] = false;
    setTypingState(prev => ({ ...prev, [customer.id]: false }));
    setShowReplies(true);
  }, [selectedChat, chatHistories, setChatHistories, setUnreadCounts, typingState]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedChat) {
      scrollToBottom();
    }
  }, [messages, isCustomerTyping, selectedChat]);


  // Initialize simulation state for selected chat
  useEffect(() => {
    if (selectedChat) {
      const initialFacts = selectedChat.orderFacts || {
        status: 'Processing',
        daysSinceOrder: 2,
        amountPaid: 1500,
        productName: 'Sample Product',
        id: '#BD-0000'
      };

      const newState: SimulationState = {
        frustrationLevel: selectedChat.mood === 'angry' ? 60 : 10,
        msgHistory: [],
        hasHadNetworkInterruption: false,
        memory: {},
        orderFacts: {
          ...initialFacts,
          id: selectedChat.orderHistory[0]?.id || '#BD-0000'
        }
      };
      setSimState(newState);

      // CRITICAL: Trigger initial messages for brand new chats
      const history = chatHistories[selectedChat.id];
      if (!history || history.messages.length === 0) {
        const openerTexts = Array.isArray(selectedChat.tree.customer) 
          ? selectedChat.tree.customer 
          : [selectedChat.tree.customer];
        
        // Short delay to feel natural after selection
        setTimeout(() => {
          processBurstMessages(openerTexts, selectedChat);
        }, 1000);
      }
    }
  }, [selectedChat, chatHistories, processBurstMessages]);
  const getSimulatedDelay = useCallback(() => {
    const hours = new Date().getHours();
    const frustration = simState?.frustrationLevel || 0;
    
    // Base delays based on time of day (Simulated for realism but capped for UX)
    let min = 1500;
    let max = 4000;

    if (hours >= 8 && hours <= 10) { min = 5000; max = 15000; } // Morning
    else if (hours >= 12 && hours <= 15) { min = 10000; max = 30000; } // Afternoon
    else if (hours >= 19 && hours <= 22) { min = 4000; max = 12000; } // Evening
    else if (hours >= 23 || hours <= 1) { min = 8000; max = 25000; } // Night (Capped at 25s for demo)

    // Frustration reduces delay (they are waiting aggressively)
    if (frustration > 70) {
      min = 1000;
      max = 5000;
    }

    return Math.floor(Math.random() * (max - min)) + min;
  }, [simState]);

  const handleReply = async (reply: string, isCustom: boolean = false, replyIndex?: number) => {
    if (!reply.trim() || !selectedChat || !simState) return;
    
    // Don't allow replies if chat is completed
    if (chatHistories[selectedChat.id]?.completed) return;

    try {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const adminMsg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        text: reply,
        sender: 'admin',
        time,
        seen: false,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, adminMsg]);
      
      // Update local storage and history
      let newPath = currentPath;
      if (!isCustom && replyIndex !== undefined) {
        newPath = currentPath ? `${currentPath},${replyIndex}` : `${replyIndex}`;
        setCurrentPath(newPath);
      }

      setChatHistories(prev => {
        const current = prev[selectedChat.id] || { messages: [], step: 0, path: '', completed: false };
        return {
            ...prev,
            [selectedChat.id]: { 
                ...current, 
                messages: [...current.messages, adminMsg],
                path: newPath
            }
        };
      });
      setShowReplies(false);
      setInputValue('');
      setLastAdminActivity(Date.now());
      sendSound.current?.play().catch(() => {});

      // Seen tick timing (2-5 seconds - Real human delay to read)
      const seenDelay = 2000 + Math.random() * 3000;
      
      setTimeout(async () => {
        setMessages(prev => prev.map(m => m.id === adminMsg.id ? { ...m, seen: true } : m));
        
          const aiReady = isAIAvailable();
          
          // Response delay
          const responseDelay = getSimulatedDelay();

          setTimeout(async () => {
            let texts: string[] = [];
            
            // Priority 1: Tree Logic
            const updatedNode = getCurrentNode(selectedChat, newPath);
            
            if (updatedNode && updatedNode.customer) {
              const nodeMsgs = updatedNode.customer;
              texts = Array.isArray(nodeMsgs) ? nodeMsgs : [nodeMsgs];
              setCurrentStep(prev => prev + 1);
            } else if (aiReady) {
              // Priority 2: AI
              try {
                texts = await getGeminiResponse(reply, simState, selectedChat);
              } catch (e) {
                texts = generateResponse(reply, simState, selectedChat);
              }
            } else {
              // Priority 3: Fallback Simulation
              texts = generateResponse(reply, simState, selectedChat);
            }

            // Check if this was the last predefined step
            if (updatedNode && (!updatedNode.replies || updatedNode.replies.length === 0)) {
               // End of tree
            }

            processBurstMessages(texts);
          }, responseDelay);
        }, seenDelay);
    } catch (e) {
      console.error(e);
    }
  };

  const handleManualSend = (e?: FormEvent) => {
    e?.preventDefault();
    if (inputValue.trim()) {
      handleReply(inputValue, true);
    }
  };

  // Nudge System Logic
  useEffect(() => {
    if (selectedChat && !isCompleted && !isCustomerTyping && showReplies) {
      nudgeTimer.current = setTimeout(() => {
        const nudges = [
          "Bhai reply den na keno?",
          "Seen kore bose achen keno?",
          "Hello?",
          "Achen naki gesen?",
          "Reply pabo abar?"
        ];
        const randomNudge = nudges[Math.floor(Math.random() * nudges.length)];
        processBurstMessages([randomNudge]);
      }, 45000); // 45s of silence triggers nudge
    }
    return () => { if (nudgeTimer.current) clearTimeout(nudgeTimer.current); };
  }, [lastAdminActivity, selectedChat, isCompleted, isCustomerTyping, showReplies, processBurstMessages]);

  const startRandomChat = () => {
    const randomIndex = Math.floor(Math.random() * CUSTOMER_PROFILES.length);
    const customer = CUSTOMER_PROFILES[randomIndex];
    setSelectedChat(customer);
    setShowReplies(false);
  };

  const treeStats = selectedChat ? getTreeStats(selectedChat, currentPath) : { total: 0, current: 0 };

  if (!selectedChat) {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Ultra-Compact Elite Header */}
        <header className="shrink-0 px-5 py-3 bg-white border-b border-slate-200 flex flex-col gap-3 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-5">
             <MessageSquare className="w-10 h-10 text-emerald-600 rotate-12" />
          </div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-0 text-left">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[8px] font-black text-emerald-600 uppercase tracking-[0.2em]">Active Nodes</span>
              </div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">Inbox</h1>
            </div>
            <div className="flex items-center gap-1.5">
              <button className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-sm active:scale-95 transition-all">
                <Search className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 active:scale-95 transition-all">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Ultra-Compact Nexus Pulse */}
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-0.5 relative z-10">
            {CUSTOMER_PROFILES.slice(0, 15).map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                className="flex flex-col items-center gap-1 shrink-0 group cursor-pointer"
              >
                <div className="relative">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-[10px] p-[1.5px] ring-2 ring-emerald-500/30 ring-offset-1 ring-offset-white transition-all group-hover:scale-105 shadow-sm", 
                    p.color
                  )}>
                    {p.initials}
                  </div>
                  {p.mood === 'angry' && (
                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center border border-white shadow-sm">
                      <AlertCircle className="w-2.5 h-2.5 fill-white" />
                    </div>
                  )}
                </div>
                <span className="text-[7px] font-bold text-slate-400 w-10 truncate text-center uppercase tracking-tighter transition-colors group-hover:text-emerald-600">{p.name.split(' ')[0]}</span>
              </motion.div>
            ))}
          </div>
        </header>

        {/* Intelligence Feed (Chat List) */}
        <div className="flex-1 overflow-y-auto premium-scrollbar px-3 py-2 space-y-1 min-h-0">
          <div className="flex items-center justify-between mb-0.5 px-0.5 opacity-60">
            <h3 className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em]">Queue Intelligence</h3>
            <span className="text-[7px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50/50 px-1 rounded">
              {availableChats.length} ACTIVE
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {[...availableChats]
              .sort((a, b) => {
                const aLastMsg = chatHistories[a.id]?.messages?.slice(-1)[0];
                const bLastMsg = chatHistories[b.id]?.messages?.slice(-1)[0];
                return (bLastMsg?.timestamp || 0) - (aLastMsg?.timestamp || 0);
              })
              .map((customer, i) => {
                const lastMsg = chatHistories[customer.id]?.messages?.slice(-1)[0];
                const timeStr = lastMsg ? lastMsg.time : 'New';
                const isUnread = unreadCounts[customer.id] > 0;
                
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.01 }}
                    key={customer.id}
                    onPointerDown={() => handlePointerDown(customer.id)}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                    onClick={() => {
                      if (deleteConfirmId === customer.id) return;
                      setSelectedChat(customer);
                      setShowReplies(false);
                    }}
                    className={cn(
                      "p-2 rounded-xl flex items-center gap-2.5 group cursor-pointer transition-all active:scale-[0.99] relative ring-1 ring-slate-100/30 overflow-hidden",
                      isUnread ? "bg-emerald-50/30 shadow-md border-emerald-100/50" : "bg-white border-transparent shadow-[0_1px_4px_-1px_rgba(0,0,0,0.03)]",
                      deleteConfirmId === customer.id && "ring-2 ring-rose-500/50 bg-rose-50"
                    )}
                  >
                    {deleteConfirmId === customer.id ? (
                      <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm flex items-center justify-between px-4 animate-in fade-in slide-in-from-right-4 duration-200">
                        <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Delete Chat?</span>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(null); }}
                            className="p-1 px-3 rounded-lg bg-slate-100 text-slate-500 text-[9px] font-black uppercase tracking-widest"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={(e) => handleDeleteChat(e, customer.id)}
                            className="p-1 px-3 rounded-lg bg-rose-500 text-white text-[9px] font-black uppercase tracking-widest shadow-md active:scale-95"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : null}
                    
                    <div className="relative shrink-0">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shadow-sm", customer.color)}>
                        {customer.initials}
                      </div>
                      <div className={cn(
                        "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm",
                        customer.mood === 'angry' ? "bg-rose-500" : "bg-emerald-500"
                      )} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0">
                        <h4 className={cn("text-[12px] truncate tracking-tight py-0 leading-none", isUnread ? "font-black text-slate-900" : "font-bold text-slate-600")}>
                          {customer.name}
                        </h4>
                        <span className={cn("text-[6px] font-bold uppercase tracking-tighter", isUnread ? "text-emerald-600" : "text-slate-300")}>
                          {timeStr}
                        </span>
                      </div>
                      <div className="flex justify-between items-center gap-1.5">
                        {typingState[customer.id] ? (
                          <p className="text-[10px] font-black text-emerald-600 animate-pulse uppercase tracking-widest italic leading-tight">Typing...</p>
                        ) : (
                          <p className={cn("text-[10px] truncate leading-tight", isUnread ? "font-bold text-slate-700" : "font-medium text-slate-400 opacity-90")}>
                            {lastMsg?.text || customer.tree?.customer}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-1.5 ml-auto">
                          {isUnread && (
                            <div className="bg-emerald-500 text-white text-[8px] font-black h-4 min-w-4 px-1 rounded-full flex items-center justify-center shadow-lg ring-2 ring-emerald-100">
                              {unreadCounts[customer.id]}
                            </div>
                          )}
                          {customer.mood === 'angry' && (
                            <div className="bg-rose-600/10 text-rose-600 text-[6px] font-black px-1 py-0.5 rounded border border-rose-100 flex items-center gap-0.5 shrink-0">
                              <AlertCircle className="w-1.5 h-1.5" />
                              SOS
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden font-sans relative text-slate-900 bg-[#efe7dd]">
      {/* WhatsApp Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      {/* Main Layout Container */}
      <div className="flex-1 flex h-full overflow-hidden relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Left Side: Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative border-r border-slate-200">
          {/* Premium Integrated Header */}
          <header className="shrink-0 z-40 sticky top-0 shadow-sm">
            <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-200">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSelectedChat(null)}
                  className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-full transition-all active:scale-95"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm shadow-md transition-shadow hover:shadow-lg", selectedChat.color)}
                    >
                      {selectedChat.initials}
                    </motion.div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  </div>
                  
                  <div className="flex flex-col">
                    <h2 className="text-sm font-black text-slate-900 leading-none">{selectedChat.name}</h2>
                    <div className="flex items-center gap-1.5 mt-1">
                      <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest animate-pulse">online</p>
                      <div className="w-1 h-1 rounded-full bg-slate-300" />
                      {isAIAvailable() ? (
                        <div className="flex items-center gap-1 group">
                          <Zap className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">AI Ready ({getRemainingUsage()})</span>
                        </div>
                      ) : (
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Simulated Mode</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowAdminInfo(!showAdminInfo)}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center rounded-lg transition-all active:scale-95 shadow-sm border",
                    showAdminInfo ? "bg-indigo-600 text-white border-indigo-500" : "bg-white text-slate-500 border-slate-200"
                  )}
                  title="Admin Insights"
                >
                  <Info className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleEndChat}
                  className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all shadow-sm border border-rose-100 shrink-0"
                >
                  End Chat
                </button>
                <div className="flex items-center gap-2 text-slate-400 ml-1">
                  <Phone className="w-4 h-4 cursor-pointer hover:text-emerald-600 transition-colors hidden sm:block" />
                  <MoreVertical className="w-5 h-5 cursor-pointer hover:text-emerald-600 transition-colors" />
                </div>
              </div>
            </div>
          </header>

          {/* Chat Body */}
          <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth min-h-0 premium-scrollbar overscroll-contain bg-[#efe7dd]/50 relative">
            {messages.length === 0 && !isCustomerTyping && (
              <div className="absolute inset-0 flex items-center justify-center p-6 z-10">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/90 backdrop-blur-md rounded-[32px] p-8 border border-white shadow-2xl text-center space-y-4 max-w-xs"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto text-emerald-600">
                    <Zap className="w-8 h-8 fill-emerald-600" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Ready to start?</h3>
                    <p className="text-xs text-slate-500 font-medium">Click below to trigger the opening messages for this scenario.</p>
                  </div>
                  <button 
                    onClick={() => {
                        // The simulation in App.tsx will pick this up because history is empty
                        // But we can also trigger a "ping" or just wait for the auto-timer if we've already cleared it.
                        // Actually, clearing history in App.tsx handleStartChat already triggers the loop.
                        // We can just show this as a decorative "Waiting" state or make it do something.
                        // Let's make it actually trigger the opener if it's stuck.
                        localStorage.setItem('cs_sim_trigger_opener_' + selectedChat.id, Date.now().toString());
                    }}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all"
                  >
                    Start Messages
                  </button>
                </motion.div>
              </div>
            )}

            <div className="flex justify-center mb-10">
              <span className="bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest shadow-sm border border-white/50">Today</span>
            </div>

            {messages.map((msg, idx) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.sender === 'admin' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={cn(
                  "flex flex-col max-w-[85%] md:max-w-[70%]",
                  msg.sender === 'admin' ? "ml-auto items-end" : "mr-auto items-start"
                )}
              >
                <div className={cn(
                  "px-4 py-3 rounded-2xl shadow-sm relative transition-all border",
                  msg.sender === 'admin' 
                    ? msg.isTail ? "bg-slate-900 text-white rounded-tr-none border-slate-800" : "bg-[#dcf8c6] text-[#111b21] rounded-tr-none border-emerald-100/50" 
                    : msg.isTail 
                      ? "bg-blue-600 text-white rounded-tl-none border-blue-500 shadow-blue-500/20"
                      : "bg-white text-[#111b21] rounded-tl-none border-slate-200/50"
                )}>
                  {/* Bubble Tail */}
                  {msg.sender === 'admin' ? (
                     <div className={cn("absolute top-0 -right-2 w-0 h-0 border-t-[10px] border-r-[10px] border-r-transparent", msg.isTail ? "border-t-slate-900" : "border-t-[#dcf8c6]")} />
                  ) : (
                     <div className={cn(
                       "absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-l-[10px] border-l-transparent",
                       msg.isTail ? "border-t-blue-600" : "border-t-white"
                     )} />
                  )}

                  {msg.isTail && msg.sender !== 'admin' && (
                    <div className="flex items-center gap-1.5 mb-2">
                      <CheckCheck className="w-3.5 h-3.5 text-blue-200" />
                      <span className="text-[9px] font-black text-blue-100 uppercase tracking-widest">Resolution Finalized</span>
                    </div>
                  )}
                  <p className={cn("text-[14px] leading-relaxed font-medium md:text-[15px]", msg.isTail && msg.sender === 'admin' && "italic")}>{msg.text}</p>
                  <div className={cn(
                    "flex items-center gap-1.5 mt-1.5 opacity-60",
                    msg.sender === 'admin' ? "justify-end" : "justify-start"
                  )}>
                    <span className={cn("text-[8px] font-bold uppercase", msg.isTail ? "text-blue-100" : "text-slate-400")}>{msg.time}</span>
                    {msg.sender === 'admin' && (
                      <CheckCheck className={cn(
                        "w-3.5 h-3.5",
                        msg.seen ? (msg.isTail ? "text-emerald-400" : "text-blue-500") : "text-slate-400"
                      )} />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {isCustomerTyping && (
              <div className="flex gap-1 bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm w-fit">
                <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </main>

          {/* Footer with Suggestions & Input */}
          <footer className="shrink-0 bg-white/90 backdrop-blur-md relative z-20 border-t border-slate-200/50 w-full overflow-hidden pb-safe">
            <div className="px-3 py-2 max-w-5xl mx-auto w-full">
              <AnimatePresence mode="wait">
                {showReplies && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="mb-2 flex flex-wrap gap-1.5 justify-start overflow-x-auto no-scrollbar pb-1"
                  >
                    {suggestions.length > 0 ? suggestions.map((reply, i) => (
                      <button
                        key={i}
                        onClick={() => handleReply(reply.text, false, i)}
                        className="px-3 py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-emerald-600 hover:text-white transition-all whitespace-nowrap active:scale-95"
                      >
                        {reply.label || reply.text}
                      </button>
                    )) : ["Got it", "Checking", "Wait", "Sorry"].map((reply, i) => (
                      <button
                        key={i}
                        onClick={() => handleReply(reply)}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-slate-900 hover:text-white transition-all whitespace-nowrap active:scale-95"
                      >
                        {reply}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            {!isCompleted ? (
              <div className="flex items-center gap-2">
                <div className="flex-1 min-w-0 bg-slate-100 rounded-[24px] px-2 flex items-center gap-1 border border-slate-200 focus-within:bg-white focus-within:border-emerald-500/30 focus-within:ring-4 focus-within:ring-emerald-500/5 transition-all">
                  <button type="button" className="p-2 text-slate-400 hover:text-emerald-500 transition-all active:scale-90 shrink-0">
                    <Smile className="w-5 h-5" />
                  </button>
                  
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleManualSend();
                    }} 
                    className="flex-1 flex items-center min-w-0"
                  >
                    <input 
                      type="text" 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type a message..." 
                      className="flex-1 bg-transparent border-none outline-none focus:ring-0 focus:outline-none text-[15px] font-medium text-slate-800 placeholder:text-slate-400/70 py-3"
                    />
                  </form>

                  <button type="button" className="p-2 text-slate-400 hover:text-emerald-500 transition-all active:scale-90 shrink-0">
                    <Paperclip className="w-5 h-5" />
                  </button>
                </div>

                <motion.button 
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleManualSend()}
                  className={cn(
                    "w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-lg shrink-0",
                    inputValue.trim() 
                      ? "bg-emerald-600 text-white" 
                      : "bg-slate-900 text-white"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {inputValue.trim() ? (
                      <motion.div key="send" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Send className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div key="mic" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Mic className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            ) : (
              <div className="flex items-center justify-center py-2">
                <button 
                  onClick={() => setIsCompleted(false)}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-[11px] font-black uppercase tracking-widest shadow-xl hover:bg-emerald-600 transition-all active:scale-95 flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Re-Open Connection
                </button>
              </div>
            )}
          </div>
        </footer>
      </div>

        {/* Right Side: Admin Insights Panel */}
        <AnimatePresence>
          {showAdminInfo && (
            <motion.aside
              initial={{ opacity: 0, x: 300, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 320 }}
              exit={{ opacity: 0, x: 300, width: 0 }}
              className="shrink-0 bg-white border-l border-slate-200 overflow-y-auto premium-scrollbar z-50 flex flex-col"
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Admin Insights</h3>
                </div>
                <button onClick={() => setShowAdminInfo(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-8">
                {/* System Dashboard - ALL CONVERSATIONS */}
                <section className="bg-slate-900 rounded-2xl p-4 shadow-xl border border-slate-700">
                  <div className="flex items-center gap-2 mb-4">
                    <LayoutDashboard className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">System Dashboard</h4>
                  </div>
                  
                  <div className="space-y-3">
                    {CUSTOMER_PROFILES.map((prof) => {
                      const history = chatHistories[prof.id];
                      const stats = getTreeStats(prof, history?.path || '');
                      const isSelected = selectedChat?.id === prof.id;
                      
                      return (
                        <div 
                          key={prof.id} 
                          className={cn(
                            "p-2 rounded-xl border transition-all",
                            isSelected ? "bg-white/10 border-emerald-500/50" : "bg-white/5 border-slate-700"
                          )}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[9px] font-black text-slate-300 truncate max-w-[100px]">{prof.name}</span>
                            <span className={cn(
                              "text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-tighter",
                              history?.completed ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"
                            )}>
                              {history?.completed ? 'Closed' : 'Active'}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(stats.current / stats.total) * 100}%` }}
                                className="h-full bg-emerald-500"
                              />
                            </div>
                            <span className="text-[8px] font-bold text-slate-500">{stats.current}/{stats.total}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Profile Snapshot */}
                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Customer Segment</h4>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg", selectedChat.color)}>
                      {selectedChat.initials}
                    </div>
                    <div>
                      <h5 className="text-md font-black text-slate-900">{selectedChat.name}</h5>
                      <p className="text-[10px] font-bold text-slate-400">{selectedChat.phone}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Issue Type</span>
                      <span className="text-[11px] font-bold text-slate-700">{selectedChat.issueType}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Live Mood</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] font-bold text-slate-700 capitalize">{selectedChat.mood}</span>
                        {selectedChat.mood === 'angry' && <Frown className="w-3 h-3 text-rose-500" />}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Tree Intelligence */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tree Intelligence</h4>
                    <span className="bg-indigo-50 text-indigo-600 text-[8px] font-black px-2 py-0.5 rounded-full border border-indigo-100">
                      {treeStats.current} / {treeStats.total} LAYERS
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="relative border-l-2 border-indigo-100 pl-4 py-1">
                      <div className="space-y-4">
                        <div className="relative">
                          <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-indigo-600 border-2 border-white shadow-sm" />
                          <div>
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-tighter mb-1">State: Active</p>
                            <p className="text-[11px] font-medium text-slate-600 italic">"Processing node {treeStats.current} of {treeStats.total}..."</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mt-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span className="text-[9px] font-black text-amber-600 uppercase">Wait State</span>
                      </div>
                      <p className="text-[10px] font-medium text-amber-800 leading-tight">
                        A dynamic delay of 10s is currently active between sequential customer messages to simulate real-time typing focus.
                      </p>
                    </div>
                  </div>
                </section>

                {/* History Analytics */}
                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Relational History</h4>
                  <div className="space-y-2">
                    {selectedChat.orderHistory.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[11px] font-black text-slate-700">{item.id}</p>
                            <p className="text-[9px] font-bold text-slate-400">{item.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] font-black text-slate-900">{item.total}</p>
                          <span className={cn(
                             "text-[8px] font-bold uppercase",
                             item.status === 'Delivered' ? "text-emerald-500" : "text-amber-500"
                          )}>{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
