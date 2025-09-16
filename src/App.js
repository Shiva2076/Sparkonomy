import React, { useState } from 'react';
import StatusBar from './components/StatusBar';
import Header from './components/Header';
import CreateInvoiceButton from './components/CreateInvoiceButton';
import QuickActions from './components/QuickActions';
import EarningsSection from './components/EarningsSection';
import Chart from './components/Chart';
import InvoicesList from './components/InvoicesList';
import Footer from './components/Footer';

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');

  const handleBack = () => {
    console.log('Back button clicked');
  };

  const handleCreateInvoice = () => {
    console.log('Create invoice clicked');
  };

  // Sample data
  const earningsData = {
    totalEarnings: '$1,25,000',
    paymentReceived: '$25,000',
    paymentSpending: '$25,000'
  };

  const invoicesData = [
    { clientName: 'Client Name', amount: '₹1,25,000', date: '2024-06-15', status: 'Update Status' },
    { clientName: 'Client Name', amount: '₹1,25,000', date: '2024-06-15', status: 'Unpaid' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Disputed' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Paid' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Paid' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Partially Paid' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Paid' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Overdue' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Awaited' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Draft' },
    { clientName: 'Income Trend', amount: '₹1,25,000', date: '2024-06-15', status: 'Paid' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-700 p-5">
      <div className="max-w-sm mx-auto bg-gray-50 rounded-3xl overflow-hidden shadow-2xl">
        <StatusBar />
        <Header title="Dashboard" onBack={handleBack} />
        
        <div className="bg-white px-5 py-5">
          <CreateInvoiceButton onClick={handleCreateInvoice} />
          <div className="w-full text-center py-6">
    <p className="text-sm text-purple-600 font-small">
      Or Upload an existing invoice and set payment reminder
    </p>
  </div>
          <QuickActions />
          <EarningsSection {...earningsData} />
          <Chart />
          <InvoicesList invoices={invoicesData} />
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default App;