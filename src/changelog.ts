// changelog.ts — núcleo do ARA 712: commits convencionais -> changelog.
export interface Commit { hash: string; data: string; tipo: string; escopo: string; quebra: boolean; descricao: string; }
export interface Resumo { total: number; porTipo: Record<string, number>; quebras: number; autoresEscopo: string[]; bump: string; }
export const TIPOS: Record<string, string> = {
  feat: "Adicionado", fix: "Corrigido", perf: "Desempenho", refactor: "Alterado",
  docs: "Documentação", test: "Testes", chore: "Manutenção", style: "Estilo",
  build: "Build", ci: "CI", revert: "Revertido",
};
const RE = /^(?:([0-9a-f]{6,40})\|(\d{4}-\d{2}-\d{2})\|)?([a-z]+)(?:\(([^)]+)\))?(!)?:\s+(.+)$/;
export function analisarLinha(linha: string): Commit | null {
  const t = linha.trim();
  if (!t || t.startsWith("#")) return null;
  const m = RE.exec(t);
  if (!m) return null;
  return { hash: m[1] ?? "", data: m[2] ?? "", tipo: m[3], escopo: m[4] ?? "", quebra: m[5] === "!", descricao: m[6].trim() };
}
export function analisarTexto(texto: string): { commits: Commit[]; ignoradas: string[] } {
  const commits: Commit[] = []; const ignoradas: string[] = []; let quebraPendente = false;
  for (const linha of texto.split(/\r?\n/)) {
    if (/^BREAKING[ -]CHANGE:/.test(linha.trim())) { quebraPendente = true; continue; }
    const c = analisarLinha(linha);
    if (c) { if (quebraPendente && commits.length) commits[commits.length - 1].quebra = true; quebraPendente = false; commits.push(c); }
    else if (linha.trim()) ignoradas.push(linha.trim());
  }
  if (quebraPendente && commits.length) commits[commits.length - 1].quebra = true;
  return { commits, ignoradas };
}
export function bumpSugerido(commits: Commit[]): string {
  if (commits.some((c) => c.quebra)) return "major";
  if (commits.some((c) => c.tipo === "feat")) return "minor";
  if (commits.some((c) => c.tipo === "fix" || c.tipo === "perf")) return "patch";
  return "nenhum";
}
export function proximaVersao(atual: string, bump: string): string {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(atual.trim());
  if (!m) throw new Error(`versão inválida: ${atual} (esperado X.Y.Z)`);
  let [a, b, c] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (bump === "major") { a++; b = 0; c = 0; } else if (bump === "minor") { b++; c = 0; }
  else if (bump === "patch") c++; else if (bump !== "nenhum") throw new Error(`bump inválido: ${bump}`);
  return `${a}.${b}.${c}`;
}
export function resumir(commits: Commit[]): Resumo {
  const porTipo: Record<string, number> = {};
  for (const c of commits) porTipo[c.tipo] = (porTipo[c.tipo] ?? 0) + 1;
  return { total: commits.length, porTipo, quebras: commits.filter((c) => c.quebra).length,
    autoresEscopo: [...new Set(commits.map((c) => c.escopo).filter(Boolean))].sort(), bump: bumpSugerido(commits) };
}
export function gerarChangelog(commits: Commit[], versao: string, data: string): string {
  const linhas = [`## [${versao}] — ${data}`, ""];
  const quebras = commits.filter((c) => c.quebra);
  if (quebras.length) { linhas.push("### ⚠ Mudanças incompatíveis", "");
    for (const c of quebras) linhas.push(`- ${c.escopo ? `**${c.escopo}:** ` : ""}${c.descricao}${c.hash ? ` (${c.hash})` : ""}`);
    linhas.push(""); }
  for (const tipo of Object.keys(TIPOS)) {
    const grupo = commits.filter((c) => c.tipo === tipo);
    if (!grupo.length) continue;
    linhas.push(`### ${TIPOS[tipo]}`, "");
    for (const c of grupo) linhas.push(`- ${c.escopo ? `**${c.escopo}:** ` : ""}${c.descricao}${c.hash ? ` (${c.hash})` : ""}`);
    linhas.push("");
  }
  const outros = commits.filter((c) => !(c.tipo in TIPOS));
  if (outros.length) { linhas.push("### Outros", ""); for (const c of outros) linhas.push(`- ${c.descricao}`); linhas.push(""); }
  return linhas.join("\n").trimEnd() + "\n";
}
