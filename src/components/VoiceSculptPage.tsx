import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Mic } from 'lucide-react';
import { useState } from 'react';

interface VoiceSculptPageProps {
  voiceSettings: {
    texture: number;
    distance: number;
    tone: number;
    presence: number;
  };
  setVoiceSettings: (settings: any) => void;
  onAttachToScene: () => void;
}

const sliderLabels = [
  { key: 'texture', label: 'Texture', color: '#AEE4FF' },
  { key: 'distance', label: 'Distance', color: '#C9A5F8' },
  { key: 'tone', label: 'Tone', color: '#F6C8FF' },
  { key: 'presence', label: 'Presence', color: '#FFD1DC' },
];

export default function VoiceSculptPage({ voiceSettings, setVoiceSettings, onAttachToScene }: VoiceSculptPageProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);

  const handleSliderChange = (key: string, value: number[]) => {
    setVoiceSettings({
      ...voiceSettings,
      [key]: value[0],
    });
  };

  const handleRecordToggle = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setHasRecorded(true);
      }, 2000);
    }
  };

  // Calculate average for shimmer intensity
  const avgValue = Object.values(voiceSettings).reduce((a, b) => a + b, 0) / 4;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />

      {/* Reactive Shimmer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(174, 228, 255, 0.3) 0%, rgba(246, 200, 255, 0.3) 50%, rgba(255, 255, 255, 0) 70%)',
        }}
        animate={{
          scale: [1, 1 + avgValue / 100, 1],
          opacity: [0.3, 0.3 + avgValue / 200, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Container */}
      <motion.div
        className="relative z-10 w-full max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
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
          Sculpt Your Voice
        </motion.h2>

        {/* Central Mic */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={handleRecordToggle}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              background: isRecording 
                ? 'linear-gradient(135deg, #FF6B9D 0%, #FFC371 100%)'
                : 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
              border: '3px solid rgba(255, 255, 255, 0.8)',
              boxShadow: '0 10px 40px rgba(174, 228, 255, 0.5)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={isRecording ? {
              boxShadow: [
                '0 10px 40px rgba(255, 107, 157, 0.5)',
                '0 10px 60px rgba(255, 195, 113, 0.8)',
                '0 10px 40px rgba(255, 107, 157, 0.5)',
              ],
            } : {}}
            transition={{
              boxShadow: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <Mic className="w-16 h-16 md:w-20 md:h-20 text-white" />

            {/* Recording Ripple */}
            {isRecording && (
              <>
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-full border-2 border-white"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </>
            )}
          </motion.button>
        </motion.div>

        <motion.p
          className="text-center mb-12"
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.875rem',
            color: '#6B7280',
            letterSpacing: '0.05em',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {isRecording ? 'RECORDING...' : hasRecorded ? 'RECORDED ✓' : 'TAP TO RECORD'}
        </motion.p>

        {/* Circular Sliders */}
        <motion.div
          className="grid grid-cols-2 gap-8 md:gap-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {sliderLabels.map((slider, index) => (
            <div key={slider.key} className="flex flex-col items-center gap-4">
              {/* Circular Slider Visual */}
              <motion.div 
                className="relative w-28 h-28 md:w-32 md:h-32"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                {/* Background Circle */}
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="8"
                  />
                  {/* Progress Circle */}
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke={slider.color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '0 1000' }}
                    animate={{
                      strokeDasharray: `${(voiceSettings[slider.key as keyof typeof voiceSettings] / 100) * 283} 283`,
                    }}
                    transition={{ duration: 0.5 }}
                    style={{
                      filter: 'drop-shadow(0 0 8px ' + slider.color + ')',
                    }}
                  />
                </svg>
                
                {/* Center Value */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1.5rem',
                      color: '#1F2937',
                    }}
                  >
                    {voiceSettings[slider.key as keyof typeof voiceSettings]}
                  </span>
                </div>
              </motion.div>

              {/* Label */}
              <p
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.875rem',
                  color: '#6B7280',
                  letterSpacing: '0.05em',
                }}
              >
                {slider.label.toUpperCase()}
              </p>

              {/* Linear Slider */}
              <Slider
                value={[voiceSettings[slider.key as keyof typeof voiceSettings]]}
                onValueChange={(value) => handleSliderChange(slider.key, value)}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            className="px-8 py-5 rounded-full min-w-48"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#1F2937',
            }}
          >
            Preview Voice
          </Button>

          <Button
            onClick={onAttachToScene}
            disabled={!hasRecorded}
            className="px-8 py-5 rounded-full min-w-48"
            style={{
              background: hasRecorded 
                ? 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)' 
                : 'rgba(200, 200, 200, 0.3)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: hasRecorded ? '#1F2937' : '#9CA3AF',
              cursor: hasRecorded ? 'pointer' : 'not-allowed',
            }}
          >
            Attach to Scene
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
