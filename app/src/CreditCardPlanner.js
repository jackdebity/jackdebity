function calculatePayoff(balance, annualRate, monthlyPayment) {
  let months = 0;
  let totalInterest = 0;
  let remaining = Number(balance);
  const monthlyRate = Number(annualRate) / 12 / 100;

  if (monthlyPayment <= 0) {
    throw new Error('Monthly payment must be greater than zero');
  }

  // prevent infinite loops by capping at 600 months (~50 years)
  while (remaining > 0 && months < 600) {
    const interest = remaining * monthlyRate;
    totalInterest += interest;
    remaining = remaining + interest - monthlyPayment;
    months += 1;
    if (months >= 600) break;
  }

  if (remaining > 0) {
    return { months: Infinity, totalInterest };
  }
  return { months, totalInterest };
}

module.exports = { calculatePayoff };
