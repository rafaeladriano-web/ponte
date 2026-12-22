const PADROES_DESCARTAR = [
  /^(oi|olá|ol[áa]|bom dia|boa tarde|boa noite)[,!.]?/i,
  /\?\s*$/, // perguntas não são afirmações a checar
  /^(obrigad[oa]|de nada|claro|certo|ok|tudo bem)[,!.]?/i,
];

const MINIMO_PALAVRAS = 4;

function ehAfirmacaoFactual(frase: string): boolean {
  const texto = frase.trim();
  if (texto.length === 0) return false;
  if (texto.split(/\s+/).length < MINIMO_PALAVRAS) return false;
  return !PADROES_DESCARTAR.some((padrao) => padrao.test(texto));
}

/**
 * Separa um texto em frases e filtra o que não é uma afirmação checável
 * (saudações, perguntas, frases curtas demais). Heurística offline — não é IA.
 */
export function extrairAfirmacoes(texto: string): string[] {
  const frasesBrutas = texto
    .replace(/\n+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((f) => f.trim())
    .filter((f) => f.length > 0);

  return frasesBrutas.filter(ehAfirmacaoFactual);
}
