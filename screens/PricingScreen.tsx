
import React from 'react';
import { CheckCircle2, ArrowLeft, ShieldCheck, Sparkles, Zap, CreditCard } from 'lucide-react';

interface PricingScreenProps {
  onBack: () => void;
  onUpgrade: () => void;
}

const PricingScreen: React.FC<PricingScreenProps> = ({ onBack, onUpgrade }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for exploring AI',
      features: ['Basic Chat (Gemini Flash)', 'Standard Image Gen', '5 Tools Daily', 'Community Support'],
      buttonText: 'Current Plan',
      isPro: false
    },
    {
      name: 'Pro',
      price: '$12.99',
      period: '/mo',
      description: 'The ultimate AI power user',
      features: ['Gemini 3 Pro Access', '4K Image Generation', 'Unlimited Pro Tools', 'Priority Support', 'Early Access Features'],
      buttonText: 'Upgrade Now',
      isPro: true
    }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-950 overflow-y-auto no-scrollbar">
      <header className="p-6 flex items-center justify-between sticky top-0 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-lg z-20">
        <button onClick={onBack} className="p-2 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
          <ArrowLeft size={20} />
        </button>
        <h2 className="font-bold text-gray-900 dark:text-white">Choose Your Plan</h2>
        <div className="w-10"></div>
      </header>

      <div className="px-6 space-y-8 pb-12">
        <div className="text-center space-y-2 mt-4">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Unlock Everything</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Experience the true power of Gemini AI without limits</p>
        </div>

        <div className="space-y-6">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-[32px] border transition-all ${
                plan.isPro 
                  ? 'bg-white dark:bg-gray-900 border-indigo-500 shadow-xl shadow-indigo-100 dark:shadow-none' 
                  : 'bg-white/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800'
              } relative overflow-hidden`}
            >
              {plan.isPro && (
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-bl-2xl">
                  Best Value
                </div>
              )}
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-xl font-bold ${plan.isPro ? 'text-indigo-600' : 'text-gray-900 dark:text-white'}`}>{plan.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-gray-900 dark:text-white">{plan.price}</span>
                    {plan.period && <span className="text-xs text-gray-400">{plan.period}</span>}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className={plan.isPro ? 'text-indigo-500' : 'text-emerald-500'} />
                      <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  disabled={!plan.isPro}
                  onClick={plan.isPro ? onUpgrade : undefined}
                  className={`w-full py-4 rounded-2xl font-bold text-sm transition-all active:scale-95 flex items-center justify-center gap-2 ${
                    plan.isPro 
                      ? 'gradient-primary text-white shadow-lg' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-default'
                  }`}
                >
                  {plan.isPro ? <Zap size={18} /> : null}
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-indigo-600 rounded-[32px] p-8 text-white space-y-6">
           <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold">Safe & Secure</h4>
                <p className="text-xs text-indigo-100">Cancel your subscription anytime with 1-click.</p>
              </div>
           </div>
           
           <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex gap-4">
                 <CreditCard size={20} className="text-indigo-200" />
                 <div className="space-y-0.5">
                   <p className="text-[10px] uppercase font-bold text-indigo-200">Payment Gateway</p>
                   <p className="text-xs font-bold">Stripe Integrated</p>
                 </div>
              </div>
              <Sparkles className="text-indigo-300 animate-pulse" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default PricingScreen;
