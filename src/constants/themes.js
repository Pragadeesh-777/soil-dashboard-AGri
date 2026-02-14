export const themes = {
    dark: {
        icon: '🌾',
        name: 'Agri Dark',
        description: 'Dark agricultural theme for farm monitoring',
        chartColors: {
            grid: 'rgba(255,255,255,0.1)',
            axis: '#9CA3AF',
            tooltipBg: 'bg-dark-bg/95',
            tooltipBorder: 'border-white/20',
            tooltipText: 'text-white',
            legend: { color: '#9CA3AF' },
            lines: {
                moisture: '#3b82f6',
                ph: '#1d4ed8',
                temp: '#a3a3a3',
                nitrogen: '#92400e',
                yield: '#1e40af'
            },
            bars: {
                water: '#3b82f6',
                nutrient: '#92400e'
            },
            pie: ['#3b82f6', '#1d4ed8', '#a3a3a3', '#92400e']
        }
    },
    light: {
        icon: '🌻',
        name: 'Agri Light',
        description: 'Light agricultural theme for bright farm environments',
        chartColors: {
            grid: 'rgba(0,0,0,0.1)',
            axis: '#374151',
            tooltipBg: 'bg-white/95',
            tooltipBorder: 'border-gray-300',
            tooltipText: 'text-gray-900',
            legend: { color: '#374151' },
            lines: {
                moisture: '#2563eb',
                ph: '#1e40af',
                temp: '#92400e',
                nitrogen: '#7c2d12'
            }
        }
    }
};