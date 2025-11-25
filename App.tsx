
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ThumbnailEditor from './pages/ThumbnailEditor';
import Header from './components/Header';
import { CursorTrail } from './components/CursorTrail';
import ProjectLibrary from './pages/ProjectLibrary';
import FeedbackModal from './components/FeedbackModal';
import LoginPage from './pages/LoginPage';
import { User } from './types';
import { logout } from './services/authService';

type Theme = 'light' | 'dark';
export type LoginMode = 'signin' | 'signup';

const App: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Ref for the header profile icon to target animations
  const headerProfileRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setTheme(savedTheme);
    } else if (userPrefersDark) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  }, []);


  useEffect(() => {
    setIsDesktop(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    const pageBackgrounds: Record<string, string> = {
      '/': 'bg-[#FDFBF5] dark:bg-gray-900',
      '/library': 'bg-gray-50 dark:bg-slate-950',
      '/editor': 'bg-white dark:bg-gray-900',
      '/login': 'bg-[#FDFBF5] dark:bg-gray-900',
      '/signup': 'bg-[#FDFBF5] dark:bg-gray-900',
    };

    // Simple matching for editor routes
    const currentPath = location.pathname;
    let bgClass = pageBackgrounds[currentPath];

    if (!bgClass && currentPath.startsWith('/editor')) {
      bgClass = pageBackgrounds['/editor'];
    }

    document.body.className = bgClass || 'bg-white dark:bg-gray-900';

    return () => {
      document.body.className = '';
    };
  }, [location.pathname, theme]);

  const handleGetStarted = useCallback(() => {
    if (!user) {
      navigate('/signup');
      return;
    }
    navigate('/library');
  }, [user, navigate]);

  const navigateToLibrary = useCallback(() => {
    navigate('/library');
  }, [navigate]);

  const navigateToEditor = useCallback((projectId: string | null) => {
    if (projectId) {
      navigate(`/editor/${projectId}`);
    } else {
      navigate('/editor');
    }
  }, [navigate]);

  const navigateToHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const navigateToLogin = useCallback(() => {
    if (user) {
      // If user is logged in, clicking login button could go to library
      navigate('/library');
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    navigate('/library');
  };

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300 flex flex-col">
      {isDesktop && <CursorTrail />}
      <Header
        onLogoClick={navigateToHome}
        onFeedbackClick={() => setIsFeedbackModalOpen(true)}
        onLoginClick={navigateToLogin}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        profileRef={headerProfileRef}
      />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <LandingPage onGetStarted={handleGetStarted} onLogin={() => navigate('/login')} isDesktop={isDesktop} />
          } />
          <Route path="/login" element={
            <LoginPage onLoginSuccess={handleLoginSuccess} initialMode="signin" headerIconRef={headerProfileRef} />
          } />
          <Route path="/signup" element={
            <LoginPage onLoginSuccess={handleLoginSuccess} initialMode="signup" headerIconRef={headerProfileRef} />
          } />
          <Route path="/library" element={
            user ? (
              <ProjectLibrary onSelectProject={navigateToEditor} onNewProject={() => navigateToEditor(null)} />
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          <Route path="/editor/:projectId?" element={
            <ThumbnailEditor onNavigateBack={navigateToLibrary} />
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="py-6 text-center text-xs text-gray-500 dark:text-gray-400">
        Designed by Chira
      </footer>
      <FeedbackModal isOpen={isFeedbackModalOpen} onClose={() => setIsFeedbackModalOpen(false)} />
    </div>
  );
};

export default App;
