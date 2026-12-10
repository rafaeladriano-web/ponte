#!/usr/bin/env node
import { pathToFileURL } from "node:url";

/**
 * Valores fiscais do MEI. TODOS marcados [VERIFICAR] — mudam por decreto e
 * precisam ser conferidos antes de confiar cegamente (Lei 4). Conferido em
 * 2026-12-09, fontes citadas em README.md e SKILL.md desta skill.
 */
export const VALORES_MEI_2026 = {
  // [VERIFICAR: limite de faturamento anual, confirmar em gov.br/empresas-e-negocios ou no Portal do Simples Nacional]
  limiteFaturamentoAnual: 81000,
  // [VERIFICAR: a tolerância de 20% é regra do Simples Nacional, confirmar se ainda vigente]
  toleranciaPercentual: 0.2,
  // [VERIFICAR: valores do DAS em centavos — confirme no App MEI ou no Portal do Simples Nacional antes de usar, podem mudar por decreto durante o ano]
  das: {
    comercioIndustria: 82.05,
    servicos: 86.05,
    comercioEServicos: 87.05,
  },
  // [VERIFICAR: dia de vencimento mensal do DAS — confirme no App MEI/PGMEI]
  diaVencimentoDAS: 20,
  // [VERIFICAR: prazo da declaração anual (DASN-Simei) — fonte: https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/maio/microempreendedor-individual-mei-tem-ate-31-de-maio-para-entregar-declaracao-anual]
  prazoDASNSimei: { mes: 5, dia: 31 },
};

/**
 * Calcula quanto do limite de faturamento anual já foi usado.
 * @param {number} faturamentoAcumulado - soma do faturamento do ano até agora.
 * @param {typeof VALORES_MEI_2026} valores
 */
export function calcularLimiteUsado(
  faturamentoAcumulado,
  valores = VALORES_MEI_2026,
) {
  const limite = valores.limiteFaturamentoAnual;
  const limiteComTolerancia = limite * (1 + valores.toleranciaPercentual);
  const percentualUsado = (faturamentoAcumulado / limite) * 100;

  return {
    faturamentoAcumulado,
    limite,
    limiteComTolerancia,
    percentualUsado,
    valorRestanteAteLimite: Math.max(0, limite - faturamentoAcumulado),
    dentroDoLimite: faturamentoAcumulado <= limite,
    dentroDaTolerancia: faturamentoAcumulado <= limiteComTolerancia,
    estourouTolerancia: faturamentoAcumulado > limiteComTolerancia,
  };
}

/**
 * Projeta o faturamento anual com base no acumulado e em quantos meses já
 * se passaram no ano (projeção linear simples — não é uma previsão real).
 * @param {number} faturamentoAcumulado
 * @param {number} mesesDecorridos - de 1 a 12
 */
export function projetarFaturamentoAnual(
  faturamentoAcumulado,
  mesesDecorridos,
) {
  if (mesesDecorridos <= 0 || mesesDecorridos > 12) {
    throw new Error("mesesDecorridos precisa estar entre 1 e 12.");
  }
  const mediaMensal = faturamentoAcumulado / mesesDecorridos;
  return mediaMensal * 12;
}

/**
 * Próximo vencimento do DAS a partir de uma data de referência.
 * @param {Date} dataReferencia
 */
export function proximoVencimentoDAS(
  dataReferencia,
  valores = VALORES_MEI_2026,
) {
  const dia = valores.diaVencimentoDAS;
  const ano = dataReferencia.getUTCFullYear();
  const mes = dataReferencia.getUTCMonth();
  const diaAtual = dataReferencia.getUTCDate();

  if (diaAtual <= dia) {
    return new Date(Date.UTC(ano, mes, dia));
  }
  return new Date(Date.UTC(ano, mes + 1, dia));
}

/**
 * Próximo prazo da declaração anual (DASN-Simei) a partir de uma data de referência.
 * @param {Date} dataReferencia
 */
export function proximoPrazoDASNSimei(
  dataReferencia,
  valores = VALORES_MEI_2026,
) {
  const { mes, dia } = valores.prazoDASNSimei;
  const ano = dataReferencia.getUTCFullYear();
  const prazoEsteAno = new Date(Date.UTC(ano, mes - 1, dia));
  if (dataReferencia.getTime() <= prazoEsteAno.getTime()) {
    return prazoEsteAno;
  }
  return new Date(Date.UTC(ano + 1, mes - 1, dia));
}

export const CHECKLIST_MENSAL = [
  "Pagar o DAS do mês (vence todo dia 20, ou no próximo dia útil se cair em fim de semana/feriado — [VERIFICAR] no App MEI).",
  "Guardar o comprovante de pagamento do DAS.",
  "Lançar as vendas/serviços do mês (mesmo sem nota fiscal emitida), para saber o faturamento acumulado do ano.",
  "Emitir nota fiscal para quem pediu (obrigatório para PJ; para pessoa física, depende do seu estado/atividade — [VERIFICAR]).",
];

export const CHECKLIST_ANUAL = [
  "Enviar a Declaração Anual do MEI (DASN-Simei) até o prazo do ano — veja proximoPrazoDASNSimei().",
  "Conferir se o faturamento do ano passou do limite — veja calcularLimiteUsado().",
  "Se passou do limite com tolerância, procurar um contador: pode ser hora de migrar para ME/EPP.",
  "Revisar se o valor do DAS mudou para o ano seguinte (valores de imposto mudam por decreto).",
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(data) {
  return data.toISOString().slice(0, 10);
}

/** Gera um relatório em texto com o checklist e a calculadora de limite. */
export function gerarRelatorio(
  faturamentoAcumulado,
  dataReferencia = new Date(),
) {
  const limite = calcularLimiteUsado(faturamentoAcumulado);
  const linhas = [
    "=== Limite de faturamento ===",
    `Faturamento acumulado no ano: ${formatarMoeda(limite.faturamentoAcumulado)}`,
    `Limite anual (2026, [VERIFICAR]): ${formatarMoeda(limite.limite)} — ${limite.percentualUsado.toFixed(1)}% usado`,
    `Com tolerância de ${VALORES_MEI_2026.toleranciaPercentual * 100}%: até ${formatarMoeda(limite.limiteComTolerancia)}`,
    limite.estourouTolerancia
      ? "⚠️ Passou até da tolerância — provavelmente precisa migrar de regime. Procure um contador."
      : limite.dentroDoLimite
        ? `✅ Dentro do limite. Ainda cabem ${formatarMoeda(limite.valorRestanteAteLimite)}.`
        : "⚠️ Passou do limite normal, mas ainda dentro da tolerância de 20%.",
    "",
    "=== Próximos prazos ===",
    `Próximo DAS: ${formatarData(proximoVencimentoDAS(dataReferencia))}`,
    `Próxima DASN-Simei (declaração anual): ${formatarData(proximoPrazoDASNSimei(dataReferencia))}`,
    "",
    "=== Checklist mensal ===",
    ...CHECKLIST_MENSAL.map((item) => `- [ ] ${item}`),
    "",
    "=== Checklist anual ===",
    ...CHECKLIST_ANUAL.map((item) => `- [ ] ${item}`),
  ];
  return linhas.join("\n");
}

function main() {
  const faturamento = Number(process.argv[2]);
  if (!process.argv[2] || Number.isNaN(faturamento)) {
    console.error(
      "Uso: node scripts/mei.mjs <faturamento-acumulado-no-ano>\nExemplo: node scripts/mei.mjs 45000",
    );
    process.exit(1);
  }
  console.log(gerarRelatorio(faturamento));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main();
}
