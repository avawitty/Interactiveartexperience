import { useState } from 'react';
import { motion } from 'motion/react';

interface EchoPreviewPageProps {
  thought: string;
  style: string;
  onRemixStyle: () => void;
  onAddVoice: () => void;
  generatedImage?: string;
  generatedVoice?: string;
}

export default function EchoPreviewPage({
  thought,
  style,
  onRemixStyle,
  onAddVoice,
  generatedImage,
  generatedVoice,
}: EchoPreviewPageProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Echo</h1>
          <p className="text-gray-600">{style}</p>
        </motion.div>

        <motion.div
          className="rounded-3xl overflow-hidden mb-8 aspect-video bg-gradient-to-br from-gray-200 to-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {generatedImage ? (
            <img
              src={generatedImage}
              alt="Generated echo"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">✨</div>
                <p className="text-gray-600">Your visual echo</p>
              </div>
            </div>
          )}
        </motion.div>

        {generatedVoice && (
          <motion.div
            className="mb-8 p-6 rounded-2xl backdrop-blur-2xl"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm font-semibold mb-3">Your voice echo</p>
            <audio
              src={generatedVoice}
              controls
              className="w-full"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          </motion.div>
        )}

        <motion.div
          className="mb-8 p-6 rounded-2xl backdrop-blur-2xl"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-gray-800 italic text-lg">"{thought}"</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            onClick={onRemixStyle}
            className="py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Remix Style
          </motion.button>

          <motion.button
            onClick={onAddVoice}
            className="py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sculpt Voice
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
