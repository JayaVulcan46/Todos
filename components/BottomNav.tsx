import { motion } from 'motion/react';
import { Home, TrendingUp, Bell, User } from 'lucide-react';

interface BottomNavProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export function BottomNav({ activeNav, setActiveNav }: BottomNavProps) {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'insights', icon: TrendingUp, label: 'Insights' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mb-4 rounded-3xl backdrop-blur-xl bg-[#001C11]/80 shadow-2xl border border-white/10">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="relative flex flex-col items-center gap-1 px-6 py-2 rounded-2xl transition-all"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-[#4DFF88]/20 rounded-2xl"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                
                <div className="relative z-10">
                  <item.icon
                    className={`w-6 h-6 transition-all ${
                      isActive ? 'text-[#4DFF88]' : 'text-[#A8FFD4]'
                    }`}
                  />
                </div>

                <span
                  className={`relative z-10 transition-all ${
                    isActive ? 'text-[#4DFF88]' : 'text-[#A8FFD4]'
                  }`}
                  style={{ fontSize: '11px' }}
                >
                  {item.label}
                </span>

                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 w-1 h-1 rounded-full bg-[#4DFF88]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
