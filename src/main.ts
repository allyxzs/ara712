import { readFileSync, writeFileSync } from "node:fs";
import { analisarTexto, gerarChangelog, proximaVersao, resumir } from "./changelog.ts";
import { demoTexto } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";
const AJUDA = `ARA 712 · Changelog Automático — o prelo diário das suas releases
Uso:
  ara712 demo                          edição de demonstração (offline, fixa)
  ara712 gerar <arquivo> [--atual X.Y.Z] [--data AAAA-MM-DD]
  ara712 analisar <arquivo>            resumo JSON dos commits
  ara712 proxima-versao <arquivo> --atual X.Y.Z
  ara712 grafico [arquivo]             SVG de commits por tipo
  ara712 serve [porta]                 prelo em http://127.0.0.1:${PORTA_PADRAO}/
  ara712 --version | --help
Formato: hash|AAAA-MM-DD|tipo(escopo): descrição  (! = incompatível)`;
function opcao(args: string[], nome: string, padrao: string): string {
  const i = args.indexOf(nome); return i >= 0 && args[i + 1] ? args[i + 1] : padrao;
}
const args = process.argv.slice(2);
const cmd = args[0] ?? "--help";
try {
  if (cmd === "demo") process.stdout.write(demoTexto());
  else if (cmd === "--version" || cmd === "version") console.log("ara712 1.0.0");
  else if (cmd === "--help" || cmd === "help") console.log(AJUDA);
  else if (cmd === "grafico") { const svg = graficoSvg(); if (args[1]) writeFileSync(args[1], svg); else process.stdout.write(svg); }
  else if (cmd === "serve") servir(args[1] ? Number(args[1]) : PORTA_PADRAO);
  else if (cmd === "gerar" || cmd === "analisar" || cmd === "proxima-versao") {
    if (!args[1]) throw new Error(`uso: ara712 ${cmd} <arquivo>`);
    const { commits, ignoradas } = analisarTexto(readFileSync(args[1], "utf-8"));
    if (!commits.length) throw new Error("nenhum commit convencional reconhecido");
    const resumo = resumir(commits); const atual = opcao(args, "--atual", "0.1.0");
    const proxima = proximaVersao(atual, resumo.bump);
    if (cmd === "gerar") process.stdout.write(gerarChangelog(commits, proxima, opcao(args, "--data", "2026-12-15")));
    else if (cmd === "proxima-versao") console.log(proxima);
    else console.log(JSON.stringify({ ...resumo, atual, proxima, ignoradas: ignoradas.length }, null, 2));
  } else { console.error(`comando desconhecido: ${cmd}\n${AJUDA}`); process.exitCode = 2; }
} catch (e) { console.error(`erro: ${e instanceof Error ? e.message : String(e)}`); process.exitCode = 1; }
