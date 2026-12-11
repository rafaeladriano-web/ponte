import type { Proposta } from "./proposta.js";
import type {
  ChecagensHeuristicas,
  Problema,
  RelatorioSite,
  ResultadoLighthouse,
  ResultadoLinks,
} from "./tipos.js";

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function gerarSecaoProposta(proposta: Proposta): string {
  if (proposta.itens.length === 0) return "";
  const linhas = proposta.itens
    .map(
      (i) =>
        `<tr><td>${i.servico}</td><td style="text-align:right">${formatarMoeda(i.preco)}</td><td style="text-align:right">${i.prazoDias} dia(s)</td></tr>`,
    )
    .join("\n");
  return `
  <h2>Proposta</h2>
  <table style="width:100%;border-collapse:collapse" cellpadding="6">
    <thead><tr style="border-bottom:1px solid #ccc"><th style="text-align:left">Serviço</th><th style="text-align:right">Preço</th><th style="text-align:right">Prazo</th></tr></thead>
    <tbody>${linhas}</tbody>
    <tfoot><tr style="border-top:2px solid #333;font-weight:bold"><td>Total</td><td style="text-align:right">${formatarMoeda(proposta.total)}</td><td style="text-align:right">${proposta.prazoTotalDias} dia(s)</td></tr></tfoot>
  </table>
  <p style="color:#888;font-size:13px">Preços de ponto de partida, editáveis em precos.yaml — não é uma tabela de mercado pesquisada.</p>`;
}

export interface DadosParaRelatorio {
  url: string;
  negocio: string;
  desktop: ResultadoLighthouse;
  mobile: ResultadoLighthouse;
  heuristicas: ChecagensHeuristicas;
  links: ResultadoLinks;
}

function mediaLighthouse(
  desktop: ResultadoLighthouse,
  mobile: ResultadoLighthouse,
): number {
  const valores = [
    desktop.performance,
    mobile.performance,
    desktop.acessibilidade,
    mobile.acessibilidade,
    desktop.boasPraticas,
    mobile.boasPraticas,
    desktop.seo,
    mobile.seo,
  ];
  return valores.reduce((soma, v) => soma + v, 0) / valores.length;
}

/** Nota de 0 a 10, a partir das notas do Lighthouse e das checagens heurísticas. */
export function calcularNota(dados: DadosParaRelatorio): number {
  const base = mediaLighthouse(dados.desktop, dados.mobile) * 10;

  let penalidade = 0;
  if (!dados.heuristicas.mobileFriendly) penalidade += 1.5;
  if (!dados.heuristicas.https) penalidade += 1.5;
  if (!dados.heuristicas.temIndicioDePrivacidade) penalidade += 0.5;

  const itensNegocio = Object.values(dados.heuristicas.negocioLocal);
  const faltando = itensNegocio.filter((v) => !v).length;
  penalidade += faltando * 0.3;

  penalidade += Math.min(2, dados.links.quebrados.length * 0.2);

  const nota = Math.max(0, Math.min(10, base - penalidade));
  return Math.round(nota * 10) / 10;
}

/** Até 5 problemas, do mais para o menos grave, em linguagem simples (todo termo técnico vem com explicação ao lado). */
export function identificarProblemas(dados: DadosParaRelatorio): Problema[] {
  const candidatos: Problema[] = [];
  const mediaMobile =
    (dados.mobile.performance +
      dados.mobile.acessibilidade +
      dados.mobile.seo +
      dados.mobile.boasPraticas) /
    4;

  if (!dados.heuristicas.mobileFriendly) {
    candidatos.push({
      titulo: "Site não se adapta ao celular",
      explicacao:
        'Falta a tag de "viewport" (a instrução que diz ao navegador do celular como ajustar o tamanho da tela) — a maioria dos visitantes acessa pelo celular e pode ter dificuldade de usar o site.',
      gravidade: "alta",
    });
  }

  if (!dados.heuristicas.https) {
    candidatos.push({
      titulo: "Site sem conexão segura",
      explicacao:
        'O site não usa HTTPS (a conexão segura que mostra o "cadeado" ao lado do endereço no navegador) — isso afasta visitantes desconfiados e é penalizado pelo Google nas buscas.',
      gravidade: "alta",
    });
  }

  if (
    dados.mobile.tempoCarregamentoSegundos !== null &&
    dados.mobile.tempoCarregamentoSegundos > 5
  ) {
    candidatos.push({
      titulo: "Site demora para abrir no celular",
      explicacao: `O site demora cerca de ${dados.mobile.tempoCarregamentoSegundos.toFixed(1)} segundos para aparecer no celular — a cada segundo a mais, mais gente desiste antes de ver a página.`,
      gravidade: "alta",
    });
  }

  if (dados.links.quebrados.length > 0) {
    candidatos.push({
      titulo: "Links quebrados no site",
      explicacao: `Encontramos ${dados.links.quebrados.length} link(s) que não funcionam — um visitante que clica neles cai numa página de erro, o que passa falta de cuidado.`,
      gravidade: dados.links.quebrados.length > 2 ? "alta" : "media",
    });
  }

  if (mediaMobile < 0.7 && dados.mobile.acessibilidade < 0.7) {
    candidatos.push({
      titulo: "Dificuldades de acessibilidade",
      explicacao:
        "O Lighthouse (a ferramenta do Google que audita sites) encontrou problemas de acessibilidade — pessoas com baixa visão ou que usam leitor de tela podem não conseguir usar o site direito.",
      gravidade: "media",
    });
  }

  if (dados.mobile.seo < 0.7) {
    candidatos.push({
      titulo: "Nota de SEO baixa",
      explicacao:
        "O SEO (o conjunto de ajustes que ajuda o Google a entender e indicar o site nas buscas) está com nota baixa — isso pode fazer o site aparecer pior nos resultados de pesquisa.",
      gravidade: "media",
    });
  }

  const negocio = dados.heuristicas.negocioLocal;
  const faltandoNegocio = [
    !negocio.telefoneClicavel && "telefone/WhatsApp clicável",
    !negocio.endereco && "endereço",
    !negocio.horario && "horário de funcionamento",
    !negocio.mapa && "mapa",
  ].filter((v): v is string => Boolean(v));
  if (faltandoNegocio.length > 0) {
    candidatos.push({
      titulo: "Faltam informações básicas do negócio",
      explicacao: `Não encontramos: ${faltandoNegocio.join(", ")}. Esses detalhes ajudam o cliente a decidir e a chegar até você.`,
      gravidade: faltandoNegocio.length >= 3 ? "alta" : "media",
    });
  }

  if (!dados.heuristicas.temIndicioDePrivacidade) {
    candidatos.push({
      titulo: "Sem indício de política de privacidade",
      explicacao:
        "Não encontramos nenhuma menção a política de privacidade ou cookies no site. Isso não é uma análise jurídica sobre LGPD, só um indício de algo para conversar com o dono do site.",
      gravidade: "baixa",
    });
  }

  const ordemGravidade = { alta: 0, media: 1, baixa: 2 };
  return candidatos
    .sort((a, b) => ordemGravidade[a.gravidade] - ordemGravidade[b.gravidade])
    .slice(0, 5);
}

function formatarPercentual(valor: number): string {
  return `${Math.round(valor * 100)}%`;
}

const CORES_GRAVIDADE: Record<Problema["gravidade"], string> = {
  alta: "#c0392b",
  media: "#d68910",
  baixa: "#7f8c8d",
};

/** Monta o relatório completo (nota, problemas, screenshot, comparação estimada) já pronto para gerarRelatorioHTML(). */
export function montarRelatorio(dados: DadosParaRelatorio): RelatorioSite {
  return {
    url: dados.url,
    negocio: dados.negocio,
    geradoEm: new Date().toISOString(),
    nota: calcularNota(dados),
    desktop: dados.desktop,
    mobile: dados.mobile,
    heuristicas: dados.heuristicas,
    links: dados.links,
    problemas: identificarProblemas(dados),
  };
}

/** Gera o relatório em HTML, autocontido, em linguagem simples. `proposta` é opcional. */
export function gerarRelatorioHTML(
  relatorio: RelatorioSite,
  proposta?: Proposta,
): string {
  const screenshotHtml = relatorio.mobile.screenshot
    ? `<img src="${relatorio.mobile.screenshot}" alt="Captura de tela do site no celular" style="max-width:280px;border:1px solid #ddd;border-radius:8px" />`
    : "";

  const problemasHtml = relatorio.problemas
    .map(
      (p) => `
      <li style="margin-bottom:12px">
        <strong style="color:${CORES_GRAVIDADE[p.gravidade]}">${p.titulo}</strong>
        <p style="margin:4px 0 0">${p.explicacao}</p>
      </li>`,
    )
    .join("\n");

  const tempo = relatorio.mobile.tempoCarregamentoSegundos;
  const comparacao =
    tempo !== null
      ? `<p><strong>Hoje:</strong> o site demora cerca de ${tempo.toFixed(1)} segundos para carregar no celular (estimativa do Lighthouse (a ferramenta do Google que audita sites)). <strong>Se corrigido:</strong> sites que resolvem os problemas acima costumam carregar em menos de 3 segundos — é uma estimativa, não uma garantia.</p>`
      : "";

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<title>Raio-X: ${relatorio.negocio}</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 40px auto; color: #222; line-height: 1.5">
  <h1>Raio-X do site: ${relatorio.negocio}</h1>
  <p><a href="${relatorio.url}">${relatorio.url}</a> · gerado em ${new Date(relatorio.geradoEm).toLocaleDateString("pt-BR")}</p>

  <div style="font-size: 48px; font-weight: bold; color: ${relatorio.nota >= 7 ? "#27ae60" : relatorio.nota >= 4 ? "#d68910" : "#c0392b"}">
    ${relatorio.nota.toFixed(1)} / 10
  </div>

  ${screenshotHtml}

  <h2>Os principais pontos a melhorar</h2>
  <ol>
    ${problemasHtml || "<li>Nenhum problema importante encontrado — parabéns!</li>"}
  </ol>

  <h2>O que isso significa na prática</h2>
  ${comparacao}
  ${proposta ? gerarSecaoProposta(proposta) : ""}

  <h2>Por baixo do capô (para quem quiser conferir)</h2>
  <ul>
    <li>Desempenho no celular: ${formatarPercentual(relatorio.mobile.performance)}</li>
    <li>Acessibilidade: ${formatarPercentual(relatorio.mobile.acessibilidade)}</li>
    <li>SEO (indexação no Google): ${formatarPercentual(relatorio.mobile.seo)}</li>
    <li>Boas práticas: ${formatarPercentual(relatorio.mobile.boasPraticas)}</li>
    <li>Links quebrados encontrados: ${relatorio.links.quebrados.length}</li>
  </ul>

  <p style="color:#888;font-size:13px">Este relatório é uma análise automática, só como visitante comum (nenhum teste invasivo foi feito). Itens de privacidade/LGPD são indícios para conversa, não um parecer jurídico.</p>
</body>
</html>`;
}
