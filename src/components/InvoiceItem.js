import React from 'react';
import Frame from '../assets/Frame.svg';
import Frame1 from '../assets/asdf.svg';

const InvoiceItem = ({ clientName, amount, date, status }) => {
  const getStatusStyles = (status) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
      case 'unpaid':
        return 'bg-gray-100 text-gray-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'rejected':
      case 'disputed':
        return 'bg-red-100 text-red-800';
      case 'review':
      case 'awaited':
        return 'bg-yellow-500 text-yellow-700';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'partially paid':
        return 'bg-yellow-100 text-yellow-800';
      case 'update status':
        return 'bg-purple-500 text-white'; // Purple background with white text
      default:
        return 'bg-purple-100 text-purple-800';
    }
  };

  // Chevron Down SVG Component
  const ChevronDown = () => (
    <svg 
      width="12" 
      height="12" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="text-white"
    >
      <path 
        d="M6 9L12 15L18 9" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div className="flex justify-between items-center py-4 border-b border-gray-100 last:border-b-0">
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-0.5">
          {clientName}
        </h4>
        <p className="text-xs text-gray-500">
          {amount}, Due: {date}
        </p>
      </div>
      <div className="flex items-center gap-3">
        {status.toLowerCase() === 'update status' ? (
          <button className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusStyles(status)} cursor-pointer hover:opacity-90 transition-opacity`}>
            {status}
            <ChevronDown />
          </button>
        ) : (
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyles(status)}`}>
            {status}
          </span>
        )}
        
        {status.toLowerCase() === 'overdue' && (
          <img src={Frame} alt="Frame" className="w-6 h-6 cursor-pointer hover:opacity-60" />
        )}
        {status.toLowerCase() === 'awaited' && (
          <img src={Frame} alt="Frame" className="w-6 h-6 cursor-pointer hover:opacity-60" />
        )}
        {status.toLowerCase() === 'draft' && (
          <img src={Frame1} alt="Frame1" className="w-6 h-6 cursor-pointer hover:opacity-60" />
        )}
      </div>
    </div>
  );
};

export default InvoiceItem;