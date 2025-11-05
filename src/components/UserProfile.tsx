import { motion, AnimatePresence } from 'motion/react';
import { X, User, Heart, Clock, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import TimelineView from './TimelineView';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
}

const mockUserData = {
  name: 'Echo Artist',
  username: '@echoartist',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Echo',
  stats: {
    loops: 24,
    favorites: 12,
    followers: 156
  }
};

const mockCreatedLoops = [
  { id: 1, thumbnail: 'https://images.unsplash.com/photo-1760346738721-235e811f573d?w=400', quote: 'Where in art are we?', style: 'Iridescent' },
  { id: 2, thumbnail: 'https://images.unsplash.com/photo-1698614083129-15e976a503fe?w=400', quote: 'Memories flicker', style: 'VHS Noir' },
  { id: 3, thumbnail: 'https://images.unsplash.com/photo-1599422281620-143e425acfd9?w=400', quote: 'Late night conversations', style: 'Anime Diner' },
];

const mockFavorites = [
  { id: 4, thumbnail: 'https://images.unsplash.com/photo-1500185497267-d635f9c5e90f?w=400', quote: 'Frontier of the unknown', style: 'Space Western' },
  { id: 5, thumbnail: 'https://images.unsplash.com/photo-1699568542306-ca1ed61891e5?w=400', quote: 'Colors bloom', style: 'Iridescent' },
];

export default function UserProfile({ isOpen, onClose, onOpenSettings }: UserProfileProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(20px)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '2rem',
            }}
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(40px)',
              }}
            >
              <h3
                style={{
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: '1.5rem',
                  background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Profile
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={onOpenSettings}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Settings className="w-4 h-4" style={{ color: '#1F2937' }} />
                </button>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <X className="w-4 h-4" style={{ color: '#1F2937' }} />
                </button>
              </div>
            </div>

            {/* Profile Info */}
            <div className="px-6 pb-6">
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                    padding: '3px',
                    borderRadius: '50%',
                  }}
                >
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={mockUserData.avatar} />
                    <AvatarFallback>
                      <User className="w-10 h-10" />
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                
                <div>
                  <h4
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontSize: '1.5rem',
                      color: '#1F2937',
                    }}
                  >
                    {mockUserData.name}
                  </h4>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '0.875rem',
                      color: '#6B7280',
                    }}
                  >
                    {mockUserData.username}
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Loops', value: mockUserData.stats.loops },
                  { label: 'Favorites', value: mockUserData.stats.favorites },
                  { label: 'Followers', value: mockUserData.stats.followers },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="p-4 rounded-2xl text-center"
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p
                      style={{
                        fontFamily: "'Bodoni Moda', serif",
                        fontSize: '1.5rem',
                        color: '#1F2937',
                      }}
                    >
                      {stat.value}
                    </p>
                    <p
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '0.75rem',
                        color: '#6B7280',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {stat.label.toUpperCase()}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tabs */}
              <Tabs defaultValue="created" className="w-full">
                <TabsList className="w-full grid grid-cols-3 mb-6">
                  <TabsTrigger value="created" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Created
                  </TabsTrigger>
                  <TabsTrigger value="favorites" className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Favorites
                  </TabsTrigger>
                  <TabsTrigger value="timeline" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Timeline
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="created">
                  <div className="grid grid-cols-3 gap-3">
                    {mockCreatedLoops.map((loop, index) => (
                      <motion.div
                        key={loop.id}
                        className="relative group cursor-pointer rounded-xl overflow-hidden"
                        style={{
                          aspectRatio: '1/1',
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <ImageWithFallback
                          src={loop.thumbnail}
                          alt={loop.quote}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                          style={{
                            background: 'linear-gradient(135deg, rgba(174, 228, 255, 0.9) 0%, rgba(246, 200, 255, 0.9) 100%)',
                          }}
                        >
                          <p
                            className="text-center px-2"
                            style={{
                              fontFamily: "'Bodoni Moda', serif",
                              fontSize: '0.75rem',
                              color: '#FFFFFF',
                            }}
                          >
                            "{loop.quote}"
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="favorites">
                  <div className="grid grid-cols-3 gap-3">
                    {mockFavorites.map((loop, index) => (
                      <motion.div
                        key={loop.id}
                        className="relative group cursor-pointer rounded-xl overflow-hidden"
                        style={{
                          aspectRatio: '1/1',
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <ImageWithFallback
                          src={loop.thumbnail}
                          alt={loop.quote}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                          style={{
                            background: 'linear-gradient(135deg, rgba(174, 228, 255, 0.9) 0%, rgba(246, 200, 255, 0.9) 100%)',
                          }}
                        >
                          <p
                            className="text-center px-2"
                            style={{
                              fontFamily: "'Bodoni Moda', serif",
                              fontSize: '0.75rem',
                              color: '#FFFFFF',
                            }}
                          >
                            "{loop.quote}"
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="timeline">
                  <TimelineView />
                </TabsContent>
              </Tabs>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
