import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, Volume2, Heart, Share2, Shuffle, Search, Filter, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import ShareModal from './ShareModal';
import { Button } from './ui/button';

interface FeedGalleryPageProps {
  onBack: () => void;
  settings: {
    volume: number;
    autoPlay: boolean;
    effects: boolean;
    filmGrain: boolean;
  };
}

const mockLoops = [
  {
    id: 1,
    thumbnail: 'https://images.unsplash.com/photo-1760346738721-235e811f573d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGlyaWRlc2NlbnQlMjB3YXZlc3xlbnwxfHx8fDE3NjIzNDgyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Where in art are we?',
    style: 'Iridescent',
    voiceLine: 'A soft whisper echoes through the iridescent void...',
    creator: { name: 'Luna', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna' },
    likes: 234,
  },
  {
    id: 2,
    thumbnail: 'https://images.unsplash.com/photo-1698614083129-15e976a503fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwdmhzJTIwYWVzdGhldGljfGVufDF8fHx8MTc2MjM0ODMwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Memories flicker like static',
    style: 'VHS Noir',
    voiceLine: 'The tape crackles with forgotten stories...',
    creator: { name: 'Nova', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nova' },
    likes: 189,
  },
  {
    id: 3,
    thumbnail: 'https://images.unsplash.com/photo-1599422281620-143e425acfd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHBhc3RlbCUyMGNvbG9yc3xlbnwxfHx8fDE3NjIzNDgzMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Late night conversations',
    style: 'Anime Diner',
    voiceLine: 'Neon lights hum a familiar tune...',
    creator: { name: 'Kai', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kai' },
    likes: 312,
  },
  {
    id: 4,
    thumbnail: 'https://images.unsplash.com/photo-1500185497267-d635f9c5e90f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGdhbGF4eSUyMHN0YXJzfGVufDF8fHx8MTc2MjMxMDA4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Frontier of the unknown',
    style: 'Space Western',
    voiceLine: 'Stars whisper tales of distant worlds...',
    creator: { name: 'Echo', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Echo' },
    likes: 267,
  },
  {
    id: 5,
    thumbnail: 'https://images.unsplash.com/photo-1699568542306-ca1ed61891e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MjMxMTQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Colors bloom in silence',
    style: 'Iridescent',
    voiceLine: 'Petals of light cascade gently...',
    creator: { name: 'Sage', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sage' },
    likes: 445,
  },
  {
    id: 6,
    thumbnail: 'https://images.unsplash.com/photo-1760346738721-235e811f573d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGlyaWRlc2NlbnQlMjB3YXZlc3xlbnwxfHx8fDE3NjIzNDgyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Digital dreams unfold',
    style: 'VHS Noir',
    voiceLine: 'Static hums between worlds...',
    creator: { name: 'Pixel', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pixel' },
    likes: 198,
  },
];

const mockActiveUsers = [
  { name: 'Luna', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna' },
  { name: 'Nova', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nova' },
  { name: 'Kai', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kai' },
  { name: 'Echo', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Echo' },
  { name: 'Sage', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sage' },
];

export default function FeedGalleryPage({ onBack, settings }: FeedGalleryPageProps) {
  const [selectedLoop, setSelectedLoop] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([1, 3]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStyle, setFilterStyle] = useState<string>('All');
  const [showShareModal, setShowShareModal] = useState(false);
  const [showRemixModal, setShowRemixModal] = useState(false);

  const handleLoopClick = (id: number) => {
    setSelectedLoop(id);
    setIsPlaying(true);
  };

  const handleClose = () => {
    setSelectedLoop(null);
    setIsPlaying(false);
  };

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShareModal(true);
  };

  const handleRemix = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowRemixModal(true);
  };

  const selectedLoopData = mockLoops.find(loop => loop.id === selectedLoop);

  // Filter loops
  const filteredLoops = mockLoops.filter(loop => {
    const matchesSearch = loop.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         loop.style.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStyle === 'All' || loop.style === filterStyle;
    return matchesSearch && matchesFilter;
  });

  const styles = ['All', 'Iridescent', 'VHS Noir', 'Anime Diner', 'Space Western'];

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />

      {/* Header */}
      <motion.div
        className="relative z-10 pt-20 pb-6 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1
          className="text-center mb-2"
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: 'clamp(2rem, 6vw, 3rem)',
            background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Our Shared World
        </h1>

        {/* Active Users */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Users className="w-4 h-4" style={{ color: '#6B7280' }} />
          <div className="flex -space-x-2">
            {mockActiveUsers.map((user, i) => (
              <motion.div
                key={user.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Avatar className="w-8 h-8 border-2 border-white">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
              </motion.div>
            ))}
          </div>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.75rem',
              color: '#6B7280',
            }}
          >
            +128 online
          </span>
        </div>
      </motion.div>

      {/* Search and Filter Bar */}
      <motion.div
        className="relative z-10 px-6 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Search */}
          <div className="mb-4">
            <div 
              className="relative"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                borderRadius: '1.5rem',
              }}
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#6B7280' }} />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search loops..."
                className="pl-12 pr-4 py-3 w-full bg-transparent border-0"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                }}
              />
            </div>
          </div>

          {/* Style Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {styles.map((style) => (
              <button
                key={style}
                onClick={() => setFilterStyle(style)}
                className="px-4 py-2 rounded-full whitespace-nowrap transition-all"
                style={{
                  background: filterStyle === style 
                    ? 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)'
                    : 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.4)',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.75rem',
                  color: '#1F2937',
                  letterSpacing: '0.05em',
                }}
              >
                {style.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Grid of Loops */}
      <motion.div
        className="relative z-10 px-6 pb-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLoops.map((loop, index) => (
            <motion.div
              key={loop.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => handleLoopClick(loop.id)}
            >
              {/* Glass Frame */}
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  aspectRatio: '9/16',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.6)',
                }}
              >
                {/* Thumbnail */}
                <ImageWithFallback
                  src={loop.thumbnail}
                  alt={loop.quote}
                  className="w-full h-full object-cover"
                />

                {/* Overlay Gradient */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.6) 100%)',
                  }}
                />

                {/* Creator Avatar */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <Avatar className="w-8 h-8 border-2 border-white">
                    <AvatarImage src={loop.creator.avatar} />
                    <AvatarFallback>{loop.creator.name[0]}</AvatarFallback>
                  </Avatar>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.75rem',
                      color: '#FFFFFF',
                      textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {loop.creator.name}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex gap-2">
                  <motion.button
                    onClick={(e) => toggleFavorite(loop.id, e)}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      background: favorites.includes(loop.id) 
                        ? 'rgba(239, 68, 68, 0.9)' 
                        : 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart 
                      className="w-4 h-4"
                      style={{ 
                        color: favorites.includes(loop.id) ? '#FFFFFF' : '#FFFFFF',
                        fill: favorites.includes(loop.id) ? '#FFFFFF' : 'transparent',
                      }}
                    />
                  </motion.button>
                </div>

                {/* Quote Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontSize: '0.875rem',
                      color: '#FFFFFF',
                      fontStyle: 'italic',
                      marginBottom: '0.5rem',
                    }}
                  >
                    "{loop.quote}"
                  </p>
                  <div className="flex items-center justify-between">
                    <p
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '0.625rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {loop.style.toUpperCase()}
                    </p>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.75rem',
                          color: 'rgba(255, 255, 255, 0.7)',
                        }}
                      >
                        {loop.likes}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Glow with Chromatic Aberration */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 0, 0, 0.1) 0%, rgba(0, 255, 255, 0.1) 100%)',
                    mixBlendMode: 'screen',
                    opacity: 0,
                  }}
                  whileHover={{ opacity: 0.3 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Motion Indicator */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '50%',
                    padding: '1rem',
                  }}
                >
                  <Volume2 className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Fullscreen Player Modal */}
      <AnimatePresence>
        {selectedLoop && selectedLoopData && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-6"
            style={{
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              className="relative w-full max-w-3xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.4)',
                }}
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Video Player */}
              <div
                className="relative rounded-3xl overflow-hidden mb-4"
                style={{
                  aspectRatio: '16/9',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(30px)',
                  border: '2px solid rgba(255, 255, 255, 0.6)',
                }}
              >
                <ImageWithFallback
                  src={selectedLoopData.thumbnail}
                  alt={selectedLoopData.quote}
                  className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(174, 228, 255, 0.2) 0%, rgba(246, 200, 255, 0.2) 100%)',
                  }}
                />

                {/* Playing Indicator */}
                {isPlaying && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full flex items-center justify-center"
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(15px)',
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Volume2 className="w-10 h-10 text-white" />
                    </motion.div>
                  </motion.div>
                )}
              </div>

              {/* Actions Bar */}
              <div className="flex gap-3 mb-4">
                <Button
                  onClick={(e) => {
                    toggleFavorite(selectedLoopData.id, e);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl"
                  style={{
                    background: favorites.includes(selectedLoopData.id)
                      ? 'rgba(239, 68, 68, 0.2)'
                      : 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#FFFFFF',
                  }}
                >
                  <Heart 
                    className="w-4 h-4"
                    style={{
                      fill: favorites.includes(selectedLoopData.id) ? '#EF4444' : 'transparent',
                      color: favorites.includes(selectedLoopData.id) ? '#EF4444' : '#FFFFFF',
                    }}
                  />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                    {favorites.includes(selectedLoopData.id) ? 'Favorited' : 'Favorite'}
                  </span>
                </Button>

                <Button
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#FFFFFF',
                  }}
                >
                  <Share2 className="w-4 h-4" />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                    Share
                  </span>
                </Button>

                <Button
                  onClick={handleRemix}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#1F2937',
                  }}
                >
                  <Shuffle className="w-4 h-4" />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem' }}>
                    Remix
                  </span>
                </Button>
              </div>

              {/* Voice Line */}
              <motion.div
                className="p-4 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p
                  className="text-center mb-2"
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontSize: '1.25rem',
                    color: '#FFFFFF',
                    fontStyle: 'italic',
                  }}
                >
                  "{selectedLoopData.quote}"
                </p>
                <motion.p
                  className="text-center"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.875rem',
                    color: 'rgba(255, 255, 255, 0.7)',
                  }}
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {selectedLoopData.voiceLine}
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      {showShareModal && selectedLoopData && (
        <ShareModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          loopData={selectedLoopData}
        />
      )}

      {/* Remix Modal */}
      <AnimatePresence>
        {showRemixModal && selectedLoopData && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-6"
            style={{
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRemixModal(false)}
          >
            <motion.div
              className="relative w-full max-w-lg p-8 rounded-3xl"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(40px)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
              }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                className="text-center mb-6"
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: '2rem',
                  background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Remix Echo
              </h3>
              
              <p
                className="text-center mb-6"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  color: '#6B7280',
                }}
              >
                Combine "{selectedLoopData.quote}" with another loop to create something new
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {mockLoops.filter(l => l.id !== selectedLoopData.id).slice(0, 3).map(loop => (
                  <motion.button
                    key={loop.id}
                    className="relative rounded-xl overflow-hidden"
                    style={{ aspectRatio: '1/1' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ImageWithFallback
                      src={loop.thumbnail}
                      alt={loop.quote}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      <Shuffle className="w-6 h-6 text-white" />
                    </div>
                  </motion.button>
                ))}
              </div>

              <Button
                onClick={() => setShowRemixModal(false)}
                className="w-full py-4 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                  fontFamily: "'Inter', sans-serif",
                  color: '#1F2937',
                }}
              >
                Create Remix
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      <motion.div
        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <button
          onClick={onBack}
          className="px-8 py-3 rounded-full"
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            color: '#1F2937',
          }}
        >
          ← Back to Start
        </button>
      </motion.div>
    </div>
  );
}
