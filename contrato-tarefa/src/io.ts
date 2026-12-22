import { readFileSync } from "node:fs";
import * as readline from "node:readline/promises";
import type { FuncaoConfirmar, FuncaoPerguntar } from "./tipos.js";

// node:readline/promises só resolve a primeira `question()` direito quando o
// stdin não é um terminal (ex.: `printf "a\nb\n" | node cli.js`) — a segunda
// pergunta trava, mesmo com a linha já disponível no pipe. Isso foi
// confirmado isolando o problema num script mínimo, fora do código deste
// projeto: não é bug nosso, é como o readline lida com stdin não-TTY nessa
// versão do Node. Em terminal de verdade (TTY) o `readline` funciona normal.
//
// Saída: se stdin não é TTY, lê tudo de uma vez e serve uma linha por vez de
// uma fila — cobre o caso real de automação/teste (respostas via pipe ou
// arquivo) sem depender do comportamento problemático do readline nesse caso.
let filaDeLinhasNaoInterativa: string[] | undefined;

function lerTodoStdinSincrono(): string[] {
  try {
    return readFileSync(0, "utf8").split("\n");
  } catch {
    return [];
  }
}

function proximaLinhaNaoInterativa(): string {
  if (!filaDeLinhasNaoInterativa) {
    filaDeLinhasNaoInterativa = lerTodoStdinSincrono();
  }
  return (filaDeLinhasNaoInterativa.shift() ?? "").replace(/\r$/, "");
}

let interfaceCompartilhada: readline.Interface | undefined;

function obterInterface(): readline.Interface {
  if (!interfaceCompartilhada) {
    interfaceCompartilhada = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }
  return interfaceCompartilhada;
}

/** Fecha a interface de terminal compartilhada, se alguma pergunta já tiver sido feita. */
export function fecharInterfacePadrao(): void {
  interfaceCompartilhada?.close();
  interfaceCompartilhada = undefined;
}

/** Pergunta algo no terminal de verdade (produção). */
export const perguntarPadrao: FuncaoPerguntar = async (pergunta) => {
  if (!process.stdin.isTTY) {
    process.stdout.write(`${pergunta} `);
    const resposta = proximaLinhaNaoInterativa();
    process.stdout.write(`${resposta}\n`);
    return resposta;
  }
  return obterInterface().question(`${pergunta} `);
};

/** Mostra o comando e pede confirmação antes de rodar (produção). */
export const confirmarPadrao: FuncaoConfirmar = async (comando) => {
  const resposta = await perguntarPadrao(
    `Vou rodar este comando:\n  ${comando}\nPode rodar? (s/n)`,
  );
  return ["s", "sim", "y", "yes"].includes(resposta.trim().toLowerCase());
};
