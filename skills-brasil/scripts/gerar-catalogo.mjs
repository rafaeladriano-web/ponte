#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lerFrontmatter, listarSkills } from "./lib-skill.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const raizColecao = join(__dirname, "..");

const skillDirs = listarSkills(join(raizColecao, "skills"));

const linhas = [
  "# Catálogo de skills",
  "",
  "Gerado automaticamente por `pnpm --filter skills-brasil catalogo` a partir do frontmatter de cada `SKILL.md`. Não edite à mão — edite a skill e rode o comando de novo.",
  "",
  "| Skill | Descrição |",
  "|---|---|",
];

for (const dir of skillDirs) {
  const nome = basename(dir);
  const { frontmatter, erro } = lerFrontmatter(join(dir, "SKILL.md"));
  if (erro || !frontmatter) {
    linhas.push(
      `| \`${nome}\` | ⚠️ não foi possível ler o frontmatter (${erro ?? "vazio"}) |`,
    );
    continue;
  }
  const descricao = (frontmatter.description ?? "").replaceAll("|", "\\|");
  linhas.push(`| [\`${nome}\`](skills/${nome}/SKILL.md) | ${descricao} |`);
}

if (skillDirs.length === 0) {
  linhas.push("| _(nenhuma skill ainda)_ | |");
}

writeFileSync(join(raizColecao, "CATALOGO.md"), `${linhas.join("\n")}\n`);
console.log(`CATALOGO.md gerado com ${skillDirs.length} skill(s).`);
