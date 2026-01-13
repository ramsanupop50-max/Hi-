
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';

interface OnboardingProps {
  onFinish: () => void;
}

const slides = [
  {
    title: "AI Chat Assistant",
    description: "Your intelligent companion for any question, available 24/7.",
    color: "from-blue-500 to-indigo-600"
  },
  {
    title: "Image & Voice AI",
    description: "Generate stunning art from text and interact with your voice naturally.",
    color: "from-emerald-500 to-teal-600"
  },
  {
    title: "Productivity Tools",
    description: "Level up your work with built-in tools for writing, coding, and more.",
    color: "from-indigo-600 to-purple-700"
  }
];

const Onboarding: React.FC<OnboardingProps> = ({ onFinish }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => {
    if (activeIndex === slides.length - 1) {
      onFinish();
    } else {
      setActiveIndex(prev => prev + 1);
    }
  };

  const slide = slides[activeIndex];

  return (
    <div className={`h-full w-full flex flex-col items-center justify-between p-8 bg-gradient-to-br ${slide.color} transition-all duration-700`}>
      <div className="w-full flex justify-end">
        <button onClick={onFinish} className="text-white/80 font-medium text-sm">Skip</button>
      </div>

      <div className="flex flex-col items-center text-center space-y-8 max-w-sm">
        <div className="p-8 rounded-[48px] bg-white shadow-2xl animate-in zoom-in duration-500">
           <Logo size="lg" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-white tracking-tight leading-tight">{slide.title}</h1>
          <p className="text-lg text-white/90 leading-relaxed font-light">{slide.description}</p>
        </div>
      </div>

      <div className="w-full space-y-8 flex flex-col items-center">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-white' : 'w-2 bg-white/30'}`}
            />
          ))}
        </div>

        <button 
          onClick={next}
          className="w-full py-5 bg-white text-indigo-700 rounded-3xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors active:scale-95"
        >
          {activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
