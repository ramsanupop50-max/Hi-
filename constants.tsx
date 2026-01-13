
import React from 'react';
import { PenLine, Code, Globe, CheckCircle, FileText } from 'lucide-react';
import { Tool } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'writer',
    title: 'AI Writer',
    description: 'Create blogs, captions, emails, and resumes.',
    icon: 'PenLine',
    color: 'bg-blue-500',
  },
  {
    id: 'code',
    title: 'AI Code Helper',
    description: 'Debug, optimize or write code snippets.',
    icon: 'Code',
    color: 'bg-indigo-500',
  },
  {
    id: 'translator',
    title: 'AI Translator',
    description: 'Translate text between any languages.',
    icon: 'Globe',
    color: 'bg-purple-500',
  },
  {
    id: 'grammar',
    title: 'Grammar Checker',
    description: 'Fix spelling and improve writing flow.',
    icon: 'CheckCircle',
    color: 'bg-pink-500',
  },
  {
    id: 'summarizer',
    title: 'Summarizer',
    description: 'Condense long texts into key points.',
    icon: 'FileText',
    color: 'bg-violet-500',
  },
];

export const IMAGE_STYLES = [
  'Realistic',
  'Anime',
  '3D Render',
  'Cartoon',
  'Digital Art',
  'Cyberpunk',
  'Sketch',
  'Oil Painting'
];

export const APP_MODELS = {
  chat: 'gemini-3-flash-preview',
  image: 'gemini-2.5-flash-image',
  pro: 'gemini-3-pro-preview'
};

export const CHAT_SUGGESTIONS = [
  "Write a travel plan for Tokyo",
  "How does quantum computing work?",
  "Give me a healthy 5-minute breakfast recipe",
  "Explain photosynthesis like I'm five"
];
