import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import { useTheme } from './store/useTheme';
import HomePage from './pages/home/HomePage';
import WorldsPage from './pages/worlds/WorldsPage';
import WorldDetail from './pages/worlds/WorldDetail';
import WorldLesson from './pages/worlds/WorldLesson';
import ProfilePage from './pages/profile/ProfilePage';
import { BottomNav } from './components/shared/BottomNav';
import { WelcomeScreen } from './components/shared/WelcomeScreen';
import './styles/global.css';

function AppLayout() {
  const location = useLocation();
  const isLessonPage = location.pathname.includes('/world/') && location.pathname.split('/').length > 4;

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/worlds" element={<WorldsPage />} />
        <Route path="/world/:worldId" element={<WorldDetail />} />
        <Route path="/world/:worldId/:moduleId/:lessonId" element={<WorldLesson />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
      {!isLessonPage && <BottomNav />}
    </>
  );
}

function App() {
  const initializeFromStorage = useStore((s) => s.initializeFromStorage);
  const { theme } = useTheme();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    initializeFromStorage();
    const hasVisited = localStorage.getItem('matt-rottle-visited');
    if (!hasVisited) {
      setShowWelcome(true);
    }
  }, [initializeFromStorage]);

  const handleWelcomeComplete = () => {
    localStorage.setItem('matt-rottle-visited', 'true');
    setShowWelcome(false);
  };

  if (showWelcome) {
    return (
      <BrowserRouter>
        <WelcomeScreen onComplete={handleWelcomeComplete} />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
