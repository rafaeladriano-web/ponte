import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import type { Problema } from "./tipos.js";

export interface PrecoServico {
  servico: string;
  preco: number;
  prazo_dias: number;
}

export type TabelaPrecos = Record<string, PrecoServico>;

/** Liga o título de cada Problema (de relatorio.ts) à chave correspondente em precos.yaml. */
export const TITULO_PARA_SLUG: Record<string, string> = {
  "Site não se adapta ao celular": "site-nao-adapta-celular",
  "Site sem conexão segura": "site-sem-https",
  "Site demora para abrir no celular": "site-lento",
  "Links quebrados no site": "links-quebrados",
  "Dificuldades de acessibilidade": "acessibilidade",
  "Nota de SEO baixa": "seo-baixo",
  "Faltam informações básicas do negócio": "info-negocio-faltando",
  "Sem indício de política de privacidade": "sem-privacidade",
};

/** Lê e valida precos.yaml. Lança erro com mensagem clara se o formato estiver errado. */
export function carregarPrecos(caminho: string): TabelaPrecos {
  const texto = readFileSync(caminho, "utf8");
  const dados = load(texto);
  if (!dados || typeof dados !== "object") {
    throw new Error(
      `"${caminho}" não parece um YAML de preços válido (esperava um mapa de serviço -> preço).`,
    );
  }
  for (const [chave, valor] of Object.entries(
    dados as Record<string, unknown>,
  )) {
    const v = valor as Partial<PrecoServico>;
    if (
      typeof v.servico !== "string" ||
      typeof v.preco !== "number" ||
      typeof v.prazo_dias !== "number"
    ) {
      throw new Error(
        `Entrada "${chave}" em "${caminho}" está incompleta — precisa de "servico" (texto), "preco" (número) e "prazo_dias" (número).`,
      );
    }
  }
  return dados as TabelaPrecos;
}

export interface ItemProposta {
  titulo: string;
  servico: string;
  preco: number;
  prazoDias: number;
}

export interface Proposta {
  itens: ItemProposta[];
  total: number;
  prazoTotalDias: number;
  semPreco: string[];
}

/**
 * Gera a proposta a partir dos problemas encontrados e da tabela de preços.
 * Problemas sem entrada correspondente em precos.yaml entram em `semPreco`,
 * não travam a proposta (o relatório ainda é útil sem preço pra tudo).
 */
export function gerarProposta(
  problemas: Problema[],
  precos: TabelaPrecos,
): Proposta {
  const itens: ItemProposta[] = [];
  const semPreco: string[] = [];

  for (const problema of problemas) {
    const slug = TITULO_PARA_SLUG[problema.titulo];
    const preco = slug ? precos[slug] : undefined;
    if (!preco) {
      semPreco.push(problema.titulo);
      continue;
    }
    itens.push({
      titulo: problema.titulo,
      servico: preco.servico,
      preco: preco.preco,
      prazoDias: preco.prazo_dias,
    });
  }

  return {
    itens,
    total: itens.reduce((soma, i) => soma + i.preco, 0),
    // Soma dos prazos: assume um freelancer sozinho fazendo um serviço de
    // cada vez, não em paralelo — é a estimativa mais conservadora.
    prazoTotalDias: itens.reduce((soma, i) => soma + i.prazoDias, 0),
    semPreco,
  };
}
