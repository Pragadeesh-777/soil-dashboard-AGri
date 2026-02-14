import { useState, useEffect, useRef } from 'react';
// Improved random walker with drift and noise
const generateSmartNoise = (current, min, max, drift, volatility) => {
    let change = (Math.random() - 0.5) * volatility;
    // Apply drift towards "drift" target if provided
    if (drift !== null) {
        const tendency = (drift - current) * 0.05;
        change += tendency;
    }
    // Boundary checks with bounce
    let next = current + change;
    if (next < min) next = min + Math.random() * volatility;
    if (next > max) next = max - Math.random() * volatility;
    return next;
};
const INITIAL_ZONES = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    name: `Zone ${i + 1}`,
    moisture: 60,
    temp: 24,
    ph: 6.5,
    nitrogen: 140,
    health: 0.8,
    irrigationActive: false,
    // Hidden simulation state
    targetTemp: 24,
    targetMoisture: 60,
}));

export function useFarmData() {
    const [zones, setZones] = useState(INITIAL_ZONES);
    const [history, setHistory] = useState([]);
    const [selectedZoneId, setSelectedZoneId] = useState(null);
    const [weather, setWeather] = useState('sunny');
    const timeRef = useRef(0);

    // High-frequency simulation loop (every 500ms for smoother animations)
    useEffect(() => {
        const interval = setInterval(() => {
            timeRef.current += 1;
            const isDaytime = (timeRef.current % 100) < 50; // Simple cycle

            // Weather simulation - change weather every ~5 minutes (600 ticks)
            if (timeRef.current % 600 === 0) {
                const weatherOptions = ['sunny', 'rainy', 'cloudy', 'snowy'];
                const newWeather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
                setWeather(newWeather);
            }

            setZones(prevZones => prevZones.map(zone => {
                // Determine targets based on "time of day"
                let targetTemp = isDaytime ? 28 : 18;

                // 1. Temperature Physics
                // If irrigation is on, temp drops faster and targets a lower equilibrium
                let tempVolatility = 0.05;
                if (zone.irrigationActive) {
                    targetTemp = Math.max(16, targetTemp - 5);
                    tempVolatility = 0.1;
                }
                const newTemp = generateSmartNoise(zone.temp, 5, 45, targetTemp, tempVolatility);

                // 2. Moisture Physics
                // If irrigation is on, moisture rises significantly
                // If off, it decays based on temperature (hotter = faster drying)
                let newMoisture = zone.moisture;
                if (zone.irrigationActive) {
                    newMoisture = Math.min(100, zone.moisture + 0.8 + Math.random() * 0.5);
                } else {
                    // Drying rate depends on temp
                    const dryingRate = 0.05 + ((newTemp - 15) * 0.01);
                    newMoisture = Math.max(10, zone.moisture - Math.max(0, dryingRate));
                }

                // 3. Chemical Physics (slower drift)
                const newPh = generateSmartNoise(zone.ph, 5.5, 8.5, 6.5, 0.01);
                const newNitrogen = generateSmartNoise(zone.nitrogen, 50, 250, 150, 0.3);

                return {
                    ...zone,
                    moisture: newMoisture,
                    temp: newTemp,
                    ph: newPh,
                    nitrogen: newNitrogen,
                };
            }));
        }, 500);

        return () => clearInterval(interval);
    }, []);

    // History tracking (accumulate stats more frequently)
    useEffect(() => {
        const interval = setInterval(() => {
            setHistory(prev => {
                // Calculate averages from current zones
                const avgMoisture = zones.reduce((acc, z) => acc + z.moisture, 0) / zones.length;
                const avgTemp = zones.reduce((acc, z) => acc + z.temp, 0) / zones.length;
                const avgPh = zones.reduce((acc, z) => acc + z.ph, 0) / zones.length;
                const avgNitrogen = zones.reduce((acc, z) => acc + z.nitrogen, 0) / zones.length;

                const now = new Date();
                const timeString = now.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

                const newPoint = {
                    time: timeString,
                    moisture: parseFloat(avgMoisture.toFixed(1)),
                    temp: parseFloat(avgTemp.toFixed(1)),
                    ph: parseFloat(avgPh.toFixed(2)),
                    nitrogen: parseFloat(avgNitrogen.toFixed(1)),
                };

                // Keep last 30 points for a denser chart
                const newHistory = [...prev, newPoint];
                if (newHistory.length > 30) newHistory.shift();
                return newHistory;
            });
        }, 1000); // Updated chart every 1s for "live" feel
        return () => clearInterval(interval);
    }, [zones]);

    const toggleIrrigation = (zoneId) => {
        setZones(prev => prev.map(z =>
            z.id === zoneId ? {...z, irrigationActive: !z.irrigationActive } : z
        ));
    };

    const activeZone = selectedZoneId !== null ? zones.find(z => z.id === selectedZoneId) : null;

    const overviewStats = {
        moisture: zones.reduce((acc, z) => acc + z.moisture, 0) / zones.length,
        temp: zones.reduce((acc, z) => acc + z.temp, 0) / zones.length,
        ph: zones.reduce((acc, z) => acc + z.ph, 0) / zones.length,
        nitrogen: zones.reduce((acc, z) => acc + z.nitrogen, 0) / zones.length,
    };

    return {
        zones,
        history,
        selectedZoneId,
        activeZone,
        overviewStats,
        weather,
        selectZone: setSelectedZoneId,
        toggleIrrigation
    };
}