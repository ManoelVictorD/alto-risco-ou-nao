// Motor puro do jogo: sem DOM, sem rede, sem relógio escondido.
// Toda a regra de negócio vive aqui e é testada sem navegador.

import { CASOS, type Caso, type Categoria } from "./casos";

export type Nivel = "curto" | "completo" | "treino";

const TAMANHOS: Record<Nivel, number> = {
  curto: 6,
  completo: 12,
  treino: 18,
};

interface Resposta {
  casoId: string;
  escolha: Categoria;
  certa: boolean;
}

export interface Partida {
  nivel: Nivel;
  casos: Caso[];
  indice: number;
  respostas: Resposta[];
  sequencia: number;
  melhorSequencia: number;
  encerrada: boolean;
}

// Gerador determinístico simples (mulberry32) para a ordem dos casos ser
// reproduzível em teste e diferente a cada partida real.
export function criarAleatorio(semente: number): () => number {
  let estado = semente >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function embaralhar<T>(itens: readonly T[], aleatorio: () => number): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    const atual = copia[i] as T;
    copia[i] = copia[j] as T;
    copia[j] = atual;
  }
  return copia;
}

// Monta a partida garantindo mistura das três categorias: reparte os
// casos por categoria e sorteia dentro de cada uma, para o jogador nunca
// receber uma sequência só de uso comum, por exemplo.
export function criarPartida(
  nivel: Nivel,
  semente: number,
  casos: readonly Caso[] = CASOS,
): Partida {
  const total = Math.min(TAMANHOS[nivel], casos.length);
  const aleatorio = criarAleatorio(semente);
  const porCategoria = new Map<Categoria, Caso[]>();
  for (const caso of embaralhar(casos, aleatorio)) {
    const lista = porCategoria.get(caso.categoria) ?? [];
    lista.push(caso);
    porCategoria.set(caso.categoria, lista);
  }
  const escolhidos: Caso[] = [];
  const categorias = [...porCategoria.keys()];
  let rodada = 0;
  while (escolhidos.length < total) {
    let avancou = false;
    for (const categoria of categorias) {
      if (escolhidos.length >= total) break;
      const lista = porCategoria.get(categoria) ?? [];
      const caso = lista[rodada];
      if (caso) {
        escolhidos.push(caso);
        avancou = true;
      }
    }
    if (!avancou) break;
    rodada += 1;
  }
  return {
    nivel,
    casos: embaralhar(escolhidos, aleatorio),
    indice: 0,
    respostas: [],
    sequencia: 0,
    melhorSequencia: 0,
    encerrada: escolhidos.length === 0,
  };
}

export function casoAtual(partida: Partida): Caso | null {
  if (partida.encerrada) return null;
  return partida.casos[partida.indice] ?? null;
}

export interface Retorno {
  certa: boolean;
  categoriaCerta: Categoria;
  caso: Caso;
}

export function responder(partida: Partida, escolha: Categoria): Retorno {
  const caso = casoAtual(partida);
  if (!caso || partida.encerrada) {
    throw new Error("Não há caso aberto para responder.");
  }
  const certa = escolha === caso.categoria;
  partida.respostas.push({ casoId: caso.id, escolha, certa });
  partida.sequencia = certa ? partida.sequencia + 1 : 0;
  partida.melhorSequencia = Math.max(partida.melhorSequencia, partida.sequencia);
  return { certa, categoriaCerta: caso.categoria, caso };
}

export function avancar(partida: Partida): boolean {
  if (partida.indice + 1 >= partida.casos.length) {
    partida.encerrada = true;
    return false;
  }
  partida.indice += 1;
  return true;
}

export interface Placar {
  acertos: number;
  total: number;
  percentual: number;
  melhorSequencia: number;
  porCategoria: Record<Categoria, { acertos: number; total: number }>;
}

export function placar(partida: Partida): Placar {
  const porCategoria: Placar["porCategoria"] = {
    proibido: { acertos: 0, total: 0 },
    "alto-risco": { acertos: 0, total: 0 },
    "uso-comum": { acertos: 0, total: 0 },
  };
  let acertos = 0;
  for (const resposta of partida.respostas) {
    const caso = partida.casos.find((c) => c.id === resposta.casoId);
    if (!caso) continue;
    porCategoria[caso.categoria].total += 1;
    if (resposta.certa) {
      acertos += 1;
      porCategoria[caso.categoria].acertos += 1;
    }
  }
  const total = partida.respostas.length;
  return {
    acertos,
    total,
    percentual: total === 0 ? 0 : Math.round((acertos / total) * 100),
    melhorSequencia: partida.melhorSequencia,
    porCategoria,
  };
}

export function veredito(p: Placar): string {
  if (p.total === 0) return "Nenhum caso carimbado ainda.";
  if (p.percentual >= 90)
    return "Ata aprovada: você separa proibido, alto risco e uso comum com folga.";
  if (p.percentual >= 70)
    return "Quase lá: a lógica está clara, falta afiar os casos de fronteira.";
  if (p.percentual >= 50)
    return "Meio caminho: releia a pergunta-chave de cada caso que escapou.";
  return "Vale treinar de novo: comece pela pergunta-chave antes de carimbar.";
}

export function filtrarCasos(
  busca: string,
  categoria: Categoria | "todas",
  casos: readonly Caso[] = CASOS,
): Caso[] {
  const termo = busca
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
  return casos.filter((caso) => {
    if (categoria !== "todas" && caso.categoria !== categoria) return false;
    if (!termo) return true;
    const texto = `${caso.area} ${caso.titulo} ${caso.cenario}`
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
    return texto.includes(termo);
  });
}
