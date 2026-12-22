import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { CachePaginas } from "./tipos.js";

/** Pasta de dados do usuário, por sistema operacional. */
export function pastaDeDadosPadrao(): string {
  if (process.platform === "win32") {
    return join(
      process.env.APPDATA ?? join(homedir(), "AppData", "Roaming"),
      "recibos",
    );
  }
  if (process.platform === "darwin") {
    return join(homedir(), "Library", "Application Support", "recibos");
  }
  return join(
    process.env.XDG_DATA_HOME ?? join(homedir(), ".local", "share"),
    "recibos",
  );
}

export function caminhoCacheDaPadrao(): string {
  return join(pastaDeDadosPadrao(), "cache.sqlite");
}

function hash(texto: string): string {
  return createHash("sha256").update(texto).digest("hex");
}

/**
 * Cache local de páginas lidas e julgamentos — evita pagar (em chamadas de
 * API e em tempo) duas vezes pela mesma checagem. Nunca guarda a página
 * inteira por mais tempo que o necessário pro próprio cache de leitura —
 * isso é local da pessoa, não entra no relatório (direitos autorais).
 */
export class CacheSqlite implements CachePaginas {
  constructor(private db: DatabaseSync) {}

  static abrir(caminho: string): CacheSqlite {
    mkdirSync(join(caminho, ".."), { recursive: true });
    const db = new DatabaseSync(caminho);
    db.exec(`
      CREATE TABLE IF NOT EXISTS paginas (
        url_hash TEXT PRIMARY KEY,
        conteudo TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS julgamentos (
        chave TEXT PRIMARY KEY,
        confianca REAL NOT NULL
      );
    `);
    return new CacheSqlite(db);
  }

  obterPagina(url: string): string | undefined {
    const linha = this.db
      .prepare("SELECT conteudo FROM paginas WHERE url_hash = ?")
      .get(hash(url)) as { conteudo: string } | undefined;
    return linha?.conteudo;
  }

  salvarPagina(url: string, conteudo: string): void {
    this.db
      .prepare(
        "INSERT OR REPLACE INTO paginas (url_hash, conteudo) VALUES (?, ?)",
      )
      .run(hash(url), conteudo);
  }

  obterJulgamento(afirmacao: string, trecho: string): number | undefined {
    const linha = this.db
      .prepare("SELECT confianca FROM julgamentos WHERE chave = ?")
      .get(hash(`${afirmacao}::${trecho}`)) as
      | { confianca: number }
      | undefined;
    return linha?.confianca;
  }

  salvarJulgamento(afirmacao: string, trecho: string, confianca: number): void {
    this.db
      .prepare(
        "INSERT OR REPLACE INTO julgamentos (chave, confianca) VALUES (?, ?)",
      )
      .run(hash(`${afirmacao}::${trecho}`), confianca);
  }

  fechar(): void {
    this.db.close();
  }
}

/** Cache em memória — útil pra testes que não precisam tocar o disco. */
export class CacheEmMemoria implements CachePaginas {
  private paginas = new Map<string, string>();
  private julgamentos = new Map<string, number>();

  obterPagina(url: string): string | undefined {
    return this.paginas.get(url);
  }
  salvarPagina(url: string, conteudo: string): void {
    this.paginas.set(url, conteudo);
  }
  obterJulgamento(afirmacao: string, trecho: string): number | undefined {
    return this.julgamentos.get(`${afirmacao}::${trecho}`);
  }
  salvarJulgamento(afirmacao: string, trecho: string, confianca: number): void {
    this.julgamentos.set(`${afirmacao}::${trecho}`, confianca);
  }
}
