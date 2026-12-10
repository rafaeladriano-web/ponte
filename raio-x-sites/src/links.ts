import { check } from "linkinator";
import { buscarCaminhosProibidos, caminhoProibido } from "./robots.js";
import type { ResultadoLinks } from "./tipos.js";

function mesmaOrigem(urlA: string, urlB: string): boolean {
  try {
    return new URL(urlA).origin === new URL(urlB).origin;
  } catch {
    return false;
  }
}

export interface OpcoesVerificarLinks {
  profundidadeMaxima?: number;
  limiteRequisicoes?: number;
}

/**
 * Verifica links quebrados a partir de `urlRaiz`, até `profundidadeMaxima`
 * níveis, respeitando robots.txt e um limite total de requisições.
 */
export async function verificarLinks(
  urlRaiz: string,
  opcoes: OpcoesVerificarLinks = {},
): Promise<ResultadoLinks> {
  const profundidadeMaxima = opcoes.profundidadeMaxima ?? 2;
  const limiteRequisicoes = opcoes.limiteRequisicoes ?? 30;

  const origem = new URL(urlRaiz).origin;
  const caminhosProibidos = await buscarCaminhosProibidos(origem);
  const permitido = (url: string) => !caminhoProibido(caminhosProibidos, url);

  const visitados = new Set<string>();
  const bloqueadosPorRobots: string[] = [];
  const quebrados: ResultadoLinks["quebrados"] = [];
  let totalVerificados = 0;

  let filaAtual = [urlRaiz];

  for (
    let nivel = 0;
    nivel <= profundidadeMaxima && filaAtual.length > 0;
    nivel++
  ) {
    const proximaFila: string[] = [];

    for (const pagina of filaAtual) {
      if (totalVerificados >= limiteRequisicoes) break;
      if (visitados.has(pagina)) continue;
      if (!permitido(pagina)) {
        bloqueadosPorRobots.push(pagina);
        continue;
      }
      visitados.add(pagina);

      const resultado = await check({ path: pagina, recurse: false });

      for (const link of resultado.links) {
        if (totalVerificados >= limiteRequisicoes) break;
        if (link.url === pagina) continue; // a própria página checando a si mesma
        totalVerificados++;

        if (link.state === "BROKEN") {
          quebrados.push({
            url: link.url,
            status: link.status ?? 0,
            encontradoEm: pagina,
          });
          continue;
        }

        if (
          nivel < profundidadeMaxima &&
          link.state === "OK" &&
          mesmaOrigem(link.url, urlRaiz) &&
          !visitados.has(link.url)
        ) {
          if (!permitido(link.url)) {
            bloqueadosPorRobots.push(link.url);
            continue;
          }
          proximaFila.push(link.url);
        }
      }
    }

    filaAtual = proximaFila;
  }

  return { totalVerificados, quebrados, bloqueadosPorRobots };
}
