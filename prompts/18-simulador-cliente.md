# Projeto 18 — Simulador de Cliente Difícil + Orçamentista

**Pasta:** `simulador-cliente/` · **Pilar:** Aprender · **Tamanho:** 🟢

## Missão
Muita gente sabe programar e perde dinheiro porque não sabe cobrar nem segurar o escopo. Aqui a pessoa treina negociação com uma IA que faz o papel de cliente difícil e calcula um preço justo antes de mandar a proposta.

## Para quem
Freelancers iniciantes de tecnologia, design e conteúdo.

## Deve ter
1. **Personas** em `personas/*.yaml`: o que muda o escopo, o que pede desconto, o apressado, o que some e volta, o indeciso. Cada uma com objetivo, táticas e o que faz ela ceder.
2. **Simulador** (web simples, roda local) usando a Claude API: a pessoa escolhe persona e cenário (ex.: "site para padaria", "agente de WhatsApp para barbearia") e conversa.
3. **Avaliação ao fim da sessão:** clareza da proposta, defesa do preço, escopo por escrito, prazos realistas, educação. Nota por critério e 3 sugestões concretas com trechos da própria conversa.
4. **Orçamentista** (funciona sem IA): horas estimadas por etapa, complexidade, custos (ferramentas, hospedagem), reserva para impostos conforme o regime (MEI, Simples — percentuais marcados `[VERIFICAR]` com fonte e data), margem → preço final e preço mínimo aceitável.
5. **Gerador de proposta** em Markdown/PDF com escopo, o que não está incluso, prazos, forma de pagamento e quantidade de revisões.

## Fora do escopo
- Contratos com validade jurídica (o modelo de proposta é só um ponto de partida).

## Critérios de aceite sugeridos
- O orçamentista tem testes com casos calculados à mão (pelo menos 5).
- Cada persona mantém o comportamento por pelo menos 10 trocas num teste roteirizado (registre o resultado; é avaliação qualitativa).
- A avaliação cita trechos reais da conversa (teste verifica que os trechos existem na transcrição).
- A proposta sempre tem a seção "Não incluso" (teste).

## Cuidados
- As personas são difíceis, mas nunca ofensivas.
- Aviso claro de que impostos dependem da situação de cada pessoa e devem ser conferidos com contador.

## Fatias sugeridas
1. Orçamentista + testes.
2. Gerador de proposta.
3. Personas + simulador básico.
4. Avaliação da sessão.
