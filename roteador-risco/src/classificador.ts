import type {
  Categoria,
  CategoriaDetectada,
  NivelRisco,
  ResultadoClassificacao,
} from "./tipos.js";

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function nivelPorQuantidade(quantidade: number): NivelRisco {
  if (quantidade >= 3) return "alto";
  if (quantidade === 2) return "medio";
  return "baixo";
}

function sinaisEncontrados(
  perguntaNormalizada: string,
  categoria: Categoria,
): string[] {
  return categoria.sinais.filter((sinal) =>
    perguntaNormalizada.includes(normalizar(sinal)),
  );
}

/**
 * Classifica uma pergunta contra o dataset de categorias de risco — 100%
 * offline, por sobreposição de palavras-chave/expressões (`sinais`).
 */
export function classificar(
  pergunta: string,
  categorias: Categoria[],
): ResultadoClassificacao {
  const perguntaNormalizada = normalizar(pergunta);

  const detectadas: CategoriaDetectada[] = [];
  for (const categoria of categorias) {
    const encontrados = sinaisEncontrados(perguntaNormalizada, categoria);
    if (encontrados.length > 0) {
      detectadas.push({
        categoria,
        sinaisEncontrados: encontrados,
        nivel: nivelPorQuantidade(encontrados.length),
      });
    }
  }

  return { temRisco: detectadas.length > 0, categorias: detectadas };
}
