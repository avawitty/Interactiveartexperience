import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const loadingMessages = [
  "Curating your world …",
  "Painting your mood in motion …",
  "Tuning your voice …",
];

export default function LoadingPage() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />

      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(174, 228, 255, 0.4) 0%, rgba(246, 200, 255, 0.4) 50%, rgba(255, 255, 255, 0) 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Central Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8">
        {/* Swirling Glass Cube */}
        <motion.div
          className="relative mb-12"
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div
            className="w-32 h-32 md:w-48 md:h-48 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(174, 228, 255, 0.3) 0%, rgba(246, 200, 255, 0.3) 100%)',
              backdropFilter: 'blur(40px)',
              border: '2px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 20px 60px rgba(174, 228, 255, 0.4), inset 0 0 40px rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Inner Pixelating Effect */}
            <div className="w-full h-full grid grid-cols-4 grid-rows-4 gap-1 p-4">
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={i}
                  className="rounded-sm"
                  style={{
                    background: i % 2 === 0 
                      ? 'rgba(174, 228, 255, 0.5)' 
                      : 'rgba(246, 200, 255, 0.5)',
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Loading Messages */}
        <div className="h-20 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMessageIndex}
              className="text-center tracking-wide"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                color: '#6B7280',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {loadingMessages[currentMessageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Orbiting Particles */}
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 150;
          
          return (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: i % 2 === 0 
                  ? 'linear-gradient(135deg, #AEE4FF, #F6C8FF)' 
                  : 'linear-gradient(135deg, #F6C8FF, #AEE4FF)',
                boxShadow: '0 0 10px rgba(174, 228, 255, 0.6)',
              }}
              animate={{
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                x: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                },
                y: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.1,
                },
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.1,
                },
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
