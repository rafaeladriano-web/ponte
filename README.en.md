# Ponte

Open source tools for working better with AI and making money from it, from beginners to experienced builders. ("Ponte" is Portuguese for "bridge".)

[Leia em português](README.md)

## The 5 pillars

- **Get in:** remove the barriers that keep beginners out.
- **Learn:** teach while people use the tool.
- **Trust:** prove the result is correct.
- **Build:** ready-made pieces to ship products.
- **Earn:** concrete paths to make money.

## Get started in 3 steps

```bash
git clone https://github.com/rafaeladriano-web/ponte.git
cd ponte
pnpm install && pnpm verify
```

If `pnpm verify` passes, the repo is ready. To scaffold a new project: `pnpm new-project <name>`.

> Note: the scripts are named `pnpm verificar` / `pnpm novo-projeto` in the repository itself (the project and its docs are PT-BR first, per Law 6) — this README mirrors the Portuguese commands for English readers.

## Projects

| # | Project | Pillar | Status |
|---|---|---|---|
| 00 | [Foundation](prompts/00-fundacao.md) | Repository base | ✅ |
| 01 | [Order Coach](prompts/01-treinador-pedidos.md) | Learn | ⬜ |
| 02 | [Task Contract](prompts/02-contrato-tarefa.md) | Trust | ⬜ |
| 03 | [Receipts](prompts/03-recibos.md) | Trust | ⬜ |
| 04 | [Risk Router](prompts/04-roteador-risco.md) | Trust | ⬜ |
| 05 | [Executable Book](prompts/05-livro-executavel.md) | Learn | ⬜ |
| 06 | [MCP Doctor](prompts/06-mcp-doutor.md) | Get in | ⬜ |
| 07 | [Context Backpack](prompts/07-mochila-contexto.md) | Get in | ⬜ |
| 08 | [Brazil Skills](prompts/08-skills-brasil.md) | Build | ✅ |
| 09 | [Flow Recorder](prompts/09-gravador-fluxo.md) | Build | ⬜ |
| 10 | [Black Box](prompts/10-caixa-preta.md) | Learn | ⬜ |
| 11 | [WhatsApp Audio](prompts/11-whatsapp-audio.md) | Get in | ⬜ |
| 12 | [Before/After Gallery](prompts/12-galeria-antes-depois.md) | Learn | ⬜ |
| 13 | [Pain Hunter](prompts/13-cacador-dores.md) | Earn | ⬜ |
| 14 | [Rewards Radar](prompts/14-radar-recompensas.md) | Earn | ⬜ |
| 15 | [Pix MicroSaaS](prompts/15-microsaas-pix.md) | Build | ⬜ |
| 16 | [Public Data](prompts/16-dados-publicos.md) | Build | ⬜ |
| 17 | [Proof Portfolio](prompts/17-portfolio-prova.md) | Earn | ⬜ |
| 18 | [Client Simulator](prompts/18-simulador-cliente.md) | Learn | ⬜ |
| 19 | [Neighborhood Agency Kit](prompts/19-kit-agencia-bairro.md) | Earn | ⬜ |
| 20 | [Language Arbitrage](prompts/20-arbitragem-idioma.md) | Earn | ⬜ |
| 21 | [Website X-Ray](prompts/21-raio-x-sites.md) | Earn | ✅ |
| 22 | [First PR](prompts/22-primeiro-pr.md) | Get in | ⬜ |

Legend: ⬜ not started · 🔄 in progress · ✅ done. Recommended order in [ROADMAP.md](ROADMAP.md).

## How to contribute

1. Read `CLAUDE.md` — it's the repository's constitution, it applies to every project.
2. Pick a project under `prompts/` (or propose a new one, see `CONTRIBUTING.md`).
3. Open an issue with the "project idea" template before starting, to avoid duplicate work.
4. Follow the 7-phase flow from `CLAUDE.md`: understanding → contract → plan → build → verify → document → deliver.
5. Open a PR with `pnpm verificar` passing and `PROGRESSO.md` updated — the PR template checklist covers this.

Full guide in [CONTRIBUTING.md](CONTRIBUTING.md). Code of conduct in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Why trust it

Every Ponte project follows the same 7 Laws (from `CLAUDE.md`), written from the exact points where AI assistants tend to fail:

1. **Ask before guessing** — expensive-to-undo decisions are confirmed with the person using the tool; cheap ones are logged and the work continues.
2. **Contract before code** — every project has verifiable acceptance criteria, approved before any code is written.
3. **Prove, don't claim** — nothing is called "done" without the actual command output that proves it.
4. **Declare uncertainty** — versions, endpoints and rules are confirmed against the official source, never invented; anything that can't be confirmed is marked `[VERIFICAR]`.
5. **Living context** — every project has a `PROGRESSO.md` that lets any new session pick up exactly where the last one left off.
6. **Built for beginners** — every project has a "Get started in 3 steps" section that someone with no experience can follow, with clear error messages.
7. **Thin slices** — built in small vertical slices, each one tested and committed before the next.

## License

MIT. See [LICENSE](LICENSE).
