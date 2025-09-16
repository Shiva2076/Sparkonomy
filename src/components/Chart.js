import React from 'react';

const IncomeTrendChart = () => {
  const data = [
    { month: 'Jan', income: 3500, growth: 0 },
    { month: 'Feb', income: 4800, growth: 37 },
    { month: 'Mar', income: 6700, growth: 40 },
    { month: 'Apr', income: 3200, growth: -52 },
    { month: 'May', income: 5100, growth: 59 },
    { month: 'Jun', income: 0, growth: -100 }
  ];

  const maxIncome = Math.max(...data.map(d => d.income));
  const chartHeight = 200;
  const chartWidth = 400;
  const barWidth = 40;
  const spacing = 20;
  
  // Calculate positions for bars and line
  const getBarHeight = (income) => (income / maxIncome) * (chartHeight - 40);
  const getXPosition = (index) => 60 + index * (barWidth + spacing);
  const getLineY = (growth) => {
    // Map growth (-100% to 100%) to chart coordinates
    const normalized = (growth + 100) / 200; // Convert to 0-1 range
    return chartHeight - 20 - (normalized * (chartHeight - 40));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm max-w-2xl border border-gray-200 rounded-lg">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Income Trend</h2>
        <p className="text-gray-600 text-sm">
          Your monthly income and growth for the last 6 months.
        </p>
      </div>
      
      <div className="relative bg-gray-50 rounded-lg">
        <svg width="100%" height={chartHeight + 60} viewBox={`0 0 ${chartWidth + 120} ${chartHeight + 60}`}>
          {/* Y-axis labels for income */}
          <text x="20" y="30" className="text-xs fill-gray-500" textAnchor="end">$8k</text>
          <text x="20" y="80" className="text-xs fill-gray-500" textAnchor="end">$6k</text>
          <text x="20" y="130" className="text-xs fill-gray-500" textAnchor="end">$4k</text>
          <text x="20" y="180" className="text-xs fill-gray-500" textAnchor="end">$2k</text>
          <text x="20" y="220" className="text-xs fill-gray-500" textAnchor="end">$0k</text>
          
          {/* Y-axis labels for growth rate */}
          <text x={chartWidth + 80} y="30" className="text-xs fill-red-600" textAnchor="start">100%</text>
          <text x={chartWidth + 80} y="80" className="text-xs fill-red-600" textAnchor="start">50%</text>
          <text x={chartWidth + 80} y="130" className="text-xs fill-red-600" textAnchor="start">0%</text>
          <text x={chartWidth + 80} y="180" className="text-xs fill-red-600" textAnchor="start">-50%</text>
          <text x={chartWidth + 80} y="220" className="text-xs fill-red-600" textAnchor="start">-100%</text>
          
          {/* Grid lines */}
          {[30, 80, 130, 180, 220].map(y => (
            <line key={y} x1="30" y1={y} x2={chartWidth + 60} y2={y} stroke="#e5e7eb" strokeWidth="0.5" />
          ))}
          
          {/* Income bars */}
          {data.map((item, index) => {
            const barHeight = getBarHeight(item.income);
            const x = getXPosition(index);
            return (
              <rect
                key={`bar-${index}`}
                x={x}
                y={220 - barHeight}
                width={barWidth}
                height={barHeight}
                fill="url(#purpleGradient)"
                className="hover:opacity-80 transition-opacity"
              />
            );
          })}
          
          {/* Growth rate line */}
          <path
            d={`M ${getXPosition(0) + barWidth/2} ${getLineY(data[0].growth)} ${data.map((item, index) => 
              `L ${getXPosition(index) + barWidth/2} ${getLineY(item.growth)}`
            ).join(' ')}`}
            stroke="#dc2626"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Growth rate dots */}
          {data.map((item, index) => (
            <circle
              key={`dot-${index}`}
              cx={getXPosition(index) + barWidth/2}
              cy={getLineY(item.growth)}
              r="4"
              fill="#dc2626"
            />
          ))}
          
          {/* Month labels */}
          {data.map((item, index) => (
            <text
              key={`label-${index}`}
              x={getXPosition(index) + barWidth/2}
              y={240}
              className="text-xs fill-gray-600"
              textAnchor="middle"
            >
              {item.month}
            </text>
          ))}
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="purpleGradient" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-t from-purple-600 to-purple-400 rounded"></div>
            <span className="text-gray-600">income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-red-600 rounded"></div>
            <span className="text-gray-600">momGrowth</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomeTrendChart;