/* NestEgg bills page: November calendar, mark-paid / undo, add bill. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();

  function render() {
    const total = data.bills.reduce((s, b) => s + b.amount, 0);
    const paid = data.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
    const due = total - paid;
    const unpaid = data.bills.filter((b) => !b.paid);
    document.getElementById('tiles').innerHTML =
      '<div class="tile"><div class="label">Bills total · Nov</div><div class="value">' + money(total) + '</div><div class="sub">' + data.bills.length + ' recurring bills</div></div>' +
      '<div class="tile"><div class="label">Paid</div><div class="value">' + money(paid) + '</div><div class="sub">' + data.bills.filter((b) => b.paid).length + ' of ' + data.bills.length + ' bills</div></div>' +
      '<div class="tile warn"><div class="label">Still to pay</div><div class="value">' + money(due) + '</div><div class="sub">' + (unpaid.length ? unpaid.map((b) => b.name + ' Nov ' + b.dueDay).join(' · ') : 'Nothing left') + '</div></div>' +
      '<div class="tile light"><div class="label">Next due</div><div class="value">' + (unpaid.length ? 'Nov ' + Math.min.apply(null, unpaid.map((b) => b.dueDay)) : '—') + '</div><div class="sub">' + (unpaid.length ? unpaid.slice().sort((a, b) => a.dueDay - b.dueDay)[0].name : 'All paid') + '</div></div>';

    /* Calendar: November 2026 has 30 days; Nov 1 is a Sunday, so no leading blanks. */
    const daysInMonth = 30;
    const today = 25;
    const byDay = {};
    for (const b of data.bills) (byDay[b.dueDay] = byDay[b.dueDay] || []).push(b);
    let cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => '<div class="dow">' + d + '</div>').join('');
    for (let d = 1; d <= daysInMonth; d++) {
      const bills = (byDay[d] || []).map((b) =>
        '<span class="bill ' + (b.paid ? 'paid' : 'due') + '">' + (b.paid ? '✓ ' : '') + b.name + ' ' + money(b.amount) + '</span>').join('');
      cells += '<div class="day' + (d === today ? ' today' : '') + '"><span class="n">' + d + '</span>' + bills + '</div>';
    }
    document.getElementById('calendar').innerHTML = cells;

    document.getElementById('bill-list').innerHTML = data.bills.slice()
      .sort((a, b) => a.dueDay - b.dueDay).map((b) =>
        '<div class="rowline"><div><div class="name">' + b.name + '</div><div class="meta">Due Nov ' + b.dueDay +
        ' · ' + (b.paid ? 'Paid' : 'Not paid yet') + '</div></div><div><span class="pill ' + (b.paid ? 'paid' : 'due') + '">' +
        (b.paid ? 'Paid' : 'Due') + '</span> <span class="amount">' + money(b.amount) + '</span> ' +
        (b.paid
          ? '<button class="ghost small" data-undo-bill="' + b.id + '">Undo</button>'
          : '<button class="small" data-pay-bill="' + b.id + '">Mark paid</button>') +
        '</div></div>').join('');
  }

  document.getElementById('bill-list').addEventListener('click', (e) => {
    const pay = e.target.closest('[data-pay-bill]');
    const undo = e.target.closest('[data-undo-bill]');
    const btn = pay || undo;
    if (!btn) return;
    const bill = data.bills.find((b) => b.id === (pay ? pay.getAttribute('data-pay-bill') : undo.getAttribute('data-undo-bill')));
    if (!bill) return;
    bill.paid = !!pay;
    saveStore(data);
    render();
  });

  document.getElementById('add-bill').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bill-name').value.trim();
    const amount = Number(document.getElementById('bill-amount').value);
    const dueDay = Math.round(Number(document.getElementById('bill-day').value));
    if (!name || !(amount > 0) || !(dueDay >= 1 && dueDay <= 30)) return;
    data.bills.push({ id: uid('b'), name, amount, dueDay, paid: false });
    saveStore(data);
    e.target.reset();
    document.getElementById('bill-day').value = '15';
    render();
  });

  render();
});
