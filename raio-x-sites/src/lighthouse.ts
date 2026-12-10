import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";
// Sem "exports" restrito no package.json do lighthouse — importar o preset
// de desktop diretamente é o jeito documentado de rodar como desktop
// (o padrão do pacote já é mobile). Confirmado lendo o código-fonte
// instalado em 2026-12-09 (lighthouse@13.8.0), não assumido de memória.
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import type { ResultadoLighthouse } from "./tipos.js";

function extrairScores(
  categorias: Record<string, { score: number | null }>,
): ResultadoLighthouse {
  return {
    performance: categorias.performance?.score ?? 0,
    acessibilidade: categorias.accessibility?.score ?? 0,
    boasPraticas: categorias["best-practices"]?.score ?? 0,
    seo: categorias.seo?.score ?? 0,
  };
}

/**
 * Roda o Lighthouse contra uma URL, nos modos desktop e mobile, usando o
 * Chrome instalado na máquina (chrome-launcher encontra automaticamente).
 * Pré-requisito: Chrome instalado — ver README.md.
 */
export async function auditarComLighthouse(
  url: string,
): Promise<{ desktop: ResultadoLighthouse; mobile: ResultadoLighthouse }> {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless=new"],
  });
  try {
    const opcoes = {
      port: chrome.port,
      output: "json" as const,
      logLevel: "error" as const,
    };

    const resultadoMobile = await lighthouse(url, opcoes, undefined);
    if (!resultadoMobile)
      throw new Error("Lighthouse não retornou resultado (modo mobile).");

    const resultadoDesktop = await lighthouse(url, opcoes, desktopConfig);
    if (!resultadoDesktop)
      throw new Error("Lighthouse não retornou resultado (modo desktop).");

    return {
      mobile: extrairScores(resultadoMobile.lhr.categories),
      desktop: extrairScores(resultadoDesktop.lhr.categories),
    };
  } finally {
    await chrome.kill();
  }
}
