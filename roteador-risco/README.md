# roteador-risco

Avisa quando sua pergunta cai numa área em que a IA costuma errar ou em que o erro custa caro (tributos, trabalhista, saúde, segurança etc.) e diz quem consultar — 100% offline, sem chave de API.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd roteador-risco`.
3. Rode `pnpm verificar` para checar tipos e testes.

## Usando pelo CLI

```bash
pnpm exec tsc -p tsconfig.json   # compila para dist/
node dist/cli.js "Posso rodar esse DROP TABLE direto em produção?"
```

Saída:

```
[BAIXO] Código que vai para produção
  Isto afeta um ambiente de produção de verdade — teste em homologação e tenha um plano de rollback antes de aplicar.
  Consulte: Responsável técnico do time ou DevOps/SRE
  Sinais encontrados: drop table
```

O roteador **só avisa — nunca responde a pergunta.**

## As 15 categorias

Tributos estaduais (ICMS), tributos federais e MEI, trabalhista, previdência, contratos, saúde e medicamentos, investimentos, fatos recentes e notícias, preços e cotações atuais, datas e prazos oficiais, cálculos financeiros, segurança elétrica e de obra, dados pessoais (LGPD), código que vai para produção, segurança da informação.

Cada categoria em `dados/categorias.json` tem: `sinais` (palavras/expressões que acionam a categoria), `aviso` (texto curto e calmo) e `quem_consultar`. Veja "Como contribuir" pra propor uma categoria nova.

## Nível de risco

Calculado pela quantidade de sinais distintos encontrados na pergunta: 1 sinal = baixo, 2 = médio, 3 ou mais = alto. É só um indicador de confiança da detecção — não uma medida de gravidade do assunto.

## Usando como hook do Claude Code

O roteador pode avisar automaticamente antes de cada pedido ser processado, usando o hook `UserPromptSubmit`. Em `<seu-projeto>/.claude/settings.json`:

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node \"/caminho/completo/para/roteador-risco/dist/hook.js\"",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

Veja `exemplo-projeto/` pra um projeto de demonstração já configurado. Quando a pergunta não tem risco, o hook não produz nenhuma saída (o pedido segue normalmente); quando detecta risco, injeta o aviso no contexto do Claude e mostra uma mensagem visível no terminal.

## Como contribuir com uma categoria nova

1. Edite `dados/categorias.json` seguindo o formato das categorias existentes.
2. Rode `pnpm exec tsc -p tsconfig.json && node dist/validar-dataset.js` — o validador recusa categoria sem `aviso` ou sem `quem_consultar`, e avisa sobre IDs duplicados.
3. Adicione pelo menos uma pergunta de exemplo em `fixtures/perguntas.json` (com `tem_risco: true`) e rode `pnpm verificar` pra conferir que a precisão/cobertura não pioraram.
4. Abra um PR.

## Limitações conhecidas

- O classificador é por palavra-chave/expressão — não entende contexto. Uma pergunta que menciona "ICMS" de passagem, sem perguntar sobre ele de verdade, ainda aciona o aviso.
- A camada opcional por IA/embeddings (mencionada no prompt original do projeto) não foi implementada nesta versão — fica pendente de `ANTHROPIC_API_KEY` (ver `CONTRATO.md`). A camada offline sozinha já cumpre o objetivo central.
- Evite falsos positivos irritantes: o dataset prioriza `sinais` específicos em vez de palavras genéricas.
