#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const nome = process.argv[2];

if (!nome) {
  console.error(
    "Faltou o nome do projeto. Use: pnpm novo-projeto <nome>\nExemplo: pnpm novo-projeto skills-brasil",
  );
  process.exit(1);
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nome)) {
  console.error(
    `Nome inválido: "${nome}". Use apenas letras minúsculas, números e hífen (ex.: skills-brasil, mcp-doutor).`,
  );
  process.exit(1);
}

const destino = join(root, nome);

if (existsSync(destino)) {
  console.error(
    `Já existe uma pasta "${nome}" na raiz do repositório. Escolha outro nome ou apague a pasta existente primeiro.`,
  );
  process.exit(1);
}

mkdirSync(join(destino, "src"), { recursive: true });

const pacoteRaiz = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const versaoTypescript = pacoteRaiz.devDependencies.typescript;
const versaoVitest = pacoteRaiz.devDependencies.vitest;
const versaoTiposNode = pacoteRaiz.devDependencies["@types/node"];

const packageJson = {
  name: nome,
  private: true,
  version: "0.0.0",
  type: "module",
  scripts: {
    verificar: "tsc --noEmit -p tsconfig.json && vitest run",
  },
  devDependencies: {
    "@types/node": versaoTiposNode,
    typescript: versaoTypescript,
    vitest: versaoVitest,
  },
};
writeFileSync(
  join(destino, "package.json"),
  `${JSON.stringify(packageJson, null, 2)}\n`,
);

const tsconfigJson = {
  extends: "../tsconfig.base.json",
  compilerOptions: {
    outDir: "dist",
    rootDir: "src",
  },
  include: ["src"],
};
writeFileSync(
  join(destino, "tsconfig.json"),
  `${JSON.stringify(tsconfigJson, null, 2)}\n`,
);

writeFileSync(
  join(destino, "src", "index.ts"),
  `export function ola(nome: string): string {
  return \`Olá, \${nome}!\`;
}
`,
);

writeFileSync(
  join(destino, "src", "index.test.ts"),
  `import { describe, expect, it } from "vitest";
import { ola } from "./index.js";

describe("ola", () => {
  it("cumprimenta pelo nome", () => {
    expect(ola("Ponte")).toBe("Olá, Ponte!");
  });
});
`,
);

writeFileSync(
  join(destino, "README.md"),
  `# ${nome}

<!-- Uma frase: o que a pessoa consegue fazer quando isto estiver pronto. -->

## Comece em 3 passos

1. Na raiz do repositório, rode \`pnpm install\`.
2. Entre nesta pasta: \`cd ${nome}\`.
3. Rode \`pnpm verificar\` para checar tipos e testes.
`,
);

const contratoTemplate = readFileSync(
  join(root, "templates", "CONTRATO.md"),
  "utf8",
);
writeFileSync(join(destino, "CONTRATO.md"), contratoTemplate);

const progressoTemplate = readFileSync(
  join(root, "templates", "PROGRESSO.md"),
  "utf8",
);
writeFileSync(join(destino, "PROGRESSO.md"), progressoTemplate);

const biome = spawnSync(`pnpm exec biome check --write "${destino}"`, {
  cwd: root,
  stdio: "inherit",
  shell: true,
});
if (biome.status !== 0) {
  console.error(
    "Aviso: não consegui formatar os arquivos gerados automaticamente com o Biome. Rode `pnpm exec biome check --write .` na raiz antes de confiar no `pnpm verificar`.",
  );
}

console.log(`Projeto "${nome}" criado em ${destino}`);
console.log("Próximos passos:");
console.log(`  1. pnpm install`);
console.log(
  `  2. Preencher ${nome}/CONTRATO.md (Lei 2) antes de escrever código`,
);
console.log(`  3. pnpm --filter ${nome} verificar`);
