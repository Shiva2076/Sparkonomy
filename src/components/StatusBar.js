import React from 'react';
import { Signal, Wifi, Battery } from 'lucide-react';

const StatusBar = () => (
  <div className="bg-gray-200 px-5 py-2 flex justify-between items-center text-sm font-semibold">
    <span className="text-gray-900">9:41</span>
    <div className="flex gap-1 items-center text-gray-900">
      <Signal className="w-4 h-4" />
      <Wifi className="w-4 h-4" />
      <Battery className="w-4 h-4" />
    </div>
  </div>
);

export default StatusBar;