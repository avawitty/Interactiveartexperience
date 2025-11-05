import { motion, AnimatePresence } from 'motion/react';
import { X, Link2, Twitter, Facebook, Download, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  loopData: {
    quote: string;
    style: string;
  };
}

export default function ShareModal({ isOpen, onClose, loopData }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { icon: Twitter, label: 'Twitter', color: '#1DA1F2' },
    { icon: Facebook, label: 'Facebook', color: '#4267B2' },
    { icon: Download, label: 'Download', color: '#6B7280' },
  ];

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
            className="relative w-full max-w-lg"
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
            <div className="flex items-center justify-between p-6 pb-4">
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
                Share Your Echo
              </h3>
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

            {/* Content */}
            <div className="px-6 pb-6">
              {/* Quote Preview */}
              <div
                className="mb-6 p-4 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <p
                  className="mb-2"
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontSize: '1rem',
                    color: '#1F2937',
                    fontStyle: 'italic',
                  }}
                >
                  "{loopData.quote}"
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.75rem',
                    color: '#6B7280',
                    letterSpacing: '0.05em',
                  }}
                >
                  {loopData.style.toUpperCase()}
                </p>
              </div>

              {/* Copy Link */}
              <div className="mb-6">
                <button
                  onClick={handleCopyLink}
                  className="w-full p-4 rounded-2xl flex items-center justify-between transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.15)',
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    {copied ? (
                      <Check className="w-5 h-5" style={{ color: '#10B981' }} />
                    ) : (
                      <Link2 className="w-5 h-5" style={{ color: '#6B7280' }} />
                    )}
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: '#1F2937',
                      }}
                    >
                      {copied ? 'Link copied!' : 'Copy link'}
                    </span>
                  </div>
                  <Copy className="w-4 h-4" style={{ color: '#9CA3AF' }} />
                </button>
              </div>

              {/* Share Options */}
              <div className="grid grid-cols-3 gap-4">
                {shareOptions.map((option, index) => {
                  const Icon = option.icon;
                  
                  return (
                    <motion.button
                      key={option.label}
                      className="p-4 rounded-2xl flex flex-col items-center gap-2"
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          background: option.color,
                        }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.75rem',
                          color: '#1F2937',
                        }}
                      >
                        {option.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Chromatic aberration effect on hover */}
            <motion.div
              className="absolute inset-0 rounded-[2rem] pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 0, 0, 0.1) 0%, rgba(0, 255, 255, 0.1) 100%)',
                opacity: 0,
                mixBlendMode: 'screen',
              }}
              whileHover={{ opacity: 0.3 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
