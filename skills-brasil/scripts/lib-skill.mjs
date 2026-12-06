import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { load as carregarYaml } from "js-yaml";

export function listarSkills(skillsDir) {
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir)
    .filter((nome) => statSync(join(skillsDir, nome)).isDirectory())
    .map((nome) => join(skillsDir, nome));
}

export function lerFrontmatter(skillMdPath) {
  const conteudo = readFileSync(skillMdPath, "utf8");
  const match = conteudo.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return {
      frontmatter: null,
      corpo: conteudo,
      erro: "SKILL.md sem frontmatter YAML (precisa começar com '---')",
    };
  }
  try {
    const frontmatter = carregarYaml(match[1]);
    return { frontmatter, corpo: match[2], erro: null };
  } catch (e) {
    return {
      frontmatter: null,
      corpo: match[2],
      erro: `Frontmatter YAML inválido: ${e.message}`,
    };
  }
}

const NOME_VALIDO = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function validarSkill(skillDir) {
  const problemas = [];
  const nomeEsperado = basename(skillDir);
  const skillMdPath = join(skillDir, "SKILL.md");

  if (!existsSync(skillMdPath)) {
    return [`${nomeEsperado}: falta o arquivo SKILL.md`];
  }

  const { frontmatter, erro } = lerFrontmatter(skillMdPath);
  if (erro) {
    problemas.push(`${nomeEsperado}: ${erro}`);
    return problemas;
  }

  if (!frontmatter || typeof frontmatter !== "object") {
    problemas.push(
      `${nomeEsperado}: frontmatter vazio ou não é um mapa de chave-valor`,
    );
    return problemas;
  }

  if (!frontmatter.name) {
    problemas.push(
      `${nomeEsperado}: falta o campo obrigatório "name" no frontmatter`,
    );
  } else {
    if (
      typeof frontmatter.name !== "string" ||
      !NOME_VALIDO.test(frontmatter.name)
    ) {
      problemas.push(
        `${nomeEsperado}: "name" (${frontmatter.name}) inválido — use só letras minúsculas, números e hífen, sem hífen duplo ou nas pontas`,
      );
    }
    if (frontmatter.name.length > 64) {
      problemas.push(`${nomeEsperado}: "name" tem mais de 64 caracteres`);
    }
    if (frontmatter.name !== nomeEsperado) {
      problemas.push(
        `${nomeEsperado}: "name" (${frontmatter.name}) não bate com o nome da pasta (${nomeEsperado})`,
      );
    }
  }

  if (!frontmatter.description) {
    problemas.push(
      `${nomeEsperado}: falta o campo obrigatório "description" no frontmatter`,
    );
  } else if (
    typeof frontmatter.description !== "string" ||
    frontmatter.description.length === 0
  ) {
    problemas.push(`${nomeEsperado}: "description" não pode ser vazio`);
  } else if (frontmatter.description.length > 1024) {
    problemas.push(
      `${nomeEsperado}: "description" tem mais de 1024 caracteres`,
    );
  }

  const exemplosDir = join(skillDir, "exemplos");
  if (!existsSync(exemplosDir) || readdirSync(exemplosDir).length === 0) {
    problemas.push(
      `${nomeEsperado}: falta a pasta "exemplos/" com pelo menos um exemplo de entrada e saída`,
    );
  }

  const scriptsDir = join(skillDir, "scripts");
  const temTeste =
    existsSync(scriptsDir) &&
    readdirSync(scriptsDir).some((f) => f.includes(".test."));
  if (!temTeste) {
    problemas.push(
      `${nomeEsperado}: falta pelo menos um arquivo de teste em "scripts/" (ex.: algo.test.mjs)`,
    );
  }

  if (!existsSync(join(skillDir, "README.md"))) {
    problemas.push(`${nomeEsperado}: falta o README.md`);
  }

  return problemas;
}
