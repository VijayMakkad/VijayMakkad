// Draws every image in assets/. Edit `career` below, then run: node assets/draw.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const font = readFileSync(join(here, "Geist.woff2")).toString("base64");

// [name, role, start, end, kind] with dates as [year, month]; end null = current job
const career = [
  ["SRMIST", "B.Tech, computer science", [2022, 9], [2026, 5], "study"],
  ["Founders Club", "Associate technical lead", [2023, 10], [2025, 8], "lead"],
  ["Jindal Steel", "Summer intern", [2024, 6], [2024, 7], "intern"],
  ["Samsung Prism", "Project intern", [2024, 7], [2025, 1], "intern"],
  ["EasyGold", "Web developer intern", [2024, 7], [2024, 10], "intern"],
  ["Fuelemy", "Backend intern", [2024, 10], [2025, 3], "intern"],
  ["Cloudera", "Software engineer", [2026, 1], null, "now"],
];
const from = [2022, 9], to = [2027, 1];
const months = ([y, m]) => y * 12 + m - 1;
for (const [name, , s, e] of career)
  if (months(s) < months(from) || months(e ?? to) > months(to) || months(s) > months(e ?? to))
    throw new Error(`${name}: dates fall outside the axis`);

const themes = {
  light: { ink: "#1F2328", muted: "#59636E", grid: "#D1D9E0", soft: "#E6EAEF", now: "#0586AB", intern: "#4A9DB8", lead: "#C58A14", study: "#8C96A3" },
  dark: { ink: "#F0F6FC", muted: "#9198A1", grid: "#2A313C", soft: "#262C36", now: "#4DD8F5", intern: "#2B8CAB", lead: "#E0A83C", study: "#5D6877" },
};

const svg = (w, h, label, body, style = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${style && `<style>${style}</style>`}${body}</svg>\n`;

function trace(t, phone) {
  const w = phone ? 400 : 840, left = phone ? 0 : 312, top = phone ? 176 : 148, row = phone ? 50 : 37, bar = phone ? 14 : 18;
  const h = top + career.length * row + (phone ? 18 : 22);
  const x = (d) => +(left + ((months(d) - months(from)) / (months(to) - months(from))) * (w - left)).toFixed(1);
  const style = `@font-face{font-family:G;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}
text{font-family:G,-apple-system,"Segoe UI",sans-serif;fill:${t.ink}}.m{fill:${t.muted}}.b{font-weight:600}
rect{animation:run .5s cubic-bezier(.2,.7,.2,1) backwards;transform-box:fill-box;transform-origin:left}
@keyframes run{from{transform:scaleX(0)}}@media(prefers-reduced-motion:reduce){rect{animation:none}}`;
  let out = `<text x="-1" y="${phone ? 46 : 58}" font-size="${phone ? 52 : 68}" font-weight="700" letter-spacing="${phone ? -2.4 : -3.2}">Vijay Makkad</text>`;
  const lines = phone ? ["Software engineer at Cloudera, working", "on data platform reliability"] : ["Software engineer at Cloudera, working on data platform reliability"];
  lines.forEach((l, i) => (out += `<text class="m" x="0" y="${(phone ? 82 : 94) + i * 25}" font-size="${phone ? 19 : 21}">${l}</text>`));
  for (let y = 2023; y <= 2026; y++) {
    const gx = x([y, 1]);
    // on phones the labels sit above the bars, so the year lines skip them
    const line = phone ? career.map((_, i) => `M${gx} ${top + i * row + 23}v20`).join("") : `M${gx} ${top - 14}V${top + career.length * row}`;
    out += `<path d="${line}" stroke="${t.grid}"/><text class="m" x="${gx + (phone ? -14 : 6)}" y="${top - 6}" font-size="13">${y}</text>`;
  }
  career.forEach(([name, role, s, e, kind], i) => {
    const y = top + i * row, sx = x(s), ex = e ? x([e[0], e[1] + 1]) : w + 12; // the current job runs off the edge
    const ty = phone ? y + 18 : y + 23, by = phone ? y + 26 : y + 9;
    out += `<text x="0" y="${ty}" font-size="${phone ? 15.5 : 15}"><tspan class="b">${name}</tspan><tspan class="m" dx="8">${role}</tspan></text>`;
    out += `<rect x="${sx}" y="${by}" width="${(ex - sx).toFixed(1)}" height="${bar}" rx="4" fill="${t[kind]}" style="animation-delay:${(0.07 * i).toFixed(2)}s"/>`;
  });
  return svg(w, h, "Vijay Makkad, software engineer at Cloudera", out, style);
}

// One drawing per project, each showing what that project does.
const art = {
  "deep-researcher": (t) => {
    // a document's chunks; the retrieved ones feed the answer
    const hit = { 1: 58, 4: 90, 6: 122 };
    let o = "";
    for (let i = 0; i < 8; i++) {
      const y = 24 + i * 18, on = hit[i];
      o += `<rect x="28" y="${y}" width="${[118, 132, 96, 124, 132, 88, 126, 104][i]}" height="9" rx="3" fill="${on ? t.now : t.soft}"/>`;
      if (on) o += `<path d="M168 ${y + 4.5}C215 ${y + 4.5} 205 ${on + 4.5} 248 ${on + 4.5}" fill="none" stroke="${t.now}" stroke-width="2"/>`;
    }
    [124, 110, 78].forEach((w, i) => (o += `<rect x="252" y="${58 + i * 32}" width="${w}" height="9" rx="3" fill="${t.ink}"/>`));
    return o;
  },
  "food-ordering": (t) => {
    // an order moving through its four statuses
    const xs = [52, 150, 248, 346];
    let o = `<path d="M52 92H346" stroke="${t.soft}" stroke-width="8"/><path d="M52 92H248" stroke="${t.lead}" stroke-width="8"/>`;
    xs.forEach((x, i) => {
      o += i < 2 ? `<circle cx="${x}" cy="92" r="17" fill="${t.lead}"/><path d="M${x - 7} 92l5 5.5 9.5-11" fill="none" stroke="${t.paper}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
        : i === 2 ? `<circle cx="${x}" cy="92" r="24" fill="${t.lead}" opacity=".25"/><circle cx="${x}" cy="92" r="13" fill="${t.paper}" stroke="${t.lead}" stroke-width="7"/>`
        : `<circle cx="${x}" cy="92" r="14" fill="${t.paper}" stroke="${t.soft}" stroke-width="7"/>`;
    });
    return o;
  },
  carevoice: (t) => {
    // accelerometer signal crossing the fall threshold
    const pts = [];
    for (let x = 24; x <= 376; x += 4) {
      const calm = Math.sin(x / 9) * 5 + Math.sin(x / 4.3) * 3, hit = Math.exp(-(((x - 244) / 9) ** 2)) * 96, back = Math.exp(-(((x - 268) / 8) ** 2)) * -26;
      pts.push(`${x} ${(128 - calm * (x > 285 ? 0.25 : 1) - hit - back).toFixed(1)}`);
    }
    return `<path d="M24 66H376" stroke="${t.muted}" stroke-width="1.5" stroke-dasharray="5 6"/><path d="M${pts.join("L")}" fill="none" stroke="${t.now}" stroke-width="3" stroke-linejoin="round"/><circle cx="244" cy="${pts.map((p) => p.split(" ")).find(([x]) => x === "244")[1]}" r="7" fill="${t.lead}"/>`;
  },
  turnout: (t) => {
    // a ticket code being scanned, next to the list it checks in
    const code = ["1110111", "1010101", "1110111", "0001010", "1110110", "1011001", "1110111"];
    let o = "";
    code.forEach((r, y) => [...r].forEach((c, x) => c === "1" && (o += `<rect x="${58 + x * 14}" y="${43 + y * 14}" width="12.5" height="12.5" rx="2" fill="${t.ink}"/>`)));
    o += `<path d="M40 50V25H65M147 25H172V50M172 132V157H147M65 157H40V132" fill="none" stroke="${t.now}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    [96, 74, 108, 84].forEach((w, i) => {
      const y = 43 + i * 32, on = i < 3;
      o += `<circle cx="226" cy="${y}" r="9" fill="${on ? t.now : t.soft}"/>${on ? `<path d="M222 ${y}l3 3.3 5.5-6.5" fill="none" stroke="${t.paper}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}<rect x="248" y="${y - 4.5}" width="${w}" height="9" rx="3" fill="${on ? t.muted : t.soft}"/>`;
    });
    return o;
  },
};

for (const [mode, t] of Object.entries(themes)) {
  t.paper = mode === "dark" ? "#0D1117" : "#FFFFFF";
  writeFileSync(join(here, `trace-${mode}.svg`), trace(t, false));
  writeFileSync(join(here, `trace-phone-${mode}.svg`), trace(t, true));
  for (const [name, draw] of Object.entries(art)) writeFileSync(join(here, `${name}-${mode}.svg`), svg(400, 182, name, draw(t)));
}
