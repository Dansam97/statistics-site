// charts.js — small dependency-free SVG chart builders.
// Every function returns an SVG string the views drop into the page; all charts carry
// axis labels and value labels so a screenshot of a chart still reads on its own.

const INK = '#22303e';
const GRID = '#dde3ea';
const MUTED = '#66788a';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function lin(domainMin, domainMax, rangeMin, rangeMax) {
  const span = domainMax - domainMin || 1;
  return (v) => rangeMin + ((v - domainMin) / span) * (rangeMax - rangeMin);
}

function ticks(min, max, count) {
  const out = [];
  for (let i = 0; i <= count; i++) out.push(min + ((max - min) * i) / count);
  return out;
}

function fmt(v, decimals) {
  return v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// A line chart over [year, value] points; several named series share one set of axes.
// The y domain always includes every point and, for signed series, the zero line.
export function lineChart({ series, width = 720, height = 300, decimals = 1, yPad = 0.12 }) {
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const all = series.flatMap((s) => s.points);
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  // A series that crosses zero keeps its zero line, and so does one whose values swing
  // widely. A high, narrow series (population, life expectancy) gets a focused domain
  // instead: from zero its trend would read as a flat line and say nothing.
  const narrow = yMin >= 0 && (yMax - yMin) / yMax < 0.5;
  if (!narrow && yMin >= 0) yMin = 0;
  const pad = (yMax - yMin) * yPad || 1;
  yMax += pad; if (yMin < 0 || narrow) yMin -= pad;
  const X = lin(xMin, xMax, padL, width - padR);
  const Y = lin(yMin, yMax, height - padB, padT);
  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  for (const t of ticks(yMin, yMax, 4)) {
    svg += `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${t === 0 ? '#9fb0c0' : GRID}"/>`;
    svg += `<text class="tick" x="${padL - 6}" y="${Y(t) + 4}" text-anchor="end">${fmt(t, decimals)}</text>`;
  }
  const xTickYears = [...new Set(xs)].filter((_, i, a) => i === 0 || i === a.length - 1 || i % Math.ceil(a.length / 5) === 0);
  for (const yr of xTickYears) {
    svg += `<text class="tick" x="${X(yr)}" y="${height - 8}" text-anchor="middle">${yr}</text>`;
  }
  for (const s of series) {
    const path = s.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
    svg += `<path d="${path}" fill="none" stroke="${s.colour}" stroke-width="2.5" stroke-linejoin="round"/>`;
    for (const p of s.points) svg += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3" fill="${s.colour}"/>`;
    const last = s.points[s.points.length - 1];
    svg += `<text class="end-label" x="${X(last[0]) - 2}" y="${Y(last[1]) - 9}" text-anchor="end" fill="${s.colour}">${fmt(last[1], decimals)}</text>`;
  }
  svg += '</svg>';
  const legend = series.length > 1
    ? `<p class="legend">${series.map((s) => `<span class="key"><i style="background:${s.colour}"></i>${esc(s.label)}</span>`).join('')}</p>`
    : '';
  return legend + svg;
}

// Vertical bars for one value per year; negative values drop below a zero line.
export function signedBars({ years, values, width = 720, height = 300, decimals = 1, positive = '#2e5f8a', negative = '#c73e2e' }) {
  const padL = 44, padR = 10, padT = 18, padB = 30;
  let yMin = Math.min(0, ...values), yMax = Math.max(0, ...values);
  const pad = (yMax - yMin) * 0.15 || 1; yMax += pad; yMin -= pad;
  const Y = lin(yMin, yMax, height - padB, padT);
  const step = (width - padL - padR) / years.length;
  const bw = Math.min(44, step * 0.62);
  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  for (const t of ticks(yMin, yMax, 4)) {
    svg += `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${t === 0 ? '#9fb0c0' : GRID}"/>`;
    svg += `<text class="tick" x="${padL - 6}" y="${Y(t) + 4}" text-anchor="end">${fmt(t, decimals)}</text>`;
  }
  years.forEach((yr, i) => {
    const v = values[i], cx = padL + step * i + step / 2;
    const y0 = Y(0), y1 = Y(v);
    svg += `<rect x="${cx - bw / 2}" y="${Math.min(y0, y1)}" width="${bw}" height="${Math.abs(y0 - y1)}" fill="${v < 0 ? negative : positive}" rx="2"/>`;
    svg += `<text class="bar-label" x="${cx}" y="${v < 0 ? y1 + 14 : y1 - 5}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    svg += `<text class="tick" x="${cx}" y="${height - 8}" text-anchor="middle">${yr}</text>`;
  });
  return svg + '</svg>';
}

// Two bar series side by side per year (births/deaths, exports/imports).
export function pairedBars({ years, a, b, aLabel, bLabel, aColour = '#2e5f8a', bColour = '#c73e2e', width = 720, height = 300, decimals = 0 }) {
  const padL = 48, padR = 10, padT = 18, padB = 30;
  const yMax = Math.max(...a, ...b) * 1.12;
  const Y = lin(0, yMax, height - padB, padT);
  const step = (width - padL - padR) / years.length;
  const bw = Math.min(26, step * 0.34);
  let svg = `<p class="legend"><span class="key"><i style="background:${aColour}"></i>${esc(aLabel)}</span><span class="key"><i style="background:${bColour}"></i>${esc(bLabel)}</span></p>`;
  svg += `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  for (const t of ticks(0, yMax, 4)) {
    svg += `<line x1="${padL}" y1="${Y(t)}" x2="${width - padR}" y2="${Y(t)}" stroke="${GRID}"/>`;
    svg += `<text class="tick" x="${padL - 6}" y="${Y(t) + 4}" text-anchor="end">${fmt(t, decimals)}</text>`;
  }
  years.forEach((yr, i) => {
    const cx = padL + step * i + step / 2;
    for (const [vals, colour, off] of [[a, aColour, -bw - 1], [b, bColour, 1]]) {
      const v = vals[i];
      svg += `<rect x="${cx + off}" y="${Y(v)}" width="${bw}" height="${Y(0) - Y(v)}" fill="${colour}" rx="2"/>`;
      svg += `<text class="bar-label" x="${cx + off + bw / 2}" y="${Y(v) - 5}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    }
    svg += `<text class="tick" x="${cx}" y="${height - 8}" text-anchor="middle">${yr}</text>`;
  });
  return svg + '</svg>';
}

// A population pyramid: male bars to the left, female to the right, the age group in a
// centre gutter, and each bar labelled with its value in thousands.
export function pyramid(rows, { width = 720, rowH = 21 } = {}) {
  const height = rows.length * rowH + 14;
  const mid = width / 2, gutter = 46;
  const side = width / 2 - gutter / 2 - 54;
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female]));
  const W = lin(0, max, 0, side);
  let svg = `<p class="legend"><span class="key"><i style="background:#2e5f8a"></i>Men</span><span class="key"><i style="background:#c73e2e"></i>Women</span><span class="legend-note">values in thousand people</span></p>`;
  svg += `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const maleW = W(r.male), femaleW = W(r.female), textY = y + rowH - 9;
    svg += `<rect x="${mid - gutter / 2 - maleW}" y="${y}" width="${maleW}" height="${rowH - 5}" fill="#2e5f8a" rx="2"/>`;
    svg += `<rect x="${mid + gutter / 2}" y="${y}" width="${femaleW}" height="${rowH - 5}" fill="#c73e2e" rx="2"/>`;
    svg += `<text class="pyr-age" x="${mid - gutter / 2 - maleW - 5}" y="${textY}" text-anchor="end">${r.male.toLocaleString('en-US')}</text>`;
    svg += `<text class="pyr-age" x="${mid + gutter / 2 + femaleW + 5}" y="${textY}">${r.female.toLocaleString('en-US')}</text>`;
    svg += `<text class="pyr-center" x="${mid}" y="${textY}" text-anchor="middle">${esc(r.age)}</text>`;
  });
  return svg + '</svg>';
}

// One stacked horizontal bar showing percentage shares that sum to 100.
export function shareBar(groups, { width = 720, height = 64 } = {}) {
  let x = 0;
  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  for (const g of groups) {
    const w = (g.share / 100) * width;
    svg += `<rect x="${x}" y="6" width="${Math.max(w - 2, 1)}" height="30" fill="${g.colour}" rx="3"/>`;
    svg += `<text class="share-label" x="${x + w / 2}" y="56" text-anchor="middle">${esc(g.label)} · ${g.share}%</text>`;
    x += w;
  }
  return svg + '</svg>';
}

// Horizontal paired bars for score-style comparisons (Japan vs a benchmark).
export function scoreBars(rows, { width = 720, rowH = 52, max = 600 } = {}) {
  const height = rows.length * rowH + 8;
  const labelW = 92, valW = 44;
  const X = lin(0, max, 0, width - labelW - valW);
  let svg = `<p class="legend"><span class="key"><i style="background:#2e5f8a"></i>Japan</span><span class="key"><i style="background:#a9b8c6"></i>OECD average</span></p>`;
  svg += `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    svg += `<text class="score-name" x="0" y="${y + 15}">${esc(r.subject)}</text>`;
    svg += `<rect x="${labelW}" y="${y}" width="${X(r.japan)}" height="15" fill="#2e5f8a" rx="2"/>`;
    svg += `<text class="bar-label" x="${labelW + X(r.japan) + 6}" y="${y + 12}">${r.japan}</text>`;
    svg += `<rect x="${labelW}" y="${y + 20}" width="${X(r.oecd)}" height="15" fill="#a9b8c6" rx="2"/>`;
    svg += `<text class="bar-label" x="${labelW + X(r.oecd) + 6}" y="${y + 32}">${r.oecd}</text>`;
  });
  return svg + '</svg>';
}
