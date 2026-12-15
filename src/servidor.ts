import { createServer } from "node:http";
import type { Server } from "node:http";
import { analisarTexto, gerarChangelog, proximaVersao, resumir } from "./changelog.ts";
import { executarDemo } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";
export const PORTA_PADRAO = 7120;
function json(res: any, status: number, dados: unknown) {
  const corpo = JSON.stringify(dados);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(corpo) });
  res.end(corpo);
}
export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        const html = paginaHtml();
        res.writeHead(200, { "content-type": "text/html; charset=utf-8", "content-length": Buffer.byteLength(html) });
        res.end(html);
      } else if (req.method === "GET" && url.pathname === "/api/health") json(res, 200, { ok: true, agente: "ARA 712 Changelog Automático", porta: PORTA_PADRAO });
      else if (req.method === "GET" && url.pathname === "/api/demo") json(res, 200, executarDemo());
      else if (req.method === "POST" && url.pathname === "/api/gerar") {
        let corpo = ""; for await (const p of req) { corpo += p; if (corpo.length > 512 * 1024) throw new Error("corpo grande demais"); }
        const dados = JSON.parse(corpo || "{}");
        const { commits, ignoradas } = analisarTexto(String(dados.texto ?? ""));
        if (!commits.length) throw new Error("nenhum commit convencional reconhecido");
        const resumo = resumir(commits);
        const proxima = proximaVersao(String(dados.versao ?? "0.1.0"), resumo.bump);
        json(res, 200, { proxima, resumo, ignoradas, changelog: gerarChangelog(commits, proxima, String(dados.data ?? "2026-12-15")) });
      } else json(res, 404, { ok: false, erro: "rota não encontrada" });
    } catch (e) { json(res, 400, { ok: false, erro: e instanceof Error ? e.message : String(e) }); }
  });
}
export function servir(porta = PORTA_PADRAO): Server {
  const s = criarServidor();
  s.listen(porta, "127.0.0.1", () => console.log(`ARA 712 · Changelog Automático em http://127.0.0.1:${porta}/`));
  return s;
}
