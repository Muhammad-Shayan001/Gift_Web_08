import React from 'react';
import { motion } from 'motion/react';

const memories = [
  {
    id: 1,
    title: "The Late Night Pizza Run",
    caption: "Remember when we got lost at 2 AM just for a slice? Best night ever!",
    image: "https://picsum.photos/seed/pizza/400/300",
    color: "border-neon-blue"
  },
  {
    id: 2,
    title: "Beach Day Vibes",
    caption: "Sun, sand, and your terrible singing. Wouldn't change a thing.",
    image: "https://picsum.photos/seed/beach/400/300",
    color: "border-neon-pink"
  },
  {
    id: 3,
    title: "That One Road Trip",
    caption: "300 miles, 5 playlists, and way too many snacks.",
    image: "https://picsum.photos/seed/roadtrip/400/300",
    color: "border-neon-yellow"
  },
  {
    id: 4,
    title: "Concert Madness",
    caption: "Losing our voices together in the front row. Pure magic!",
    image: "https://picsum.photos/seed/concert/400/300",
    color: "border-neon-purple"
  }
];

export const Timeline = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 neon-glow-pink">
        Our Favorite Moments 📸
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }}
            className={`glass rounded-3xl overflow-hidden border-2 ${memory.color} group cursor-pointer`}
          >
            <div className="h-64 overflow-hidden">
              <img 
                src={memory.image} 
                alt={memory.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-white">{memory.title}</h3>
              <p className="text-white/70 italic font-playful text-lg">{memory.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
