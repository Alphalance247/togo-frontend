export  const formatNaira = (amount) => {
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(1)}k`;
  }
  return `₦${amount.toFixed(2)}`;
};