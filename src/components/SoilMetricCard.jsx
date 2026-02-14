import React, { useEffect, useState, useRef } from 'react';
import { Tooltip } from 'react-tooltip';

const SoilMetricCard = ({ index, title, value, status, color, trend }) => {
  const [animatedValue, setAnimatedValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevValueRef = useRef();

  // Animate value changes
  useEffect(() => {
    if (prevValueRef.current !== value) {
      prevValueRef.current = value;
      // Use setTimeout to avoid synchronous setState in effect
      setTimeout(() => {
        setIsAnimating(true);
        setTimeout(() => {
          setAnimatedValue(value);
          setIsAnimating(false);
        }, 150);
      }, 0);
    }
  }, [value]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'optimal':
      case 'neutral':
      case 'normal':
        return 'text-green-400';
      case 'dry':
      case 'acidic':
      case 'low':
        return 'text-red-400';
      case 'saturated':
      case 'alkaline':
      case 'hot':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  const getCardColor = (color) => {
    switch (color) {
      case 'blue':
        return 'border-neon-blue/50 hover:shadow-[0_0_30px_rgba(0,243,255,0.4)] hover:scale-105';
      case 'green':
        return 'border-neon-green/50 hover:shadow-[0_0_30px_rgba(0,255,128,0.4)] hover:scale-105';
      case 'orange':
        return 'border-orange-400/50 hover:shadow-[0_0_30px_rgba(255,165,0,0.4)] hover:scale-105';
      case 'purple':
        return 'border-purple-400/50 hover:shadow-[0_0_30px_rgba(147,51,234,0.4)] hover:scale-105';
      default:
        return 'border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:scale-105';
    }
  };

  const getTooltipContent = () => {
    const descriptions = {
      'Soil Moisture': 'Current soil water content percentage. Optimal range: 40-80%. Below 30% indicates drought stress.',
      'pH Level': 'Soil acidity/alkalinity. Optimal range: 6.0-7.5. Affects nutrient availability.',
      'Temperature': 'Soil temperature in Celsius. Optimal range: 15-25°C for most crops.',
      'Nitrogen (N)': 'Primary nutrient level in mg/kg. Essential for plant growth and chlorophyll production.'
    };

    return descriptions[title] || `${title} metric for soil monitoring.`;
  };

  return (
    <div
      className={`glass-panel p-6 rounded-2xl border transition-all duration-500 ease-out transform ${getCardColor(color)} animate-in fade-in slide-in-from-bottom-4 hover:animate-float`}
      style={{
        animationDelay: `${index * 100}ms`,
        animationFillMode: 'both'
      }}
      data-tooltip-id={`metric-tooltip-${index}`}
      data-tooltip-content={getTooltipContent()}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg transition-all duration-300 group-hover:scale-110 ${color === 'blue' ? 'bg-neon-blue/20' : color === 'green' ? 'bg-neon-green/20' : color === 'orange' ? 'bg-orange-400/20' : 'bg-purple-400/20'}`}>
          <div className={`w-6 h-6 rounded transition-all duration-300 group-hover:rotate-12 ${color === 'blue' ? 'bg-neon-blue' : color === 'green' ? 'bg-neon-green' : color === 'orange' ? 'bg-orange-400' : 'bg-purple-400'}`} />
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 uppercase tracking-wider transition-colors duration-300 group-hover:text-gray-300">{trend}</div>
          <div className={`text-sm font-medium transition-all duration-300 ${getStatusColor(status)} group-hover:scale-105`}>{status}</div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-orbitron text-white transition-colors duration-300 group-hover:text-gray-100">{title}</h3>
        <div className={`text-3xl font-bold text-white transition-all duration-300 ${isAnimating ? 'scale-110 text-opacity-80' : 'scale-100'} group-hover:scale-105`}>
          {animatedValue}
        </div>
      </div>
    </div>
  );
};

export default SoilMetricCard;
