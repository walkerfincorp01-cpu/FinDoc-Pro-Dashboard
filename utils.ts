
export const calculateFlatEMI = (p: number, r: number, t: number) => {
  const totalInterest = (p * r * t) / 100;
  const totalPayment = p + totalInterest;
  const monthlyPayment = totalPayment / (t * 12);
  
  const schedule = [];
  const monthlyPrincipal = p / (t * 12);
  const monthlyInterest = totalInterest / (t * 12);
  let balance = p;

  for (let i = 1; i <= t * 12; i++) {
    balance -= monthlyPrincipal;
    schedule.push({
      month: i,
      interest: monthlyInterest,
      principal: monthlyPrincipal,
      balance: Math.max(0, balance),
    });
  }

  return { monthlyPayment, totalInterest, totalPayment, schedule };
};

export const calculateReducingEMI = (p: number, r: number, t: number) => {
  const monthlyRate = r / 12 / 100;
  const months = t * 12;
  const emi = p * monthlyRate * (Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1));
  
  const totalPayment = emi * months;
  const totalInterest = totalPayment - p;

  const schedule = [];
  let balance = p;
  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    const principal = emi - interest;
    balance -= principal;
    schedule.push({
      month: i,
      interest,
      principal,
      balance: Math.max(0, balance),
    });
  }

  return { monthlyPayment: emi, totalInterest, totalPayment, schedule };
};

export const numberToWords = (num: number): string => {
  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const convert = (n: number): string => {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + a[n % 10] : '');
    if (n < 1000) return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 !== 0 ? 'and ' + convert(n % 100) : '');
    if (n < 100000) return convert(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 !== 0 ? convert(n % 1000) : '');
    if (n < 10000000) return convert(Math.floor(n / 100000)) + 'Lakh ' + (n % 100000 !== 0 ? convert(n % 100000) : '');
    return convert(Math.floor(n / 10000000)) + 'Crore ' + (n % 10000000 !== 0 ? convert(n % 10000000) : '');
  };

  const str = convert(Math.floor(num));
  return str ? str + 'Only' : 'Zero Only';
};

export const formatCurrency = (num: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(num);
};
