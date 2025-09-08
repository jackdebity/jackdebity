const BudgetManager = require('../src/BudgetManager');

test('tracks income and expenses and computes balance', () => {
  const bm = new BudgetManager();
  bm.addIncome(1000, 'job');
  bm.addExpense(200, 'food');
  expect(bm.getTotalIncome()).toBe(1000);
  expect(bm.getTotalExpenses()).toBe(200);
  expect(bm.getBalance()).toBe(800);
});
