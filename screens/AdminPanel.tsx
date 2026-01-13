
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Activity, Shield, List, Terminal, RefreshCw, Database, Cpu, Globe, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { AppLog } from '../types';

interface AdminPanelProps {
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [activeView, setActiveView] = useState<'stats' | 'config' | 'logs'>('stats');
  const [logs, setLogs] = useState<AppLog[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for dashboard
  const stats = {
    totalApiCalls: 1452,
    successRate: '98.4%',
    avgResponseTime: '1.2s',
    estimatedTokens: '2.4M',
    activeUsers: 84
  };

  useEffect(() => {
    // Generate some mock logs on load
    const mockLogs: AppLog[] = [
      { id: '1', type: 'info', message: 'Admin dashboard initialized', timestamp: Date.now() - 5000 },
      { id: '2', type: 'success', message: 'Gemini 3 Pro API connection verified', timestamp: Date.now() - 300000 },
      { id: '3', type: 'error', message: 'Failed generation attempt: Invalid prompt detected', timestamp: Date.now() - 1200000 },
      { id: '4', type: 'info', message: 'System update: v1.1.0 deployed successfully', timestamp: Date.now() - 3600000 }
    ];
    setLogs(mockLogs);
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  const formatTime = (ts: number) => {
    return new Date(ts).toLocaleTimeString();
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-950">
      <header className="p-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-indigo-500" />
            <h2 className="font-bold text-gray-900 dark:text-white">Admin Dashboard</h2>
          </div>
        </div>
        <button 
          onClick={handleRefresh}
          className={`p-2 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl transition-all ${isLoading ? 'animate-spin' : ''}`}
        >
          <RefreshCw size={20} />
        </button>
      </header>

      {/* Admin Tab Navigation */}
      <div className="flex px-6 py-4 gap-2 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveView('stats')}
          className={`px-4 py-2 rounded-2xl flex items-center gap-2 text-sm font-bold transition-all ${activeView === 'stats' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800'}`}
        >
          <Activity size={16} /> Analytics
        </button>
        <button 
          onClick={() => setActiveView('config')}
          className={`px-4 py-2 rounded-2xl flex items-center gap-2 text-sm font-bold transition-all ${activeView === 'config' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800'}`}
        >
          <Database size={16} /> Config
        </button>
        <button 
          onClick={() => setActiveView('logs')}
          className={`px-4 py-2 rounded-2xl flex items-center gap-2 text-sm font-bold transition-all ${activeView === 'logs' ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800'}`}
        >
          <Terminal size={16} /> Logs
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-20 no-scrollbar">
        {activeView === 'stats' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total API Requests</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalApiCalls}</h3>
                <div className="h-1 w-full bg-indigo-100 dark:bg-indigo-900/30 rounded-full overflow-hidden">
                   <div className="h-full bg-indigo-500 w-[70%]" />
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Success Rate</p>
                <h3 className="text-2xl font-bold text-emerald-500">{stats.successRate}</h3>
                <div className="h-1 w-full bg-emerald-100 dark:bg-emerald-900/30 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 w-[98%]" />
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Users</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeUsers}</h3>
                <p className="text-[10px] text-emerald-500 font-bold">+12% this week</p>
              </div>
              <div className="bg-white dark:bg-gray-900 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Token Usage</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.estimatedTokens}</h3>
                <p className="text-[10px] text-indigo-500 font-bold">~ $0.84 cost</p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800">
               <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Activity size={18} className="text-indigo-500" /> API Latency (24h)
                  </h4>
               </div>
               <div className="h-32 flex items-end justify-between gap-1">
                 {[40, 60, 45, 90, 65, 30, 85, 45, 55, 70, 40, 50].map((h, i) => (
                   <div key={i} className="flex-1 bg-indigo-100 dark:bg-indigo-900/30 rounded-t-lg relative group">
                      <div 
                        style={{ height: `${h}%` }} 
                        className="w-full bg-indigo-500 rounded-t-lg transition-all group-hover:bg-indigo-400" 
                      />
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {activeView === 'config' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <div className="space-y-3">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Model Routing</label>
               <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                 <div className="p-5 flex items-center justify-between border-b border-gray-50 dark:border-gray-800">
                   <div className="flex items-center gap-4">
                     <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-500 rounded-xl flex items-center justify-center">
                        <Cpu size={20} />
                     </div>
                     <div>
                       <p className="font-bold text-gray-900 dark:text-white">Prefer Flash 2.5</p>
                       <p className="text-[10px] text-gray-500">Lower latency, lower cost</p>
                     </div>
                   </div>
                   <div className="w-12 h-6 bg-indigo-600 rounded-full p-1 cursor-pointer">
                      <div className="h-4 w-4 bg-white rounded-full translate-x-6 transition-transform" />
                   </div>
                 </div>
                 <div className="p-5 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900/30 text-purple-500 rounded-xl flex items-center justify-center">
                        <Globe size={20} />
                     </div>
                     <div>
                       <p className="font-bold text-gray-900 dark:text-white">Enable Search Grounding</p>
                       <p className="text-[10px] text-gray-500">Access real-time web info</p>
                     </div>
                   </div>
                   <div className="w-12 h-6 bg-gray-300 dark:bg-gray-800 rounded-full p-1 cursor-pointer">
                      <div className="h-4 w-4 bg-white rounded-full translate-x-0" />
                   </div>
                 </div>
               </div>
             </div>

             <div className="space-y-3">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">System Actions</label>
               <div className="grid grid-cols-1 gap-3">
                  <button className="w-full p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl flex items-center gap-3 text-red-500 font-bold active:scale-95 transition-all">
                    <Trash2 size={18} /> Purge Cache
                  </button>
                  <button className="w-full p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl flex items-center gap-3 text-indigo-500 font-bold active:scale-95 transition-all">
                    <RefreshCw size={18} /> Reset API Quotas
                  </button>
               </div>
             </div>
          </div>
        )}

        {activeView === 'logs' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden divide-y divide-gray-50 dark:divide-gray-800">
               {logs.map((log) => (
                 <div key={log.id} className="p-4 flex gap-4">
                    <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                      log.type === 'success' ? 'bg-emerald-500' :
                      log.type === 'error' ? 'bg-red-500' : 'bg-indigo-500'
                    }`} />
                    <div className="space-y-1">
                       <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{log.message}</p>
                       <p className="text-[10px] text-gray-400 font-medium">{formatTime(log.timestamp)}</p>
                    </div>
                 </div>
               ))}
             </div>
             <button 
               onClick={() => setLogs([])}
               className="w-full py-3 text-gray-400 text-xs font-bold uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl"
             >
               Clear Logs
             </button>
          </div>
        )}
      </div>

      <footer className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
         <div className="flex items-center justify-between">
           <div className="space-y-0.5">
             <p className="text-xs font-bold text-gray-900 dark:text-white">Admin Version</p>
             <p className="text-[10px] text-gray-500">Build: 2024.10.22.Stable</p>
           </div>
           <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-500 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
             <CheckCircle size={10} /> System Online
           </div>
         </div>
      </footer>
    </div>
  );
};

export default AdminPanel;
