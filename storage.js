// Local adapter. Keep serialization behind this boundary so account sync can be
// added without changing budgeting, imports, and reminders.
window.BudgetStorage = {
  load(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); }
    catch { return null; }
  },
  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};
