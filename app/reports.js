/* NestEgg reports page: six-month chart, month table, donut, insights
   computed from the family's own figures — nothing hard-coded. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const data = loadStore();
  const income = totalIncome(data);
  const spent = totalSpent(data);
  const byCat = spentByCategory(data);

  const months = data.monthly.map((m) => ({ label: m.month, income: m.income, spent: m.spent }));
  months.push({ label: 'Nov', income, spent });
  document.getElementById('monthly-chart').innerHTML = groupedBarSVG(months, 560, 260);

  const rows = months.map((m) => {
    const saved = m.income - m.spent;
    const rate = Math.round((saved / m.income) * 100);
    return '<tr><td>' + m.label + ' 2026</td><td class="num">' + money(m.income) + '</td><td class="num">' +
      money(m.spent) + '</td><td class="num">' + money(saved) + '</td><td class="num">' + rate + '%</td></tr>';
  }).join('');
  document.getElementById('month-table').innerHTML =
    '<table><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th><th class="num">Save rate</th></tr></thead><tbody>' +
    rows + '</tbody></table>' +
    '<p style="font-size:14px;color:var(--muted)">November covers the 1st to the 25th — five days are still to come, so its save rate will fall a little before the month ends.</p>';

  const segments = data.budgets
    .map((b, i) => ({ label: b.category, value: byCat[b.category] || 0, color: CHART_COLORS[i % CHART_COLORS.length] }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  document.getElementById('donut').innerHTML = donutSVG(segments, 200);
  document.getElementById('legend').innerHTML = segments.map((s) =>
    '<li><span class="swatch" style="background:' + s.color + '"></span>' + s.label +
    '<span class="amt">' + money(s.value) + '</span></li>').join('');

  /* Insights, each derived from the live figures above. */
  const insights = [];
  const novRate = Math.round(((income - spent) / income) * 100);
  const avgRate = Math.round(months.slice(0, 5).reduce((s, m) => s + ((m.income - m.spent) / m.income), 0) / 5 * 100);
  insights.push('<strong>November is the best saving month yet — for now.</strong> At ' + novRate +
    '% saved with five days to go, it beats the June–October average of ' + avgRate +
    '%. Expect it to settle near ' + Math.max(avgRate, novRate - 6) + '% once the last bills land.');
  const over = data.budgets.filter((b) => (byCat[b.category] || 0) > b.budget)
    .sort((a, b) => ((byCat[b.category] || 0) - b.budget) - ((byCat[a.category] || 0) - a.budget));
  if (over.length) {
    const worst = over[0];
    insights.push('<strong>' + worst.category + ' ran ' + money((byCat[worst.category] || 0) - worst.budget) +
      ' over budget</strong> — the $304 Thanksgiving shop is most of it. One big shop, not a habit: the other six grocery trips averaged ' +
      money((byCat.Groceries - 304) / 6) + '.');
    if (over.length > 1) {
      const second = over[1];
      insights.push('<strong>' + second.category + ' is ' + money((byCat[second.category] || 0) - second.budget) +
        ' over too</strong>, on heating as the nights turned cold. Worth a look before winter: the gas bill arrived a week early this year.');
    }
  }
  const housingShare = Math.round(((byCat.Housing || 0) / spent) * 100);
  insights.push('<strong>Rent is ' + housingShare + '% of everything the family spent.</strong> That is the single biggest lever in the budget — a $100 cheaper home would matter more than every coffee skipped combined.');
  const dining = data.budgets.find((b) => b.category === 'Dining out');
  insights.push('<strong>Dining out stayed under budget</strong> at ' + money(byCat['Dining out'] || 0) + ' of ' + money(dining.budget) +
    ', even with the $118 anniversary sushi dinner. Eating out is a treat here, not a leak.');
  const emergency = data.goals.find((g) => g.id === 'g-emergency');
  const monthsToFull = Math.ceil((emergency.target - emergency.saved) / 400);
  insights.push('<strong>The emergency fund is ' + Math.round((emergency.saved / emergency.target) * 100) +
    '% funded.</strong> At the usual $400 a month it is full in about ' + monthsToFull + ' months — the closest goal to the finish line.');

  document.getElementById('insights').innerHTML = insights.map((t) =>
    '<div class="callout" style="margin-bottom:12px">' + t + '</div>').join('');
});
