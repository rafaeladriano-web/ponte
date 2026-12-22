import type { CorRecibo, ReciboAfirmacao, ResultadoChecagem } from "./tipos.js";

const EMOJI_POR_COR: Record<CorRecibo, string> = {
  verde: "🟢",
  amarelo: "🟡",
  vermelho: "🔴",
};

const COR_DE_FUNDO: Record<CorRecibo, string> = {
  verde: "#e6f7e9",
  amarelo: "#fff6e0",
  vermelho: "#fdecea",
};

function escaparHTML(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function montarTitulo(recibo: ReciboAfirmacao): string {
  if (recibo.cor === "vermelho" && recibo.motivoBusca) {
    return recibo.motivoBusca;
  }
  if (recibo.url && recibo.trecho) {
    return `Fonte: ${recibo.dominio ?? recibo.url}\n"${recibo.trecho}"`;
  }
  return "";
}

function montarSpan(recibo: ReciboAfirmacao): string {
  const cor = COR_DE_FUNDO[recibo.cor];
  const emoji = EMOJI_POR_COR[recibo.cor];
  const titulo = escaparHTML(montarTitulo(recibo));
  const linkFonte =
    recibo.url && recibo.cor !== "vermelho"
      ? ` <a href="${escaparHTML(recibo.url)}" class="fonte">[${escaparHTML(recibo.dominio ?? "fonte")}]</a>`
      : "";

  return `<span class="recibo" style="background:${cor}" title="${titulo}">${emoji} ${escaparHTML(recibo.afirmacao)}</span>${linkFonte}`;
}

export interface OpcoesCusto {
  custoBuscaPorChamada?: number;
  custoJulgamentoPorChamada?: number;
}

function estimarCusto(
  resultado: ResultadoChecagem,
  opcoes: OpcoesCusto,
): number {
  const custoBusca = opcoes.custoBuscaPorChamada ?? 0;
  const custoJulgamento = opcoes.custoJulgamentoPorChamada ?? 0;
  return (
    resultado.chamadasBusca * custoBusca +
    resultado.chamadasJulgamento * custoJulgamento
  );
}

/** Gera o relatório HTML autocontido, com cada afirmação grifada na cor do seu recibo. */
export function gerarRelatorioHTML(
  resultado: ResultadoChecagem,
  opcoesCusto: OpcoesCusto = {},
): string {
  const custo = estimarCusto(resultado, opcoesCusto);
  const partes = resultado.recibos
    .map((r) => `<p>${montarSpan(r)}</p>`)
    .join("\n    ");

  const contagem = { verde: 0, amarelo: 0, vermelho: 0 };
  for (const r of resultado.recibos) contagem[r.cor]++;

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Recibos — checagem de afirmações</title>
<style>
  body { font-family: -apple-system, sans-serif; max-width: 760px; margin: 2rem auto; padding: 0 1rem; color: #222; line-height: 1.6; }
  .recibo { padding: 0.1rem 0.3rem; border-radius: 4px; cursor: help; }
  .fonte { font-size: 0.8rem; }
  .resumo { display: flex; gap: 1.5rem; margin: 1.5rem 0; flex-wrap: wrap; }
  .cartao { background: #f3f4f6; border-radius: 8px; padding: 0.75rem 1.25rem; }
  .cartao strong { display: block; font-size: 1.4rem; }
  footer { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e5e7eb; font-size: 0.85rem; color: #555; }
</style>
</head>
<body>
  <h1>Recibos — cada afirmação com comprovante</h1>
  <div class="resumo">
    <div class="cartao">🟢 Comprovadas<strong>${contagem.verde}</strong></div>
    <div class="cartao">🟡 Prováveis<strong>${contagem.amarelo}</strong></div>
    <div class="cartao">🔴 Sem fonte<strong>${contagem.vermelho}</strong></div>
    <div class="cartao">Chamadas de API<strong>${resultado.chamadasBusca + resultado.chamadasJulgamento}</strong></div>
    <div class="cartao">Custo estimado<strong>$${custo.toFixed(4)}</strong></div>
  </div>
  <div class="afirmacoes">
    ${partes}
  </div>
  <footer>
    <p><strong>Como ler:</strong> 🟢 significa que uma fonte sustenta a afirmação — não que ela é uma verdade absoluta. 🟡 significa uma fonte parcialmente relacionada. 🔴 significa que nenhuma fonte confiável foi encontrada; confira você mesmo.</p>
    <p>Buscas: ${resultado.chamadasBusca} · Julgamentos: ${resultado.chamadasJulgamento} · Reaproveitados do cache: ${resultado.chamadasEmCache}</p>
  </footer>
</body>
</html>`;
}
