import React from 'react';

const FieldMap = ({ zones, selectedZoneId, onSelectZone }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 animate-in fade-in slide-in-from-right-4 duration-700">
      <h3 className="font-orbitron text-xl text-neon-green mb-4 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-500 delay-200">
        <span className="w-4 h-4 border-2 border-neon-green rounded animate-pulse"></span>
        Field Zones
        <div className="ml-2 flex items-center gap-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
          <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }}></div>
        </div>
      </h3>

      <div className="space-y-4">
        {zones.map((zone, index) => (
          <div
            key={zone.id}
            onClick={() => onSelectZone(zone.id)}
            className={`
              p-4 rounded-lg border transition-all duration-300 cursor-pointer group hover:scale-[1.02] hover:shadow-lg
              ${selectedZoneId === zone.id
                ? 'bg-neon-green/10 border-neon-green shadow-[0_0_20px_rgba(0,255,128,0.3)] scale-105'
                : 'bg-white/5 border-white/5 hover:border-white/30 hover:bg-white/10'
              }
              animate-in fade-in slide-in-from-left-4
            `}
            style={{
              animationDelay: `${index * 150 + 300}ms`,
              animationFillMode: 'both'
            }}
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full transition-all duration-300 ${zone.irrigationActive ? 'bg-neon-blue animate-pulse shadow-[0_0_10px_rgba(0,243,255,0.5)]' : 'bg-gray-600'}`}></div>
                <span className="font-orbitron text-white transition-colors duration-300 group-hover:text-gray-100">ZONE {index + 1}</span>
              </div>
              {zone.irrigationActive && (
                <span className="text-xs text-neon-blue font-medium animate-in fade-in zoom-in-50 duration-300">ACTIVE</span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="transition-all duration-300 group-hover:translate-x-1">
                <span className="text-gray-400">pH:</span>
                <span className="text-white ml-1 font-medium">{zone.ph.toFixed(2)}</span>
              </div>
              <div className="transition-all duration-300 group-hover:translate-x-1">
                <span className="text-gray-400">Moisture:</span>
                <span className="text-white ml-1 font-medium">{zone.moisture.toFixed(1)}%</span>
              </div>
              <div className="transition-all duration-300 group-hover:translate-x-1">
                <span className="text-gray-400">Temp:</span>
                <span className="text-white ml-1 font-medium">{zone.temp.toFixed(1)}°C</span>
              </div>
              <div className="transition-all duration-300 group-hover:translate-x-1">
                <span className="text-gray-400">Nitrogen:</span>
                <span className="text-white ml-1 font-medium">{Math.floor(zone.nitrogen)} mg/kg</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-1000">
        <div className="flex items-center justify-between text-xs text-gray-500 transition-colors duration-300 hover:text-gray-400">
          <span className="transition-all duration-300 hover:scale-105">Zones: {zones.length}</span>
          <span className="transition-all duration-300 hover:scale-105">Active: {zones.filter(z => z.irrigationActive).length}</span>
        </div>
      </div>
    </div>
  );
};

export default FieldMap;
