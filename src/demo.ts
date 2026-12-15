import { analisarTexto, gerarChangelog, proximaVersao, resumir } from "./changelog.ts";
export const COMMITS_DEMO = `a1b2c3d|2026-12-14|feat(editor): modo foco com atalho novo
b2c3d4e|2026-12-14|fix(salvar): nao perder rascunho ao fechar aba
c3d4e5f|2026-12-13|feat(busca): filtro por etiqueta
d4e5f6a|2026-12-13|perf(lista): renderizar so itens visiveis
e5f6a7b|2026-12-12|fix(sync): duplicar nota em rede lenta
f6a7b8c|2026-12-12|docs: guia de atalhos atualizado
a7b8c9d|2026-12-11|refactor(nucleo): separar parser do editor
b8c9d0e|2026-12-11|feat(api)!: trocar formato de exportacao para v2
c9d0e1f|2026-12-10|fix(editor): cursor pulando no fim da linha
d0e1f2a|2026-12-10|feat(editor): contagem de palavras ao vivo
e1f2a3b|2026-12-09|test(parser): casos de tabela quebrada
f2a3b4c|2026-12-09|chore: atualizar scripts de build
`;
export const VERSAO_ATUAL = "1.4.2";
export function executarDemo() {
  const { commits, ignoradas } = analisarTexto(COMMITS_DEMO);
  const resumo = resumir(commits);
  const proxima = proximaVersao(VERSAO_ATUAL, resumo.bump);
  const changelog = gerarChangelog(commits, proxima, "2026-12-15");
  return { atual: VERSAO_ATUAL, proxima, resumo, ignoradas: ignoradas.length, commits, changelog };
}
export function demoTexto(): string {
  const d = executarDemo();
  const tipos = Object.entries(d.resumo.porTipo).map(([k, v]) => `${k}=${v}`).join(" ");
  return `ARA 712 · Changelog Automático — edição de demonstração
Commits analisados: ${d.resumo.total} (${tipos})
Mudanças incompatíveis: ${d.resumo.quebras}
Escopos: ${d.resumo.autoresEscopo.join(", ")}
Versão atual: ${d.atual} -> próxima: ${d.proxima} (bump ${d.resumo.bump})

${d.changelog}`;
}
