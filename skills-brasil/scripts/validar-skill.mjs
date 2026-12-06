#!/usr/bin/env node
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { listarSkills, validarSkill } from "./lib-skill.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const raizColecao = join(__dirname, "..");

const alvo = process.argv[2];
const skillDirs = alvo
  ? [resolve(alvo)]
  : listarSkills(join(raizColecao, "skills"));

if (skillDirs.length === 0) {
  console.log("Nenhuma skill encontrada em skills/ ainda. Nada para validar.");
  process.exit(0);
}

let totalProblemas = 0;
for (const dir of skillDirs) {
  const problemas = validarSkill(dir);
  if (problemas.length === 0) {
    console.log(`✅ ${dir}`);
  } else {
    totalProblemas += problemas.length;
    console.log(`❌ ${dir}`);
    for (const p of problemas) console.log(`   - ${p}`);
  }
}

if (totalProblemas > 0) {
  console.error(`\n${totalProblemas} problema(s) encontrado(s).`);
  process.exit(1);
}

console.log("\nTodas as skills passaram na validação.");
