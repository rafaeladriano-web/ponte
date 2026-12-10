/**
 * Parser mínimo de robots.txt: só entende blocos "User-agent: *" e suas
 * linhas "Disallow:". Não entende "Allow:" nem user-agents específicos —
 * suficiente para o objetivo (não visitar o que está claramente proibido
 * para todos), documentado como limitação conhecida no README.
 */
export async function buscarCaminhosProibidos(
  origem: string,
): Promise<string[]> {
  let texto: string;
  try {
    const resposta = await fetch(`${origem}/robots.txt`);
    if (!resposta.ok) return [];
    texto = await resposta.text();
  } catch {
    return [];
  }

  const linhas = texto.split(/\r?\n/).map((l) => l.trim());
  const proibidos: string[] = [];
  let dentroDeTodosOsAgentes = false;

  for (const linha of linhas) {
    if (/^user-agent:\s*/i.test(linha)) {
      dentroDeTodosOsAgentes = /^user-agent:\s*\*/i.test(linha);
      continue;
    }
    if (dentroDeTodosOsAgentes) {
      const m = linha.match(/^disallow:\s*(\S*)/i);
      if (m?.[1]) proibidos.push(m[1]);
    }
  }
  return proibidos;
}

export function caminhoProibido(
  caminhosProibidos: string[],
  url: string,
): boolean {
  const caminho = new URL(url).pathname;
  return caminhosProibidos.some((p) => p && caminho.startsWith(p));
}
