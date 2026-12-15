import { executarDemo } from "./demo.ts";
import { TIPOS } from "./changelog.ts";
export function graficoSvg(): string {
  const d = executarDemo();
  const entradas = Object.entries(d.resumo.porTipo).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const max = Math.max(...entradas.map((e) => e[1]));
  const cores = ["#8c2f1b", "#1f5c4d", "#b8860b", "#33415c", "#6d4c7d", "#7a5c2e", "#555555", "#2e6f8e"];
  let barras = "";
  entradas.forEach(([tipo, n], i) => {
    const y = 92 + i * 44, w = Math.round((n / max) * 420);
    barras += `<text x="36" y="${y + 20}" font-family="Georgia,serif" font-size="17" fill="#221a12">${tipo} · ${TIPOS[tipo] ?? tipo}</text>` +
      `<rect x="250" y="${y}" width="${w}" height="26" fill="${cores[i % cores.length]}"/>` +
      `<text x="${262 + w}" y="${y + 20}" font-family="Georgia,serif" font-size="17" fill="#221a12">${n}</text>\n`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="820" height="${120 + entradas.length * 44}" viewBox="0 0 820 ${120 + entradas.length * 44}">
<rect width="820" height="${120 + entradas.length * 44}" fill="#f4ead5"/>
<text x="36" y="46" font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#221a12">ARA 712 — commits por tipo</text>
<text x="36" y="72" font-family="Georgia,serif" font-size="16" fill="#5a4a33">demo: ${d.resumo.total} commits, ${d.resumo.quebras} incompatível, ${d.atual} → ${d.proxima} (${d.resumo.bump})</text>
${barras}</svg>\n`;
}
