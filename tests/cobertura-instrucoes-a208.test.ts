// Cobertura de instrucoes (ESP-14, ISTQB CTFL v4.0, baseline A208).
// Inventario, modulo src/core/jogo.ts: veredito nas cinco faixas de
// percentual, placar sem respostas, com acerto, com erro e com resposta
// de caso fora da partida. Nivel aceito declarado: toda instrucao das
// duas decisoes ao menos uma vez, nenhuma instrucao morta nas duas.
import { describe, expect, it } from "vitest";
import { criarPartida, placar, responder, veredito } from "../src/core/jogo";
import type { Placar } from "../src/core/jogo";

const p = (percentual: number, total = 10): Placar => ({
  acertos: 0, total, percentual, melhorSequencia: 0,
  porCategoria: {
    proibido: { acertos: 0, total: 0 },
    "alto-risco": { acertos: 0, total: 0 },
    "uso-comum": { acertos: 0, total: 0 },
  },
});

describe("cobertura de instrucoes do placar e do veredito", () => {
  it("veredito executa cada faixa", () => {
    expect(veredito(p(0, 0))).toContain("Nenhum caso");
    expect(veredito(p(95))).toContain("Ata aprovada");
    expect(veredito(p(75))).toContain("Quase");
    expect(veredito(p(55))).toContain("Meio caminho");
    expect(veredito(p(10))).toContain("treinar de novo");
  });
  it("placar executa vazio, acerto, erro e caso ausente", () => {
    const partida = criarPartida("curto", 42);
    expect(placar(partida).percentual).toBe(0);
    const caso = partida.casos[0];
    if (!caso) throw new Error("partida sem caso");
    responder(partida, caso.categoria);
    const errada = caso.categoria === "proibido" ? "uso-comum" : "proibido";
    partida.indice = 1;
    const segundo = partida.casos[1];
    if (!segundo) throw new Error("partida sem segundo caso");
    responder(partida, segundo.categoria === errada ? "alto-risco" : errada);
    partida.respostas.push({ casoId: "fora-da-partida", escolha: "proibido", certa: true });
    const fim = placar(partida);
    expect(fim.total).toBe(3);
    expect(fim.acertos).toBe(1);
  });
});
