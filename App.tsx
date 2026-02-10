
import React, { useState } from 'react';
import { 
  Calculator, 
  FileText, 
  FileCheck, 
  RefreshCcw, 
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { TabType } from './types';
import EMICalculator from './components/EMICalculator';
import InvoiceGenerator from './components/InvoiceGenerator';
import DocConverter from './components/DocConverter';
import CurrencyConverter from './components/CurrencyConverter';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('emi');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const tabs = [
    { id: 'emi', label: 'EMI Calculator', icon: Calculator },
    { id: 'invoice', label: 'Invoice Generator', icon: FileText },
    { id: 'converter', label: 'Doc Converter', icon: FileCheck },
    { id: 'currency', label: 'Currency Rates', icon: RefreshCcw },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'emi': return <EMICalculator />;
      case 'invoice': return <InvoiceGenerator />;
      case 'converter': return <DocConverter />;
      case 'currency': return <CurrencyConverter />;
      default: return <EMICalculator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-blue-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <LayoutDashboard className="w-6 h-6" />
          <span className="font-bold text-lg">FinDoc Pro</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 transition-transform duration-300 ease-in-out
        w-64 bg-blue-900 text-white flex-shrink-0 z-40
      `}>
        <div className="p-6 flex items-center space-x-3 border-b border-blue-800">
          <LayoutDashboard className="w-8 h-8 text-blue-400" />
          <h1 className="text-xl font-bold tracking-tight">FinDoc Pro</h1>
        </div>
        
        <nav className="mt-6 px-3 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as TabType);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                    : 'text-blue-100 hover:bg-blue-800'}
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-blue-800">
          <p className="text-xs text-blue-300 text-center">© 2024 FinDoc Pro v1.0</p>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8 lg:p-12">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
      <SpeedInsights />
    </div>
  );
};

export default App;
