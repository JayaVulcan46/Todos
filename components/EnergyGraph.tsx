import { useState } from 'react';
import { motion } from 'motion/react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function EnergyGraph() {
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'month'>('today');

  const todayData = [
    { time: '00:00', consumption: 120, solar: 0, battery: 78 },
    { time: '03:00', consumption: 100, solar: 0, battery: 65 },
    { time: '06:00', consumption: 250, solar: 180, battery: 58 },
    { time: '09:00', consumption: 300, solar: 450, battery: 72 },
    { time: '12:00', consumption: 280, solar: 520, battery: 85 },
    { time: '15:00', consumption: 320, solar: 380, battery: 82 },
    { time: '18:00', consumption: 400, solar: 120, battery: 78 },
    { time: '21:00', consumption: 350, solar: 0, battery: 70 },
  ];

  const weekData = [
    { time: 'Mon', consumption: 3200, solar: 2800, battery: 75 },
    { time: 'Tue', consumption: 3100, solar: 3200, battery: 82 },
    { time: 'Wed', consumption: 3400, solar: 2900, battery: 78 },
    { time: 'Thu', consumption: 3000, solar: 3400, battery: 85 },
    { time: 'Fri', consumption: 3300, solar: 3100, battery: 80 },
    { time: 'Sat', consumption: 2800, solar: 3500, battery: 88 },
    { time: 'Sun', consumption: 2900, solar: 3300, battery: 84 },
  ];

  const monthData = [
    { time: 'Week 1', consumption: 22000, solar: 21000, battery: 78 },
    { time: 'Week 2', consumption: 21500, solar: 22500, battery: 82 },
    { time: 'Week 3', consumption: 23000, solar: 20500, battery: 75 },
    { time: 'Week 4', consumption: 22500, solar: 23000, battery: 80 },
  ];

  const data = activeTab === 'today' ? todayData : activeTab === 'week' ? weekData : monthData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-3xl p-6 backdrop-blur-md bg-[#002D1F]/70 shadow-lg"
    >
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-white mb-1">Energy Timeline</h3>
        <p className="text-[#A8FFD4] opacity-80">Your home's energy pattern {activeTab}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['today', 'week', 'month'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === tab
                ? 'bg-[#4DFF88] text-[#013220]'
                : 'bg-white/10 text-[#A8FFD4] hover:bg-white/20'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="solarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4DFF88" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#4DFF88" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF914D" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#FF914D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="time" 
              stroke="#A8FFD4" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#A8FFD4" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 45, 31, 0.9)',
                border: '1px solid rgba(77, 255, 136, 0.3)',
                borderRadius: '12px',
                color: '#fff',
              }}
            />
            <Area
              type="monotone"
              dataKey="solar"
              stroke="#4DFF88"
              strokeWidth={3}
              fill="url(#solarGradient)"
              name="Solar Input (W)"
            />
            <Area
              type="monotone"
              dataKey="consumption"
              stroke="#FF914D"
              strokeWidth={3}
              fill="url(#consumptionGradient)"
              name="Consumption (W)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-[#4DFF88]" />
          <span className="text-[#A8FFD4]">Solar Input</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-[#FF914D]" />
          <span className="text-[#A8FFD4]">Power Consumption</span>
        </div>
      </div>
    </motion.div>
  );
}
