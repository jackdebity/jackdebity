class BudgetManager {
  constructor() {
    this.income = [];
    this.expenses = [];
  }

  addIncome(amount, description = "") {
    this.income.push({ amount: Number(amount), description });
  }

  addExpense(amount, description = "") {
    this.expenses.push({ amount: Number(amount), description });
  }

  getTotalIncome() {
    return this.income.reduce((sum, item) => sum + item.amount, 0);
  }

  getTotalExpenses() {
    return this.expenses.reduce((sum, item) => sum + item.amount, 0);
  }

  getBalance() {
    return this.getTotalIncome() - this.getTotalExpenses();
  }
}

module.exports = BudgetManager;
