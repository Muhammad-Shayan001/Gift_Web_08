import React, { useState, useRef } from 'react';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { GiftBox } from './components/GiftBox';
import { Cake } from './components/Cake';
import { motion, useScroll, useSpring } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';

export default function App() {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play failed", e));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <main className="relative bg-slate-950 min-h-screen selection:bg-neon-pink selection:text-white">
      {/* Background Music */}
      <audio 
        ref={audioRef} 
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
      />
      
      {/* Music Toggle */}
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass hover:scale-110 transition-transform text-white"
      >
        {isMuted ? <VolumeX /> : <Volume2 className="text-neon-blue animate-pulse" />}
      </button>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-neon-pink z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Memory Timeline */}
      <Timeline />

      {/* Gift Section */}
      <GiftBox />

      {/* Cake & Final Celebration */}
      <Cake />

      {/* Footer */}
      <footer className="py-10 text-center text-white/30 text-sm border-t border-white/5">
        <p>Made with ❤️ for the best friend in the world</p>
        <p className="mt-2">© 2026 Birthday Surprise</p>
      </footer>

      {/* Global Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>
    </main>
  );
}
