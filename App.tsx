
import React, { useState, useEffect } from 'react';
import { Screen, UserPreferences, SavedImage, ToolId } from './types';
import Onboarding from './screens/Onboarding';
import AuthScreen from './screens/AuthScreen';
import PricingScreen from './screens/PricingScreen';
import HomeScreen from './screens/HomeScreen';
import ChatScreen from './screens/ChatScreen';
import ImageScreen from './screens/ImageScreen';
import VideoScreen from './screens/VideoScreen';
import ToolsScreen from './screens/ToolsScreen';
import ProfileScreen from './screens/ProfileScreen';
import ToolDetailScreen from './screens/ToolDetailScreen';
import AdminPanel from './screens/AdminPanel';
import BottomNav from './components/Navigation';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [user, setUser] = useState<UserPreferences>({
    name: 'Admin User',
    email: 'admin@smartbot.ai',
    theme: 'light',
    language: 'English',
    isLoggedIn: false,
    plan: 'free'
  });
  const [savedImages, setSavedImages] = useState<SavedImage[]>([]);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('onboarding_complete');
    const savedUser = localStorage.getItem('user_prefs');
    
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.isLoggedIn) {
        setCurrentScreen('home');
      } else if (hasSeenOnboarding) {
        setCurrentScreen('auth');
      }
    } else if (hasSeenOnboarding) {
      setCurrentScreen('auth');
    }
  }, []);

  const handleFinishOnboarding = () => {
    localStorage.setItem('onboarding_complete', 'true');
    setCurrentScreen('auth');
  };

  const handleAuthComplete = (name: string, email: string) => {
    const newUser: UserPreferences = { ...user, name, email, isLoggedIn: true };
    setUser(newUser);
    localStorage.setItem('user_prefs', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const handleUpgrade = () => {
    const newUser: UserPreferences = { ...user, plan: 'pro' };
    setUser(newUser);
    localStorage.setItem('user_prefs', JSON.stringify(newUser));
    alert("Subscription Successful! Welcome to Pro.");
    setCurrentScreen('profile');
  };

  const handleToolClick = (toolId: ToolId) => {
    setActiveTool(toolId);
    setCurrentScreen('tool-detail');
  };

  const toggleTheme = () => {
    const newTheme = user.theme === 'light' ? 'dark' : 'light';
    const newUser = { ...user, theme: newTheme as 'light' | 'dark' };
    setUser(newUser);
    localStorage.setItem('user_prefs', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    const newUser: UserPreferences = { ...user, isLoggedIn: false };
    setUser(newUser);
    localStorage.setItem('user_prefs', JSON.stringify(newUser));
    setCurrentScreen('auth');
  };

  const saveImage = (url: string, prompt: string) => {
    const newImg = { id: Date.now().toString(), url, prompt, timestamp: Date.now() };
    setSavedImages(prev => [newImg, ...prev]);
  };

  const isMainApp = !['onboarding', 'auth', 'pricing', 'tool-detail', 'admin', 'video'].includes(currentScreen);

  return (
    <div className={`${user.theme === 'dark' ? 'dark' : ''} h-screen w-full flex flex-col overflow-hidden transition-colors duration-300`}>
      <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950 no-scrollbar relative">
        {currentScreen === 'onboarding' && <Onboarding onFinish={handleFinishOnboarding} />}
        {currentScreen === 'auth' && <AuthScreen onAuthComplete={handleAuthComplete} />}
        {currentScreen === 'pricing' && <PricingScreen onBack={() => setCurrentScreen('profile')} onUpgrade={handleUpgrade} />}
        
        {currentScreen === 'home' && (
          <HomeScreen 
            userName={user.name} 
            onNavigate={(screen) => setCurrentScreen(screen)} 
            onToolClick={handleToolClick}
          />
        )}
        {currentScreen === 'chat' && <ChatScreen onBack={() => setCurrentScreen('home')} />}
        {currentScreen === 'image' && <ImageScreen onSave={saveImage} />}
        {currentScreen === 'video' && <VideoScreen onBack={() => setCurrentScreen('home')} />}
        {currentScreen === 'tools' && <ToolsScreen onToolClick={handleToolClick} />}
        {currentScreen === 'profile' && (
          <ProfileScreen 
            user={user} 
            onToggleTheme={toggleTheme} 
            savedImages={savedImages} 
            onUpdateUser={(u) => setUser({...user, ...u})}
            onOpenAdmin={() => setCurrentScreen('admin')}
            onOpenPricing={() => setCurrentScreen('pricing')}
            onLogout={handleLogout}
          />
        )}
        {currentScreen === 'tool-detail' && activeTool && (
          <ToolDetailScreen 
            toolId={activeTool} 
            onBack={() => setCurrentScreen('tools')} 
          />
        )}
        {currentScreen === 'admin' && <AdminPanel onBack={() => setCurrentScreen('profile')} />}
      </div>

      {isMainApp && (
        <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
};

export default App;
