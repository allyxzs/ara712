import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";
let servidor: Server; let base: string;
before(async () => { servidor = criarServidor();
  await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`; });
after(async () => { await new Promise<void>((r) => servidor.close(() => r())); });
test("health", async () => { const d = await (await fetch(`${base}/api/health`)).json(); assert.equal(d.ok, true); assert.equal(d.porta, 7120); });
test("demo json", async () => { const d = await (await fetch(`${base}/api/demo`)).json(); assert.equal(d.proxima, "2.0.0"); });
test("gerar via POST", async () => { const r = await fetch(`${base}/api/gerar`, { method: "POST",
  headers: { "content-type": "application/json" }, body: JSON.stringify({ texto: "feat: novo", versao: "1.0.0" }) });
  const d = await r.json(); assert.equal(d.proxima, "1.1.0"); assert.match(d.changelog, /Adicionado/); });
test("página é o prelo", async () => { const h = await (await fetch(`${base}/`)).text(); assert.match(h, /Changelog Automático/); });
