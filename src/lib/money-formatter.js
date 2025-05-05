export const formatNaira = (amount) => {
  const numericAmount = Number(amount);

  if (isNaN(numericAmount) || numericAmount === 0) {
    return "₦0.00";
  }

  if (numericAmount >= 1000) {
    return `₦${(numericAmount / 1000).toFixed(1)}k`;
  } else {
    return `₦${numericAmount.toFixed(2)}`;
  }
};
