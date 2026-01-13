
import React, { useState, useEffect } from 'react';
import { User, Moon, Sun, Settings, LogOut, ChevronRight, Bookmark, Key, CreditCard, ShieldCheck, Zap, ExternalLink, LayoutGrid, CheckCircle2, AlertCircle } from 'lucide-react';
import { UserPreferences, SavedImage } from '../types';

interface ProfileScreenProps {
  user: UserPreferences;
  onToggleTheme: () => void;
  savedImages: SavedImage[];
  onUpdateUser: (update: Partial<UserPreferences>) => void;
  onOpenAdmin: () => void;
  onOpenPricing: () => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onToggleTheme, savedImages, onUpdateUser, onOpenAdmin, onOpenPricing, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'saved'>('settings');
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      try {
        if (window.aistudio?.hasSelectedApiKey) {
          const selected = await window.aistudio.hasSelectedApiKey();
          setHasKey(selected);
        } else {
          setHasKey(!!process.env.API_KEY);
        }
      } catch (e) {
        console.error("Failed to check API key status", e);
      }
    };
    checkKey();
    const interval = setInterval(checkKey, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const settingsItems = [
    { icon: <Zap size={20} />, label: 'My Plan', value: user.plan === 'pro' ? 'Pro Membership' : 'Free Plan', color: 'text-orange-500', action: onOpenPricing },
    { icon: <ShieldCheck size={20} />, label: 'Privacy Mode', value: 'High', color: 'text-emerald-500', action: null },
    { icon: <LayoutGrid size={20} />, label: 'Admin Panel', value: 'Dashboard', color: 'text-indigo-500', action: onOpenAdmin },
  ];

  return (
    <div className="p-6 space-y-8 bg-white dark:bg-gray-950 h-full overflow-y-auto no-scrollbar">
      <header className="flex flex-col items-center space-y-4 pt-4">
        <div className="relative group">
          <div className="h-28 w-28 rounded-[40px] gradient-primary p-1 shadow-2xl shadow-indigo-200 dark:shadow-none">
             <div className="h-full w-full bg-white dark:bg-gray-900 rounded-[38px] overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="Profile" className="w-full h-full object-cover" />
             </div>
          </div>
          <div className="absolute -bottom-1 -right-1 h-10 w-10 bg-indigo-600 border-4 border-white dark:border-gray-950 text-white rounded-2xl flex items-center justify-center shadow-lg">
             {user.plan === 'pro' ? <Zap size={18} fill="currentColor" /> : <User size={18} />}
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
            {user.name}
            {user.plan === 'pro' && <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full uppercase tracking-widest font-black">Pro</span>}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
        </div>
      </header>

      {/* Subscription Card */}
      {user.plan === 'free' && (
        <button 
          onClick={onOpenPricing}
          className="w-full p-6 bg-gradient-to-r from-orange-500 to-pink-600 rounded-[32px] text-white flex items-center justify-between shadow-xl shadow-orange-100 dark:shadow-none animate-pulse"
        >
          <div className="text-left space-y-1">
            <h4 className="font-bold">Upgrade to Pro</h4>
            <p className="text-xs text-orange-100">Get 4K images and Pro models</p>
          </div>
          <div className="bg-white/20 p-3 rounded-2xl border border-white/30">
            <ChevronRight size={20} />
          </div>
        </button>
      )}

      {/* Security & API Section */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Security & API</label>
        <div className="bg-indigo-600 rounded-[32px] p-6 text-white shadow-xl shadow-indigo-200 dark:shadow-none space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Key size={20} />
              </div>
              <div>
                <h3 className="font-bold">Gemini Connection</h3>
                <p className="text-[10px] text-indigo-100/80">Google Cloud API status</p>
              </div>
            </div>
            {hasKey ? (
              <CheckCircle2 size={24} className="text-emerald-400" />
            ) : (
              <AlertCircle size={24} className="text-amber-300 animate-pulse" />
            )}
          </div>

          <div className="space-y-2">
            <div className="relative group">
              <input 
                type="text" 
                readOnly
                value={hasKey ? "••••••••••••••••••••••••••••••" : ""}
                placeholder="No API key connected"
                className="w-full bg-indigo-700/50 border border-indigo-400/30 rounded-2xl px-4 py-3.5 text-sm font-mono text-indigo-100 placeholder:text-indigo-300/50 outline-none cursor-default"
              />
              <button 
                onClick={handleSelectKey}
                className="absolute right-2 top-1.5 bottom-1.5 px-4 bg-white text-indigo-600 rounded-xl text-xs font-bold shadow-sm active:scale-95 transition-all"
              >
                {hasKey ? 'Manage' : 'Connect'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl">
         <button 
           onClick={() => setActiveTab('settings')}
           className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'settings' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500'}`}
         >
           Settings
         </button>
         <button 
           onClick={() => setActiveTab('saved')}
           className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'saved' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500'}`}
         >
           Saved
         </button>
      </div>

      {activeTab === 'settings' ? (
        <div className="space-y-6 pb-20">
          <div className="space-y-3">
             <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Management</label>
             <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                {settingsItems.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <button 
                      onClick={item.action || undefined}
                      className="w-full p-5 flex items-center justify-between hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                          <div className={`h-10 w-10 bg-white dark:bg-gray-800 shadow-sm ${item.color} rounded-xl flex items-center justify-center`}>
                            {item.icon}
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500 font-medium">{item.value}</span>
                        <ChevronRight size={18} className="text-gray-300" />
                      </div>
                    </button>
                    {idx < settingsItems.length - 1 && <div className="h-[1px] bg-gray-100 dark:bg-gray-800 mx-5" />}
                  </React.Fragment>
                ))}
             </div>
          </div>

          <div className="space-y-3">
             <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Preferences</label>
             <div className="bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden">
               <button onClick={onToggleTheme} className="w-full p-5 flex items-center justify-between hover:bg-white dark:hover:bg-gray-800 transition-colors">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center">
                       {user.theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">Dark Mode</span>
                 </div>
                 <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${user.theme === 'dark' ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                    <div className={`h-4 w-4 bg-white rounded-full transition-transform duration-300 ${user.theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`} />
                 </div>
               </button>
             </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full py-5 flex items-center justify-center gap-3 text-red-500 font-bold bg-red-50 dark:bg-red-900/10 rounded-3xl active:scale-95 transition-all"
          >
             <LogOut size={20} />
             Log Out
          </button>
        </div>
      ) : (
        <div className="space-y-6 pb-20">
          {savedImages.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {savedImages.map((img) => (
                <div key={img.id} className="relative group aspect-square rounded-2xl overflow-hidden shadow-sm">
                   <img src={img.url} alt={img.prompt} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
               <div className="h-20 w-20 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center text-gray-300">
                  <Bookmark size={40} />
               </div>
               <p className="text-sm text-gray-500">No saved items.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;
