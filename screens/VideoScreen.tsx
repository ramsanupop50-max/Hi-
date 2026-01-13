
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Video, Sparkles, Download, AlertCircle, Key, Info, Layout, Monitor } from 'lucide-react';
import { generateVideo } from '../services/gemini';

interface VideoScreenProps {
  onBack: () => void;
}

const VideoScreen: React.FC<VideoScreenProps> = ({ onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [errorState, setErrorState] = useState<'api_key_issue' | 'general_error' | null>(null);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKeyStatus = async () => {
      const selected = window.aistudio?.hasSelectedApiKey ? await window.aistudio.hasSelectedApiKey() : false;
      const envKeyExists = !!process.env.API_KEY;
      setHasKey(selected || envKeyExists);
    };
    checkKeyStatus();
  }, []);

  const handleOpenKeyDialog = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
      setErrorState(null);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    
    setLoading(true);
    setVideoUrl(null);
    setErrorState(null);
    setStatus('Initializing Veo Engine...');

    try {
      const url = await generateVideo(prompt, aspectRatio, (msg) => setStatus(msg));
      setVideoUrl(url);
    } catch (err: any) {
      console.error(err);
      if (err.message === "KEY_NOT_FOUND_ERROR" || err.message === "API_KEY_MISSING") {
        setErrorState("api_key_issue");
      } else {
        setErrorState("general_error");
      }
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-950 overflow-y-auto no-scrollbar">
      <header className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 sticky top-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md z-20">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="font-bold text-gray-900 dark:text-white">AI Video Director</h2>
          <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">Veo 3.1 Pro (20s Mode)</p>
        </div>
      </header>

      <div className="flex-1 p-6 space-y-6">
        {errorState === "api_key_issue" && (
          <div className="p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-3xl space-y-4 animate-in fade-in">
            <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
              <Key size={24} />
              <h4 className="font-bold">Paid API Key Needed for Video</h4>
            </div>
            <p className="text-sm text-amber-700 dark:text-amber-300/80 leading-relaxed">
              Video generation requires an API Key from a paid Google Cloud project. Please select your key to continue.
            </p>
            <button 
              onClick={handleOpenKeyDialog}
              className="w-full py-3 bg-amber-600 text-white rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-all"
            >
              Select Paid API Key
            </button>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Describe your cinematic vision</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A slow motion cinematic tracking shot of a mountain peak at sunrise, clouds moving through valleys, 8k resolution..."
            className="w-full h-32 p-4 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 focus:border-indigo-500/50 outline-none resize-none text-gray-800 dark:text-gray-100 transition-all text-sm"
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Format</label>
          <div className="flex gap-3">
            <button 
              onClick={() => setAspectRatio('16:9')}
              className={`flex-1 p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${aspectRatio === '16:9' ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-gray-100 dark:border-gray-800 text-gray-400'}`}
            >
              <Monitor size={20} />
              <span className="text-[10px] font-bold">16:9 Landscape</span>
            </button>
            <button 
              onClick={() => setAspectRatio('9:16')}
              className={`flex-1 p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${aspectRatio === '9:16' ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-gray-100 dark:border-gray-800 text-gray-400'}`}
            >
              <Layout size={20} className="rotate-90" />
              <span className="text-[10px] font-bold">9:16 Portrait</span>
            </button>
          </div>
        </div>

        <div className={`w-full rounded-3xl bg-gray-100 dark:bg-gray-900 overflow-hidden relative border border-gray-100 dark:border-gray-800 shadow-inner flex items-center justify-center ${aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[450px]' : 'aspect-video'}`}>
          {loading ? (
            <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="relative">
                <div className="h-16 w-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <Video className="absolute inset-0 m-auto text-indigo-500" size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">Director's Cut in Progress</p>
                <p className="text-[10px] text-gray-400 animate-pulse">{status}</p>
              </div>
            </div>
          ) : videoUrl ? (
            <div className="h-full w-full group">
              <video src={videoUrl} controls className="h-full w-full object-contain bg-black" />
              <button 
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = videoUrl;
                  a.download = 'smartbot-pro-video.mp4';
                  a.click();
                }}
                className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-2xl text-indigo-600 shadow-xl opacity-0 group-hover:opacity-100 transition-all"
              >
                <Download size={20} />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="h-20 w-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-[32px] flex items-center justify-center text-indigo-300">
                 <Video size={40} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-400 tracking-tight">Generate High-Def Video</h4>
                <p className="text-xs text-gray-400 max-w-[220px]">Create breathtaking sequences up to 20 seconds using AI.</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-start gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
           <Info size={16} className="text-indigo-500 mt-0.5 shrink-0" />
           <p className="text-[10px] text-indigo-700/80 dark:text-indigo-400/80 leading-relaxed font-medium">
             Pro Tip: Detailed lighting and camera movement instructions result in better and longer-feeling clips.
           </p>
        </div>
      </div>

      <div className="p-6 pb-10 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
        <button 
          disabled={!prompt.trim() || loading}
          onClick={handleGenerate}
          className="w-full py-4 gradient-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 dark:shadow-none disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? 'Generating...' : 'Action! Start Rendering'}
          {!loading && <Sparkles size={20} />}
        </button>
      </div>
    </div>
  );
};

export default VideoScreen;
