import type {
  Contrato,
  Criterio,
  FuncaoPerguntar,
  Verificador,
} from "./tipos.js";

const MENU_TIPOS = `Tipo de verificador:
  1) arquivo_existe
  2) contem_texto
  3) json_campo
  4) numero_igual
  5) comando
  6) http
  7) manual
Escolha (1-7):`;

async function perguntarVerificador(
  perguntar: FuncaoPerguntar,
): Promise<Verificador> {
  const escolha = (await perguntar(MENU_TIPOS)).trim();

  switch (escolha) {
    case "1":
      return {
        tipo: "arquivo_existe",
        caminho: await perguntar("Caminho do arquivo:"),
      };
    case "2":
      return {
        tipo: "contem_texto",
        caminho: await perguntar("Caminho do arquivo:"),
        texto: await perguntar("Texto que precisa aparecer:"),
      };
    case "3":
      return {
        tipo: "json_campo",
        caminho: await perguntar("Caminho do arquivo JSON:"),
        campo: await perguntar('Campo (ex.: "a.b.c"):'),
        valor_esperado: await perguntar("Valor esperado:"),
      };
    case "4": {
      const valor = Number(await perguntar("Valor esperado (número):"));
      const tolerancia = Number(
        (await perguntar("Tolerância (Enter = 0):")) || "0",
      );
      return {
        tipo: "numero_igual",
        comando: await perguntar("Comando que imprime o número obtido:"),
        valor_esperado: valor,
        tolerancia,
      };
    }
    case "5": {
      const codigoTexto = await perguntar(
        "Código de saída esperado (Enter = 0):",
      );
      return {
        tipo: "comando",
        comando: await perguntar("Comando:"),
        ...(codigoTexto ? { codigo_saida_esperado: Number(codigoTexto) } : {}),
      };
    }
    case "6":
      return {
        tipo: "http",
        url: await perguntar("URL:"),
        status_esperado: Number(
          (await perguntar("Status esperado (Enter = 200):")) || "200",
        ),
      };
    case "7":
      return {
        tipo: "manual",
        pergunta: await perguntar("Pergunta a fazer para a pessoa:"),
      };
    default:
      throw new Error(
        `Opção inválida: "${escolha}". Escolha um número de 1 a 7.`,
      );
  }
}

/** Assistente interativo de `contrato criar` — conduz a pessoa passo a passo. Testável via `perguntar` injetado. */
export async function conduzirCriacaoDeContrato(
  perguntar: FuncaoPerguntar,
): Promise<Contrato> {
  const titulo = await perguntar("Título do contrato:");
  const criterios: Criterio[] = [];

  let continuar = true;
  while (continuar) {
    const numero = criterios.length + 1;
    const id =
      (await perguntar(`ID do critério ${numero} (ex.: C${numero}):`)) ||
      `C${numero}`;
    const descricao = await perguntar(`Descrição do critério ${id}:`);
    const verificador = await perguntarVerificador(perguntar);
    criterios.push({ id, descricao, verificador });

    const resposta = await perguntar("Adicionar outro critério? (s/n):");
    continuar = ["s", "sim", "y", "yes"].includes(
      resposta.trim().toLowerCase(),
    );
  }

  return { titulo, criterios };
}
