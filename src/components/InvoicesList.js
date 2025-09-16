import React from 'react';
import InvoiceItem from './InvoiceItem';
import down from '../assets/chevron_down.svg';



const InvoicesList = ({ invoices }) => (
  <div className="mb-8">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-semibold text-gray-900">Your Invoices</h3>
      <img src={down} className="w-4 h-4 text-gray-500 cursor-pointer hover:text-gray-700" />
    </div>
    
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="space-y-0">
        {invoices.map((invoice, index) => (
          <InvoiceItem
            key={index}
            clientName={invoice.clientName}
            amount={invoice.amount}
            date={invoice.date}
            status={invoice.status}
          />
        ))}
      </div>
    </div>
  </div>
);

export default InvoicesList;
