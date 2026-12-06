# Relatório de entrega — Projeto 00: Fundação do repositório Ponte

## Resultado em uma frase
O monorepo Ponte está pronto para receber os 22 projetos: workspace pnpm, CI, documentação completa (PT-BR e EN), gerador de projetos, e os 22 projetos já listados como ideias — tudo comprovado numa clonagem limpa, não só na pasta de trabalho.

## Critérios do contrato
| ID | Critério | Status | Evidência |
|---|---|---|---|
| C1 | Workspace pnpm configurado | ✅ | `pnpm install && pnpm verificar` rodado do zero em dois clones limpos fora desta pasta (um deles revelou e levou à correção de um bug real de line endings — ver Limitações conhecidas) → exit code 0 |
| C2 | Script `pnpm verificar` roda lint + tipos + testes | ✅ | `biome check .` (0 erros) + `pnpm -r --if-present run verificar` → exit code 0 |
| C3 | CI configurado | ✅ | `.github/workflows/ci.yml` parseado com sucesso via `pnpm dlx js-yaml@5.5.0`; matriz ubuntu/windows/macos presente |
| C4 | `README.md` (PT-BR) completo | ✅ | Contém os 5 pilares, tabela dos 22 projetos, "Como contribuir", "Por que confiar" (7 Leis) |
| C5 | `README.en.md` | ✅ | Mesma estrutura, em inglês |
| C6 | `LICENSE` MIT | ✅ | Presente na raiz, titular Rafael Teixeira, 2026 |
| C7 | `ROADMAP.md` | ✅ | Fases de `COMO-USAR.md` + backlog completo com links |
| C8 | `CONTRIBUTING.md` e `CODE_OF_CONDUCT.md` | ✅ | CoC é a versão **3.0** do Contributor Covenant, confirmada na fonte oficial (não a 2.1 que eu tinha assumido inicialmente — Lei 4 evitou um erro aqui) |
| C9 | Templates `.github/` | ✅ | `ISSUE_TEMPLATE/bug_report.md`, `ISSUE_TEMPLATE/project_idea.md`, `PULL_REQUEST_TEMPLATE.md` |
| C10 | Gerador `pnpm novo-projeto <nome>` | ✅ | Testado três vezes (pasta de trabalho, clone limpo nesta máquina, clone limpo em caminho curto `C:\pt-test`): cria estrutura completa, `pnpm verificar` passa, pasta de teste removida depois |
| C11 | Pasta `ideias/` | ✅ | 22 arquivos (01 a 22), cada um com nome, missão, pilar e link para o prompt completo |

## Saída da verificação

Clonagem limpa em `C:\pt-test` (caminho curto, sem artefatos de ambiente), do zero:

```
$ git clone <repo> C:\pt-test && cd C:\pt-test
$ pnpm install
✓ Lockfile passes supply-chain policies
Done in 728ms using pnpm v12.26.0

$ pnpm verificar
$ biome check . && pnpm -r --if-present run verificar
Checked 6 files in 12ms. No fixes applied.
Scope: 0 of 1 workspace projects
No projects matched the filters in "C:\pt-test"
# exit code 0

$ pnpm novo-projeto teste-final
Checked 4 files in 10ms. Fixed 1 file.
Projeto "teste-final" criado em C:\pt-test\teste-final

$ pnpm install && pnpm verificar
$ biome check . && pnpm -r --if-present run verificar
Checked 10 files in 11ms. No fixes applied.
$ tsc --noEmit -p tsconfig.json && vitest run
 RUN  v5.1.2 C:/pt-test/teste-final
 Test Files  1 passed (1)
      Tests  1 passed (1)
# exit code 0
```

## Limitações conhecidas
- O `pnpm verificar` da raiz roda `biome check .` uma vez só para todo o repositório; os `verificar` de cada sub-projeto rodam só `tsc` + `vitest` (decisão registrada em `PROGRESSO.md`, para não lintar duas vezes).
- Em máquinas Windows com `core.autocrlf=true` (padrão comum), um clone sem o `.gitattributes` desta correção converteria os arquivos para CRLF e quebraria o `biome check .`. Isso **já está corrigido** neste repositório (`.gitattributes` com `eol=lf`), mas é bom saber o porquê caso apareça de novo em outro projeto da Ponte.
- Testado num caminho de pasta muito longo e aninhado (dentro de uma pasta temporária do Claude Code), o `pnpm verificar` falhou com um erro de "caminho não encontrado" ao escrever um arquivo interno de estado do próprio pnpm (`node_modules/.pnpm-task-run-state-v1/...jsonl`). Reproduzido de novo num caminho curto (`C:\pt-test`) e funcionou perfeitamente — é uma limitação do Windows (limite de caminho ~260 caracteres), não um bug do projeto. Vale evitar clonar a Ponte numa pasta com caminho muito profundo.

## [VERIFICAR] em aberto
- `@modelcontextprotocol/sdk`: versão e API a confirmar quando um projeto futuro (ex.: 06-mcp-doutor) realmente precisar dele.
- `CODE_OF_CONDUCT.md`: o canal oficial de denúncias ainda está marcado `[VERIFICAR]` — é uma decisão do Rafael (qual e-mail/canal usar), não algo a inventar.

## Próximo passo sugerido
Criar o repositório remoto `ponte` no GitHub, revisar o `git log` local (7 commits, nada enviado ainda) e fazer o primeiro push — depois disso, começar o Mês 1 do `ROADMAP.md` (08-skills-brasil ou 21-raio-x-sites).
