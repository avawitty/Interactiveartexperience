import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface AdvancedWaveformProps {
  isPlaying?: boolean;
  style?: string;
}

export default function AdvancedWaveform({ isPlaying = true, style = 'Iridescent' }: AdvancedWaveformProps) {
  const [frequencies, setFrequencies] = useState<number[]>([]);
  const barCount = 60;

  useEffect(() => {
    // Simulate frequency data
    const generateFrequencies = () => {
      const newFreqs = Array.from({ length: barCount }, (_, i) => {
        const time = Date.now() / 1000;
        const base = Math.sin(i / 5 + time) * 30 + 35;
        const variation = Math.sin(i / 3 + time * 2) * 20;
        return Math.max(10, base + variation);
      });
      setFrequencies(newFreqs);
    };

    if (isPlaying) {
      generateFrequencies();
      const interval = setInterval(generateFrequencies, 50);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const getGradient = (style: string) => {
    switch (style) {
      case 'VHS Noir':
        return 'linear-gradient(180deg, #6B7280 0%, #1F2937 100%)';
      case 'Anime Diner':
        return 'linear-gradient(180deg, #FF6B9D 0%, #FFC371 100%)';
      case 'Space Western':
        return 'linear-gradient(180deg, #9B8B7E 0%, #4A5568 100%)';
      default:
        return 'linear-gradient(180deg, #AEE4FF 0%, #F6C8FF 100%)';
    }
  };

  return (
    <div className="relative w-full px-8">
      {/* Main Waveform */}
      <div className="flex items-center justify-center gap-1 h-32 mb-4">
        {frequencies.map((height, i) => (
          <motion.div
            key={i}
            className="w-1.5 rounded-full relative"
            style={{
              background: getGradient(style),
              height: `${height}%`,
              filter: 'drop-shadow(0 0 4px rgba(174, 228, 255, 0.5))',
            }}
            animate={isPlaying ? {
              scaleY: [1, 1.2, 1],
              opacity: [0.6, 1, 0.6],
            } : {}}
            transition={{
              duration: 0.3,
              repeat: isPlaying ? Infinity : 0,
              delay: i * 0.01,
              ease: "easeInOut"
            }}
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: getGradient(style),
                filter: 'blur(4px)',
                opacity: 0.5,
              }}
              animate={isPlaying ? {
                opacity: [0.3, 0.7, 0.3],
              } : {}}
              transition={{
                duration: 0.5,
                repeat: isPlaying ? Infinity : 0,
                delay: i * 0.01,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Frequency Spectrum (Lower bars) */}
      <div className="flex items-end justify-center gap-0.5 h-12">
        {Array.from({ length: 40 }).map((_, i) => {
          const height = frequencies[Math.floor(i * (barCount / 40))] || 20;
          
          return (
            <motion.div
              key={i}
              className="flex-1 rounded-t"
              style={{
                background: getGradient(style),
                height: `${height * 0.4}%`,
                opacity: 0.6,
              }}
              animate={isPlaying ? {
                height: `${height * 0.4}%`,
              } : {}}
              transition={{
                duration: 0.05,
                ease: "linear"
              }}
            />
          );
        })}
      </div>

      {/* Playback Progress Line */}
      <motion.div
        className="mt-3 h-0.5 rounded-full relative overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.2)',
        }}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: getGradient(style),
          }}
          animate={isPlaying ? {
            width: ['0%', '100%'],
          } : {}}
          transition={{
            duration: 30,
            repeat: isPlaying ? Infinity : 0,
            ease: "linear"
          }}
        />
      </motion.div>
    </div>
  );
}
