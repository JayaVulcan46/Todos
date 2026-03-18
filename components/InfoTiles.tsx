import { motion } from 'motion/react';
import { Zap, Clock, Thermometer, Heart } from 'lucide-react';

interface InfoTilesProps {
  isCharging: boolean;
  batteryLevel: number;
}

export function InfoTiles({ isCharging, batteryLevel }: InfoTilesProps) {
  const backupHours = Math.floor((batteryLevel / 100) * 8);
  const backupMinutes = Math.floor(((batteryLevel / 100) * 8 - backupHours) * 60);

  const tiles = [
    {
      icon: Zap,
      label: 'Power Flow',
      value: isCharging ? 'Solar → VizVolt → Home' : 'Grid → VizVolt → Home',
      description: 'Active flow',
      hasAnimation: true,
    },
    {
      icon: Clock,
      label: 'Backup Time',
      value: `${backupHours}h ${backupMinutes}m`,
      description: 'Estimated at current load',
      hasAnimation: false,
    },
    {
      icon: Thermometer,
      label: 'Temperature',
      value: '36°C',
      description: 'Perfectly safe zone',
      hasAnimation: false,
    },
    {
      icon: Heart,
      label: 'Battery Health',
      value: 'Excellent',
      description: 'Running smooth',
      hasAnimation: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {tiles.map((tile, index) => (
        <motion.div
          key={tile.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="relative rounded-3xl p-5 backdrop-blur-md bg-white/10 shadow-lg hover:shadow-[#4DFF88]/20 hover:shadow-xl transition-all overflow-hidden group"
        >
          {/* Hover glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4DFF88]/0 to-[#4DFF88]/0 group-hover:from-[#4DFF88]/10 group-hover:to-[#4DFF88]/5 transition-all duration-300 rounded-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-white/10">
                <tile.icon className="w-5 h-5 text-[#4DFF88]" />
              </div>
              <span className="text-[#A8FFD4]">{tile.label}</span>
            </div>

            <div className="space-y-1">
              <div className="text-white flex items-center gap-2">
                {tile.hasAnimation && isCharging && (
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                )}
                <span>{tile.value}</span>
              </div>
              <p className="text-[#A8FFD4] opacity-70">{tile.description}</p>
            </div>
          </div>

          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            style={{ width: '50%' }}
          />
        </motion.div>
      ))}
    </div>
  );
}
