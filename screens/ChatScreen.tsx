
import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, ArrowLeft, Trash2, Copy, Share, User, Bot, Volume2, AlertCircle, Key } from 'lucide-react';
import { Message } from '../types';
import { generateText } from '../services/gemini';
import { CHAT_SUGGESTIONS } from '../constants';

interface ChatScreenProps {
  onBack: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || loading) return;

    setErrorState(null);
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateText(text);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response || "I'm sorry, I couldn't generate a response.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      if (err.message === "KEY_NOT_FOUND_ERROR" || err.message === "API_KEY_MISSING") {
        setErrorState("api_key_issue");
      } else {
        setErrorState("general_error");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => setIsRecording(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSend(transcript);
    };

    recognition.start();
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard');
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-950">
      <header className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-950 z-20">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">Smart AI Chat</h2>
            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Online
            </p>
          </div>
        </div>
        <button onClick={() => {setMessages([]); setErrorState(null);}} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
          <Trash2 size={20} />
        </button>
      </header>

      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar pb-32"
      >
        {messages.length === 0 && !errorState && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-8 py-10">
            <div className="h-20 w-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center text-indigo-500">
               <Bot size={48} />
            </div>
            <div className="space-y-2 max-w-xs">
              <h3 className="font-bold text-xl text-gray-900 dark:text-white">Start a Conversation</h3>
              <p className="text-gray-500 dark:text-gray-400">Ask me anything from planning a trip to writing code.</p>
            </div>
            <div className="w-full space-y-3">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Try asking</p>
               <div className="flex flex-wrap justify-center gap-2">
                 {CHAT_SUGGESTIONS.map((s, idx) => (
                   <button 
                     key={idx}
                     onClick={() => handleSend(s)}
                     className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl text-sm text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-200 transition-all"
                   >
                     {s}
                   </button>
                 ))}
               </div>
            </div>
          </div>
        )}

        {errorState === "api_key_issue" && (
          <div className="p-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-3xl space-y-4 animate-in fade-in slide-in-from-top-4">
             <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
                <AlertCircle size={24} />
                <h4 className="font-bold">API Key Required</h4>
             </div>
             <p className="text-sm text-red-700 dark:text-red-300/80 leading-relaxed">
               आपके API Key के साथ कोई समस्या है या वह सेट नहीं है। कृपया Profile सेक्शन में जाकर अपनी चाबी (Key) फिर से कनेक्ट करें।
             </p>
             <button 
               onClick={onBack}
               className="flex items-center gap-2 text-sm font-bold bg-red-600 text-white px-4 py-2 rounded-xl shadow-lg active:scale-95 transition-all"
             >
               <Key size={16} />
               Go to Profile
             </button>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`h-8 w-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-800'}`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-gray-500" />}
              </div>
              <div className="space-y-1">
                <div className={`p-4 rounded-3xl ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-3 px-1">
                    <button onClick={() => speak(msg.content)} className="p-1 text-gray-400 hover:text-indigo-500 transition-colors"><Volume2 size={14} /></button>
                    <button onClick={() => copyToClipboard(msg.content)} className="p-1 text-gray-400 hover:text-indigo-500 transition-colors"><Copy size={14} /></button>
                    <button className="p-1 text-gray-400 hover:text-indigo-500 transition-colors"><Share size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-3 items-center">
              <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 animate-pulse">
                <Bot size={16} />
              </div>
              <div className="flex gap-1">
                <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 absolute bottom-0 left-0 right-0 z-30">
        <div className="relative flex items-center gap-2">
          <div className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-[28px] flex items-center px-4 py-2 border border-transparent focus-within:border-indigo-500/30 transition-all">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 bg-transparent border-none outline-none text-gray-800 dark:text-gray-100 py-2"
            />
            <button 
              onClick={handleVoiceInput}
              className={`p-2 rounded-full transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-indigo-500'}`}
            >
              <Mic size={20} />
            </button>
          </div>
          <button 
            disabled={!input.trim() || loading}
            onClick={() => handleSend()}
            className="h-12 w-12 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none disabled:opacity-50 transition-all active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
