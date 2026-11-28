/* NestEgg charts — hand-rolled SVG: a spending donut, horizontal budget
   bars and grouped income-vs-spending bars. No library, no network. */
'use strict';

const CHART_COLORS = [
  '#0d3b3a', '#e4572e', '#c98a1b', '#1d6b66', '#7a9e7e',
  '#d98c5f', '#4a7fa5', '#8e6ba8', '#b08968',
];

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* Donut: segments = [{label, value}]. Returns an SVG string. */
function donutSVG(segments, size) {
  size = size || 220;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  let angle = -Math.PI / 2;
  let paths = '';
  segments.forEach((seg, i) => {
    if (seg.value <= 0) return;
    const frac = seg.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) +
      ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) +
      ' Z" fill="' + CHART_COLORS[i % CHART_COLORS.length] + '"/>';
  });
  const hole = '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#0d3b3a">Spent</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#0d3b3a">' + money(total) + '</text>';
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size +
    '" role="img" aria-label="Spending by category donut chart">' + paths + hole + '</svg>';
}

/* Horizontal bar chart: rows = [{label, value, max, over}]. */
function hbarSVG(rows, width) {
  width = width || 520;
  const rowH = 34, labelW = 118, valueW = 64;
  const height = rows.length * rowH + 6;
  const max = Math.max.apply(null, rows.map((r) => r.max)) || 1;
  const trackW = width - labelW - valueW;
  let out = '<svg width="100%" height="' + height + '" viewBox="0 0 ' + width + ' ' + height +
    '" role="img" aria-label="Spent versus budget bar chart">';
  rows.forEach((row, i) => {
    const y = 6 + i * rowH;
    const budgetW = Math.max(2, (row.max / max) * trackW);
    const spentW = Math.max(2, (row.value / max) * trackW);
    const fill = row.over ? '#e4572e' : '#14524f';
    out += '<text x="0" y="' + (y + 13) + '" font-size="13" fill="#22302f">' + esc(row.label) + '</text>';
    out += '<rect x="' + labelW + '" y="' + y + '" width="' + budgetW.toFixed(1) + '" height="12" rx="6" fill="#eee7d6"/>';
    out += '<rect x="' + labelW + '" y="' + y + '" width="' + spentW.toFixed(1) + '" height="12" rx="6" fill="' + fill + '"/>';
    out += '<text x="' + (labelW + trackW + 8) + '" y="' + (y + 13) + '" font-size="13" font-weight="700" fill="#22302f">' + money(row.value) + '</text>';
  });
  return out + '</svg>';
}

/* Grouped bars: months = [{label, income, spent}]. */
function groupedBarSVG(months, width, height) {
  width = width || 560;
  height = height || 260;
  const padL = 44, padB = 28, padT = 12;
  const plotW = width - padL - 8, plotH = height - padT - padB;
  const max = Math.max.apply(null, months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const groupW = plotW / months.length;
  const barW = Math.min(26, (groupW - 18) / 2);
  let out = '<svg width="100%" height="' + height + '" viewBox="0 0 ' + width + ' ' + height +
    '" role="img" aria-label="Income versus spending by month">';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.08) * (g / 4);
    const y = padT + plotH - (v / max) * plotH;
    out += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - 8) + '" y2="' + y.toFixed(1) + '" stroke="#e4dccb"/>';
    out += '<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" font-size="11" text-anchor="end" fill="#6b7a78">$' + Math.round(v / 1000) + 'k</text>';
  }
  months.forEach((m, i) => {
    const gx = padL + i * groupW + (groupW - barW * 2 - 6) / 2;
    const ih = (m.income / max) * plotH, sh = (m.spent / max) * plotH;
    out += '<rect x="' + gx.toFixed(1) + '" y="' + (padT + plotH - ih).toFixed(1) + '" width="' + barW + '" height="' + ih.toFixed(1) + '" rx="3" fill="#14524f"><title>' + esc(m.label) + ' income ' + money(m.income) + '</title></rect>';
    out += '<rect x="' + (gx + barW + 6).toFixed(1) + '" y="' + (padT + plotH - sh).toFixed(1) + '" width="' + barW + '" height="' + sh.toFixed(1) + '" rx="3" fill="#e4572e"><title>' + esc(m.label) + ' spent ' + money(m.spent) + '</title></rect>';
    out += '<text x="' + (padL + i * groupW + groupW / 2).toFixed(1) + '" y="' + (height - 8) + '" font-size="12" text-anchor="middle" fill="#22302f">' + esc(m.label) + '</text>';
  });
  out += '<g font-size="12" fill="#22302f"><rect x="' + padL + '" y="0" width="12" height="12" fill="#14524f"/><text x="' + (padL + 16) + '" y="10">Income</text>' +
    '<rect x="' + (padL + 84) + '" y="0" width="12" height="12" fill="#e4572e"/><text x="' + (padL + 100) + '" y="10">Spent</text></g>';
  return out + '</svg>';
}

/* Simple vertical bars: values = [{label, value}], e.g. monthly income. */
function vbarSVG(values, width, height) {
  width = width || 560;
  height = height || 220;
  const padL = 44, padB = 26, padT = 10;
  const plotW = width - padL - 8, plotH = height - padT - padB;
  const max = Math.max.apply(null, values.map((v) => v.value)) * 1.1;
  const slot = plotW / values.length;
  const barW = Math.min(44, slot * 0.55);
  let out = '<svg width="100%" height="' + height + '" viewBox="0 0 ' + width + ' ' + height +
    '" role="img" aria-label="Bar chart">';
  values.forEach((v, i) => {
    const h = (v.value / max) * plotH;
    const x = padL + i * slot + (slot - barW) / 2;
    out += '<rect x="' + x.toFixed(1) + '" y="' + (padT + plotH - h).toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="4" fill="' + (v.color || '#14524f') + '"><title>' + esc(v.label) + ' ' + money(v.value) + '</title></rect>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (padT + plotH - h - 5).toFixed(1) + '" font-size="11" text-anchor="middle" fill="#22302f">' + money(v.value) + '</text>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (height - 6) + '" font-size="12" text-anchor="middle" fill="#22302f">' + esc(v.label) + '</text>';
  });
  return out + '</svg>';
}
