import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Play, Share2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import AdvancedWaveform from './AdvancedWaveform';
import ShareModal from './ShareModal';
import { useState } from 'react';

interface EchoPreviewPageProps {
  thought: string;
  style: string;
  onRemixStyle: () => void;
  onAddVoice: () => void;
}

export default function EchoPreviewPage({ thought, style, onRemixStyle, onAddVoice }: EchoPreviewPageProps) {
  const [showShareModal, setShowShareModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F8FF 100%)',
        }}
      />

      {/* Container */}
      <motion.div
        className="relative z-10 w-full max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Video Preview */}
        <motion.div
          className="relative mb-8 rounded-3xl overflow-hidden group cursor-pointer"
          style={{
            aspectRatio: '16/9',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Mock Video Still - Using placeholder */}
          <div className="w-full h-full relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1760346738721-235e811f573d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGlyaWRlc2NlbnQlMjB3YXZlc3xlbnwxfHx8fDE3NjIzNDgyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Echo preview"
              className="w-full h-full object-cover"
            />
            
            {/* Overlay Gradient */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(174, 228, 255, 0.3) 0%, rgba(246, 200, 255, 0.3) 100%)',
              }}
            />

            {/* Play Button */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(20px)',
                  border: '2px solid rgba(255, 255, 255, 0.6)',
                }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(174, 228, 255, 0.6)',
                    '0 0 40px rgba(246, 200, 255, 0.8)',
                    '0 0 20px rgba(174, 228, 255, 0.6)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Play className="w-10 h-10 md:w-12 md:h-12 text-white fill-white ml-1" />
              </motion.div>
            </motion.div>

            {/* Style Badge */}
            <div
              className="absolute top-4 right-4 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.75rem',
                color: '#1F2937',
                letterSpacing: '0.05em',
              }}
            >
              {style.toUpperCase()}
            </div>
          </div>
        </motion.div>

        {/* Advanced Waveform */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <AdvancedWaveform isPlaying={isPlaying} style={style} />
        </motion.div>

        {/* Quote */}
        <motion.p
          className="text-center mb-12 px-8"
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: 'clamp(1.25rem, 4vw, 1.75rem)',
            color: '#4B5563',
            fontStyle: 'italic',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          "{thought}"
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            onClick={onRemixStyle}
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
            Remix Style
          </Button>

          <Button
            onClick={() => setShowShareModal(true)}
            className="px-8 py-5 rounded-full min-w-48 flex items-center justify-center gap-2"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#1F2937',
            }}
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>

          <Button
            onClick={onAddVoice}
            className="px-8 py-5 rounded-full min-w-48"
            style={{
              background: 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1rem',
              color: '#1F2937',
            }}
          >
            Add Voice
          </Button>
        </motion.div>
      </motion.div>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        loopData={{ quote: thought, style }}
      />
    </div>
  );
}
