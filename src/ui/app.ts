// Interface do jogo: ata de classificação com três carimbos.
// Estados: carregando (no HTML), início, jogando, retorno, pausa, fim,
// vazio (busca e histórico) e erro (histórico ilegível, com recuperação).

import { CASOS, FONTE, ROTULOS, type Categoria } from "../core/casos";
import {
  avancar,
  casoAtual,
  criarPartida,
  filtrarCasos,
  placar,
  responder,
  veredito,
  type Nivel,
  type Partida,
} from "../core/jogo";
import {
  adicionarRegistro,
  CHAVE_HISTORICO,
  lerHistorico,
  serializarHistorico,
  type Registro,
} from "../core/historico";
import { botao, el, limpar } from "./dom";

type Aba = "jogar" | "casos" | "historico";
type Fase = "inicio" | "jogando" | "retorno" | "pausa" | "fim";

const CATEGORIAS: Categoria[] = ["proibido", "alto-risco", "uso-comum"];
const DICAS: Record<Categoria, string> = {
  proibido: "Dano a direitos que salvaguarda nenhuma conserta.",
  "alto-risco": "Decide vida ou oportunidade: pede explicação e revisão humana.",
  "uso-comum": "Baixo impacto, erro visível e corrigível, com transparência.",
};

export function montarApp(raiz: HTMLElement): void {
  let aba: Aba = "jogar";
  let fase: Fase = "inicio";
  let partida: Partida | null = null;
  let ultimoRetorno: { certa: boolean; categoriaCerta: Categoria } | null = null;
  let busca = "";
  let filtro: Categoria | "todas" = "todas";
  let avisoHistorico: string | null = null;

  raiz.dataset.estado = "pronto";
  raiz.setAttribute("aria-busy", "false");
  limpar(raiz);

  const cabecalho = el("header", "cabecalho");
  const faixa = el("div", "faixa");
  faixa.append(
    el("p", "faixa-ata", "Ata de classificação · Marco Legal da IA"),
    el("p", "selo-lei", "Ainda não é lei"),
  );
  const titulo = el("h1", "titulo", "Alto risco ou não?");
  const subtitulo = el(
    "p",
    "subtitulo",
    "O substitutivo amplia os usos de alto risco de 12 para 16 e separa o uso proibido. Carimbe cada caso: proibido, alto risco ou uso comum.",
  );
  const fonte = el(
    "p",
    "fonte",
    `Fonte: ${FONTE.nome}, ${FONTE.data}. Votação prevista para 21/12/2026, sem nada em vigor. Casos de treino em linguagem simples, não é a lista oficial.`,
  );
  cabecalho.append(faixa, titulo, subtitulo, fonte);

  const nav = el("nav", "abas");
  nav.setAttribute("aria-label", "Seções do jogo");
  const botoesAba = new Map<Aba, HTMLButtonElement>();
  for (const [id, rotulo] of [
    ["jogar", "Jogar"],
    ["casos", "Casos e fonte"],
    ["historico", "Meu histórico"],
  ] as [Aba, string][]) {
    const b = botao("aba", rotulo, () => {
      aba = id;
      desenhar();
    });
    botoesAba.set(id, b);
    nav.append(b);
  }

  const conteudo = el("main", "conteudo");
  conteudo.id = "conteudo";
  conteudo.tabIndex = -1;

  const rodape = el("footer", "rodape");
  rodape.append(
    el(
      "p",
      "",
      "Treino didático, 100% local: nenhuma resposta sai deste navegador. Antes de decidir sobre um sistema real, leia o texto oficial e procure orientação jurídica.",
    ),
  );

  raiz.append(cabecalho, nav, conteudo, rodape);

  function lerRegistros(): Registro[] {
    try {
      const lido = lerHistorico(window.localStorage.getItem(CHAVE_HISTORICO));
      avisoHistorico = lido.erro;
      return lido.registros;
    } catch {
      avisoHistorico = "O navegador bloqueou o histórico local.";
      return [];
    }
  }

  function salvarRegistro(registro: Registro): void {
    try {
      const atual = lerRegistros();
      window.localStorage.setItem(
        CHAVE_HISTORICO,
        serializarHistorico(adicionarRegistro(atual, registro)),
      );
    } catch {
      avisoHistorico = "Não foi possível salvar o histórico neste navegador.";
    }
  }

  function comecar(nivel: Nivel): void {
    partida = criarPartida(nivel, Date.now() % 2147483647);
    fase = "jogando";
    ultimoRetorno = null;
    desenhar();
  }

  function carimbar(categoria: Categoria): void {
    if (!partida || fase !== "jogando") return;
    const retorno = responder(partida, categoria);
    ultimoRetorno = { certa: retorno.certa, categoriaCerta: retorno.categoriaCerta };
    fase = "retorno";
    desenhar();
  }

  function proximo(): void {
    if (!partida) return;
    if (avancar(partida)) {
      fase = "jogando";
    } else {
      fase = "fim";
      const p = placar(partida);
      if (partida.nivel !== "treino") {
        salvarRegistro({
          data: new Date().toISOString(),
          nivel: partida.nivel,
          acertos: p.acertos,
          total: p.total,
          percentual: p.percentual,
        });
      }
    }
    desenhar();
  }

  function desenharInicio(): void {
    const secao = el("section", "painel inicio");
    secao.append(
      el("h2", "", "Como funciona a ata"),
      el(
        "p",
        "",
        "Cada ficha descreve um uso de inteligência artificial. Você carimba a classificação e lê o porquê, o que a regra pediria e a pergunta-chave para decidir o próximo caso sozinho.",
      ),
    );
    const regras = el("ul", "regras");
    for (const categoria of CATEGORIAS) {
      const item = el("li", `regra regra-${categoria}`);
      item.append(el("strong", "", ROTULOS[categoria]), el("span", "", DICAS[categoria]));
      regras.append(item);
    }
    secao.append(regras);
    const niveis = el("div", "niveis");
    niveis.append(
      botao("nivel", "Sessão curta · 6 casos", () => comecar("curto")),
      botao("nivel nivel-destaque", "Sessão completa · 12 casos", () => comecar("completo")),
      botao("nivel", "Treino livre · 18 casos, sem placar salvo", () => comecar("treino")),
    );
    secao.append(
      niveis,
      el(
        "p",
        "teclado",
        "Teclado: 1 carimba proibido, 2 alto risco, 3 uso comum, P pausa, Enter avança.",
      ),
    );
    conteudo.append(secao);
  }

  function desenharPlacar(): HTMLElement {
    const barra = el("div", "placar");
    if (!partida) return barra;
    const p = placar(partida);
    const progresso = el("progress", "progresso");
    progresso.max = partida.casos.length;
    progresso.value = partida.respostas.length;
    progresso.setAttribute(
      "aria-label",
      `Progresso: ${partida.respostas.length} de ${partida.casos.length} casos`,
    );
    barra.append(
      el("span", "placar-item", `Caso ${Math.min(partida.indice + 1, partida.casos.length)} de ${partida.casos.length}`),
      el("span", "placar-item", `Acertos: ${p.acertos}`),
      el("span", "placar-item", `Sequência: ${partida.sequencia}`),
      progresso,
    );
    return barra;
  }

  function desenharJogo(): void {
    if (!partida) return desenharInicio();
    const caso = casoAtual(partida);
    if (!caso) return desenharFim();
    const grade = el("div", "grade-jogo");
    const ficha = el("article", "ficha");
    ficha.append(
      el("p", "ficha-area", `Ficha · ${caso.area}`),
      el("h2", "ficha-titulo", caso.titulo),
      el("p", "ficha-cenario", caso.cenario),
      el("p", "ficha-pergunta", `Pergunta-chave: ${caso.perguntaChave}`),
    );
    const coluna = el("div", "coluna-carimbos");
    coluna.append(el("p", "carimbos-rotulo", "Carimbe a classificação"));
    CATEGORIAS.forEach((categoria, indice) => {
      const b = botao(
        `carimbo carimbo-${categoria}`,
        `${indice + 1} · ${ROTULOS[categoria]}`,
        () => carimbar(categoria),
      );
      b.disabled = fase !== "jogando";
      if (fase === "retorno" && ultimoRetorno?.categoriaCerta === categoria) {
        b.classList.add("carimbo-certo");
      }
      coluna.append(b);
    });
    coluna.append(
      botao("acao-secundaria", fase === "pausa" ? "Retomar" : "Pausar (P)", () => {
        fase = fase === "pausa" ? "jogando" : "pausa";
        desenhar();
      }),
    );
    grade.append(ficha, coluna);
    conteudo.append(desenharPlacar(), grade);

    if (fase === "pausa") {
      const aviso = el("section", "painel pausa");
      aviso.setAttribute("role", "status");
      aviso.append(
        el("h2", "", "Sessão pausada"),
        el("p", "", "A ata espera. Retome quando quiser, nada foi perdido."),
        botao("nivel nivel-destaque", "Retomar a sessão", () => {
          fase = "jogando";
          desenhar();
        }),
      );
      conteudo.append(aviso);
    }

    if (fase === "retorno" && ultimoRetorno) {
      const retorno = el("section", `painel retorno ${ultimoRetorno.certa ? "retorno-certo" : "retorno-errado"}`);
      retorno.setAttribute("role", "status");
      retorno.append(
        el(
          "h2",
          "",
          ultimoRetorno.certa
            ? "Carimbo certo."
            : `Carimbo trocado: era ${ROTULOS[ultimoRetorno.categoriaCerta]}.`,
        ),
        el("p", "", caso.porque),
        el("p", "", `O que a regra pediria: ${caso.oQuePediria}`),
        botao(
          "nivel nivel-destaque",
          partida.indice + 1 >= partida.casos.length ? "Fechar a ata" : "Próxima ficha",
          proximo,
        ),
      );
      conteudo.append(retorno);
    }
  }

  function desenharFim(): void {
    if (!partida) return desenharInicio();
    const p = placar(partida);
    const secao = el("section", "painel fim");
    secao.append(
      el("h2", "", "Ata fechada"),
      el("p", "fim-placar", `${p.acertos} de ${p.total} acertos (${p.percentual}%)`),
      el("p", "", veredito(p)),
      el("p", "", `Melhor sequência: ${p.melhorSequencia} carimbos certos seguidos.`),
    );
    const tabela = el("ul", "fim-categorias");
    for (const categoria of CATEGORIAS) {
      const linha = p.porCategoria[categoria];
      tabela.append(
        el("li", "", `${ROTULOS[categoria]}: ${linha.acertos} de ${linha.total}`),
      );
    }
    secao.append(tabela);
    const revisao = el("div", "revisao");
    revisao.append(el("h3", "", "Revisão ficha a ficha"));
    for (const resposta of partida.respostas) {
      const caso = partida.casos.find((c) => c.id === resposta.casoId);
      if (!caso) continue;
      const item = el("article", `revisao-item ${resposta.certa ? "ok" : "troca"}`);
      item.append(
        el("h4", "", `${caso.titulo} · ${ROTULOS[caso.categoria]}`),
        el("p", "", caso.porque),
      );
      revisao.append(item);
    }
    secao.append(
      revisao,
      botao("nivel nivel-destaque", "Nova sessão completa", () => comecar("completo")),
      botao("nivel", "Voltar ao início", () => {
        fase = "inicio";
        partida = null;
        desenhar();
      }),
    );
    conteudo.append(secao);
  }

  function desenharCasos(): void {
    const secao = el("section", "painel casos");
    secao.append(
      el("h2", "", "Casos e fonte"),
      el("p", "", FONTE.resumo),
      el(
        "p",
        "",
        "Os 18 casos são exemplos didáticos montados pela lógica descrita na fonte. A lista oficial das 16 hipóteses de alto risco não é reproduzida aqui porque a fonte resumida não a publica por inteiro: confira o texto oficial.",
      ),
    );
    const buscaInput = el("input", "busca");
    buscaInput.type = "search";
    buscaInput.placeholder = "Buscar caso, por exemplo: crédito";
    buscaInput.value = busca;
    buscaInput.setAttribute("aria-label", "Buscar caso");
    buscaInput.addEventListener("input", () => {
      busca = buscaInput.value;
      desenhar();
      const novo = conteudo.querySelector<HTMLInputElement>(".busca");
      novo?.focus();
      novo?.setSelectionRange(novo.value.length, novo.value.length);
    });
    const seletor = el("select", "filtro");
    seletor.setAttribute("aria-label", "Filtrar por classificação");
    for (const [valor, rotulo] of [
      ["todas", "Todas as classificações"],
      ["proibido", "Proibido"],
      ["alto-risco", "Alto risco"],
      ["uso-comum", "Uso comum"],
    ] as [Categoria | "todas", string][]) {
      const opcao = el("option", "", rotulo);
      opcao.value = valor;
      opcao.selected = filtro === valor;
      seletor.append(opcao);
    }
    seletor.addEventListener("change", () => {
      filtro = seletor.value as Categoria | "todas";
      desenhar();
    });
    const ferramentas = el("div", "ferramentas");
    ferramentas.append(buscaInput, seletor);
    secao.append(ferramentas);

    const achados = filtrarCasos(busca, filtro, CASOS);
    if (achados.length === 0) {
      const vazio = el("div", "vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhum caso encontrado com essa busca."),
        botao("nivel", "Limpar a busca", () => {
          busca = "";
          filtro = "todas";
          desenhar();
        }),
      );
      secao.append(vazio);
    } else {
      const lista = el("div", "lista-casos");
      for (const caso of achados) {
        const cartao = el("article", `cartao-caso cartao-${caso.categoria}`);
        cartao.append(
          el("p", "ficha-area", `${caso.area} · ${ROTULOS[caso.categoria]}`),
          el("h3", "", caso.titulo),
          el("p", "", caso.cenario),
          el("p", "", caso.porque),
        );
        lista.append(cartao);
      }
      secao.append(lista);
    }
    conteudo.append(secao);
  }

  function desenharHistorico(): void {
    const registros = lerRegistros();
    const secao = el("section", "painel historico");
    secao.append(el("h2", "", "Meu histórico neste navegador"));
    if (avisoHistorico) {
      const erro = el("div", "erro");
      erro.setAttribute("role", "alert");
      erro.append(
        el("p", "", avisoHistorico),
        botao("nivel", "Apagar e recomeçar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            // Sem acesso ao armazenamento, a tela segue utilizável.
          }
          avisoHistorico = null;
          desenhar();
        }),
      );
      secao.append(erro);
    }
    if (registros.length === 0) {
      const vazio = el("div", "vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma sessão registrada ainda. Jogue uma sessão curta ou completa e o resultado aparece aqui."),
        botao("nivel nivel-destaque", "Jogar agora", () => {
          aba = "jogar";
          desenhar();
        }),
      );
      secao.append(vazio);
    } else {
      const lista = el("ul", "lista-historico");
      for (const registro of registros) {
        const data = new Date(registro.data).toLocaleDateString("pt-BR");
        lista.append(
          el(
            "li",
            "",
            `${data} · sessão ${registro.nivel}: ${registro.acertos} de ${registro.total} (${registro.percentual}%)`,
          ),
        );
      }
      secao.append(
        lista,
        botao("acao-secundaria", "Apagar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            avisoHistorico = "O navegador bloqueou a limpeza do histórico.";
          }
          desenhar();
        }),
      );
    }
    conteudo.append(secao);
  }

  function desenhar(): void {
    for (const [id, b] of botoesAba) {
      b.classList.toggle("aba-ativa", id === aba);
      b.setAttribute("aria-current", id === aba ? "page" : "false");
    }
    limpar(conteudo);
    if (aba === "casos") return desenharCasos();
    if (aba === "historico") return desenharHistorico();
    if (fase === "inicio") return desenharInicio();
    if (fase === "fim") return desenharFim();
    return desenharJogo();
  }

  document.addEventListener("keydown", (evento) => {
    if (aba !== "jogar") return;
    const alvo = evento.target as HTMLElement | null;
    if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "SELECT")) return;
    if (evento.key === "1") carimbar("proibido");
    else if (evento.key === "2") carimbar("alto-risco");
    else if (evento.key === "3") carimbar("uso-comum");
    else if (evento.key.toLowerCase() === "p" && partida) {
      fase = fase === "pausa" ? "jogando" : "pausa";
      desenhar();
    } else if (evento.key === "Enter" && fase === "retorno") proximo();
  });

  desenhar();
}
