
export type TabType = 'emi' | 'invoice' | 'converter' | 'currency';

export interface EMIResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  schedule: AmortizationEntry[];
}

export interface AmortizationEntry {
  month: number;
  interest: number;
  principal: number;
  balance: number;
}

export interface InvoiceItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
}

export interface InvoiceData {
  invoiceNo: string;
  date: string;
  businessName: string;
  businessAddress: string;
  businessGST: string;
  clientName: string;
  clientAddress: string;
  clientGST: string;
  items: InvoiceItem[];
  gstRate: number; // Percentage
  isInterState: boolean;
}

export interface CurrencyData {
  [key: string]: number;
}
