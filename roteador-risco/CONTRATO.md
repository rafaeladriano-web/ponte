# Contrato — Projeto 04: Roteador de Risco

**Versão:** 1 · **Data:** 2026-12-22 · **Status:** aprovado (autorização geral: "pode dar sequência em todo o projeto Ponte... pode dar seguimento em tudo")

## Objetivo em uma frase
Avisar a pessoa quando a pergunta cai numa área em que a IA costuma errar ou em que o erro custa caro (tributos, trabalhista, saúde, segurança etc.), e dizer quem consultar — sem responder a pergunta.

## Para quem
Qualquer pessoa usando IA para assuntos com consequência real: dinheiro, saúde, lei, segurança.

## Decisões de implementação (Lei 1)
- **Classificador 100% offline** (palavras-chave + regex, sem dependência externa) nesta entrega. A "camada opcional por embeddings ou Claude API" do prompt original fica registrada como pendência — mesma razão dos projetos 03: não escrevo uma integração de IA que não consigo testar de verdade (Lei 3). A camada offline sozinha já cumpre o objetivo central (avisar).
- **Nível de risco** (baixo/médio/alto) calculado pela quantidade de sinais distintos encontrados pra cada categoria detectada: 1 sinal = baixo, 2 = médio, 3+ = alto. O prompt original não detalhava essa fórmula — decisão registrada aqui.
- **Validação do dataset**: `zod`, mesma biblioteca já usada no monorepo. `categorias.json` reusa a validação tanto no `pnpm --filter roteador-risco verificar` quanto num script dedicado (`pnpm --filter roteador-risco run validar`), pra quem for propor categoria nova por PR rodar sem precisar entender o resto do projeto.
- **Hook do Claude Code**: usa o evento `UserPromptSubmit` (confirmado na documentação oficial atual do Claude Code antes de implementar — Lei 4, não assumido de memória), que permite injetar contexto adicional antes do Claude processar o pedido.

## Critérios de aceite

| ID | Critério | Como verificar | Status |
|---|---|---|---|
| C1 | 15 categorias em `dados/categorias.json`, todas válidas pelo schema | `validador.test.ts` | ✅ |
| C2 | Validador recusa categoria sem `aviso` ou sem `quem_consultar` | Teste dedicado com dataset inválido | ✅ |
| C3 | 100 perguntas rotuladas em `fixtures/` (60 com risco, 40 sem); relatar precisão e cobertura reais | `classificador.test.ts` — número real, sem ajustar o gabarito | ✅ |
| C4 | Classificação offline em menos de 50ms por pergunta | Teste de desempenho | ✅ |
| C5 | CLI `risco "pergunta"` mostra categorias, nível e aviso | Rodado manualmente | ✅ |
| C6 | Hook do Claude Code funciona num projeto de exemplo | Rodado manualmente, saída real no RELATORIO-FINAL | ✅ |
| C7 *(bloqueado)* | Camada opcional por embeddings/Claude API | Precisa de `ANTHROPIC_API_KEY` — mesma situação do Projeto 03 | 🔒 pendente de chave |

Legenda: ⬜ pendente · ✅ comprovado (com evidência) · ❌ não cumprido (com motivo) · 🔒 bloqueado por dependência externa

## Fora do escopo desta versão
- Responder a pergunta (o roteador só avisa) — já fora de escopo no prompt original.
- C7 (camada por IA) — ver "Decisões de implementação".

## Riscos e cuidados
- Os avisos não são conselho profissional e não podem soar alarmistas — linguagem simples e calma, registrada em cada `aviso` do dataset.
- Preferir menos falsos positivos a mais — um aviso irritante e errado é pior que não avisar numa pergunta ambígua.

## Aprovação
- [x] Usuário aprovou em 2026-12-22 (autorização geral, registrado acima)
