
export type Screen = 'onboarding' | 'auth' | 'pricing' | 'home' | 'chat' | 'image' | 'video' | 'tools' | 'profile' | 'tool-detail' | 'admin';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export type ToolId = 'writer' | 'code' | 'translator' | 'grammar' | 'summarizer';

export interface Tool {
  id: ToolId;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface UserPreferences {
  name: string;
  email?: string;
  theme: 'light' | 'dark';
  language: string;
  isLoggedIn: boolean;
  plan: 'free' | 'pro';
}

export interface SavedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface AppLog {
  id: string;
  type: 'info' | 'error' | 'success';
  message: string;
  timestamp: number;
}
