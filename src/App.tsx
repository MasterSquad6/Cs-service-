/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import MainLayout from './components/MainLayout';
import SettingsPage from './components/Settings';
import TeamManagement from './components/TeamManagement';
import Analytics from './components/Analytics';
import Conversations from './components/Conversations';
import { CUSTOMER_PROFILES, CustomerProfile } from './data/customers';
import { getInitialOpener } from './data/simulationEngine';
import { ManagementMember } from './data/management';

type User = {
  name: string;
};

type View = 'dashboard' | 'chat' | 'analytics' | 'team' | 'settings' | 'archive';

export interface Message {
  id: string;
  text: string;
  sender: 'customer' | 'admin';
  time: string;
  seen?: boolean;
  isTail?: boolean;
  timestamp: number;
}

const SIM_STORAGE_VERSION = 'v12_synced';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [isChatActive, setIsChatActive] = useState(false);

  // Global Chat State
  const [availableChats, setAvailableChats] = useState<CustomerProfile[]>([]);
  const [allPool, setAllPool] = useState<CustomerProfile[]>([]);
  const [chatHistories, setChatHistories] = useState<Record<string, { messages: Message[], step: number, path: string, completed: boolean }>>({});
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
  const [typingState, setTypingState] = useState<Record<string, boolean>>({});
  const receiveSound = useRef<HTMLAudioElement | null>(null);
  const [notification, setNotification] = useState<{ customerId: string; text: string; name: string; avatar: string; color: string } | null>(null);
  const notificationTimer = useRef<NodeJS.Timeout | null>(null);

  // Persistence: Load on mount
  useEffect(() => {
    try {
      const storedVersion = localStorage.getItem('cs_sim_version_synced');
      
      if (storedVersion !== SIM_STORAGE_VERSION) {
        localStorage.clear();
        localStorage.setItem('cs_sim_version_synced', SIM_STORAGE_VERSION);
        setChatHistories({});
        setAvailableChats([]);
        setUnreadCounts({});
        setAllPool(CUSTOMER_PROFILES);
        return;
      }

      const savedQueue = localStorage.getItem('cs_sim_queue_synced');
      if (savedQueue) {
        const data = JSON.parse(savedQueue);
        const available = (data.availableIds || [])
          .map((id: string) => CUSTOMER_PROFILES.find(p => p.id === id))
          .filter(Boolean) as CustomerProfile[];
        
        const pool = (data.poolIds || [])
          .map((id: string) => CUSTOMER_PROFILES.find(p => p.id === id))
          .filter((p: any): p is CustomerProfile => !!p && !data.availableIds.includes(p.id));
          
        setAvailableChats(available);
        setAllPool(pool);
      } else {
        const shuffled = [...CUSTOMER_PROFILES].sort(() => Math.random() - 0.5);
        setAllPool(shuffled.slice(2));
        setAvailableChats(shuffled.slice(0, 2));
      }

      const savedHistory = localStorage.getItem('cs_sim_history_synced');
      if (savedHistory) {
        setChatHistories(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error("Failed to load global state", e);
    }

    receiveSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3');
    if (receiveSound.current) receiveSound.current.volume = 0.5;
  }, []);

  // Save changes
  useEffect(() => {
    if (availableChats.length > 0 || allPool.length > 0) {
      localStorage.setItem('cs_sim_queue_synced', JSON.stringify({
        availableIds: availableChats.map(c => c.id),
        poolIds: allPool.map(c => c.id)
      }));
    }
  }, [availableChats, allPool]);

  useEffect(() => {
    if (Object.keys(chatHistories).length > 0) {
      localStorage.setItem('cs_sim_history_synced', JSON.stringify(chatHistories));
    }
  }, [chatHistories]);

  const sessionStartTime = useRef<number>(Date.now());

  // Simulation Logic: New Arrivals (Start 5s after login, then every 20s)
  useEffect(() => {
    if (!user) return;
    
    console.log("Sim Engine: Initialized (20s Interval), Pool size:", allPool.length);
    
    const interval = setInterval(() => {
      setAllPool(prevPool => {
        if (prevPool.length === 0) {
          console.warn("Sim Engine: Pool exhausted.");
          return prevPool;
        }
        
        const next = prevPool[0];
        console.log(`Sim Engine: New arrival -> ${next.name} (${next.id})`);
        
        setAvailableChats(available => {
          if (available.some(p => p.id === next.id)) return available;
          return [next, ...available];
        });
        
        return prevPool.slice(1);
      });
    }, 20000); // 20 seconds interval

    return () => clearInterval(interval);
  }, [user, allPool.length]);

  // Simulation Logic: Background Openers
  useEffect(() => {
    if (!user) return;

    // Listen for manual triggers from localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key?.startsWith('cs_sim_trigger_opener_')) {
          const customerId = e.key.replace('cs_sim_trigger_opener_', '');
          const customer = availableChats.find(c => c.id === customerId);
          if (customer) {
            // Trigger logic (the loop below will catch it if history is empty)
            // But we might want to force a state refresh
          }
      }
    };
    window.addEventListener('storage', handleStorageChange);

    availableChats.forEach(customer => {
      const history = chatHistories[customer.id];
      const hasMessages = history && history.messages && history.messages.length > 0;
      
      if (!hasMessages && !typingState[customer.id]) {
        console.log(`Opener: Starting for ${customer.name}`);
        setTypingState(prev => ({ ...prev, [customer.id]: true }));
        
        // Initial setup
        setChatHistories(prev => ({
          ...prev,
          [customer.id]: { messages: [], step: 0, path: '', completed: false }
        }));
        
        (async () => {
          try {
            await new Promise(r => setTimeout(r, 1000 + Math.random() * 1500));
            const opener = getInitialOpener(customer);
            
            for (let i = 0; i < opener.length; i++) {
              const text = opener[i];
              // First message has normal delay, subsequent have 10s delay as requested
              const delay = i === 0 ? 1500 : 10000; 
              await new Promise(r => setTimeout(r, delay));
              
              const msg: Message = {
                id: Math.random().toString(36).substr(2, 9),
                text,
                sender: 'customer',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                timestamp: Date.now()
              };

              setChatHistories(prev => {
                const current = prev[customer.id] || { messages: [], step: 0, path: '', completed: false };
                return {
                  ...prev,
                  [customer.id]: { 
                      ...current, 
                      messages: [...current.messages, msg], 
                      step: current.step + 1,
                      path: current.path || ''
                  }
                };
              });

              if (view !== 'chat') {
                setUnreadCounts(prev => ({ ...prev, [customer.id]: (prev[customer.id] || 0) + 1 }));
                setNotification({
                  customerId: customer.id,
                  text: msg.text,
                  name: customer.name,
                  avatar: customer.initials,
                  color: customer.color
                });
                if (notificationTimer.current) clearTimeout(notificationTimer.current);
                notificationTimer.current = setTimeout(() => setNotification(null), 8000);
              } else {
                setUnreadCounts(prev => ({ ...prev, [customer.id]: (prev[customer.id] || 0) + 1 }));
              }
              receiveSound.current?.play().catch(() => {});
            }
          } finally {
            setTypingState(prev => ({ ...prev, [customer.id]: false }));
          }
        })();
      }
    });
  }, [availableChats, view, chatHistories, user, typingState]);

  const handleLogin = (name: string) => {
    setUser({ name });
  };

  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
    setIsChatActive(false);
  };

  const handleStartInternalChat = (member: ManagementMember) => {
    // Convert ManagementMember to a partial CustomerProfile for the Chat architecture
    const internalProfile: any = {
      id: member.id,
      name: member.name,
      initials: member.initials,
      color: member.color,
      issueType: member.position, // Use position as type
      mood: 'polite',
      orderHistory: [],
      tree: {
        customer: `সালাম ভাই। আমি ${member.name} বলছি, ${member.position}। আমাদের কোনো আপডেট আছে কি?`,
        replies: [
          { text: "ভাই কাজ চলছে, ইনশাআল্লাহ আজই আপডেট দিবো।", label: "প্রোগ্রেস আপডেট" },
          { text: "স্যার আপনার একটি এপ্রুভাল দরকার ছিল একটি ফাইলে।", label: "এপ্রুভাল রিকোয়েস্ট" },
          { text: " টেকনিক্যাল কিছু ইস্যু ফিক্স করছি আমরা।", label: "টেকনিক্যাল আপডেট" },
          { text: "জাস্ট চেক করতে কল দিয়েছিলাম, সব ঠিক আছে।", label: "চেক-ইন" }
        ]
      },
      tailMessage: "ধন্যবাদ ভাই।"
    };

    setAvailableChats(prev => {
      if (prev.some(p => p.id === internalProfile.id)) return prev;
      return [internalProfile, ...prev];
    });

    localStorage.setItem('cs_sim_selected_id_synced', internalProfile.id);
    setView('chat');
  };

  const handleStartChat = (profile: CustomerProfile) => {
    // Reset history for fresh test
    setChatHistories(prev => {
      const next = { ...prev };
      delete next[profile.id];
      return next;
    });

    setAvailableChats(prev => {
      if (prev.some(p => p.id === profile.id)) {
        // Move to front if exists
        return [profile, ...prev.filter(p => p.id !== profile.id)];
      }
      return [profile, ...prev];
    });

    localStorage.setItem('cs_sim_selected_id_synced', profile.id);
    setView('chat');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            onLogout={handleLogout} 
            onSelectChat={() => setView('chat')} 
            onSelectArchive={() => setView('archive')}
            chatHistories={chatHistories}
            unreadCounts={unreadCounts}
          />
        );
      case 'chat':
        return (
          <Chat 
            onBack={() => setView('dashboard')} 
            onChatStateChange={setIsChatActive}
            chatHistories={chatHistories}
            setChatHistories={setChatHistories}
            availableChats={availableChats}
            setAvailableChats={setAvailableChats}
            allPool={allPool}
            setAllPool={setAllPool}
            unreadCounts={unreadCounts}
            setUnreadCounts={setUnreadCounts}
            typingState={typingState}
            setTypingState={setTypingState}
          />
        );
      case 'analytics':
        return <Analytics />;
      case 'archive':
        return <Conversations chatHistories={chatHistories} />;
      case 'team':
        return <TeamManagement onStartInternalChat={handleStartInternalChat} />;
      case 'settings':
        return <SettingsPage onBack={() => setView('dashboard')} onStartChat={handleStartChat} />;
      default:
        return (
          <Dashboard 
            user={user} 
            onLogout={handleLogout} 
            onSelectChat={() => setView('chat')} 
            onSelectArchive={() => setView('archive')}
            chatHistories={chatHistories}
            unreadCounts={unreadCounts}
          />
        );
    }
  };

  return (
    <>
      <MainLayout 
        user={user} 
        activeNav={view} 
        onNavChange={(v) => {
          setView(v as View);
          setIsChatActive(false);
        }} 
        onLogout={handleLogout}
        hideChrome={view === 'chat' && isChatActive}
        hideHeader={view === 'chat'}
      >
        {renderView()}
      </MainLayout>

      {/* WhatsApp Style Notification Popup */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%', scale: 0.9 }}
            animate={{ opacity: 1, y: 24, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: -20, x: '-50%', scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.y < -20) setNotification(null);
            }}
            onClick={() => {
              setView('chat');
              localStorage.setItem('cs_sim_selected_id_synced', notification.customerId);
              setNotification(null);
            }}
            className="fixed top-0 left-1/2 z-[9999] w-[92%] max-w-[420px] bg-white/95 backdrop-blur-xl border border-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-[24px] p-4 cursor-pointer overflow-hidden ring-1 ring-slate-200/50"
          >
            {/* Animated Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent animate-pulse pointer-events-none" />
            
            <div className="flex items-center gap-4 relative z-10">
              <div className={`w-12 h-12 rounded-2xl ${notification.color} flex items-center justify-center text-white font-black text-sm shadow-lg shrink-0`}>
                {notification.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-sm font-black text-slate-900 truncate">New Message • {notification.name}</p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setNotification(null);
                    }}
                    className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs font-bold text-slate-600 truncate opacity-80">{notification.text}</p>
              </div>
            </div>
            
            {/* Drag Handle */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-200 rounded-full opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
