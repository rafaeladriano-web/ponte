# Como usar estes prompts com o Claude Code

## Preparação (uma vez)
1. Instale o Node 20+ e o Claude Code (siga a documentação oficial em docs.claude.com).
2. Crie um repositório vazio no GitHub chamado `ponte` e clone no seu computador.
3. Copie para dentro dele **todo o conteúdo desta pasta** (`README.md`, `CLAUDE.md`, `COMO-USAR.md`, `prompts/`, `templates/`).
4. Abra o terminal na pasta e rode `claude`.

## Primeira sessão: a fundação
Cole no Claude Code:

```
Leia CLAUDE.md e prompts/00-fundacao.md. Siga a Metodologia Ponte a partir da Fase 0.
```

Ele vai resumir, perguntar o que for necessário, propor o contrato e esperar o seu "ok".

## Começar um projeto
```
Leia CLAUDE.md e prompts/NN-nome-do-projeto.md. Siga a Metodologia Ponte a partir da Fase 0.
```

## Continuar um projeto (sessões seguintes)
```
Leia CLAUDE.md e <pasta-do-projeto>/PROGRESSO.md. Continue a partir do "Próximo passo".
```

## Regras de ouro
- **Um projeto por sessão.** Não misture.
- **Uma fatia por noite.** As fatias foram pensadas para cerca de 2 horas.
- **Leia o contrato antes de dizer "ok".** É ali que você decide o que vai ficar pronto.
- **Desconfie de "pronto" sem saída de comando.** Se acontecer, responda: "Mostre a saída do `pnpm verificar`."
- **Push é com você.** O Claude Code faz os commits; você confere e sobe.

## Ordem recomendada
| Fase | Projetos |
|---|---|
| Fundação | 00 |
| Mês 1 | 08 Skills Brasil · 21 Raio-X de Sites |
| Meses 2–3 | 19 Kit Agência de Bairro · 01 Treinador de Pedidos |
| Meses 4–6 | 06 MCP Doutor · 05 Livro Executável |
| Backlog | todos os outros, na ordem de interesse da comunidade |

## Mapa dos 22 prompts
| # | Arquivo | Pilar |
|---|---|---|
| 00 | `00-fundacao.md` | Base do repositório |
| 01 | `01-treinador-pedidos.md` | Aprender |
| 02 | `02-contrato-tarefa.md` | Confiar |
| 03 | `03-recibos.md` | Confiar |
| 04 | `04-roteador-risco.md` | Confiar |
| 05 | `05-livro-executavel.md` | Aprender |
| 06 | `06-mcp-doutor.md` | Entrar |
| 07 | `07-mochila-contexto.md` | Entrar |
| 08 | `08-skills-brasil.md` | Construir |
| 09 | `09-gravador-fluxo.md` | Construir |
| 10 | `10-caixa-preta.md` | Aprender |
| 11 | `11-whatsapp-audio.md` | Entrar |
| 12 | `12-galeria-antes-depois.md` | Aprender |
| 13 | `13-cacador-dores.md` | Ganhar |
| 14 | `14-radar-recompensas.md` | Ganhar |
| 15 | `15-microsaas-pix.md` | Construir |
| 16 | `16-dados-publicos.md` | Construir |
| 17 | `17-portfolio-prova.md` | Ganhar |
| 18 | `18-simulador-cliente.md` | Aprender |
| 19 | `19-kit-agencia-bairro.md` | Ganhar |
| 20 | `20-arbitragem-idioma.md` | Ganhar |
| 21 | `21-raio-x-sites.md` | Ganhar |
| 22 | `22-primeiro-pr.md` | Entrar |
