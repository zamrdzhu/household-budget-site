/* NestEgg income page: source list with add/remove, six-month chart. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();

  function render() {
    const income = totalIncome(data);
    const spent = totalSpent(data);
    document.getElementById('tiles').innerHTML =
      '<div class="tile"><div class="label">Total income · Nov</div><div class="value">' + money(income) + '</div><div class="sub">' + data.incomeSources.length + ' sources</div></div>' +
      '<div class="tile"><div class="label">Spent so far</div><div class="value">' + money(spent) + '</div><div class="sub">' + Math.round((spent / income) * 100) + '% of income</div></div>' +
      '<div class="tile light"><div class="label">Left to spend</div><div class="value">' + money(income - spent) + '</div><div class="sub">6 days left in November</div></div>' +
      '<div class="tile light"><div class="label">Biggest source</div><div class="value">' + money(Math.max.apply(null, data.incomeSources.map((s) => s.amount))) + '</div><div class="sub">Maya&rsquo;s salary</div></div>';

    document.getElementById('sources').innerHTML = data.incomeSources.map((s) => {
      const pct = Math.round((s.amount / income) * 100);
      return '<div style="margin-bottom:14px"><div class="rowline" style="border:none;padding:0 0 5px"><div class="name">' + s.name +
        '</div><div><strong>' + money(s.amount) + '</strong> <span class="meta">' + pct + '%</span> ' +
        '<button class="danger" data-remove-income="' + s.id + '">Remove</button></div></div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>';
    }).join('');

    const series = data.monthly.map((m) => ({ label: m.month, value: m.income }));
    series.push({ label: 'Nov', value: income, color: '#c98a1b' });
    document.getElementById('income-chart').innerHTML = vbarSVG(series, 560, 220);
  }

  document.getElementById('add-income').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inc-name').value.trim();
    const amount = Math.round(Number(document.getElementById('inc-amount').value));
    if (!name || !(amount > 0)) return;
    data.incomeSources.push({ id: uid('inc'), name, amount });
    saveStore(data);
    e.target.reset();
    render();
  });

  document.getElementById('sources').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-income]');
    if (!btn) return;
    const id = btn.getAttribute('data-remove-income');
    data.incomeSources = data.incomeSources.filter((s) => s.id !== id);
    saveStore(data);
    render();
  });

  render();
});
