import { executarDemo } from "./demo.ts";
export function paginaHtml(): string {
  const d = executarDemo();
  const manchetes = d.commits.slice(0, 6).map((c) =>
    `<article><span class="tipo">${c.tipo}${c.quebra ? " !" : ""}</span><h3>${c.descricao}</h3><p>${c.escopo || "geral"} · ${c.data} · ${c.hash}</p></article>`).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>ARA 712 · Changelog Automático</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#e8dcc0;color:#221a12;font-family:Georgia,'Times New Roman',serif}
.prelo{max-width:1060px;margin:24px auto;background:#f7efdb;border:3px double #221a12;padding:28px 36px;box-shadow:0 18px 40px #0004}
.masthead{text-align:center;border-bottom:4px double #221a12;padding-bottom:14px}
.masthead small{letter-spacing:.35em;text-transform:uppercase}.masthead h1{font-size:58px;margin:6px 0;font-variant:small-caps}
.masthead .edicao{display:flex;justify-content:space-between;border-top:1px solid #221a12;border-bottom:1px solid #221a12;padding:5px 2px;font-size:14px}
.rolo{height:34px;margin:18px 0;background:repeating-linear-gradient(90deg,#3a2c1c 0 18px,#57432c 18px 36px);border-radius:17px;animation:gira 7s linear infinite;background-size:72px 100%}
@keyframes gira{to{background-position:72px 0}}
.colunas{display:grid;grid-template-columns:repeat(3,1fr);gap:0}.colunas article{padding:12px 16px;border-right:1px solid #b8a67f}
.colunas article:nth-child(3n){border-right:0}.tipo{color:#b02020;font-weight:bold;text-transform:uppercase;letter-spacing:.15em;font-size:12px}
h3{margin:5px 0;font-size:19px;line-height:1.25}.colunas p{color:#6b5836;font-size:13px;margin:0}
textarea{width:100%;height:150px;background:#fffaf0;border:1px solid #8a764f;font-family:ui-monospace,monospace;padding:10px}
input{background:#fffaf0;border:1px solid #8a764f;padding:8px;font-family:inherit}
button{background:#8c2f1b;color:#f7efdb;border:0;padding:10px 22px;font-family:inherit;font-size:16px;cursor:pointer}
pre{background:#fffaf0;border-left:5px solid #b02020;padding:16px;white-space:pre-wrap;min-height:120px}
.nota{color:#b02020;transform:rotate(-1.2deg);font-style:italic}
@media(max-width:760px){.colunas{grid-template-columns:1fr}.masthead h1{font-size:36px}}
</style></head><body><main class="prelo">
<header class="masthead"><small>Edição local · sem nuvem · 127.0.0.1:7120</small><h1>Changelog Automático</h1>
<div class="edicao"><span>ARA 712</span><span>${d.atual} → <b>${d.proxima}</b> (bump ${d.resumo.bump})</span><span>${d.resumo.total} commits · ${d.resumo.quebras} incompatível</span></div></header>
<div class="rolo" aria-hidden="true"></div>
<section class="colunas">${manchetes}</section>
<p class="nota">✎ revisão do editor: confira as manchetes antes de rodar o prelo.</p>
<h2>Rodar o prelo com seus commits</h2>
<p>Uma linha por commit: <code>hash|AAAA-MM-DD|tipo(escopo): descrição</code> — <code>!</code> marca mudança incompatível.</p>
<label>Versão atual <input id="versao" value="${d.atual}"></label>
<textarea id="texto">feat(editor): modo foco novo
fix(salvar): rascunho preservado</textarea>
<p><button id="gerar">Imprimir changelog</button></p><pre id="saida">Aguardando a primeira tiragem…</pre>
</main><script>
document.getElementById('gerar').onclick=async()=>{
 const r=await fetch('/api/gerar',{method:'POST',headers:{'content-type':'application/json'},
 body:JSON.stringify({texto:document.getElementById('texto').value,versao:document.getElementById('versao').value})});
 const d=await r.json();
 document.getElementById('saida').textContent=d.changelog?('Próxima: '+d.proxima+' (bump '+d.resumo.bump+')\n\n'+d.changelog):('Erro: '+d.erro);
};
</script></body></html>`;
}
