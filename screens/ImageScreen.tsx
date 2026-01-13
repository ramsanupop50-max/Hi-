
import React, { useState } from 'react';
import { Download, Share, Sparkles, Wand2, Info, AlertCircle, Key, ArrowRight } from 'lucide-react';
import { generateImage } from '../services/gemini';
import { IMAGE_STYLES } from '../constants';

interface ImageScreenProps {
  onSave: (url: string, prompt: string) => void;
}

const ImageScreen: React.FC<ImageScreenProps> = ({ onSave }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState(IMAGE_STYLES[0]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState<'api_key_issue' | 'general_error' | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setImageUrl(null);
    setErrorState(null);
    
    try {
      const result = await generateImage(prompt, selectedStyle);
      setImageUrl(result);
    } catch (err: any) {
      console.error(err);
      if (err.message === "KEY_NOT_FOUND_ERROR" || err.message === "API_KEY_MISSING") {
        setErrorState("api_key_issue");
      } else {
        setErrorState("general_error");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `smartbot-${Date.now()}.png`;
    link.click();
    onSave(imageUrl, prompt);
  };

  return (
    <div className="p-6 space-y-6 flex flex-col h-full bg-white dark:bg-gray-950">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Art Generator</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Describe what you want to see</p>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto no-scrollbar">
        {errorState === "api_key_issue" && (
          <div className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-3xl space-y-4 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <AlertCircle size={24} />
              <h4 className="font-bold">API Key Missing</h4>
            </div>
            <p className="text-xs text-red-700 dark:text-red-300/80 leading-relaxed">
              इमेज बनाने के लिए "Pro" API Key की आवश्यकता है। कृपया प्रोफाइल में जाकर इसे कनेक्ट करें।
            </p>
          </div>
        )}

        <div className="space-y-2">
           <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Describe your image</label>
           <div className="relative">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic city with flying cars at sunset..."
              className="w-full h-32 p-4 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 focus:border-indigo-500/50 outline-none resize-none text-gray-800 dark:text-gray-100 transition-all"
            />
            <button className="absolute bottom-4 right-4 text-indigo-500 hover:scale-110 transition-transform">
              <Sparkles size={18} />
            </button>
           </div>
        </div>

        <div className="space-y-3">
           <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Choose a style</label>
           <div className="flex overflow-x-auto gap-2 no-scrollbar pb-1">
             {IMAGE_STYLES.map((style) => (
               <button
                 key={style}
                 onClick={() => setSelectedStyle(style)}
                 className={`px-4 py-2 rounded-2xl whitespace-nowrap text-sm font-medium transition-all ${
                   selectedStyle === style 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none' 
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-800'
                 }`}
               >
                 {style}
               </button>
             ))}
           </div>
        </div>

        <div className="aspect-square w-full rounded-3xl bg-gray-100 dark:bg-gray-900 overflow-hidden relative group border border-gray-100 dark:border-gray-800 shadow-inner">
          {loading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
              <div className="h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm font-medium text-gray-500 animate-pulse">Creating your masterpiece...</p>
            </div>
          ) : imageUrl ? (
            <>
              <img src={imageUrl} alt="Generated" className="w-full h-full object-cover animate-in zoom-in duration-500" />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button 
                  onClick={handleDownload}
                  className="p-3 bg-white/90 backdrop-blur-md rounded-2xl text-indigo-600 shadow-xl hover:bg-white transition-all active:scale-95"
                >
                  <Download size={20} />
                </button>
                <button className="p-3 bg-white/90 backdrop-blur-md rounded-2xl text-indigo-600 shadow-xl hover:bg-white transition-all active:scale-95">
                  <Share size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="h-20 w-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center text-indigo-300">
                 <Wand2 size={40} />
              </div>
              <div>
                <h4 className="font-bold text-gray-400">Ready to Create</h4>
                <p className="text-xs text-gray-400 mt-1 px-4">Your AI-generated artwork will appear here</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-start gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
           <Info size={16} className="text-indigo-500 mt-0.5" />
           <p className="text-[10px] text-indigo-700/70 dark:text-indigo-400/70 leading-relaxed font-medium">
             Tips: For better results, use detailed prompts like "Hyper-realistic portrait of a Cyberpunk warrior, neon lights, 8k resolution, cinematic lighting".
           </p>
        </div>
      </div>

      <div className="pt-4 pb-2">
        <button 
          disabled={!prompt.trim() || loading}
          onClick={handleGenerate}
          className="w-full py-4 gradient-primary text-white rounded-[20px] font-bold text-lg shadow-xl shadow-indigo-100 dark:shadow-none disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? 'Processing...' : 'Generate Image'}
          {!loading && <Wand2 size={20} />}
        </button>
      </div>
    </div>
  );
};

export default ImageScreen;
