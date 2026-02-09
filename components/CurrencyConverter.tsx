
import React, { useState, useEffect } from 'react';
import { ArrowLeftRight, TrendingUp, Info, RefreshCw } from 'lucide-react';
import { formatCurrency } from '../utils';

const CurrencyConverter: React.FC = () => {
  const [rates, setRates] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState<number>(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');

  const fetchRates = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await res.json();
      setRates(data.rates);
    } catch (err) {
      console.error("Failed to fetch rates", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const convertedValue = (amount / (rates[fromCurrency] || 1)) * (rates[toCurrency] || 1);

  const majorCurrencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'SGD', 'AED'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Live Currency Exchange</h2>
          <p className="text-gray-500">Real-time market rates and instant conversion.</p>
        </div>
        <button 
          onClick={fetchRates}
          className="p-2 bg-white rounded-lg border shadow-sm hover:bg-gray-50 transition"
        >
          <RefreshCw className={`w-5 h-5 text-gray-500 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Converter Tool */}
        <div className="lg:col-span-5 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6 h-fit">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
              <input 
                type="number" 
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
                className="w-full px-4 py-3 text-xl font-bold border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
                <select 
                  value={fromCurrency} 
                  onChange={e => setFromCurrency(e.target.value)}
                  className="w-full p-3 bg-gray-50 border rounded-xl font-medium"
                >
                  {Object.keys(rates).map(curr => <option key={curr} value={curr}>{curr}</option>)}
                </select>
              </div>
              <div className="flex justify-center pt-6">
                <button 
                  onClick={() => {setFromCurrency(toCurrency); setToCurrency(fromCurrency);}}
                  className="p-3 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition"
                >
                  <ArrowLeftRight className="w-5 h-5" />
                </button>
              </div>
              <div className="col-start-1 col-end-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
                <select 
                  value={toCurrency} 
                  onChange={e => setToCurrency(e.target.value)}
                  className="w-full p-3 bg-gray-50 border rounded-xl font-medium"
                >
                  {Object.keys(rates).map(curr => <option key={curr} value={curr}>{curr}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t">
            <p className="text-gray-500 text-sm mb-1">{amount} {fromCurrency} equals</p>
            <h3 className="text-4xl font-extrabold text-blue-900">
              {convertedValue.toLocaleString(undefined, { maximumFractionDigits: 4 })} {toCurrency}
            </h3>
            <p className="text-xs text-gray-400 mt-4 flex items-center">
              <Info className="w-3 h-3 mr-1" />
              Rates provided by ExchangeRate-API. Final values may vary at bank.
            </p>
          </div>
        </div>

        {/* Rates Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center bg-gray-50/50">
            <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span>INR Exchange Rates</span>
            </h3>
            <span className="text-xs text-gray-400 uppercase font-bold">Against 1 USD</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-y">
            {majorCurrencies.map(curr => {
              const rate = rates[curr] || 0;
              return (
                <div key={curr} className="p-6 hover:bg-gray-50 transition cursor-default">
                  <p className="text-xs font-bold text-gray-400 mb-1">{curr}</p>
                  <p className="text-xl font-bold text-gray-900">{rate.toFixed(3)}</p>
                </div>
              );
            })}
            <div className="p-6 bg-blue-50/30 flex items-center justify-center">
               <p className="text-sm font-semibold text-blue-600">Updated Daily</p>
            </div>
          </div>
          <div className="p-6 bg-gray-50 text-center">
            <p className="text-sm text-gray-500">
              1 USD = <span className="font-bold text-gray-900">{rates['INR']?.toFixed(2)} INR</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
