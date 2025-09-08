const { calculatePayoff } = require('../src/CreditCardPlanner');

test('calculates months and interest to pay off credit card', () => {
  const result = calculatePayoff(1000, 12, 100);
  expect(result.months).toBe(11);
  expect(result.totalInterest).toBeCloseTo(58.98, 2);
});

