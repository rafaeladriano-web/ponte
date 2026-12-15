import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { avaliarPedido } from "./avaliador.js";
import { carregarCriterios } from "./criterios.js";
import type { PadraoLacuna } from "./historico.js";
import {
  abrirHistorico,
  caminhoHistoricoPadrao,
  evolucaoDeNotas,
  meuPadrao,
  registrarAvaliacao,
} from "./historico.js";
import { gerarPainelHTML } from "./painel.js";
import type { AvaliacaoPedido, ConfigCriterios } from "./tipos.js";

export function caminhoCriteriosPadrao(): string {
  return fileURLToPath(new URL("../criterios.yaml", import.meta.url));
}

/** Monta a saída legível de `treinador avaliar`. */
export function formatarAvaliacao(avaliacao: AvaliacaoPedido): string {
  const linhas: string[] = [];
  linhas.push(`Nota: ${avaliacao.nota}/100`);
  linhas.push("");
  for (const c of avaliacao.porCriterio) {
    const marca = c.atendido ? "✅" : "⬜";
    linhas.push(`${marca} ${c.criterio}: ${c.pontos}/${c.pontosMaximos}`);
  }
  if (avaliacao.perguntas.length > 0) {
    linhas.push("");
    linhas.push("Perguntas pra melhorar seu pedido:");
    for (const p of avaliacao.perguntas) linhas.push(`- ${p}`);
  }
  linhas.push("");
  linhas.push("Reescrita sugerida (você decide se usa):");
  linhas.push(avaliacao.reescritaSugerida);
  return linhas.join("\n");
}

/** Monta a saída legível de `treinador padrao`. */
export function formatarPadrao(
  padrao: PadraoLacuna[],
  config: ConfigCriterios,
): string {
  if (padrao.length === 0) {
    return "Ainda não há avaliações suficientes pra mostrar um padrão. Avalie alguns pedidos primeiro.";
  }
  const linhas = ["Seu padrão — o que você mais esquece de incluir:"];
  for (const p of padrao) {
    linhas.push(
      `- ${p.criterio} (${p.ocorrencias}x): ${config[p.criterio].lacuna}`,
    );
  }
  return linhas.join("\n");
}

async function main(): Promise<void> {
  const [, , comando, ...resto] = process.argv;
  const config = carregarCriterios(caminhoCriteriosPadrao());
  const db = abrirHistorico(caminhoHistoricoPadrao());

  try {
    if (comando === "avaliar") {
      const texto = resto.join(" ").trim();
      if (!texto) {
        console.error('Uso: treinador avaliar "seu pedido aqui"');
        process.exitCode = 1;
        return;
      }
      const avaliacao = avaliarPedido(texto, config);
      registrarAvaliacao(db, texto, avaliacao);
      console.log(formatarAvaliacao(avaliacao));
      return;
    }

    if (comando === "padrao") {
      console.log(formatarPadrao(meuPadrao(db), config));
      return;
    }

    if (comando === "painel") {
      const html = gerarPainelHTML(evolucaoDeNotas(db));
      const caminhoSaida =
        resto[0] ?? join(process.cwd(), "painel-treinador.html");
      writeFileSync(caminhoSaida, html, "utf8");
      console.log(`Painel salvo em: ${caminhoSaida}`);
      return;
    }

    console.log(
      'Uso:\n  treinador avaliar "seu pedido aqui"\n  treinador padrao\n  treinador painel [caminho-do-arquivo.html]',
    );
  } finally {
    db.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((erro: unknown) => {
    console.error(erro);
    process.exit(1);
  });
}
