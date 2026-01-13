
import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, Copy, Share, History, AlertCircle, Key } from 'lucide-react';
import { ToolId } from '../types';
import { TOOLS } from '../constants';
import { generateText } from '../services/gemini';

interface ToolDetailScreenProps {
  toolId: ToolId;
  onBack: () => void;
}

const ToolDetailScreen: React.FC<ToolDetailScreenProps> = ({ toolId, onBack }) => {
  const tool = TOOLS.find(t => t.id === toolId)!;
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState<'api_key_issue' | null>(null);

  const getSystemInstruction = () => {
    switch (toolId) {
      case 'writer': return "You are a professional AI writer. Help users create emails, blog posts, and captions.";
      case 'code': return "You are an expert software engineer. Help debug or write clean code snippets.";
      case 'translator': return "You are a high-fidelity translator. Translate the text while maintaining context and tone.";
      case 'grammar': return "You are a grammar expert. Correct the user's text and briefly explain significant changes.";
      case 'summarizer': return "You are a master of summarization. Extract key points and deliver a concise version.";
      default: return "You are a helpful assistant.";
    }
  };

  const handleProcess = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setErrorState(null);
    try {
      const prompt = `Task: ${tool.title}\nContent to process:\n${input}`;
      const result = await generateText(prompt, getSystemInstruction());
      setOutput(result || '');
    } catch (err: any) {
      console.error(err);
      if (err.message === "KEY_NOT_FOUND_ERROR" || err.message === "API_KEY_MISSING") {
        setErrorState("api_key_issue");
      } else {
        alert("Failed to process. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-950">
      <header className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-950 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-3">
             <div className={`h-8 w-8 ${tool.color} rounded-lg flex items-center justify-center text-white`}>
                <Sparkles size={16} />
             </div>
             <h2 className="font-bold text-gray-900 dark:text-white">{tool.title}</h2>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-indigo-500 transition-colors">
          <History size={20} />
        </button>
      </header>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        {errorState === "api_key_issue" && (
          <div className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-3xl space-y-3">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertCircle size={20} />
              <h4 className="font-bold text-sm">Key Required</h4>
            </div>
            <p className="text-xs text-red-700 dark:text-red-300/80">
              इस टूल को चलाने के लिए कृपया अपनी प्रो API Key कनेक्ट करें।
            </p>
          </div>
        )}

        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Input Content</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Enter text here to ${tool.title.toLowerCase()}...`}
            className="w-full h-48 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl outline-none focus:border-indigo-500/50 text-gray-800 dark:text-gray-100 resize-none transition-all"
          />
        </div>

        <button 
          disabled={!input.trim() || loading}
          onClick={handleProcess}
          className={`w-full py-4 ${tool.color} text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2`}
        >
          {loading ? 'Processing...' : `Start ${tool.title}`}
          {!loading && <Send size={18} />}
        </button>

        {output && (
          <div className="space-y-3 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Result</label>
              <div className="flex gap-2">
                 <button onClick={() => {navigator.clipboard.writeText(output); alert('Copied!');}} className="p-2 text-gray-400 hover:text-indigo-500 transition-colors"><Copy size={16} /></button>
                 <button className="p-2 text-gray-400 hover:text-indigo-500 transition-colors"><Share size={16} /></button>
              </div>
            </div>
            <div className="p-5 bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100/50 dark:border-indigo-800/50 rounded-3xl text-gray-800 dark:text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolDetailScreen;
