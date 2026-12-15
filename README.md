# ARA 712 · Changelog Automático

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo ARA 712">

**O prelo diário das suas releases: commits convencionais viram manchetes de changelog, com a próxima versão calculada.**

Ferramenta local e privada da família ARA (Engenharia & Qualidade). Nada sai da sua máquina: sem nuvem, sem CDN, sem dependências — só a stdlib do Node (TypeScript com type stripping, Node 22+).

## O que faz

- Lê commits no formato convencional `tipo(escopo): descrição`, com hash/data opcionais (`hash|AAAA-MM-DD|...`).
- Reconhece mudança incompatível por `!` (`feat(api)!:`) e por rodapé `BREAKING CHANGE:`.
- Agrupa em seções pt-BR (Adicionado, Corrigido, Desempenho, Alterado, Documentação…) no estilo Keep a Changelog.
- Sugere o bump semver: incompatível → `major`, `feat` → `minor`, `fix`/`perf` → `patch`.
- Interface web em forma de prelo de jornal diário, com manchetes por versão e tiragem interativa.

## Demonstração (valores conferidos)

A demo fixa analisa **12 commits** (`feat=4 fix=3 perf=1 docs=1 refactor=1 test=1 chore=1`), com **1 mudança incompatível** — por isso **1.4.2 → 2.0.0 (bump major)**:

```bash
./bin/ara712 demo
./bin/ara712 gerar exemplo/commits.txt --atual 1.4.2
./bin/ara712 analisar exemplo/commits.txt
./bin/ara712 proxima-versao exemplo/commits.txt --atual 1.4.2   # 2.0.0
```

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara712 demo
./bin/ara712 gerar exemplo/commits.txt --atual 1.4.2 --data 2026-12-15
./bin/ara712 grafico assets/grafico.svg
./bin/ara712 serve          # http://127.0.0.1:7120/
make test                   # node --test tests/*.test.ts
```

## API JSON (só 127.0.0.1:7120)

- `GET /api/health` — `{ok, agente, porta}`
- `GET /api/demo` — resumo, commits e changelog da demo
- `POST /api/gerar` — `{texto, versao, data?}` → `{proxima, resumo, changelog}`

## Privacidade

Tudo roda localmente; o servidor escuta apenas em `127.0.0.1:7120` e nenhum commit é enviado para fora.

## Licença

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
