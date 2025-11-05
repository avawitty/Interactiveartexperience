import { motion } from 'motion/react';

interface ProgressDotsProps {
  currentPage: string;
  pages: string[];
}

const pageLabels: Record<string, string> = {
  start: 'Start',
  input: 'Input',
  loading: 'Generate',
  preview: 'Preview',
  voice: 'Voice',
  feed: 'Gallery'
};

export default function ProgressDots({ currentPage, pages }: ProgressDotsProps) {
  return (
    <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-40">
      <div 
        className="flex items-center gap-3 px-6 py-3 rounded-full"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        {pages.map((page, index) => {
          const isActive = currentPage === page;
          const isPast = pages.indexOf(currentPage) > index;
          
          return (
            <div key={page} className="flex items-center gap-3">
              <div className="relative group">
                <motion.div
                  className="w-2.5 h-2.5 rounded-full cursor-pointer"
                  style={{
                    background: isActive 
                      ? 'linear-gradient(135deg, #AEE4FF 0%, #F6C8FF 100%)'
                      : isPast
                      ? 'rgba(174, 228, 255, 0.5)'
                      : 'rgba(255, 255, 255, 0.3)',
                  }}
                  animate={isActive ? {
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      '0 0 10px rgba(174, 228, 255, 0.5)',
                      '0 0 20px rgba(246, 200, 255, 0.8)',
                      '0 0 10px rgba(174, 228, 255, 0.5)',
                    ],
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{ scale: 1.3 }}
                />
                
                {/* Tooltip */}
                <motion.div
                  className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1 rounded-lg"
                  style={{
                    background: 'rgba(0, 0, 0, 0.8)',
                    backdropFilter: 'blur(10px)',
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.75rem',
                    color: '#FFFFFF',
                    pointerEvents: 'none',
                  }}
                >
                  {pageLabels[page]}
                </motion.div>
              </div>
              
              {index < pages.length - 1 && (
                <div 
                  className="w-8 h-0.5"
                  style={{
                    background: isPast 
                      ? 'rgba(174, 228, 255, 0.5)' 
                      : 'rgba(255, 255, 255, 0.2)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
