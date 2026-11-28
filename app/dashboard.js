/* NestEgg dashboard: tiles, spending donut, top budget bars, recent
   transactions, goal progress and bills still to pay. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();
  const income = totalIncome(data);
  const spent = totalSpent(data);
  const left = income - spent;
  const due = billsDue(data);
  const byCat = spentByCategory(data);

  document.getElementById('tiles').innerHTML =
    '<div class="tile"><div class="label">Income · Nov</div><div class="value">' + money(income) + '</div><div class="sub">4 sources · Maya &amp; Daniel</div></div>' +
    '<div class="tile"><div class="label">Spent · Nov 1–25</div><div class="value">' + money(spent) + '</div><div class="sub">' + data.transactions.length + ' transactions</div></div>' +
    '<div class="tile light"><div class="label">Left to spend</div><div class="value">' + money(left) + '</div><div class="sub">' + Math.round((left / income) * 100) + '% of income unspent</div></div>' +
    '<div class="tile warn"><div class="label">Bills still to pay</div><div class="value">' + money(due) + '</div><div class="sub">' + data.bills.filter((b) => !b.paid).map((b) => b.name).join(' + ') + '</div></div>';

  const segments = data.budgets
    .map((b, i) => ({ label: b.category, value: byCat[b.category] || 0, color: CHART_COLORS[i % CHART_COLORS.length] }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  document.getElementById('donut').innerHTML = donutSVG(segments, 210);
  document.getElementById('legend').innerHTML = segments.map((s) =>
    '<li><span class="swatch" style="background:' + s.color + '"></span>' + s.label +
    '<span class="amt">' + money(s.value) + '</span></li>').join('');

  const top = data.budgets
    .map((b) => ({ label: b.category, value: byCat[b.category] || 0, max: b.budget, over: (byCat[b.category] || 0) > b.budget }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
  document.getElementById('topbars').innerHTML = hbarSVG(top, 480);

  const recent = data.transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  document.getElementById('recent').innerHTML = recent.map((t) =>
    '<div class="rowline"><div><div class="name">' + t.name + '</div><div class="meta">' +
    shortDate(t.date) + ' · ' + t.category + '</div></div><div class="amount">' + money(t.amount) + '</div></div>').join('');

  document.getElementById('goals').innerHTML = data.goals.slice(0, 3).map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return '<div style="margin-bottom:14px"><div class="rowline" style="border:none;padding:0 0 5px"><div class="name">' + g.name +
      '</div><div><strong>' + money(g.saved) + '</strong> <span class="meta">of ' + money(g.target) + ' · ' + pct + '%</span></div></div>' +
      '<div class="progress"><div style="width:' + pct + '%"></div></div></div>';
  }).join('');

  const unpaid = data.bills.filter((b) => !b.paid);
  document.getElementById('bills').innerHTML = unpaid.length
    ? unpaid.map((b) => '<div class="rowline"><div><div class="name">' + b.name + '</div><div class="meta">Due Nov ' + b.dueDay + '</div></div><div><span class="pill due">Due</span> <span class="amount">' + money(b.amount) + '</span></div></div>').join('')
    : '<p class="callout green" style="margin:0"><strong>All caught up.</strong> Every November bill is paid.</p>';

  document.getElementById('reset-link').addEventListener('click', (e) => {
    e.preventDefault();
    resetStore();
    location.reload();
  });
});
