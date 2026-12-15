import type { PontoEvolucao } from "./historico.js";

function escaparHTML(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function montarSvg(pontos: PontoEvolucao[]): string {
  const largura = 760;
  const altura = 260;
  const margem = 30;

  if (pontos.length === 0) {
    return `<svg viewBox="0 0 ${largura} ${altura}" xmlns="http://www.w3.org/2000/svg">
      <text x="${largura / 2}" y="${altura / 2}" text-anchor="middle" fill="#888" font-family="sans-serif" font-size="16">
        Ainda sem avaliações registradas.
      </text>
    </svg>`;
  }

  const passoX =
    pontos.length > 1 ? (largura - 2 * margem) / (pontos.length - 1) : 0;
  const coords = pontos.map((p, i) => {
    const x = margem + i * passoX;
    const y = altura - margem - (p.nota / 100) * (altura - 2 * margem);
    return { x, y, nota: p.nota };
  });

  const linha = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const circulos = coords
    .map(
      (c) =>
        `<circle cx="${c.x}" cy="${c.y}" r="4" fill="#2563eb"><title>${c.nota}</title></circle>`,
    )
    .join("\n      ");

  return `<svg viewBox="0 0 ${largura} ${altura}" xmlns="http://www.w3.org/2000/svg">
      <line x1="${margem}" y1="${altura - margem}" x2="${largura - margem}" y2="${altura - margem}" stroke="#ccc" />
      <line x1="${margem}" y1="${margem}" x2="${margem}" y2="${altura - margem}" stroke="#ccc" />
      <polyline points="${linha}" fill="none" stroke="#2563eb" stroke-width="2" />
      ${circulos}
    </svg>`;
}

/** Gera um painel HTML autocontido (sem recursos externos) com a evolução das notas. */
export function gerarPainelHTML(pontos: PontoEvolucao[]): string {
  const media =
    pontos.length > 0
      ? Math.round(pontos.reduce((soma, p) => soma + p.nota, 0) / pontos.length)
      : 0;
  const ultima = pontos.length > 0 ? pontos[pontos.length - 1]?.nota : null;

  const linhasTabela = pontos
    .map(
      (p) => `<tr><td>${escaparHTML(p.criadoEm)}</td><td>${p.nota}</td></tr>`,
    )
    .join("\n          ");

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Painel — Treinador de Pedidos</title>
<style>
  body { font-family: -apple-system, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  h1 { font-size: 1.4rem; }
  .resumo { display: flex; gap: 2rem; margin: 1.5rem 0; }
  .cartao { background: #f3f4f6; border-radius: 8px; padding: 1rem 1.5rem; }
  .cartao strong { display: block; font-size: 1.8rem; }
  table { border-collapse: collapse; width: 100%; margin-top: 1.5rem; }
  td, th { border-bottom: 1px solid #e5e7eb; padding: 0.4rem 0.6rem; text-align: left; font-size: 0.9rem; }
</style>
</head>
<body>
  <h1>Sua evolução no Treinador de Pedidos</h1>
  <div class="resumo">
    <div class="cartao">Avaliações<strong>${pontos.length}</strong></div>
    <div class="cartao">Nota média<strong>${media}</strong></div>
    <div class="cartao">Última nota<strong>${ultima ?? "—"}</strong></div>
  </div>
  ${montarSvg(pontos)}
  <table>
    <thead><tr><th>Quando</th><th>Nota</th></tr></thead>
    <tbody>
          ${linhasTabela || '<tr><td colspan="2">Nenhuma avaliação ainda.</td></tr>'}
    </tbody>
  </table>
</body>
</html>`;
}
