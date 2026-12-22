import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CacheEmMemoria, CacheSqlite } from "./cache.js";

describe("CacheSqlite", () => {
  let pasta: string;
  let cache: CacheSqlite;

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), "recibos-cache-"));
    cache = CacheSqlite.abrir(join(pasta, "cache.sqlite"));
  });

  afterEach(() => {
    cache.fechar();
    rmSync(pasta, { recursive: true, force: true });
  });

  it("devolve undefined quando a página não está em cache", () => {
    expect(cache.obterPagina("https://exemplo.com")).toBeUndefined();
  });

  it("salva e recupera uma página", () => {
    cache.salvarPagina("https://exemplo.com", "conteúdo da página");
    expect(cache.obterPagina("https://exemplo.com")).toBe("conteúdo da página");
  });

  it("salva e recupera um julgamento", () => {
    cache.salvarJulgamento("afirmação", "trecho", 0.85);
    expect(cache.obterJulgamento("afirmação", "trecho")).toBe(0.85);
  });

  it("sobrescreve quando salva de novo a mesma chave", () => {
    cache.salvarPagina("https://exemplo.com", "versão 1");
    cache.salvarPagina("https://exemplo.com", "versão 2");
    expect(cache.obterPagina("https://exemplo.com")).toBe("versão 2");
  });
});

describe("CacheEmMemoria", () => {
  it("funciona igual ao cache em disco, sem tocar o disco", () => {
    const cache = new CacheEmMemoria();
    cache.salvarPagina("https://a.com", "texto");
    cache.salvarJulgamento("x", "y", 0.5);
    expect(cache.obterPagina("https://a.com")).toBe("texto");
    expect(cache.obterJulgamento("x", "y")).toBe(0.5);
  });
});
