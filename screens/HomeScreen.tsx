
import React, { useState, useEffect } from 'react';
import { MessageSquare, Sparkles, Mic, Briefcase, ChevronRight, ShieldCheck, Video } from 'lucide-react';
import { Screen, ToolId } from '../types';
import { TOOLS } from '../constants';
import Logo from '../components/Logo';

interface HomeScreenProps {
  userName: string;
  onNavigate: (screen: Screen) => void;
  onToolClick: (toolId: ToolId) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ userName, onNavigate, onToolClick }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Check if API key is present in environment
    if (process.env.API_KEY) {
      setIsReady(true);
    }
  }, []);

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
           <Logo size="sm" showText={false} />
           <div className="space-y-0">
             <div className="flex items-center gap-2">
               <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">Hello, {userName} 👋</p>
               {isReady && (
                 <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[8px] font-bold rounded-full uppercase tracking-tighter border border-emerald-500/20">
                   Pro
                 </span>
               )}
             </div>
             <h1 className="text-lg font-black tracking-tighter uppercase italic">
               <span className="text-blue-900 dark:text-blue-400">SMART</span>{' '}
               <span className="text-emerald-500">BOT</span>
             </h1>
           </div>
        </div>
        <button 
          onClick={() => onNavigate('profile')}
          className="h-10 w-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 border-2 border-white dark:border-gray-800 shadow-sm flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold overflow-hidden active:scale-95 transition-all"
        >
           <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`} alt="Avatar" className="w-full h-full object-cover" />
        </button>
      </header>

      <section className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('chat')}
          className="col-span-2 p-6 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[32px] text-left text-white shadow-xl shadow-indigo-200 dark:shadow-none relative overflow-hidden group active:scale-[0.98] transition-all"
        >
          <div className="relative z-10 space-y-3">
            <div className="h-12 w-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
              <MessageSquare size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl">Chat with AI</h3>
              <p className="text-sm text-white/70">Powered by Gemini 3 Pro</p>
            </div>
          </div>
          <Sparkles className="absolute -bottom-6 -right-6 text-white/10 w-40 h-40 rotate-12 group-hover:scale-110 transition-transform duration-700" />
        </button>

        <button 
          onClick={() => onNavigate('image')}
          className="p-5 bg-white dark:bg-gray-900 rounded-[28px] text-left shadow-sm border border-gray-100 dark:border-gray-800 space-y-3 active:scale-95 transition-all"
        >
          <div className="h-10 w-10 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-xl flex items-center justify-center">
            <Sparkles size={22} />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white">AI Art</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Generate 1K images</p>
        </button>

        <button 
          onClick={() => onNavigate('video')}
          className="p-5 bg-white dark:bg-gray-900 rounded-[28px] text-left shadow-sm border border-gray-100 dark:border-gray-800 space-y-3 active:scale-95 transition-all"
        >
          <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center">
            <Video size={22} />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white">AI Video</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Director Mode (16:9)</p>
        </button>
      </section>

      <section className="space-y-4 pb-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Briefcase size={18} className="text-indigo-500" />
            Productivity Suite
          </h2>
          <button onClick={() => onNavigate('tools')} className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Explore All</button>
        </div>
        
        <div className="space-y-3">
          {TOOLS.slice(0, 3).map((tool) => (
            <button
              key={tool.id}
              onClick={() => onToolClick(tool.id)}
              className="w-full p-4 bg-white dark:bg-gray-900 rounded-[24px] flex items-center gap-4 border border-gray-100 dark:border-gray-800 hover:shadow-lg hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all group"
            >
              <div className={`h-12 w-12 ${tool.color} rounded-xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform`}>
                 <Sparkles size={20} />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-bold text-gray-900 dark:text-white">{tool.title}</h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-1">{tool.description}</p>
              </div>
              <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
