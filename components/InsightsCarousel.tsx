import { motion } from 'motion/react';
import { IndianRupee, Leaf, Settings2, Battery } from 'lucide-react';
import { useRef, useState } from 'react';

export function InsightsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const insights = [
    {
      icon: IndianRupee,
      text: 'You saved ₹72 using solar today.',
      color: '#4DFF88',
    },
    {
      icon: Leaf,
      text: 'Reduced 0.9 kg CO₂ this week.',
      color: '#1BBE6F',
    },
    {
      icon: Settings2,
      text: 'Firmware updated automatically.',
      color: '#FF914D',
    },
    {
      icon: Battery,
      text: 'Battery health: Excellent.',
      color: '#4DFF88',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="space-y-4"
    >
      <h3 className="text-white px-2">Quick Insights</h3>
      
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={!isDragging ? { scale: 1.05, y: -4 } : {}}
            className="flex-shrink-0 w-[280px] snap-start"
          >
            <div
              className="rounded-2xl p-5 backdrop-blur-md bg-white/10 shadow-lg border-2 transition-all"
              style={{
                borderColor: `${insight.color}40`,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{
                    backgroundColor: `${insight.color}20`,
                  }}
                >
                  <insight.icon
                    className="w-6 h-6"
                    style={{ color: insight.color }}
                  />
                </div>
                <p className="text-white flex-1 pt-1">
                  {insight.text}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator dots */}
      <div className="flex justify-center gap-2 pt-2">
        {insights.map((_, index) => (
          <div
            key={index}
            className="w-2 h-2 rounded-full bg-white/30"
          />
        ))}
      </div>
    </motion.div>
  );
}
