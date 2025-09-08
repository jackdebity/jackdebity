// Placeholder Node-based demonstration of budgeting logic.
// In a real S25 Ultra React Native app, these modules would be
// connected to UI components for user interaction.

const BudgetManager = require('./src/BudgetManager');
const { calculatePayoff } = require('./src/CreditCardPlanner');

function demo() {
  const manager = new BudgetManager();
  manager.addIncome(5000, 'Salary');
  manager.addExpense(1500, 'Rent');
  const payoff = calculatePayoff(3000, 18, 150);
  console.log('Balance:', manager.getBalance());
  console.log('Payoff months:', payoff.months);
}

module.exports = { demo };
