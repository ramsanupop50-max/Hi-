
import React from 'react';
import { PenLine, Code, Globe, CheckCircle, FileText, ChevronRight, Search } from 'lucide-react';
import { ToolId } from '../types';
import { TOOLS } from '../constants';

interface ToolsScreenProps {
  onToolClick: (toolId: ToolId) => void;
}

const ToolsScreen: React.FC<ToolsScreenProps> = ({ onToolClick }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'PenLine': return <PenLine size={24} />;
      case 'Code': return <Code size={24} />;
      case 'Globe': return <Globe size={24} />;
      case 'CheckCircle': return <CheckCircle size={24} />;
      case 'FileText': return <FileText size={24} />;
      default: return <PenLine size={24} />;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-white dark:bg-gray-950 h-full overflow-y-auto no-scrollbar">
      <header className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Smart Tools</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Advanced AI helpers for your productivity</p>
        </div>
        
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search tools..." 
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl text-sm focus:border-indigo-500/50 outline-none transition-all"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onToolClick(tool.id)}
            className="group p-5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl flex items-center gap-5 hover:shadow-lg hover:shadow-indigo-50 dark:hover:shadow-none transition-all duration-300"
          >
            <div className={`h-16 w-16 ${tool.color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 dark:shadow-none group-hover:scale-110 transition-transform`}>
              {getIcon(tool.icon)}
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">{tool.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-0.5">{tool.description}</p>
            </div>
            <div className="h-10 w-10 flex items-center justify-center text-gray-300 group-hover:text-indigo-500 transition-colors">
              <ChevronRight size={24} />
            </div>
          </button>
        ))}
      </div>
      
      <div className="p-8 text-center bg-gray-50 dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
         <p className="text-sm font-medium text-gray-400">More tools coming soon!</p>
      </div>
    </div>
  );
};

export default ToolsScreen;
