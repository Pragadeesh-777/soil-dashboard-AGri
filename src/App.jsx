
import React, { useState, useMemo } from 'react';
import DashboardLayout from './components/DashboardLayout';
import { CloudRain, Droplets, Thermometer, Wind, Zap, Activity, Construction } from 'lucide-react';
import SoilMetricCard from './components/SoilMetricCard';
import EnvironmentChart from './components/EnvironmentChart';
import FieldMap from './components/FieldMap';
import { useFarmData } from './hooks/useFarmData';
import CropHealthView from './views/CropHealthView';
import AnalyticsView from './views/AnalyticsView';
import SettingsView from './views/SettingsView';
import { Tooltip } from 'react-tooltip';
import { ThemeProvider } from './contexts/ThemeProvider';

// ---------------- BACKGROUND ANIMATIONS ----------------
const generateBackgroundAnimations = () => ({
    particles: [...Array(20)].map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${3 + Math.random() * 4}s`
    })),
    leaves: [...Array(10)].map(() => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 10}s`,
        duration: `${5 + Math.random() * 5}s`
    })),
    ripples: [...Array(5)].map(() => ({
        left: `${20 + Math.random() * 60}%`,
        top: `${20 + Math.random() * 60}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${2 + Math.random() * 2}s`
    }))
});

function App() {
    const [currentView, setCurrentView] = useState('overview');

    const {
        zones = [],
        history = [],
        selectedZoneId,
        selectZone,
        toggleIrrigation,
        overviewStats,
        activeZone,
        loading
    } = useFarmData();

    // ---------------- LOADING GUARD (CRITICAL FIX) ----------------
    if (loading || (!overviewStats && !activeZone)) {
        return (
            <ThemeProvider>
                <div className="min-h-screen flex items-center justify-center bg-dark-bg text-white">
                    <span className="text-lg animate-pulse">Loading farm data…</span>
                </div>
            </ThemeProvider>
        );
    }

    // ---------------- SAFE DATA SELECTION ----------------
    const displayData = activeZone ?? overviewStats;
    const isOverview = !activeZone;

    const displayTitle = isOverview
        ? "Whole Farm Overview"
        : `Zone ${activeZone.id + 1} Analysis`;

    const backgroundAnimations = useMemo(
        () => generateBackgroundAnimations(),
        []
    );

    const getPageTitle = () => {
        if (currentView === 'overview') return displayTitle;
        return `${currentView.charAt(0).toUpperCase()}${currentView.slice(1)} Module`;
    };

    // ---------------- VIEW RENDERING ----------------
    const renderContent = () => {
        if (currentView === 'overview') {
            return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* MAIN CONTENT */}
                    <div className="lg:col-span-2 space-y-8 neon-border rounded-2xl p-4">
                        {history.length > 0 && <EnvironmentChart data={history} />}

                        <div className="glass-panel p-6 rounded-2xl border border-white/5">
                            <h3 className="font-orbitron text-xl text-neon-green mb-4 flex items-center gap-2">
                                <CloudRain className="w-5 h-5" /> Irrigation Control Center
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {(isOverview ? zones : [activeZone]).map(
                                    (zone) =>
                                        zone && (
                                            <div
                                                key={zone.id}
                                                onClick={() => toggleIrrigation(zone.id)}
                                                className={`p-4 rounded-lg cursor-pointer border ${zone.irrigationActive
                                                        ? 'bg-neon-blue/10 border-neon-blue'
                                                        : 'bg-white/5 border-white/10'
                                                    }`}
                                            >
                                                <div className="text-xs mb-2">ZONE {zone.id + 1}</div>
                                                <div className="text-lg font-bold">
                                                    {zone.irrigationActive ? 'ACTIVE' : 'OFF'}
                                                </div>
                                            </div>
                                        )
                                )}
                            </div>
                        </div>
                    </div>

                    {/* MAP */}
                    <div className="lg:col-span-1 neon-border rounded-2xl p-4">
                        <FieldMap
                            zones={zones}
                            selectedZoneId={selectedZoneId}
                            onSelectZone={selectZone}
                        />
                    </div>
                </div>
            );
        }

        if (currentView === 'health') return <CropHealthView />;
        if (currentView === 'analytics') return <AnalyticsView />;
        if (currentView === 'settings') return <SettingsView />;

        return (
            <div className="p-12 text-center">
                <Construction className="mx-auto mb-4" />
                <p>Module under construction</p>
            </div>
        );
    };

    // ---------------- MAIN RETURN ----------------
    return (
        <ThemeProvider>
            <div className="min-h-screen bg-dark-bg text-white relative overflow-hidden">
                {/* BACKGROUND EFFECTS */}
                <div className="absolute inset-0 pointer-events-none">
                    {backgroundAnimations.particles.map((p, i) => (
                        <div
                            key={i}
                            className="absolute w-2 h-2 bg-green-400 rounded-full opacity-30"
                            style={{
                                left: p.left,
                                top: p.top,
                                animationDelay: p.delay,
                                animationDuration: p.duration
                            }}
                        />
                    ))}
                </div>

                <DashboardLayout
                    title={getPageTitle()}
                    currentView={currentView}
                    onNavigate={setCurrentView}
                >
                    {/* METRICS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <SoilMetricCard
                            title="pH Level"
                            value={displayData.ph.toFixed(2)}
                            status={displayData.ph < 6 ? 'Acidic' : displayData.ph > 7.5 ? 'Alkaline' : 'Neutral'}
                            icon={Zap}
                            color="green"
                        />
                        <SoilMetricCard
                            title="Soil Moisture"
                            value={`${displayData.moisture.toFixed(1)}%`}
                            status={displayData.moisture < 30 ? 'Dry' : 'Optimal'}
                            icon={Droplets}
                            color="blue"
                        />
                        <SoilMetricCard
                            title="Temperature"
                            value={`${displayData.temp.toFixed(1)}°C`}
                            status={displayData.temp > 30 ? 'Hot' : 'Normal'}
                            icon={Thermometer}
                            color="orange"
                        />
                        <SoilMetricCard
                            title="Nitrogen"
                            value={`${Math.round(displayData.nitrogen)} mg/kg`}
                            status={displayData.nitrogen < 100 ? 'Low' : 'Optimal'}
                            icon={Wind}
                            color="purple"
                        />
                    </div>

                    {renderContent()}
                </DashboardLayout>

                <Tooltip />
            </div>
        </ThemeProvider>
    );
}

export default App;
