import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { AvaliacaoPedido, NomeCriterio } from "./tipos.js";

/**
 * Pasta de dados do usuário, por sistema operacional — é onde o histórico
 * fica guardado. Nada sai da máquina (sem rede neste módulo).
 */
export function pastaDeDadosPadrao(): string {
  if (process.platform === "win32") {
    return join(
      process.env.APPDATA ?? join(homedir(), "AppData", "Roaming"),
      "treinador-pedidos",
    );
  }
  if (process.platform === "darwin") {
    return join(
      homedir(),
      "Library",
      "Application Support",
      "treinador-pedidos",
    );
  }
  return join(
    process.env.XDG_DATA_HOME ?? join(homedir(), ".local", "share"),
    "treinador-pedidos",
  );
}

export function caminhoHistoricoPadrao(): string {
  return join(pastaDeDadosPadrao(), "historico.sqlite");
}

/** Abre (criando se preciso) o banco de histórico e garante as tabelas. */
export function abrirHistorico(caminho: string): DatabaseSync {
  mkdirSync(join(caminho, ".."), { recursive: true });
  const db = new DatabaseSync(caminho);
  db.exec(`
    CREATE TABLE IF NOT EXISTS avaliacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      texto TEXT NOT NULL,
      nota INTEGER NOT NULL,
      criado_em TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS lacunas (
      avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes(id),
      criterio TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS resultados (
      avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes(id),
      ficou_bom INTEGER NOT NULL,
      registrado_em TEXT NOT NULL
    );
  `);
  return db;
}

/** Registra uma avaliação (e suas lacunas) e devolve o id, usado depois em registrarResultado(). */
export function registrarAvaliacao(
  db: DatabaseSync,
  texto: string,
  avaliacao: AvaliacaoPedido,
): number {
  const inserirAvaliacao = db.prepare(
    "INSERT INTO avaliacoes (texto, nota, criado_em) VALUES (?, ?, ?)",
  );
  const resultado = inserirAvaliacao.run(
    texto,
    avaliacao.nota,
    new Date().toISOString(),
  );
  const avaliacaoId = Number(resultado.lastInsertRowid);

  const inserirLacuna = db.prepare(
    "INSERT INTO lacunas (avaliacao_id, criterio) VALUES (?, ?)",
  );
  for (const c of avaliacao.porCriterio) {
    if (!c.atendido) inserirLacuna.run(avaliacaoId, c.criterio);
  }

  return avaliacaoId;
}

/** Registra se o resultado de uma avaliação (pelo id) ficou bom ou não. */
export function registrarResultado(
  db: DatabaseSync,
  avaliacaoId: number,
  ficouBom: boolean,
): void {
  db.prepare(
    "INSERT INTO resultados (avaliacao_id, ficou_bom, registrado_em) VALUES (?, ?, ?)",
  ).run(avaliacaoId, ficouBom ? 1 : 0, new Date().toISOString());
}

export interface PadraoLacuna {
  criterio: NomeCriterio;
  ocorrencias: number;
}

/** As 3 lacunas mais frequentes do histórico da pessoa. */
export function meuPadrao(db: DatabaseSync, limite = 3): PadraoLacuna[] {
  const linhas = db
    .prepare(
      "SELECT criterio, COUNT(*) as ocorrencias FROM lacunas GROUP BY criterio ORDER BY ocorrencias DESC LIMIT ?",
    )
    .all(limite) as { criterio: string; ocorrencias: number | bigint }[];

  return linhas.map((l) => ({
    criterio: l.criterio as NomeCriterio,
    ocorrencias: Number(l.ocorrencias),
  }));
}

export interface PontoEvolucao {
  criadoEm: string;
  nota: number;
}

/** Histórico de notas ao longo do tempo, para o painel. */
export function evolucaoDeNotas(db: DatabaseSync): PontoEvolucao[] {
  const linhas = db
    .prepare("SELECT criado_em, nota FROM avaliacoes ORDER BY id ASC")
    .all() as {
    criado_em: string;
    nota: number | bigint;
  }[];
  return linhas.map((l) => ({ criadoEm: l.criado_em, nota: Number(l.nota) }));
}
