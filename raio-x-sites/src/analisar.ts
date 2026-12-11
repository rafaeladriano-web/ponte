import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { rodarChecagensHeuristicas } from "./checagens.js";
import { auditarComLighthouse } from "./lighthouse.js";
import { verificarLinks } from "./links.js";
import { gerarPDF } from "./pdf.js";
import { carregarPrecos, gerarProposta } from "./proposta.js";
import { gerarRelatorioHTML, montarRelatorio } from "./relatorio.js";
import type { RelatorioSite } from "./tipos.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CAMINHO_PRECOS_PADRAO = join(__dirname, "..", "precos.yaml");

export interface OpcoesAnalise {
  pastaSaida?: string;
  caminhoPrecos?: string;
  gerarPdf?: boolean;
  limiteRequisicoesLinks?: number;
}

export interface ResultadoAnalise {
  relatorio: RelatorioSite;
  caminhoHtml: string;
  caminhoPdf: string | null;
}

function paraSlug(texto: string): string {
  const slug = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || "site";
}

/** Analisa um site completo: audita, confere links, monta a proposta e grava o relatório (HTML e, por padrão, PDF). */
export async function analisarSite(
  url: string,
  negocio: string,
  opcoes: OpcoesAnalise = {},
): Promise<ResultadoAnalise> {
  const pastaSaida = opcoes.pastaSaida ?? process.cwd();
  await mkdir(pastaSaida, { recursive: true });

  const [{ desktop, mobile }, html, links] = await Promise.all([
    auditarComLighthouse(url),
    fetch(url).then((r) => r.text()),
    verificarLinks(
      url,
      opcoes.limiteRequisicoesLinks === undefined
        ? {}
        : { limiteRequisicoes: opcoes.limiteRequisicoesLinks },
    ),
  ]);

  const heuristicas = rodarChecagensHeuristicas(url, html);
  const relatorio = montarRelatorio({
    url,
    negocio,
    desktop,
    mobile,
    heuristicas,
    links,
  });

  const precos = carregarPrecos(opcoes.caminhoPrecos ?? CAMINHO_PRECOS_PADRAO);
  const proposta = gerarProposta(relatorio.problemas, precos);

  const slug = paraSlug(negocio);
  const caminhoHtml = join(pastaSaida, `raio-x-${slug}.html`);
  const htmlFinal = gerarRelatorioHTML(relatorio, proposta);
  await writeFile(caminhoHtml, htmlFinal);

  let caminhoPdf: string | null = null;
  if (opcoes.gerarPdf !== false) {
    caminhoPdf = join(pastaSaida, `raio-x-${slug}.pdf`);
    await gerarPDF(htmlFinal, caminhoPdf);
  }

  return { relatorio, caminhoHtml, caminhoPdf };
}

export interface SiteDoLote {
  url: string;
  negocio: string;
}

export interface ResultadoLote {
  site: SiteDoLote;
  resultado?: ResultadoAnalise;
  erro?: string;
}

/** Analisa vários sites em sequência (nunca em paralelo, para não sobrecarregar), com limite de requisições reduzido por padrão. */
export async function analisarLote(
  sites: SiteDoLote[],
  opcoes: OpcoesAnalise = {},
): Promise<ResultadoLote[]> {
  const resultados: ResultadoLote[] = [];
  for (const site of sites) {
    try {
      const resultado = await analisarSite(site.url, site.negocio, {
        limiteRequisicoesLinks: 10,
        ...opcoes,
      });
      resultados.push({ site, resultado });
    } catch (e) {
      resultados.push({
        site,
        erro: e instanceof Error ? e.message : String(e),
      });
    }
  }
  return resultados;
}

/** Lê um arquivo de lista (uma linha por site: "url,Nome do negócio" ou só a url) para o modo lote. */
export function lerListaDeSites(texto: string): SiteDoLote[] {
  return texto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("#"))
    .map((linha) => {
      const [url, ...resto] = linha.split(",");
      const urlLimpa = (url ?? "").trim();
      const negocio = resto.join(",").trim() || urlLimpa;
      return { url: urlLimpa, negocio };
    });
}
