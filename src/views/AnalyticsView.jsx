import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Droplet } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { themes } from '../constants/themes';

const weeklyData = [
    { day: 'Mon', water: 400, nutrient: 240, yield: 50 },
    { day: 'Tue', water: 300, nutrient: 139, yield: 55 },
    { day: 'Wed', water: 200, nutrient: 980, yield: 60 },
    { day: 'Thu', water: 278, nutrient: 390, yield: 58 },
    { day: 'Fri', water: 189, nutrient: 480, yield: 62 },
    { day: 'Sat', water: 239, nutrient: 380, yield: 59 },
    { day: 'Sun', water: 349, nutrient: 430, yield: 65 },
];

export default function AnalyticsView() {
    const { theme } = useTheme();
    const chartColors = themes[theme].chartColors;
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl border border-white/5 md:col-span-2 animate-in fade-in slide-in-from-left-4 duration-500 delay-200 hover:shadow-green-500/20 hover:shadow-lg transition-all duration-300">
                    <div className="flex justify-between items-center mb-6">
                        <div className="animate-in fade-in slide-in-from-top-2 duration-500 delay-300">
                            <h3 className="font-orbitron text-xl text-white flex items-center gap-2">
                                Yield Trends
                                <div className="flex items-center gap-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDuration: '1s' }}></div>
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s', animationDuration: '1.2s' }}></div>
                                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s', animationDuration: '1.4s' }}></div>
                                </div>
                            </h3>
                            <p className="text-gray-400 text-xs">Yield progression over the last 7 days</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs font-mono animate-in fade-in zoom-in-50 duration-500 delay-500">
                            <TrendingUp className="w-3 h-3 animate-pulse" /> +15% Growth
                        </div>
                    </div>

                    <div className={`h-[300px] transition-all duration-500 ${isLoading ? 'opacity-50 scale-95' : 'opacity-100 scale-100'} relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-green-500/5 to-green-600/10 animate-pulse rounded-2xl"></div>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                                <XAxis dataKey="day" stroke={chartColors.axis} tickLine={false} axisLine={false} />
                                <YAxis stroke={chartColors.axis} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                                    contentStyle={{ backgroundColor: theme === 'dark' ? '#101010' : '#ffffff', borderColor: chartColors.axis }}
                                />
                                <Line type="monotone" dataKey="yield" stroke={chartColors.lines.yield} strokeWidth={3} dot={{ fill: chartColors.lines.yield, strokeWidth: 2, r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-white/5 md:col-span-2 animate-in fade-in slide-in-from-left-4 duration-500 delay-200">
                    <div className="flex justify-between items-center mb-6">
                        <div className="animate-in fade-in slide-in-from-top-2 duration-500 delay-300">
                            <h3 className="font-orbitron text-xl text-white flex items-center gap-2">
                                Resource Efficiency
                                <div className="flex items-center gap-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                                </div>
                            </h3>
                            <p className="text-gray-400 text-xs">Water vs Nutrient consumption over last 7 days</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs font-mono animate-in fade-in zoom-in-50 duration-500 delay-500">
                            <TrendingUp className="w-3 h-3 animate-pulse" /> +12% Efficiency
                        </div>
                    </div>

                    <div className={`h-[300px] transition-all duration-500 ${isLoading ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                                <XAxis dataKey="day" stroke={chartColors.axis} tickLine={false} axisLine={false} />
                                <YAxis stroke={chartColors.axis} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                                    contentStyle={{ backgroundColor: theme === 'dark' ? '#101010' : '#ffffff', borderColor: chartColors.axis }}
                                />
                                <Bar dataKey="water" name="Water Usage (L)" fill={chartColors.bars.water} radius={[4, 4, 0, 0]} />
                                <Bar dataKey="nutrient" name="Nutrient (g)" fill={chartColors.bars.nutrient} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Yield Prediction', value: '42.5 Tons', sub: 'Projected for Q3' },
                    { label: 'Water Saved', value: '12,450 L', sub: 'Vs. last season' },
                    { label: 'Energy Usage', value: '450 kWh', sub: 'Solar offset: 80%' },
                ].map((stat, i) => (
                    <div
                        key={i}
                        className="glass-panel p-6 rounded-xl border border-white/5 hover:border-green-500/30 transition-all duration-300 group hover:scale-105 hover:shadow-lg hover:shadow-green-500/20 animate-in fade-in slide-in-from-bottom-2 duration-500 relative overflow-hidden"
                        style={{ animationDelay: `${i * 200 + 700}ms`, animationFillMode: 'both' }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-green-500/5 to-green-600/0 group-hover:from-green-400/10 group-hover:via-green-500/10 group-hover:to-green-600/10 transition-all duration-500 rounded-xl"></div>
                        <p className="text-gray-400 text-xs uppercase tracking-widest mb-2 transition-colors duration-300 group-hover:text-gray-300 relative z-10">{stat.label}</p>
                        <div className="text-2xl font-bold text-white group-hover:text-green-400 transition-all duration-300 group-hover:scale-110 relative z-10">{stat.value}</div>
                        <div className="text-xs text-gray-500 mt-1 transition-colors duration-300 group-hover:text-gray-400 relative z-10">{stat.sub}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
