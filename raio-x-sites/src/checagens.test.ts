import { describe, expect, it } from "vitest";
import { rodarChecagensHeuristicas } from "./checagens.js";

describe("rodarChecagensHeuristicas", () => {
  it("detecta um site bom (mobile, https, privacidade, negócio local completo)", () => {
    const html = `<html><head><meta name="viewport" content="width=device-width"></head>
    <body><a href="tel:+551199990000">ligar</a> Endereço: Rua X. Horário de funcionamento: 8h-18h.
    <a href="https://www.google.com/maps?q=x">mapa</a> Política de privacidade. Cookies.</body></html>`;
    const r = rodarChecagensHeuristicas("https://exemplo.com.br", html);
    expect(r.mobileFriendly).toBe(true);
    expect(r.https).toBe(true);
    expect(r.temIndicioDePrivacidade).toBe(true);
    expect(r.negocioLocal).toEqual({
      telefoneClicavel: true,
      endereco: true,
      horario: true,
      mapa: true,
    });
  });

  it("detecta a ausência de cada item quando o HTML não os tem", () => {
    const html = "<html><head></head><body><p>Sem nada aqui.</p></body></html>";
    const r = rodarChecagensHeuristicas("http://exemplo.com.br", html);
    expect(r.mobileFriendly).toBe(false);
    expect(r.https).toBe(false);
    expect(r.temIndicioDePrivacidade).toBe(false);
    expect(r.negocioLocal).toEqual({
      telefoneClicavel: false,
      endereco: false,
      horario: false,
      mapa: false,
    });
  });
});
