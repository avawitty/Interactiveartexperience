import { useState } from 'react';
import { motion } from 'motion/react';
import { generateLoop } from '../services/omniloopApi';

interface ThoughtInputPageProps {
  onGenerate: (thought: string, style: string, imageUrl: string, voiceUrl: string) => void;
}

const styles = [
  { name: 'Iridescent', emoji: '✨' },
  { name: 'VHS Noir', emoji: '🎬' },
  { name: 'Anime Diner', emoji: '🍜' },
  { name: 'Impressionist', emoji: '🎨' },
  { name: 'Space Western', emoji: '🤠' },
];

export default function ThoughtInputPage({ onGenerate }: ThoughtInputPageProps) {
  const [thought, setThought] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Iridescent');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const handleGenerate = async () => {
    if (!thought.trim()) return;

    setLoading(true);
    setProgress('Starting generation...');

    try {
      setProgress('Creating your echo...');
      const result = await generateLoop(thought, selectedStyle, setProgress);
      onGenerate(thought, selectedStyle, result.imageUrl, result.audioUrl);
    } catch (error) {
      setProgress('Error: ' + (error instanceof Error ? error.message : 'Failed to generate'));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold mb-2">Share Your Thought</h1>
          <p className="text-gray-600">Type what's on your mind and pick a vibe</p>
        </motion.div>

        <motion.div
          className="rounded-3xl p-8 backdrop-blur-2xl"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Your thought</label>
            <textarea
              value={thought}
              onChange={(e) => setThought(e.target.value)}
              placeholder="Share what's on your mind..."
              className="w-full h-24 px-4 py-3 rounded-xl bg-white/80 border border-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/95 resize-none"
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-2">{thought.length} characters</p>
          </motion.div>

          <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Choose a vibe</label>
            <div className="grid grid-cols-2 gap-3">
              {styles.map((style) => (
                <motion.button
                  key={style.name}
                  onClick={() => setSelectedStyle(style.name)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedStyle === style.name
                      ? 'border-indigo-500 bg-indigo-50/60 shadow-lg'
                      : 'border-white/30 bg-white/20 hover:bg-white/30'
                  }`}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.05 }}
                  whileTap={{ scale: loading ? 1 : 0.95 }}
                >
                  <div className="text-2xl mb-2">{style.emoji}</div>
                  <div className="font-semibold text-sm">{style.name}</div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {progress && (
            <motion.div
              className="mb-6 p-3 rounded-lg text-center text-sm"
              style={{
                background: 'rgba(99, 102, 241, 0.1)',
                color: '#4F46E5',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {progress}
            </motion.div>
          )}

          <motion.button
            onClick={handleGenerate}
            disabled={!thought.trim() || loading}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-lg shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? 'Generating... (2-3 min)' : 'Generate Loop'}
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
