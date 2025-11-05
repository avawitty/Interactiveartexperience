import { motion } from 'motion/react';
import { Button } from './ui/button';

interface StartPageProps {
  onBegin: () => void;
}

export default function StartPage({ onBegin }: StartPageProps) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />
      
      {/* Animated Iridescent Shimmer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(174, 228, 255, 0.3) 0%, rgba(246, 200, 255, 0.3) 50%, rgba(255, 255, 255, 0) 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Glass Panel Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-12">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Glowing Title */}
          <motion.div
            className="relative mb-4"
            animate={{
              filter: [
                'drop-shadow(0 0 20px rgba(174, 228, 255, 0.6))',
                'drop-shadow(0 0 40px rgba(246, 200, 255, 0.8))',
                'drop-shadow(0 0 20px rgba(174, 228, 255, 0.6))',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <h1 
              className="text-center tracking-tight"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: 'clamp(3rem, 10vw, 6rem)',
                background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 50%, #FFFFFF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              OmniLoop · Echo Mode
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-center mb-12 tracking-wide"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
              color: '#6B7280',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            "Where in art are we?"
          </motion.p>

          {/* Begin Button */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <Button
              onClick={onBegin}
              className="relative group px-12 py-6 rounded-full overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.125rem',
                color: '#1F2937',
                transition: 'all 0.3s ease',
              }}
            >
              <motion.span
                className="relative z-10"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Begin
              </motion.span>
              
              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(174, 228, 255, 0.4) 0%, rgba(246, 200, 255, 0.4) 100%)',
                  opacity: 0,
                }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            background: `radial-gradient(circle, ${i % 2 === 0 ? 'rgba(174, 228, 255, 0.15)' : 'rgba(246, 200, 255, 0.15)'} 0%, transparent 70%)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, Math.random() * 100 - 50],
            x: [0, Math.random() * 100 - 50],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
