import React from 'react';
import { Plus } from 'lucide-react';

const CreateInvoiceButton = ({ onClick }) => (
  <div 
    onClick={onClick}
    className="w-full bg-gray-100 border-2 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
  >
    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
      <Plus className="w-8 h-8 text-white" />
    </div>
    <h2 className="text-2xl font-bold text-purple-600 mb-3">Create New Invoice</h2>
    <p className=" text-gray-500 text-base">Start by creating and sending new invoice</p>
  </div>
);

export default CreateInvoiceButton;