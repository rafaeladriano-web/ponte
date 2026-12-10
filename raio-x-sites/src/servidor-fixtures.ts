import { readFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import { extname, join } from "node:path";

const TIPOS_MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
};

export interface ServidorFixture {
  url: string;
  fechar: () => Promise<void>;
}

/**
 * Sobe um servidor HTTP estático mínimo servindo os arquivos de `pasta`.
 * Usado só para testes locais (fixtures) — nunca para servir sites de verdade.
 */
export function servirFixture(pasta: string): Promise<ServidorFixture> {
  const servidor: Server = createServer((req, res) => {
    void (async () => {
      const caminhoUrl = (req.url ?? "/").split("?")[0] ?? "/";
      const caminhoRelativo = caminhoUrl === "/" ? "/index.html" : caminhoUrl;
      const caminhoArquivo = join(pasta, decodeURIComponent(caminhoRelativo));

      try {
        const conteudo = await readFile(caminhoArquivo);
        const tipo =
          TIPOS_MIME[extname(caminhoArquivo)] ?? "application/octet-stream";
        res.writeHead(200, { "Content-Type": tipo });
        res.end(conteudo);
      } catch {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Não encontrado");
      }
    })();
  });

  return new Promise((resolve) => {
    servidor.listen(0, "127.0.0.1", () => {
      const endereco = servidor.address();
      const porta =
        typeof endereco === "object" && endereco ? endereco.port : 0;
      resolve({
        url: `http://127.0.0.1:${porta}`,
        fechar: () =>
          new Promise((resolveClose) => servidor.close(() => resolveClose())),
      });
    });
  });
}
