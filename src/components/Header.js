import React from 'react';
import { ChevronLeft, User } from 'lucide-react';
import shape from '../assets/Shape.svg';

const Header = ({ title, onBack }) => (
  <div className="bg-gray-50 px-5 py-4 flex items-center justify-between border-b border-gray-200">
    <button 
      onClick={onBack}
      className="flex items-center text-purple-600 hover:text-purple-700 transition-colors"
    >
      <ChevronLeft className="w-5 h-5 mr-1" />
      Back
    </button>
    <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
      {/* <User className="w-4 h-4 text-white" /> */}
      <img src={shape} alt="Profile" className="w-8 h-8 rounded-full object-cover" />
    </div>
  </div>
);

export default Header;