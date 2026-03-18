import { useState, useEffect } from 'react';
import { BatteryGauge } from './components/BatteryGauge';
import { InfoTiles } from './components/InfoTiles';
import { EnergyGraph } from './components/EnergyGraph';
import { InsightsCarousel } from './components/InsightsCarousel';
import { BottomNav } from './components/BottomNav';
import { Settings, Sun } from 'lucide-react';

export default function App() {
  const [batteryLevel, setBatteryLevel] = useState(78);
  const [isCharging, setIsCharging] = useState(true);
  const [activeNav, setActiveNav] = useState('dashboard');

  // Simulate battery level changes
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel(prev => {
        const newLevel = prev + (Math.random() > 0.5 ? 0.1 : -0.1);
        return Math.max(0, Math.min(100, newLevel));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#013220] via-[#1BBE6F] to-[#012F24]">
      {/* Animated background overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAxMzIyMDtzdG9wLW9wYWNpdHk6MSIgLz48c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzFCQkU2RjtzdG9wLW9wYWNpdHk6MSIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMwMTJGMjQ7c3RvcC1vcGFjaXR5OjEiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNnKSIgLz48L3N2Zz4=')] opacity-50"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <header className="px-6 pt-8 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-white mb-1">Hi Aman, your VizVolt is running perfectly ⚡</h1>
              <p className="text-[#A8FFD4] opacity-80">
                Last updated 5 sec ago · <span className="inline-flex items-center gap-1">Online <span className="w-2 h-2 bg-[#4DFF88] rounded-full animate-pulse"></span></span>
              </p>
            </div>
            <div className="flex gap-3 ml-4">
              <button className={`p-2 rounded-full transition-all ${isCharging ? 'bg-[#FF914D] shadow-lg shadow-[#FF914D]/50' : 'bg-white/10'}`}>
                <Sun className={`w-5 h-5 ${isCharging ? 'text-white' : 'text-[#A8FFD4]'}`} />
              </button>
              <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all">
                <Settings className="w-5 h-5 text-[#A8FFD4]" />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-6">
          {/* Battery Gauge */}
          <BatteryGauge 
            batteryLevel={batteryLevel} 
            isCharging={isCharging}
          />

          {/* Info Tiles */}
          <InfoTiles 
            isCharging={isCharging}
            batteryLevel={batteryLevel}
          />

          {/* Energy Graph */}
          <EnergyGraph />

          {/* Insights Carousel */}
          <InsightsCarousel />
        </div>

        {/* Bottom Navigation */}
        <BottomNav activeNav={activeNav} setActiveNav={setActiveNav} />
      </div>
    </div>
  );
}
