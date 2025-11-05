import { motion } from 'motion/react';
import { Clock, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TimelineItem {
  id: number;
  timestamp: string;
  date: string;
  thumbnail: string;
  quote: string;
  style: string;
  action: string;
}

const mockTimeline: TimelineItem[] = [
  {
    id: 1,
    timestamp: '2:30 PM',
    date: 'Today',
    thumbnail: 'https://images.unsplash.com/photo-1760346738721-235e811f573d?w=400',
    quote: 'Where in art are we?',
    style: 'Iridescent',
    action: 'Created',
  },
  {
    id: 2,
    timestamp: '11:45 AM',
    date: 'Today',
    thumbnail: 'https://images.unsplash.com/photo-1698614083129-15e976a503fe?w=400',
    quote: 'Memories flicker like static',
    style: 'VHS Noir',
    action: 'Remixed',
  },
  {
    id: 3,
    timestamp: '9:15 AM',
    date: 'Today',
    thumbnail: 'https://images.unsplash.com/photo-1599422281620-143e425acfd9?w=400',
    quote: 'Late night conversations',
    style: 'Anime Diner',
    action: 'Created',
  },
  {
    id: 4,
    timestamp: '6:20 PM',
    date: 'Yesterday',
    thumbnail: 'https://images.unsplash.com/photo-1500185497267-d635f9c5e90f?w=400',
    quote: 'Frontier of the unknown',
    style: 'Space Western',
    action: 'Created',
  },
  {
    id: 5,
    timestamp: '3:10 PM',
    date: 'Yesterday',
    thumbnail: 'https://images.unsplash.com/photo-1699568542306-ca1ed61891e5?w=400',
    quote: 'Colors bloom in silence',
    style: 'Iridescent',
    action: 'Remixed',
  },
];

export default function TimelineView() {
  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="w-6 h-6" style={{ color: '#6B7280' }} />
        <h2
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '1.5rem',
            background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Your Timeline
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div
          className="absolute left-6 top-0 bottom-0 w-0.5"
          style={{
            background: 'linear-gradient(180deg, #AEE4FF 0%, #F6C8FF 100%)',
            opacity: 0.3,
          }}
        />

        {/* Timeline Items */}
        <div className="space-y-6">
          {mockTimeline.map((item, index) => {
            const showDateLabel = index === 0 || item.date !== mockTimeline[index - 1].date;
            
            return (
              <div key={item.id}>
                {/* Date Label */}
                {showDateLabel && (
                  <motion.div
                    className="flex items-center gap-3 mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
                      }}
                    >
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <p
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: '0.875rem',
                        color: '#6B7280',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {item.date.toUpperCase()}
                    </p>
                  </motion.div>
                )}

                {/* Timeline Item */}
                <motion.div
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                >
                  {/* Time Dot */}
                  <motion.div
                    className="absolute left-4 top-4 w-5 h-5 rounded-full border-4"
                    style={{
                      background: '#FFFFFF',
                      borderColor: item.action === 'Created' ? '#AEE4FF' : '#F6C8FF',
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 0px rgba(174, 228, 255, 0.5)',
                        '0 0 15px rgba(174, 228, 255, 0.8)',
                        '0 0 0px rgba(174, 228, 255, 0.5)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                  />

                  {/* Content Card */}
                  <motion.div
                    className="rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      background: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(30px)',
                      border: '1px solid rgba(255, 255, 255, 0.6)',
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex gap-4 p-4">
                      {/* Thumbnail */}
                      <div 
                        className="relative rounded-xl overflow-hidden flex-shrink-0"
                        style={{ width: '100px', height: '100px' }}
                      >
                        <ImageWithFallback
                          src={item.thumbnail}
                          alt={item.quote}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-3 h-3" style={{ color: '#9CA3AF' }} />
                            <span
                              style={{
                                fontFamily: "'IBM Plex Mono', monospace",
                                fontSize: '0.75rem',
                                color: '#9CA3AF',
                              }}
                            >
                              {item.timestamp}
                            </span>
                            <span
                              className="px-2 py-0.5 rounded"
                              style={{
                                background: item.action === 'Created' 
                                  ? 'rgba(174, 228, 255, 0.2)' 
                                  : 'rgba(246, 200, 255, 0.2)',
                                fontFamily: "'IBM Plex Mono', monospace",
                                fontSize: '0.625rem',
                                color: '#6B7280',
                                letterSpacing: '0.05em',
                              }}
                            >
                              {item.action.toUpperCase()}
                            </span>
                          </div>
                          <p
                            style={{
                              fontFamily: "'Bodoni Moda', serif",
                              fontSize: '0.875rem',
                              color: '#1F2937',
                              fontStyle: 'italic',
                              marginBottom: '0.25rem',
                            }}
                          >
                            "{item.quote}"
                          </p>
                        </div>
                        <p
                          style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            fontSize: '0.625rem',
                            color: '#9CA3AF',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {item.style.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
