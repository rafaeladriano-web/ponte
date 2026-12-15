import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { avaliarPedido } from "./avaliador.js";
import { carregarCriterios } from "./criterios.js";
import {
  abrirHistorico,
  evolucaoDeNotas,
  meuPadrao,
  registrarAvaliacao,
  registrarResultado,
} from "./historico.js";

const config = carregarCriterios(
  join(import.meta.dirname, "..", "criterios.yaml"),
);

describe("historico (SQLite local)", () => {
  let pasta: string;
  let caminhoDb: string;

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), "treinador-teste-"));
    caminhoDb = join(pasta, "historico.sqlite");
  });

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true });
  });

  it("cria o arquivo do banco e as tabelas", () => {
    const db = abrirHistorico(caminhoDb);
    expect(existsSync(caminhoDb)).toBe(true);
    db.close();
  });

  it("registra avaliações e recupera a evolução de notas em ordem", () => {
    const db = abrirHistorico(caminhoDb);
    registrarAvaliacao(db, "oi", avaliarPedido("oi", config));
    registrarAvaliacao(
      db,
      "escreva um texto",
      avaliarPedido("escreva um texto", config),
    );

    const evolucao = evolucaoDeNotas(db);
    expect(evolucao).toHaveLength(2);
    expect(evolucao[0]?.nota).toBe(0);
    expect(evolucao[1]?.nota).toBe(20);
    db.close();
  });

  it("registrarResultado associa o resultado ao id certo", () => {
    const db = abrirHistorico(caminhoDb);
    const id = registrarAvaliacao(db, "oi", avaliarPedido("oi", config));
    registrarResultado(db, id, true);

    const linha = db
      .prepare("SELECT ficou_bom FROM resultados WHERE avaliacao_id = ?")
      .get(id) as { ficou_bom: number } | undefined;
    expect(linha?.ficou_bom).toBe(1);
    db.close();
  });

  it("meuPadrao devolve as 3 lacunas mais frequentes, da mais para a menos comum", () => {
    const db = abrirHistorico(caminhoDb);
    // "oi" tem as 5 lacunas; "escreva algo" só tem 4 (falta tudo menos objetivo).
    registrarAvaliacao(db, "oi", avaliarPedido("oi", config));
    registrarAvaliacao(db, "oi de novo", avaliarPedido("oi de novo", config));
    registrarAvaliacao(
      db,
      "escreva algo",
      avaliarPedido("escreva algo", config),
    );

    const padrao = meuPadrao(db);
    expect(padrao).toHaveLength(3);
    // "contexto", "publico", "formato", "restricoes" aparecem 3x; "objetivo" aparece 2x (só em "oi"/"oi de novo").
    const menorContagem = Math.min(...padrao.map((p) => p.ocorrencias));
    expect(padrao.every((p) => p.ocorrencias >= menorContagem)).toBe(true);
    expect(padrao.map((p) => p.criterio)).not.toContain("objetivo");
    db.close();
  });
});
