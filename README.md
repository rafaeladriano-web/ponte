# Ponte

Ferramentas open source para quem quer trabalhar melhor com IA e gerar renda com tecnologia, do iniciante ao experiente.

[Read this in English](README.en.md)

## Os 5 pilares

- **Entrar:** tirar as barreiras de quem está começando.
- **Aprender:** ensinar enquanto a pessoa usa.
- **Confiar:** provar que o resultado está certo.
- **Construir:** peças prontas para criar produtos.
- **Ganhar:** caminhos concretos para gerar renda.

## Comece em 3 passos

```bash
git clone https://github.com/rafaeladriano-web/ponte.git
cd ponte
pnpm install && pnpm verificar
```

Se `pnpm verificar` passar, o repositório está pronto. Para criar um projeto novo: `pnpm novo-projeto <nome>`.

## Projetos

| # | Projeto | Pilar | Status |
|---|---|---|---|
| 00 | [Fundação](prompts/00-fundacao.md) | Base do repositório | ✅ |
| 01 | [Treinador de Pedidos](prompts/01-treinador-pedidos.md) | Aprender | ⬜ |
| 02 | [Contrato de Tarefa](prompts/02-contrato-tarefa.md) | Confiar | ⬜ |
| 03 | [Recibos](prompts/03-recibos.md) | Confiar | ⬜ |
| 04 | [Roteador de Risco](prompts/04-roteador-risco.md) | Confiar | ⬜ |
| 05 | [Livro Executável](prompts/05-livro-executavel.md) | Aprender | ⬜ |
| 06 | [MCP Doutor](prompts/06-mcp-doutor.md) | Entrar | ⬜ |
| 07 | [Mochila de Contexto](prompts/07-mochila-contexto.md) | Entrar | ⬜ |
| 08 | [Skills Brasil](prompts/08-skills-brasil.md) | Construir | ✅ |
| 09 | [Gravador de Fluxo](prompts/09-gravador-fluxo.md) | Construir | ⬜ |
| 10 | [Caixa-Preta](prompts/10-caixa-preta.md) | Aprender | ⬜ |
| 11 | [WhatsApp Áudio](prompts/11-whatsapp-audio.md) | Entrar | ⬜ |
| 12 | [Galeria Antes/Depois](prompts/12-galeria-antes-depois.md) | Aprender | ⬜ |
| 13 | [Caçador de Dores](prompts/13-cacador-dores.md) | Ganhar | ⬜ |
| 14 | [Radar de Recompensas](prompts/14-radar-recompensas.md) | Ganhar | ⬜ |
| 15 | [MicroSaaS Pix](prompts/15-microsaas-pix.md) | Construir | ⬜ |
| 16 | [Dados Públicos](prompts/16-dados-publicos.md) | Construir | ⬜ |
| 17 | [Portfólio Prova](prompts/17-portfolio-prova.md) | Ganhar | ⬜ |
| 18 | [Simulador de Cliente](prompts/18-simulador-cliente.md) | Aprender | ⬜ |
| 19 | [Kit Agência de Bairro](prompts/19-kit-agencia-bairro.md) | Ganhar | ⬜ |
| 20 | [Arbitragem de Idioma](prompts/20-arbitragem-idioma.md) | Ganhar | ⬜ |
| 21 | [Raio-X de Sites](prompts/21-raio-x-sites.md) | Ganhar | 🔄 |
| 22 | [Primeiro PR](prompts/22-primeiro-pr.md) | Entrar | ⬜ |

Legenda: ⬜ não iniciado · 🔄 em andamento · ✅ pronto. Veja a ordem recomendada em [ROADMAP.md](ROADMAP.md).

## Como contribuir

1. Leia `CLAUDE.md` — é a constituição do repositório, vale para todo projeto.
2. Escolha um projeto em `prompts/` (ou proponha um novo, veja `CONTRIBUTING.md`).
3. Abra uma issue usando o template "ideia de projeto" antes de começar, para não duplicar trabalho.
4. Siga o fluxo de 7 fases do `CLAUDE.md`: entendimento → contrato → plano → construção → verificação → documentação → entrega.
5. Abra um PR com `pnpm verificar` passando e `PROGRESSO.md` atualizado — o checklist do template de PR cobre isso.

Guia completo em [CONTRIBUTING.md](CONTRIBUTING.md). Código de conduta em [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Por que confiar

Todo projeto da Ponte segue as mesmas 7 Leis (de `CLAUDE.md`), pensadas a partir dos pontos onde assistentes de IA costumam falhar:

1. **Pergunte antes de adivinhar** — decisões caras de desfazer são confirmadas com quem usa; decisões baratas são registradas e seguem.
2. **Contrato antes de código** — todo projeto tem critérios de aceite verificáveis, aprovados antes de qualquer linha de código.
3. **Prove, não afirme** — nada é chamado de "pronto" sem a saída real do comando que prova isso.
4. **Declare a incerteza** — versões, endpoints e regras são confirmados na fonte oficial, nunca inventados; o que não dá para confirmar fica marcado `[VERIFICAR]`.
5. **Contexto vivo** — todo projeto tem um `PROGRESSO.md` que permite a qualquer sessão nova continuar de onde parou.
6. **Feito para o leigo** — todo projeto tem um "Comece em 3 passos" que uma pessoa sem experiência consegue seguir, com mensagens de erro em português claro.
7. **Fatias finas** — construção em fatias pequenas, cada uma testada e commitada antes da próxima.

## Licença

MIT. Veja [LICENSE](LICENSE).
