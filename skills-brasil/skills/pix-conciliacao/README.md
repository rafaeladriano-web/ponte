# pix-conciliacao

Cruza o extrato do banco (CSV ou OFX) com uma lista de vendas e aponta o que bateu, o que falta e o que está duplicado. Funciona 100% offline.

## Comece em 3 passos

1. Na raiz do repositório, rode `pnpm install`.
2. Entre nesta pasta: `cd skills-brasil/skills/pix-conciliacao`.
3. Rode `node scripts/conciliar.mjs --extrato exemplos/extrato.csv --vendas exemplos/vendas.csv`.

Veja o `SKILL.md` para o formato esperado dos arquivos e as limitações conhecidas. Esta skill não substitui um contador.
