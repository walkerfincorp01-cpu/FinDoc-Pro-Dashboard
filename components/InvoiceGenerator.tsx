
import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Printer, Download } from 'lucide-react';
import { InvoiceItem, InvoiceData } from '../types';
import { numberToWords, formatCurrency } from '../utils';

const InvoiceGenerator: React.FC = () => {
  const [invoice, setInvoice] = useState<InvoiceData>({
    invoiceNo: 'INV-2024-001',
    date: new Date().toISOString().split('T')[0],
    businessName: 'TECH SOLUTIONS PVT LTD',
    businessAddress: '123 Business Hub, MG Road, Bangalore, KA - 560001',
    businessGST: '29AAAAA0000A1Z5',
    clientName: 'Modern Enterprises',
    clientAddress: '45 Industrial Estate, Pune, MH - 411001',
    clientGST: '27BBBBB0000B1Z2',
    items: [
      { id: '1', description: 'Web Development Services', hsn: '9983', qty: 1, rate: 50000 },
    ],
    gstRate: 18,
    isInterState: true,
  });

  const subTotal = useMemo(() => {
    return invoice.items.reduce((sum, item) => sum + item.qty * item.rate, 0);
  }, [invoice.items]);

  const taxAmount = (subTotal * invoice.gstRate) / 100;
  const grandTotal = subTotal + taxAmount;

  const addItem = () => {
    setInvoice({
      ...invoice,
      items: [...invoice.items, { id: Date.now().toString(), description: '', hsn: '', qty: 1, rate: 0 }]
    });
  };

  const removeItem = (id: string) => {
    setInvoice({ ...invoice, items: invoice.items.filter(i => i.id !== id) });
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setInvoice({
      ...invoice,
      items: invoice.items.map(i => i.id === id ? { ...i, [field]: value } : i)
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 no-print">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Tax Invoice Generator</h2>
          <p className="text-gray-500">Professional GST compliant billing tool.</p>
        </div>
        <button 
          onClick={handlePrint}
          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Export PDF</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Business Info */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Business Details</h3>
          <input 
            placeholder="Business Name"
            className="w-full px-4 py-2 border rounded-lg"
            value={invoice.businessName}
            onChange={e => setInvoice({ ...invoice, businessName: e.target.value })}
          />
          <textarea 
            placeholder="Address"
            className="w-full px-4 py-2 border rounded-lg h-24"
            value={invoice.businessAddress}
            onChange={e => setInvoice({ ...invoice, businessAddress: e.target.value })}
          />
          <input 
            placeholder="GSTIN"
            className="w-full px-4 py-2 border rounded-lg"
            value={invoice.businessGST}
            onChange={e => setInvoice({ ...invoice, businessGST: e.target.value })}
          />
        </div>

        {/* Client Info */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Client Details</h3>
          <input 
            placeholder="Client Name"
            className="w-full px-4 py-2 border rounded-lg"
            value={invoice.clientName}
            onChange={e => setInvoice({ ...invoice, clientName: e.target.value })}
          />
          <textarea 
            placeholder="Client Address"
            className="w-full px-4 py-2 border rounded-lg h-24"
            value={invoice.clientAddress}
            onChange={e => setInvoice({ ...invoice, clientAddress: e.target.value })}
          />
          <input 
            placeholder="Client GSTIN"
            className="w-full px-4 py-2 border rounded-lg"
            value={invoice.clientGST}
            onChange={e => setInvoice({ ...invoice, clientGST: e.target.value })}
          />
        </div>
      </div>

      {/* Items Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Items & Services</h3>
          <button 
            onClick={addItem}
            className="flex items-center space-x-1 text-blue-600 font-semibold hover:underline"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs uppercase border-b">
                <th className="pb-4 px-2">Description</th>
                <th className="pb-4 px-2 w-24">HSN</th>
                <th className="pb-4 px-2 w-20">Qty</th>
                <th className="pb-4 px-2 w-32">Rate</th>
                <th className="pb-4 px-2 w-32">Total</th>
                <th className="pb-4 px-2 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map(item => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-4 px-2">
                    <input 
                      className="w-full border-0 focus:ring-0 bg-transparent"
                      value={item.description}
                      onChange={e => updateItem(item.id, 'description', e.target.value)}
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input 
                      className="w-full border-0 focus:ring-0 bg-transparent"
                      value={item.hsn}
                      onChange={e => updateItem(item.id, 'hsn', e.target.value)}
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input 
                      type="number"
                      className="w-full border-0 focus:ring-0 bg-transparent"
                      value={item.qty}
                      onChange={e => updateItem(item.id, 'qty', Number(e.target.value))}
                    />
                  </td>
                  <td className="py-4 px-2">
                    <input 
                      type="number"
                      className="w-full border-0 focus:ring-0 bg-transparent"
                      value={item.rate}
                      onChange={e => updateItem(item.id, 'rate', Number(e.target.value))}
                    />
                  </td>
                  <td className="py-4 px-2 font-medium">
                    {formatCurrency(item.qty * item.rate)}
                  </td>
                  <td className="py-4 px-2">
                    <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Totals & Tax Logic */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">Tax Configuration</h4>
            <div className="flex space-x-6">
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" checked={invoice.isInterState} 
                  onChange={e => setInvoice({ ...invoice, isInterState: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <label className="text-sm font-medium">Inter-state (IGST)</label>
              </div>
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium">GST Rate:</label>
                <select 
                  value={invoice.gstRate} 
                  onChange={e => setInvoice({ ...invoice, gstRate: Number(e.target.value) })}
                  className="bg-transparent font-bold"
                >
                  <option value={0}>0%</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18%</option>
                  <option value={28}>28%</option>
                </select>
              </div>
            </div>
          </div>
          <div className="text-gray-500 italic text-sm">
            Amount in Words: <span className="text-gray-900 font-semibold">{numberToWords(grandTotal)}</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
          <div className="flex justify-between text-gray-500">
            <span>Sub-total</span>
            <span>{formatCurrency(subTotal)}</span>
          </div>
          {invoice.isInterState ? (
            <div className="flex justify-between text-gray-500">
              <span>IGST ({invoice.gstRate}%)</span>
              <span>{formatCurrency(taxAmount)}</span>
            </div>
          ) : (
            <>
              <div className="flex justify-between text-gray-500">
                <span>CGST ({invoice.gstRate / 2}%)</span>
                <span>{formatCurrency(taxAmount / 2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>SGST ({invoice.gstRate / 2}%)</span>
                <span>{formatCurrency(taxAmount / 2)}</span>
              </div>
            </>
          )}
          <div className="flex justify-between text-xl font-bold pt-3 border-t">
            <span>Total Payable</span>
            <span className="text-blue-600">{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </div>

      {/* Hidden Print Template */}
      <div className="print-only hidden p-10 bg-white min-h-screen text-black">
        <div className="flex justify-between border-b-2 border-gray-800 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold uppercase mb-2">Tax Invoice</h1>
            <p className="text-xl font-semibold">{invoice.businessName}</p>
            <p className="max-w-md text-gray-600">{invoice.businessAddress}</p>
            <p className="font-bold">GSTIN: {invoice.businessGST}</p>
          </div>
          <div className="text-right">
            <div className="mb-4">
              <p className="text-gray-500 uppercase tracking-widest text-sm">Invoice Number</p>
              <p className="text-xl font-bold">{invoice.invoiceNo}</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase tracking-widest text-sm">Date</p>
              <p className="text-xl font-bold">{invoice.date}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 mb-10">
          <div>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold mb-2">Bill To</p>
            <p className="text-lg font-bold">{invoice.clientName}</p>
            <p className="text-gray-600 whitespace-pre-wrap">{invoice.clientAddress}</p>
            <p className="font-bold">GSTIN: {invoice.clientGST}</p>
          </div>
        </div>

        <table className="w-full mb-10 border-collapse">
          <thead>
            <tr className="bg-gray-100 border-y border-gray-300">
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-center">HSN</th>
              <th className="p-3 text-center">Qty</th>
              <th className="p-3 text-right">Rate</th>
              <th className="p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map(item => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="p-3">{item.description}</td>
                <td className="p-3 text-center">{item.hsn}</td>
                <td className="p-3 text-center">{item.qty}</td>
                <td className="p-3 text-right">{formatCurrency(item.rate)}</td>
                <td className="p-3 text-right">{formatCurrency(item.qty * item.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-80 space-y-3">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-bold">{formatCurrency(subTotal)}</span>
            </div>
            {invoice.isInterState ? (
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">IGST ({invoice.gstRate}%):</span>
                <span className="font-bold">{formatCurrency(taxAmount)}</span>
              </div>
            ) : (
              <>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">CGST ({invoice.gstRate / 2}%):</span>
                  <span className="font-bold">{formatCurrency(taxAmount / 2)}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">SGST ({invoice.gstRate / 2}%):</span>
                  <span className="font-bold">{formatCurrency(taxAmount / 2)}</span>
                </div>
              </>
            )}
            <div className="flex justify-between bg-gray-100 p-3 rounded text-xl font-bold">
              <span>Grand Total:</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-10 border-t">
          <p className="text-xs uppercase font-bold text-gray-500 mb-1">Amount in Words</p>
          <p className="font-bold">{numberToWords(grandTotal)}</p>
          <div className="mt-10 flex justify-between items-end">
            <div className="text-xs text-gray-400">
              * This is a computer-generated invoice and requires no signature.
            </div>
            <div className="text-center w-48">
              <div className="border-b border-black h-12 mb-2"></div>
              <p className="text-xs font-bold uppercase">Authorized Signatory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceGenerator;
