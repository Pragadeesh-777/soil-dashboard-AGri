import React from 'react';
import { AlertTriangle, Bug, Droplets, CheckCircle, Leaf } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../hooks/useTheme';
import { themes } from '../constants/themes';

const data = [
    { name: 'Healthy', value: 70, color: '#39ff14' },
    { name: 'Stressed', value: 20, color: '#ff5e00' },
    { name: 'Critical', value: 10, color: '#ef4444' },
];

const alerts = [
    { id: 1, type: 'critical', message: 'Nitrogen deficiency detected', zone: 'Zone 04', time: '10 min ago', icon: AlertTriangle },
    { id: 2, type: 'warning', message: 'Potential pest activity (Aphids)', zone: 'Zone 12', time: '2 hours ago', icon: Bug },
    { id: 3, type: 'success', message: 'Irrigation cycle completed', zone: 'Zone 01', time: '4 hours ago', icon: CheckCircle },
];

export default function CropHealthView() {
    const { theme } = useTheme();
    const chartColors = themes[theme].chartColors;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Health Distribution Chart */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 lg:col-span-1">
                    <h3 className="font-orbitron text-xl text-white mb-4 flex items-center gap-2">
                        <Leaf className="text-neon-green w-5 h-5 animate-bounce" /> Crop Status
                        <div className="ml-2 flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                        </div>
                    </h3>
                    <div className="h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={chartColors.pie[index]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#101010', border: '1px solid #333', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-bold text-white">70%</span>
                            <span className="text-xs text-gray-400 uppercase tracking-widest">Healthy</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                        {data.map(item => (
                            <div key={item.name} className="flex items-center gap-2 text-xs">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-gray-400">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Diagnostics Feed */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 lg:col-span-2">
                    <h3 className="font-orbitron text-xl text-white mb-6 flex items-center gap-2">
                        <AlertTriangle className="text-neon-blue w-5 h-5" /> Live Diagnostic Feed
                    </h3>
                    <div className="space-y-4">
                        {alerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-green-500/10 hover:border-green-500/20 transition-all cursor-pointer group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-green-400/0 via-green-500/5 to-green-600/0 group-hover:from-green-400/10 group-hover:via-green-500/10 group-hover:to-green-600/10 transition-all duration-500 rounded-xl"></div>
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className={`p-3 rounded-full ${alert.type === 'critical' ? 'bg-red-500/20 text-red-500' :
                                            alert.type === 'warning' ? 'bg-orange-500/20 text-orange-500' :
                                                'bg-green-500/20 text-green-500'
                                        } group-hover:scale-110 transition-transform duration-300`}>
                                        <alert.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white group-hover:text-green-400 transition-colors">{alert.message}</h4>
                                        <p className="text-xs text-gray-400 font-mono mt-1">
                                            {alert.zone} • <span className="text-gray-500">{alert.time}</span>
                                        </p>
                                    </div>
                                </div>
                                <button className="text-xs px-3 py-1 rounded border border-white/10 hover:bg-green-500/20 hover:border-green-500/30 transition-all relative z-10">
                                    Investigate
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Additional Metrics */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 lg:col-span-3">
                    <h3 className="font-orbitron text-xl text-white mb-6 flex items-center gap-2">
                        <CheckCircle className="text-neon-green w-5 h-5" /> Health Metrics Overview
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Average pH', value: '6.8', sub: 'Optimal range' },
                            { label: 'Soil Moisture', value: '45%', sub: 'Healthy level' },
                            { label: 'Nutrient Balance', value: 'Good', sub: 'N-P-K ratio' },
                            { label: 'Pest Risk', value: 'Low', sub: 'Current assessment' },
                        ].map((metric, i) => (
                            <div
                                key={i}
                                className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group"
                            >
                                <p className="text-gray-400 text-xs uppercase tracking-widest mb-2 transition-colors group-hover:text-gray-300">{metric.label}</p>
                                <div className="text-xl font-bold text-white group-hover:text-neon-green transition-all">{metric.value}</div>
                                <div className="text-xs text-gray-500 mt-1 transition-colors group-hover:text-gray-400">{metric.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
