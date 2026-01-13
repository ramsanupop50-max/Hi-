
import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import Logo from '../components/Logo';

interface AuthScreenProps {
  onAuthComplete: (name: string, email: string) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthComplete }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    onAuthComplete(formData.name || 'User', formData.email || 'user@example.com');
  };

  return (
    <div className="h-full w-full bg-white dark:bg-gray-950 flex flex-col p-8 animate-in fade-in duration-700">
      <div className="mt-12 mb-10 text-center space-y-2">
        <div className="mb-8">
           <Logo size="lg" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          {isLogin ? 'Sign in to your Smart Bot account' : 'Join the most powerful AI network'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Full Name"
              required
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:border-indigo-500 transition-all text-gray-800 dark:text-gray-100"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
        )}
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="email" 
            placeholder="Email Address"
            required
            className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:border-indigo-500 transition-all text-gray-800 dark:text-gray-100"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="password" 
            placeholder="Password"
            required
            className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl outline-none focus:border-indigo-500 transition-all text-gray-800 dark:text-gray-100"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <button 
          type="submit"
          className="w-full py-4 gradient-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 dark:shadow-none active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {isLogin ? 'Sign In' : 'Sign Up'}
          <ArrowRight size={20} />
        </button>
      </form>

      <div className="mt-8">
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
          <span className="absolute px-4 bg-white dark:bg-gray-950 text-xs font-bold text-gray-400 uppercase tracking-widest">Or continue with</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-sm font-semibold text-gray-700 dark:text-gray-300 active:scale-95 transition-all">
            <Chrome size={18} /> Google
          </button>
          <button className="flex items-center justify-center gap-2 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-sm font-semibold text-gray-700 dark:text-gray-300 active:scale-95 transition-all">
            <Github size={18} /> GitHub
          </button>
        </div>
      </div>

      <div className="mt-auto pt-6 text-center">
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm font-medium text-gray-500 dark:text-gray-400"
        >
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="text-indigo-600 font-bold">{isLogin ? 'Create one' : 'Sign in'}</span>
        </button>
      </div>
    </div>
  );
};

export default AuthScreen;
