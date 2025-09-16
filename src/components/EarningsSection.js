import React from 'react';

const EarningsSection = ({ totalEarnings, paymentReceived, paymentSpending }) => (
  <div className="mb-6">
    {/* Total Earnings Section with Border */}
    <div className="border border-gray-200 rounded-lg p-4 mb-4 bg-white">
      <p className="text-sm text-gray-600 mb-2">Total Earnings</p>
      <h2 className="text-3xl font-bold text-purple-600">$1,25,000</h2>
    </div>
    
    {/* Payment Sections with Borders */}
    <div className="flex gap-4">
      <div className="flex-1 border border-gray-200 rounded-lg p-4 bg-white">
        <p className="text-sm text-gray-600 mb-2">Payment Awaited</p>
        <p className="text-2xl font-bold text-purple-600">$25,000</p>
      </div>
      <div className="flex-1 border border-gray-200 rounded-lg p-4 bg-white">
        <p className="text-sm text-gray-600 mb-2">Payment Overdue</p>
        <p className="text-2xl font-bold text-purple-600">$25,000</p>
      </div>
    </div>
  </div>
);

export default EarningsSection;