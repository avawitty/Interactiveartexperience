import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Sparkles, Tv, Utensils, Rocket } from 'lucide-react';

interface ThoughtInputPageProps {
  onGenerate: (thought: string, style: string) => void;
}

const styles = [
  { name: 'Iridescent', icon: Sparkles, gradient: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)' },
  { name: 'VHS Noir', icon: Tv, gradient: 'linear-gradient(135deg, #1F2937 0%, #6B7280 100%)' },
  { name: 'Anime Diner', icon: Utensils, gradient: 'linear-gradient(135deg, #FF6B9D 0%, #FFC371 100%)' },
  { name: 'Space Western', icon: Rocket, gradient: 'linear-gradient(135deg, #4A5568 0%, #9B8B7E 100%)' },
];

export default function ThoughtInputPage({ onGenerate }: ThoughtInputPageProps) {
  const [thought, setThought] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Iridescent');

  const handleGenerate = () => {
    if (thought.trim()) {
      onGenerate(thought, selectedStyle);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />

      {/* Glass Container */}
      <motion.div
        className="relative z-10 w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Title */}
        <motion.h2
          className="text-center mb-8"
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: 'clamp(2rem, 6vw, 3rem)',
            background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          What are you thinking?
        </motion.h2>

        {/* Text Input */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <textarea
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="Enter your thought..."
            className="w-full px-6 py-4 rounded-3xl resize-none"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.125rem',
              minHeight: '120px',
              outline: 'none',
              color: '#1F2937',
            }}
          />
        </motion.div>

        {/* Style Picker */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p 
            className="text-center mb-6"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.875rem',
              color: '#6B7280',
              letterSpacing: '0.05em',
            }}
          >
            CHOOSE YOUR STYLE
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {styles.map((style, index) => {
              const Icon = style.icon;
              const isSelected = selectedStyle === style.name;
              
              return (
                <motion.button
                  key={style.name}
                  onClick={() => setSelectedStyle(style.name)}
                  className="relative p-6 rounded-2xl flex flex-col items-center gap-3 transition-all"
                  style={{
                    background: isSelected ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(25px)',
                    border: isSelected ? '2px solid rgba(174, 228, 255, 0.8)' : '1px solid rgba(255, 255, 255, 0.4)',
                    boxShadow: isSelected ? '0 0 30px rgba(174, 228, 255, 0.5)' : 'none',
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Refraction Halo */}
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: style.gradient,
                        opacity: 0.15,
                      }}
                      animate={{
                        opacity: [0.15, 0.25, 0.15],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}

                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: style.gradient,
                    }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      color: '#1F2937',
                    }}
                  >
                    {style.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Generate Button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Button
            onClick={handleGenerate}
            disabled={!thought.trim()}
            className="px-12 py-6 rounded-full"
            style={{
              background: thought.trim() 
                ? 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)' 
                : 'rgba(200, 200, 200, 0.3)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.125rem',
              color: thought.trim() ? '#1F2937' : '#9CA3AF',
              cursor: thought.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            Generate Scene
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
