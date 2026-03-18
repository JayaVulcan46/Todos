import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface BatteryGaugeProps {
  batteryLevel: number;
  isCharging: boolean;
}

export function BatteryGauge({ batteryLevel, isCharging }: BatteryGaugeProps) {
  const [displayLevel, setDisplayLevel] = useState(batteryLevel);

  useEffect(() => {
    setDisplayLevel(batteryLevel);
  }, [batteryLevel]);

  const circumference = 2 * Math.PI * 180;
  const strokeDashoffset = circumference - (displayLevel / 100) * circumference;

  const backupHours = Math.floor((batteryLevel / 100) * 8);
  const backupMinutes = Math.floor(((batteryLevel / 100) * 8 - backupHours) * 60);

  const getStatusText = () => {
    if (isCharging) return "Optimal Performance";
    if (batteryLevel > 60) return "Strong Backup";
    if (batteryLevel > 30) return "Good Backup";
    return "Low Backup";
  };

  const getSubtext = () => {
    if (isCharging) return "Solar's doing the work 🌞";
    return "Backup running strong 🔋";
  };

  return (
    <div className="flex items-center justify-center py-8">
      <div className="relative">
        {/* Outer glow pulse */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white/20 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* SVG Gauge */}
        <div className="relative w-[420px] h-[420px]">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 400 400">
            {/* Background circle */}
            <circle
              cx="200"
              cy="200"
              r="180"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="20"
              fill="none"
            />
            
            {/* Animated gradient ring */}
            <defs>
              <linearGradient id="batteryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1BBE6F" />
                <stop offset="100%" stopColor="#4DFF88" />
              </linearGradient>
            </defs>
            
            <motion.circle
              cx="200"
              cy="200"
              r="180"
              stroke="url(#batteryGradient)"
              strokeWidth="20"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Battery wave animation */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, rgba(77, 255, 136, 0.1) 0%, transparent 70%)`,
              }}
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="text-white text-center relative z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4">
                <motion.span
                  className="block"
                  style={{ fontSize: '96px', lineHeight: 1 }}
                  key={Math.floor(displayLevel)}
                >
                  {Math.round(displayLevel)}%
                </motion.span>
                <p className="text-[#A8FFD4] mt-2">{getStatusText()}</p>
              </div>

              <div className="space-y-1">
                {isCharging && (
                  <p className="text-[#FF914D]">Charging via Solar ☀️</p>
                )}
                <p className="text-[#A8FFD4]">
                  {backupHours}h {backupMinutes}m backup left
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtext */}
        <motion.p
          className="text-center text-white/90 mt-4"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {getSubtext()}
        </motion.p>
      </div>
    </div>
  );
}
