/** Remove tags, scripts e estilos de um HTML, deixando só o texto visível. */
function removerHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/** Busca uma URL de verdade e devolve o texto da página, sem tags HTML. Não precisa de nenhuma chave. */
export async function lerPagina(url: string): Promise<string> {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(`Não consegui ler ${url}: status ${resposta.status}.`);
  }
  const html = await resposta.text();
  return removerHtml(html);
}
