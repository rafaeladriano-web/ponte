import { getChromePath } from "chrome-launcher";
import puppeteer from "puppeteer-core";

/**
 * Converte um HTML (já pronto, de gerarRelatorioHTML()) num arquivo PDF.
 * Usa o Chrome já instalado na máquina (mesmo usado pelo Lighthouse),
 * via puppeteer-core — não baixa nenhum Chromium extra.
 */
export async function gerarPDF(
  html: string,
  caminhoSaida: string,
): Promise<void> {
  const browser = await puppeteer.launch({
    executablePath: getChromePath(),
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "load" });
    await page.pdf({ path: caminhoSaida, format: "A4", printBackground: true });
  } finally {
    await browser.close();
  }
}
