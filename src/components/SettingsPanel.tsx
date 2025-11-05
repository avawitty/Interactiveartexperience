import { motion, AnimatePresence } from 'motion/react';
import { X, Volume2, Zap, Eye } from 'lucide-react';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: {
    volume: number;
    autoPlay: boolean;
    effects: boolean;
    filmGrain: boolean;
  };
  onSettingsChange: (settings: any) => void;
}

export default function SettingsPanel({ isOpen, onClose, settings, onSettingsChange }: SettingsPanelProps) {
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
            className="relative w-full max-w-md"
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '2rem',
            }}
            initial={{ scale: 0.9, x: 300 }}
            animate={{ scale: 1, x: 0 }}
            exit={{ scale: 0.9, x: 300 }}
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
                Settings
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
            <div className="px-6 pb-6 space-y-6">
              {/* Volume Control */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Volume2 className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      color: '#1F2937',
                    }}
                  >
                    Volume
                  </span>
                </div>
                <Slider
                  value={[settings.volume]}
                  onValueChange={(value) => onSettingsChange({ ...settings, volume: value[0] })}
                  min={0}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              {/* Auto-play Toggle */}
              <div
                className="flex items-center justify-between p-4 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: '#1F2937',
                      }}
                    >
                      Auto-play
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.75rem',
                        color: '#9CA3AF',
                      }}
                    >
                      Play loops automatically
                    </p>
                  </div>
                </div>
                <Switch
                  checked={settings.autoPlay}
                  onCheckedChange={(checked) => onSettingsChange({ ...settings, autoPlay: checked })}
                />
              </div>

              {/* Visual Effects Toggle */}
              <div
                className="flex items-center justify-between p-4 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5" style={{ color: '#6B7280' }} />
                  <div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: '#1F2937',
                      }}
                    >
                      Visual Effects
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.75rem',
                        color: '#9CA3AF',
                      }}
                    >
                      Animations & transitions
                    </p>
                  </div>
                </div>
                <Switch
                  checked={settings.effects}
                  onCheckedChange={(checked) => onSettingsChange({ ...settings, effects: checked })}
                />
              </div>

              {/* Film Grain Toggle */}
              <div
                className="flex items-center justify-between p-4 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-5 h-5 rounded"
                    style={{
                      background: 'repeating-linear-gradient(0deg, #6B7280, #6B7280 1px, transparent 1px, transparent 2px)',
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: '#1F2937',
                      }}
                    >
                      Film Grain
                    </p>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.75rem',
                        color: '#9CA3AF',
                      }}
                    >
                      Analog texture overlay
                    </p>
                  </div>
                </div>
                <Switch
                  checked={settings.filmGrain}
                  onCheckedChange={(checked) => onSettingsChange({ ...settings, filmGrain: checked })}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
