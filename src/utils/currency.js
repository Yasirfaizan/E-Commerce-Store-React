// Current USD to PKR conversion rate (as of Oct 2025)
const USD_TO_PKR_RATE = 280.50;

export const convertToPKR = (usdAmount) => {
  if (typeof usdAmount !== 'number') return 0;
  return (usdAmount * USD_TO_PKR_RATE);
};

export const formatPKR = (amount) => {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
};

// Utility function that combines conversion and formatting
export const formatUSDtoPKR = (usdAmount) => {
  const pkrAmount = convertToPKR(usdAmount);
  return formatPKR(pkrAmount);
};