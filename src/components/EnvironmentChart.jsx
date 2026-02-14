import React, { useEffect, useState, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useTheme } from '../hooks/useTheme';
import { themes } from '../constants/themes';
import { Droplets, Thermometer, Leaf, Zap } from 'lucide-react';

const EnvironmentChart = ({ data }) => {
  const { theme } = useTheme();
  const chartColors = themes[theme].chartColors;

  const [animatedData, setAnimatedData] = useState({ moisture: 0, ph: 7, temp: 25, nitrogen: 150 });
  const [isLoading, setIsLoading] = useState(true);
  const prevDataRef = useRef();

  // Enhanced Custom tooltip component with theme support
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`${chartColors.tooltipBg} ${chartColors.tooltipBorder} rounded-xl p-4 shadow-2xl backdrop-blur-md border-2 min-w-[200px]`}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
            <p className={`${chartColors.tooltipText} font-bold text-lg`}>{`Time: ${label}`}</p>
          </div>
          <div className="space-y-2">
            {payload.map((entry, index) => {
              const getStatus = (key, value) => {
                switch (key) {
                  case 'moisture': return value >= 40 && value <= 70 ? '🟢' : '🟡';
                  case 'ph': return value >= 6.0 && value <= 7.5 ? '🟢' : '🟡';
                  case 'temp': return value >= 20 && value <= 30 ? '🟢' : '🟡';
                  case 'nitrogen': return value >= 100 && value <= 200 ? '🟢' : '🟡';
                  default: return '⚪';
                }
              };

              return (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                    <span className="text-sm font-medium" style={{ color: entry.color }}>
                      {entry.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">
                      {entry.value}{entry.dataKey === 'moisture' ? '%' : entry.dataKey === 'temp' ? '°C' : entry.dataKey === 'nitrogen' ? ' mg/kg' : ''}
                    </span>
                    <span className="text-sm">{getStatus(entry.dataKey, entry.value)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  // Animate data changes
  useEffect(() => {
    const latestData = data[data.length - 1] || { moisture: 0, ph: 7, temp: 25, nitrogen: 150 };

    if (JSON.stringify(prevDataRef.current) !== JSON.stringify(latestData)) {
      prevDataRef.current = latestData;
      // Use a separate state update to avoid cascading renders
      setTimeout(() => {
        setIsLoading(true);
        setTimeout(() => {
          setAnimatedData(latestData);
          setIsLoading(false);
        }, 250);
      }, 0);
    }
  }, [data]);

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 animate-in fade-in slide-in-from-left-4 duration-700">
      <h3 className="font-orbitron text-xl text-neon-green mb-6 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-500 delay-200">
        <span className="w-4 h-4 border-2 border-neon-green rounded animate-pulse"></span>
        Environmental Trends
      </h3>

      {/* Enhanced Chart with Area Visualization */}
      <div className={`h-80 bg-gradient-to-br from-dark-bg via-dark-bg/80 to-black/30 rounded-xl border border-white/10 transition-all duration-500 ${isLoading ? 'opacity-50 scale-95' : 'opacity-100 scale-100'} relative overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 left-4 w-20 h-20 border border-neon-green/20 rounded-full"></div>
          <div className="absolute top-8 right-8 w-16 h-16 border border-neon-blue/20 rounded-full"></div>
          <div className="absolute bottom-6 left-1/4 w-12 h-12 border border-orange-400/20 rounded-full"></div>
        </div>

        {data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20,
              }}
            >
              <defs>
                <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.lines.moisture} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={chartColors.lines.moisture} stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="phGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.lines.ph} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={chartColors.lines.ph} stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.lines.temp} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={chartColors.lines.temp} stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="nitrogenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.lines.nitrogen} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={chartColors.lines.nitrogen} stopOpacity={0.05}/>
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="2 2" stroke={chartColors.grid} opacity={0.3} />
              <XAxis
                dataKey="time"
                stroke={chartColors.axis}
                fontSize={11}
                tick={{ fill: chartColors.axis }}
                axisLine={{ stroke: chartColors.axis, strokeWidth: 1 }}
              />
              <YAxis
                stroke={chartColors.axis}
                fontSize={11}
                tick={{ fill: chartColors.axis }}
                axisLine={{ stroke: chartColors.axis, strokeWidth: 1 }}
              />

              {/* Reference Lines for Optimal Ranges */}
              <ReferenceLine y={6.5} stroke="#22c55e" strokeDasharray="5 5" strokeWidth={1} label={{ value: "Optimal pH", position: "topRight", fill: "#22c55e", fontSize: 10 }} />
              <ReferenceLine y={25} stroke="#f97316" strokeDasharray="5 5" strokeWidth={1} label={{ value: "Optimal Temp", position: "topRight", fill: "#f97316", fontSize: 10 }} />

              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ color: chartColors.legend.color, fontSize: '12px' }}
                iconType="rect"
              />

              <Area
                type="monotone"
                dataKey="moisture"
                stroke={chartColors.lines.moisture}
                strokeWidth={2.5}
                fill="url(#moistureGradient)"
                dot={{ fill: chartColors.lines.moisture, strokeWidth: 2, r: 4, stroke: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                activeDot={{ r: 6, stroke: chartColors.lines.moisture, strokeWidth: 2, fill: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                name="Moisture (%)"
              />
              <Area
                type="monotone"
                dataKey="ph"
                stroke={chartColors.lines.ph}
                strokeWidth={2.5}
                fill="url(#phGradient)"
                dot={{ fill: chartColors.lines.ph, strokeWidth: 2, r: 4, stroke: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                activeDot={{ r: 6, stroke: chartColors.lines.ph, strokeWidth: 2, fill: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                name="pH Level"
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke={chartColors.lines.temp}
                strokeWidth={2.5}
                fill="url(#tempGradient)"
                dot={{ fill: chartColors.lines.temp, strokeWidth: 2, r: 4, stroke: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                activeDot={{ r: 6, stroke: chartColors.lines.temp, strokeWidth: 2, fill: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                name="Temperature (°C)"
              />
              <Area
                type="monotone"
                dataKey="nitrogen"
                stroke={chartColors.lines.nitrogen}
                strokeWidth={2.5}
                fill="url(#nitrogenGradient)"
                dot={{ fill: chartColors.lines.nitrogen, strokeWidth: 2, r: 4, stroke: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                activeDot={{ r: 6, stroke: chartColors.lines.nitrogen, strokeWidth: 2, fill: theme === 'dark' ? '#1f2937' : '#ffffff' }}
                name="Nitrogen (mg/kg)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className={`text-5xl mb-3 transition-all duration-500 ${isLoading ? 'animate-bounce' : 'animate-pulse'}`}>🌱</div>
              <p className="text-gray-400 text-sm font-medium">Analyzing soil data...</p>
              <div className="mt-2 flex justify-center space-x-1">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Data Summary Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-1000">
        {/* pH Level Card */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-xl p-4 hover:border-green-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/10">
          <div className="flex items-center justify-between mb-2">
            <Leaf className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
            <div className={`w-2 h-2 rounded-full ${animatedData.ph >= 6.0 && animatedData.ph <= 7.5 ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`}></div>
          </div>
          <div className={`text-3xl font-bold text-green-400 transition-all duration-500 ${isLoading ? 'animate-pulse' : ''} group-hover:scale-110`}>
            {animatedData.ph.toFixed(2)}
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider font-medium">pH Level</div>
          <div className="text-xs text-green-300/70 mt-1">
            {animatedData.ph >= 6.0 && animatedData.ph <= 7.5 ? 'Optimal' : 'Adjust needed'}
          </div>
        </div>

        {/* Moisture Card */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 rounded-xl p-4 hover:border-blue-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10">
          <div className="flex items-center justify-between mb-2">
            <Droplets className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
            <div className={`w-2 h-2 rounded-full ${animatedData.moisture >= 40 && animatedData.moisture <= 70 ? 'bg-blue-400 animate-pulse' : 'bg-yellow-400'}`}></div>
          </div>
          <div className={`text-3xl font-bold text-blue-400 transition-all duration-500 ${isLoading ? 'animate-pulse' : ''} group-hover:scale-110`}>
            {animatedData.moisture.toFixed(1)}<span className="text-lg">%</span>
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider font-medium">Moisture</div>
          <div className="text-xs text-blue-300/70 mt-1">
            {animatedData.moisture >= 40 && animatedData.moisture <= 70 ? 'Healthy' : 'Monitor closely'}
          </div>
        </div>

        {/* Temperature Card */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500/10 to-red-500/5 border border-orange-500/20 rounded-xl p-4 hover:border-orange-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/10">
          <div className="flex items-center justify-between mb-2">
            <Thermometer className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
            <div className={`w-2 h-2 rounded-full ${animatedData.temp >= 20 && animatedData.temp <= 30 ? 'bg-orange-400 animate-pulse' : 'bg-yellow-400'}`}></div>
          </div>
          <div className={`text-3xl font-bold text-orange-400 transition-all duration-500 ${isLoading ? 'animate-pulse' : ''} group-hover:scale-110`}>
            {animatedData.temp.toFixed(1)}<span className="text-lg">°C</span>
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider font-medium">Temperature</div>
          <div className="text-xs text-orange-300/70 mt-1">
            {animatedData.temp >= 20 && animatedData.temp <= 30 ? 'Ideal range' : 'Check conditions'}
          </div>
        </div>

        {/* Nitrogen Card */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/20 rounded-xl p-4 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/10">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
            <div className={`w-2 h-2 rounded-full ${animatedData.nitrogen >= 100 && animatedData.nitrogen <= 200 ? 'bg-purple-400 animate-pulse' : 'bg-yellow-400'}`}></div>
          </div>
          <div className={`text-3xl font-bold text-purple-400 transition-all duration-500 ${isLoading ? 'animate-pulse' : ''} group-hover:scale-110`}>
            {Math.floor(animatedData.nitrogen)}
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider font-medium">Nitrogen</div>
          <div className="text-xs text-purple-300/70 mt-1">
            {animatedData.nitrogen >= 100 && animatedData.nitrogen <= 200 ? 'Good levels' : 'Consider fertilizing'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentChart;
