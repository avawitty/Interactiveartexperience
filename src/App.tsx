import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import StartPage from './components/StartPage';
import ThoughtInputPage from './components/ThoughtInputPage';
import LoadingPage from './components/LoadingPage';
import EchoPreviewPage from './components/EchoPreviewPage';
import VoiceSculptPage from './components/VoiceSculptPage';
import FeedGalleryPage from './components/FeedGalleryPage';
import FilmGrain from './components/FilmGrain';
import ProgressDots from './components/ProgressDots';
import CursorParticles from './components/CursorParticles';
import SettingsPanel from './components/SettingsPanel';
import UserProfile from './components/UserProfile';
import { Settings, User } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'start' | 'input' | 'loading' | 'preview' | 'voice' | 'feed'>('start');
  const [thought, setThought] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Iridescent');
  const [voiceSettings, setVoiceSettings] = useState({
    texture: 50,
    distance: 50,
    tone: 50,
    presence: 50
  });

  // New state for settings
  const [settings, setSettings] = useState({
    volume: 75,
    autoPlay: true,
    effects: true,
    filmGrain: true,
  });

  // Modal states
  const [showSettings, setShowSettings] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const pages = ['start', 'input', 'loading', 'preview', 'voice', 'feed'];

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in input fields
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
          navigateForward();
          break;
        case 'ArrowLeft':
          navigateBack();
          break;
        case ' ':
          e.preventDefault();
          // Space to play/pause (implement in preview page)
          break;
        case 'Escape':
          setShowSettings(false);
          setShowProfile(false);
          break;
        case 's':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            setShowSettings(true);
          }
          break;
        case 'p':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            setShowProfile(true);
          }
          break;
        case 'h':
          setCurrentPage('start');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPage]);

  const navigateForward = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex < pages.length - 1 && currentPage !== 'loading') {
      setCurrentPage(pages[currentIndex + 1] as any);
    }
  };

  const navigateBack = () => {
    const currentIndex = pages.indexOf(currentPage);
    if (currentIndex > 0 && currentPage !== 'loading') {
      setCurrentPage(pages[currentIndex - 1] as any);
    }
  };

  const handleBegin = () => {
    setCurrentPage('input');
  };

  const handleGenerate = (thoughtText: string, style: string) => {
    setThought(thoughtText);
    setSelectedStyle(style);
    setCurrentPage('loading');
    
    // Auto-transition to preview after 3 seconds
    setTimeout(() => {
      setCurrentPage('preview');
    }, 3000);
  };

  const handleRemixStyle = () => {
    setCurrentPage('input');
  };

  const handleAddVoice = () => {
    setCurrentPage('voice');
  };

  const handleAttachToScene = () => {
    setCurrentPage('feed');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen w-full overflow-hidden relative">
      {/* Film Grain */}
      {settings.filmGrain && <FilmGrain />}

      {/* Cursor Particles */}
      {settings.effects && <CursorParticles />}

      {/* Progress Dots */}
      {currentPage !== 'start' && <ProgressDots currentPage={currentPage} pages={pages} />}

      {/* Top Navigation */}
      {currentPage !== 'start' && (
        <motion.div
          className="fixed top-8 right-8 z-40 flex gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            onClick={() => setShowProfile(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <User className="w-5 h-5" style={{ color: '#1F2937' }} />
          </motion.button>

          <motion.button
            onClick={() => setShowSettings(true)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Settings className="w-5 h-5" style={{ color: '#1F2937' }} />
          </motion.button>
        </motion.div>
      )}

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSettingsChange={setSettings}
      />

      {/* User Profile */}
      <UserProfile
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        onOpenSettings={() => {
          setShowProfile(false);
          setShowSettings(true);
        }}
      />

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {currentPage === 'start' && (
          <motion.div
            key="start"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <StartPage onBegin={handleBegin} />
          </motion.div>
        )}

        {currentPage === 'input' && (
          <motion.div
            key="input"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <ThoughtInputPage onGenerate={handleGenerate} />
          </motion.div>
        )}

        {currentPage === 'loading' && (
          <motion.div
            key="loading"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <LoadingPage />
          </motion.div>
        )}

        {currentPage === 'preview' && (
          <motion.div
            key="preview"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <EchoPreviewPage
              thought={thought}
              style={selectedStyle}
              onRemixStyle={handleRemixStyle}
              onAddVoice={handleAddVoice}
            />
          </motion.div>
        )}

        {currentPage === 'voice' && (
          <motion.div
            key="voice"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <VoiceSculptPage
              voiceSettings={voiceSettings}
              setVoiceSettings={setVoiceSettings}
              onAttachToScene={handleAttachToScene}
            />
          </motion.div>
        )}

        {currentPage === 'feed' && (
          <motion.div
            key="feed"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <FeedGalleryPage 
              onBack={() => setCurrentPage('start')}
              settings={settings}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Hint */}
      {currentPage !== 'start' && (
        <motion.div
          className="fixed bottom-8 left-8 z-40 px-4 py-2 rounded-full"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.75rem',
            color: '#6B7280',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          ← → Navigate • H Home • ⌘S Settings • ⌘P Profile
        </motion.div>
      )}
    </div>
  );
}
