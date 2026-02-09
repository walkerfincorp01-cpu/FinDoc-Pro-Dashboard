
import React, { useState, useMemo } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { calculateFlatEMI, calculateReducingEMI, formatCurrency } from '../utils';

const EMICalculator: React.FC = () => {
  const [principal, setPrincipal] = useState<number>(1000000);
  const [rate, setRate] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(5);
  const [isFlat, setIsFlat] = useState<boolean>(false);

  const results = useMemo(() => {
    return isFlat 
      ? calculateFlatEMI(principal, rate, tenure)
      : calculateReducingEMI(principal, rate, tenure);
  }, [principal, rate, tenure, isFlat]);

  const pieData = [
    { name: 'Principal Amount', value: principal },
    { name: 'Total Interest', value: results.totalInterest },
  ];

  const COLORS = ['#2563eb', '#f97316'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">EMI Calculator</h2>
        <p className="text-gray-500">Calculate your loan repayments with professional precision.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setIsFlat(false)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isFlat ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
            >
              Reducing Rate
            </button>
            <button 
              onClick={() => setIsFlat(true)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isFlat ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
            >
              Flat Rate
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Loan Amount (Principal)</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400">₹</span>
              <input 
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <input 
              type="range" min="10000" max="10000000" step="50000" 
              value={principal} onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full mt-4 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Interest Rate (%)</label>
            <input 
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input 
              type="range" min="1" max="25" step="0.1" 
              value={rate} onChange={(e) => setRate(Number(e.target.value))}
              className="w-full mt-4 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Tenure (Years)</label>
            <input 
              type="number"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input 
              type="range" min="1" max="30" step="1" 
              value={tenure} onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full mt-4 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Visualization & Results */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Repayment Summary</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2 w-full">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Monthly EMI</span>
                <span className="font-bold text-blue-600">{formatCurrency(results.monthlyPayment)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Interest</span>
                <span className="font-bold text-orange-500">{formatCurrency(results.totalInterest)}</span>
              </div>
              <div className="flex justify-between text-sm border-t pt-2 mt-2">
                <span className="text-gray-700 font-semibold">Total Amount</span>
                <span className="font-bold text-gray-900">{formatCurrency(results.totalPayment)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4">Principle vs Interest</h3>
             <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={results.schedule.filter((_, i) => i % 12 === 0)}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} />
                   <XAxis dataKey="month" label={{ value: 'Months', position: 'insideBottom', offset: -5 }} />
                   <YAxis hide />
                   <Tooltip formatter={(value: number) => formatCurrency(value)} />
                   <Bar dataKey="principal" fill="#2563eb" stackId="a" name="Principal" />
                   <Bar dataKey="interest" fill="#f97316" stackId="a" name="Interest" />
                 </BarChart>
               </ResponsiveContainer>
             </div>
             <p className="text-xs text-gray-400 mt-4 text-center">Breakdown shown yearly for clarity</p>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800">Amortization Schedule</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Month</th>
                <th className="px-6 py-4">Interest</th>
                <th className="px-6 py-4">Principal</th>
                <th className="px-6 py-4">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {results.schedule.slice(0, 12).map((entry) => (
                <tr key={entry.month} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{entry.month}</td>
                  <td className="px-6 py-4 text-orange-600">{formatCurrency(entry.interest)}</td>
                  <td className="px-6 py-4 text-blue-600">{formatCurrency(entry.principal)}</td>
                  <td className="px-6 py-4 text-gray-700">{formatCurrency(entry.balance)}</td>
                </tr>
              ))}
              {results.schedule.length > 12 && (
                <tr className="bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 text-center text-gray-400 italic">
                    Showing first 12 months. {results.schedule.length - 12} more months calculated.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
