/* NestEgg expenses page: budget bars, add/delete transactions, filter. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();
  const filterSel = document.getElementById('filter-category');
  const catSel = document.getElementById('exp-category');

  function fillCategories() {
    const opts = data.budgets.map((b) => '<option>' + b.category + '</option>').join('');
    catSel.innerHTML = opts;
    filterSel.innerHTML = '<option value="">All categories</option>' + opts;
  }

  function render() {
    const byCat = spentByCategory(data);
    const spent = totalSpent(data);
    const budget = totalBudget(data);

    const overs = data.budgets.filter((b) => (byCat[b.category] || 0) > b.budget);
    document.getElementById('over-callout').innerHTML = overs.length
      ? '<strong>' + overs.length + ' categor' + (overs.length > 1 ? 'ies are' : 'y is') + ' over budget:</strong> ' +
        overs.map((b) => b.category + ' is ' + money((byCat[b.category] || 0) - b.budget) + ' over').join('; ') +
        '. The Thanksgiving shop pushed Groceries over; Utilities ran high on heating as the nights turned cold.'
      : '<strong>All categories are within budget.</strong> Nice work this month.';

    const rows = data.budgets.map((b) => ({
      label: b.category, value: byCat[b.category] || 0, max: b.budget,
      over: (byCat[b.category] || 0) > b.budget,
    }));
    document.getElementById('budget-bars').innerHTML = hbarSVG(rows, 520);
    document.getElementById('spent-total').textContent = money(spent);
    document.getElementById('budget-left').textContent = budget - spent >= 0
      ? money(budget - spent) + ' of the budget still unspent'
      : money(spent - budget) + ' over the total budget';

    const filter = filterSel.value;
    const list = data.transactions.slice()
      .sort((a, b) => b.date.localeCompare(a.date) || b.name.localeCompare(a.name))
      .filter((t) => !filter || t.category === filter);
    document.getElementById('txn-list').innerHTML = list.length
      ? list.map((t) =>
        '<div class="rowline"><div><div class="name">' + t.name + '</div><div class="meta">' +
        shortDate(t.date) + ' · ' + t.category + '</div></div><div><span class="amount">' + money(t.amount) +
        '</span> <button class="danger" data-delete-txn="' + t.id + '">Delete</button></div></div>').join('') +
        '<p style="font-size:14px;color:var(--muted);margin:12px 0 0">' + list.length + ' transaction' +
        (list.length === 1 ? '' : 's') + ' · ' + money(list.reduce((s, t) => s + t.amount, 0)) + ' in this view</p>'
      : '<p>No transactions in this category yet.</p>';
  }

  document.getElementById('add-expense').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('exp-name').value.trim();
    const category = catSel.value;
    const amount = Number(document.getElementById('exp-amount').value);
    const date = document.getElementById('exp-date').value || '2026-11-25';
    if (!name || !(amount > 0)) return;
    data.transactions.push({ id: uid('t'), date, name, category, amount });
    saveStore(data);
    e.target.reset();
    document.getElementById('exp-date').value = '2026-11-25';
    render();
  });

  document.getElementById('txn-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-delete-txn]');
    if (!btn) return;
    data.transactions = data.transactions.filter((t) => t.id !== btn.getAttribute('data-delete-txn'));
    saveStore(data);
    render();
  });

  filterSel.addEventListener('change', render);

  fillCategories();
  render();
});
