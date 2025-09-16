import React, { useState } from 'react';
import { Calendar, Crown } from 'lucide-react';

const TimePeriod = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('3Months');

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-gray-400">Time Period</h3>
        <span className="text-sm text-gray-400">dd:mm:yyyy - dd:mm:yyyy</span>
      </div>
      
      <div className="flex gap-4 mb-6">
        <button 
          onClick={() => setSelectedPeriod('1Month')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedPeriod === '1Month' 
              ? 'bg-gray-100 text-gray-600' 
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          1Month
        </button>
        
        <button 
          onClick={() => setSelectedPeriod('3Months')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedPeriod === '3Months' 
              ? 'bg-purple-100 text-purple-600' 
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          3Months
        </button>
        
        <button 
          onClick={() => setSelectedPeriod('1Year')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
            selectedPeriod === '1Year' 
              ? 'bg-gray-100 text-gray-600' 
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          1Year
          <Crown className="w-4 h-4 text-purple-500" />
        </button>
      </div>
      
      <button 
        onClick={() => setSelectedPeriod('Custom')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          selectedPeriod === 'Custom' 
            ? 'bg-gray-100 text-gray-600' 
            : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
        }`}
      >
        <Calendar className="w-4 h-4" />
        Custom
      </button>
    </div>
  );
};

export default TimePeriod;