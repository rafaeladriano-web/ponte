import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { validarSkill } from "./lib-skill.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fixtures = join(__dirname, "__fixtures__");

describe("validarSkill", () => {
  it("acusa uma skill quebrada de propósito (sem description, sem exemplos, sem teste, sem README)", () => {
    const problemas = validarSkill(join(fixtures, "skill-quebrada"));
    expect(problemas.length).toBeGreaterThan(0);
    expect(problemas.some((p) => p.includes('"description"'))).toBe(true);
    expect(problemas.some((p) => p.includes("exemplos"))).toBe(true);
    expect(problemas.some((p) => p.includes("teste"))).toBe(true);
    expect(problemas.some((p) => p.includes("README"))).toBe(true);
  });

  it("aprova uma skill bem formada", () => {
    const problemas = validarSkill(join(fixtures, "skill-boa"));
    expect(problemas).toEqual([]);
  });
});
