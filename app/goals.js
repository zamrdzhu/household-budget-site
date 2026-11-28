/* NestEgg goals page: progress cards, add money, create/remove goals. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();
  const listEl = document.getElementById('goal-list');

  function render() {
    const saved = totalSaved(data);
    const target = data.goals.reduce((s, g) => s + g.target, 0);
    const pct = target ? Math.round((saved / target) * 100) : 0;
    document.getElementById('tiles').innerHTML =
      '<div class="tile"><div class="label">Saved in total</div><div class="value">' + money(saved) + '</div><div class="sub">' + data.goals.length + ' goals</div></div>' +
      '<div class="tile"><div class="label">Combined target</div><div class="value">' + money(target) + '</div><div class="sub">' + pct + '% of the way there</div></div>' +
      '<div class="tile light"><div class="label">Still to save</div><div class="value">' + money(target - saved) + '</div><div class="sub">At $500 a month: about ' + Math.max(1, Math.ceil((target - saved) / 500)) + ' months</div></div>' +
      '<div class="tile light"><div class="label">Closest goal</div><div class="value">' + (data.goals.length ? Math.max.apply(null, data.goals.map((g) => Math.round((g.saved / g.target) * 100))) + '%' : '—') + '</div><div class="sub">Emergency fund leads the way</div></div>';

    listEl.innerHTML = data.goals.map((g) => {
      const p = Math.round((g.saved / g.target) * 100);
      const done = g.saved >= g.target;
      return '<section class="card"><h2>' + g.name + ' ' + (done ? '<span class="pill paid">Reached!</span>' : '') + '</h2>' +
        '<p style="color:var(--muted);margin:0 0 12px">' + g.note + '</p>' +
        '<div class="rowline" style="border:none;padding:0 0 6px"><div><strong>' + money(g.saved) + '</strong> <span class="meta">saved of ' + money(g.target) + '</span></div><div class="amount">' + p + '%</div></div>' +
        '<div class="progress"><div style="width:' + Math.min(100, p) + '%"></div></div>' +
        '<form class="inline" data-add-money="' + g.id + '" style="margin-top:14px">' +
        '<label>Add money ($) <input type="number" required min="1" max="1000000" step="1" placeholder="100" style="width:110px"></label>' +
        '<button type="submit">Add to goal</button>' +
        '<button type="button" class="ghost" data-remove-goal="' + g.id + '">Remove goal</button></form></section>';
    }).join('');
  }

  listEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target.closest('[data-add-money]');
    if (!form) return;
    const goal = data.goals.find((g) => g.id === form.getAttribute('data-add-money'));
    const amount = Math.round(Number(form.querySelector('input').value));
    if (!goal || !(amount > 0)) return;
    goal.saved += amount;
    saveStore(data);
    render();
  });

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-goal]');
    if (!btn) return;
    data.goals = data.goals.filter((g) => g.id !== btn.getAttribute('data-remove-goal'));
    saveStore(data);
    render();
  });

  document.getElementById('add-goal').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('goal-name').value.trim();
    const target = Math.round(Number(document.getElementById('goal-target').value));
    const note = document.getElementById('goal-note').value.trim() || 'A new goal for the family.';
    if (!name || !(target > 0)) return;
    data.goals.push({ id: uid('g'), name, saved: 0, target, note });
    saveStore(data);
    e.target.reset();
    render();
  });

  render();
});
