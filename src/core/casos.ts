// Casos do jogo Alto Risco ou Não.
//
// Fonte do contexto: análise do ITS-Rio sobre o substitutivo do Marco
// Legal da IA, divulgada em 19/12/2026 e noticiada pelo Mobile Time na
// mesma data. Segundo a fonte, o substitutivo alterou ou suprimiu 81% do
// texto do Senado, amplia os usos de alto risco de 12 para 16, separa o
// uso proibido, prevê direito a explicação e revisão humana e reduz o
// prazo de adaptação de 24 para 12 meses, com votação prevista para
// 21/12/2026. Nada disso está em vigor: ainda não é lei.
//
// A lista oficial das 16 hipóteses não é reproduzida aqui, porque a
// fonte resumida não a publica por inteiro. Os casos abaixo são exemplos
// didáticos de treino, montados pela lógica descrita na fonte:
// proibido é o uso cujo dano a direitos não se resolve com salvaguarda;
// alto risco é a decisão que afeta vida, oportunidade ou acesso e pede
// explicação e revisão humana; uso comum é o de baixo impacto, com
// transparência. Confira sempre o texto oficial antes de decidir.

export type Categoria = "proibido" | "alto-risco" | "uso-comum";

export interface Caso {
  id: string;
  area: string;
  titulo: string;
  cenario: string;
  categoria: Categoria;
  porque: string;
  oQuePediria: string;
  perguntaChave: string;
}

export const FONTE = {
  nome: "ITS-Rio, via Mobile Time",
  data: "19/12/2026",
  atualizadoEm: "2026-12-21",
  validoAte: "2027-06-19",
  resumo:
    "Substitutivo do Marco Legal da IA: 81% do texto do Senado alterado ou suprimido, usos de alto risco de 12 para 16, uso proibido separado, direito a explicação e revisão humana, adaptação de 24 para 12 meses, votação prevista para 21/12/2026. Ainda não é lei.",
} as const;

export const ROTULOS: Record<Categoria, string> = {
  proibido: "Proibido",
  "alto-risco": "Alto risco",
  "uso-comum": "Uso comum",
};

export const CASOS: readonly Caso[] = [
  {
    id: "tristeza-que-vende",
    area: "Consumo",
    titulo: "O aplicativo que fareja tristeza",
    cenario:
      "Um aplicativo percebe, pela câmera e pelo tom de voz, que um adolescente está triste e, nesse momento, empurra ofertas de compra por impulso com contagem regressiva.",
    categoria: "proibido",
    porque:
      "É manipulação de pessoa em momento de vulnerabilidade para induzir comportamento de compra. Não há salvaguarda que conserte o desenho: o problema é o próprio uso.",
    oQuePediria:
      "Não usar. Se a empresa quer vender, vende sem explorar o estado emocional de quem está do outro lado.",
    perguntaChave: "O sistema ganha dinheiro justamente da fraqueza da pessoa?",
  },
  {
    id: "pontuacao-do-cidadao",
    area: "Poder público",
    titulo: "A nota do cidadão",
    cenario:
      "Uma prefeitura cria uma pontuação de comportamento para cada morador e usa a nota para liberar ou travar acesso a serviços públicos.",
    categoria: "proibido",
    porque:
      "Pontuação social pelo poder público transforma comportamento em castigo sem processo nem defesa. É o tipo de uso que a separação do proibido mira.",
    oQuePediria:
      "Não usar. Acesso a serviço público se decide por critério legal e contestável, nunca por nota de comportamento.",
    perguntaChave: "A pessoa perde um direito por uma nota que ela não pode contestar?",
  },
  {
    id: "camera-na-praca",
    area: "Segurança pública",
    titulo: "A câmera que reconhece a praça inteira",
    cenario:
      "Câmeras em uma praça identificam, em tempo real, o rosto de todas as pessoas que passam, sem suspeita sobre ninguém, e guardam o registro.",
    categoria: "proibido",
    porque:
      "Identificação em massa e em tempo real em espaço público vigia todo mundo para achar alguém. O dano à liberdade de circular não se resolve com um aviso na parede.",
    oQuePediria:
      "Não usar dessa forma. Investigação com alvo, autorização e prazo é outra conversa, bem mais estreita.",
    perguntaChave: "Todo mundo é vigiado para o caso de alguém ser procurado?",
  },
  {
    id: "voz-de-quem-partiu",
    area: "Vínculo simulado",
    titulo: "A voz de quem já partiu",
    cenario:
      "Uma loja usa a voz clonada de um familiar falecido do cliente para conversar com ele e vender um plano, sem deixar claro que é uma simulação.",
    categoria: "proibido",
    porque:
      "Simular vínculo afetivo com quem morreu, escondendo a simulação, é engano sobre a própria relação. A fonte cita o vínculo social simulado entre os temas do substitutivo.",
    oQuePediria:
      "Não usar para vender. Simulação afetiva sem transparência total e sem finalidade legítima não tem conserto.",
    perguntaChave: "A pessoa sabe, sem dúvida, que está falando com uma máquina?",
  },
  {
    id: "emocao-do-funcionario",
    area: "Trabalho",
    titulo: "O chefe que lê emoções",
    cenario:
      "Uma empresa instala um sistema que infere emoção e atenção dos funcionários pela câmera e usa o resultado para advertir e demitir.",
    categoria: "proibido",
    porque:
      "Inferir emoção no trabalho, com poder de punir, invade a pessoa onde ela não pode recusar. Consentimento de quem depende do emprego não é livre.",
    oQuePediria:
      "Não usar. Desempenho se avalia por entrega e conversa, não por leitura de rosto.",
    perguntaChave: "Quem é medido pode dizer não sem perder o emprego?",
  },
  {
    id: "candidato-clonado",
    area: "Eleições",
    titulo: "O candidato que não falou",
    cenario:
      "Na véspera da eleição, circula um áudio com a voz clonada de um candidato dizendo o que ele nunca disse, feito para mudar o voto de quem ouve.",
    categoria: "proibido",
    porque:
      "Conteúdo eleitoral falso com voz clonada ataca a escolha do eleitor. A fonte cita o conteúdo eleitoral entre os temas sensíveis do substitutivo.",
    oQuePediria:
      "Não produzir nem distribuir. Conteúdo sintético eleitoral legítimo exige identificação clara e responsabilidade de quem publica.",
    perguntaChave: "O eleitor consegue saber que aquilo é falso antes de votar?",
  },
  {
    id: "credito-negado",
    area: "Crédito",
    titulo: "O empréstimo negado sem explicação",
    cenario:
      "Um banco usa um modelo para aprovar ou negar empréstimo. Quem é negado recebe só um não, sem saber o motivo nem como contestar.",
    categoria: "alto-risco",
    porque:
      "Crédito decide oportunidade de vida e pode repetir discriminação escondida nos dados. É o exemplo clássico de alto risco citado no debate.",
    oQuePediria:
      "Explicação do motivo em linguagem simples, revisão humana de verdade e teste de viés antes e depois de ligar o modelo.",
    perguntaChave: "A decisão fecha uma porta importante na vida da pessoa?",
  },
  {
    id: "triagem-de-curriculo",
    area: "Contratação",
    titulo: "O robô que elimina candidatos",
    cenario:
      "Uma empresa usa IA para ler currículos e eliminar candidatos antes de qualquer pessoa olhar. Ninguém sabe quais critérios eliminaram quem.",
    categoria: "alto-risco",
    porque:
      "Contratação decide sustento. Critério escondido pode eliminar por idade, bairro, nome ou deficiência sem ninguém perceber.",
    oQuePediria:
      "Critérios auditáveis, explicação para quem foi eliminado, revisão humana e monitoramento de quem está sendo barrado.",
    perguntaChave: "Alguém perde o emprego dos sonhos sem saber por quê?",
  },
  {
    id: "apoio-em-crise",
    area: "Saúde mental",
    titulo: "O conselheiro de madrugada",
    cenario:
      "Um aplicativo oferece aconselhamento psicológico por conversa automática, inclusive para pessoa em crise, sem profissional de plantão.",
    categoria: "alto-risco",
    porque:
      "Aconselhamento psicológico mexe com pessoa vulnerável e com risco real. A fonte cita esse uso entre os temas do substitutivo.",
    oQuePediria:
      "Limite claro do que o sistema faz, encaminhamento humano imediato em crise, registro auditável e responsabilidade nomeada.",
    perguntaChave: "Se a conversa der errado, quem responde e quem socorre?",
  },
  {
    id: "fila-do-pronto-socorro",
    area: "Saúde",
    titulo: "A fila do pronto-socorro",
    cenario:
      "Um sistema ordena quem é atendido primeiro no pronto-socorro a partir dos sintomas digitados na recepção.",
    categoria: "alto-risco",
    porque:
      "Priorizar atendimento decide tempo de espera de quem pode estar grave. Erro aqui custa saúde, não clique.",
    oQuePediria:
      "Protocolo clínico validado, profissional podendo passar por cima da ordem e auditoria dos casos em que a fila errou.",
    perguntaChave: "Um erro do modelo pode atrasar quem mais precisa?",
  },
  {
    id: "prova-corrigida",
    area: "Educação",
    titulo: "A prova corrigida pela máquina",
    cenario:
      "Uma rede de ensino usa IA para corrigir redações e decidir aprovação e bolsa, sem professor reler os casos limítrofes.",
    categoria: "alto-risco",
    porque:
      "Nota decide trajetória escolar e bolsa. Modelo pode punir sotaque, repertório e forma de escrever de um grupo inteiro.",
    oQuePediria:
      "Revisão humana nos casos limítrofes, explicação da nota por critério e direito de recurso com nova leitura.",
    perguntaChave: "A nota muda o futuro do aluno sem ninguém reler?",
  },
  {
    id: "beneficio-cortado",
    area: "Benefício social",
    titulo: "O benefício cortado pelo sistema",
    cenario:
      "Um órgão usa IA para cruzar dados e cortar benefício de famílias. O corte chega por carta, sem canal rápido de contestação.",
    categoria: "alto-risco",
    porque:
      "Benefício é comida na mesa. Cruzamento de dado errado corta quem mais precisa e demora meses para voltar.",
    oQuePediria:
      "Aviso antes do corte, explicação do dado que pesou, contestação simples e revisão humana antes de tirar o dinheiro.",
    perguntaChave: "O erro do sistema tira o sustento de quem não errou?",
  },
  {
    id: "filme-de-sexta",
    area: "Entretenimento",
    titulo: "O filme de sexta à noite",
    cenario:
      "Um serviço de vídeo recomenda filmes a partir do que a pessoa já assistiu, e ela pode ignorar, apagar o histórico e desligar a recomendação.",
    categoria: "uso-comum",
    porque:
      "Recomendação de filme erra sem custar direito, dinheiro ou oportunidade. A pessoa manda e pode sair.",
    oQuePediria:
      "Transparência básica: dizer que é recomendação automática e deixar desligar e apagar o histórico.",
    perguntaChave: "Se errar, a pessoa só perde dois minutos?",
  },
  {
    id: "resumo-da-reuniao",
    area: "Trabalho interno",
    titulo: "O resumo da reunião",
    cenario:
      "Uma ferramenta transcreve e resume a reunião interna da equipe. Quem participou confere o resumo antes de ele virar ata.",
    categoria: "uso-comum",
    porque:
      "Resumo interno conferido por gente é apoio, não decisão sobre ninguém. O risco é erro bobo, corrigível na hora.",
    oQuePediria:
      "Avisar que é rascunho automático e manter a conferência humana antes de valer como registro.",
    perguntaChave: "Uma pessoa confere antes de aquilo valer?",
  },
  {
    id: "horario-da-loja",
    area: "Atendimento",
    titulo: "O robô do horário da loja",
    cenario:
      "O atendimento automático de uma loja responde horário, endereço e prazo de troca, e passa para uma pessoa quando a pergunta sai do roteiro.",
    categoria: "uso-comum",
    porque:
      "Informação pública e repetitiva, com saída para humano, é o uso comum bem feito: ajuda sem decidir nada sobre o cliente.",
    oQuePediria:
      "Deixar claro que é atendimento automático e manter o caminho curto até uma pessoa.",
    perguntaChave: "O robô informa ou ele decide sobre o cliente?",
  },
  {
    id: "filtro-de-spam",
    area: "Correio eletrônico",
    titulo: "O filtro que segura o spam",
    cenario:
      "O correio eletrônico usa IA para separar spam e propaganda, e a pessoa pode olhar a caixa de spam e resgatar o que foi barrado por engano.",
    categoria: "uso-comum",
    porque:
      "Filtrar spam com resgate fácil é proteção cotidiana. O erro aparece e se corrige em segundos.",
    oQuePediria:
      "Caixa de spam visível, resgate simples e nada de apagar mensagem sem a pessoa ver.",
    perguntaChave: "O erro fica visível e dá para desfazer?",
  },
  {
    id: "estoque-da-papelaria",
    area: "Comércio",
    titulo: "O estoque da papelaria",
    cenario:
      "Uma papelaria usa previsão automática para sugerir quantos cadernos comprar antes da volta às aulas. A dona decide a compra final.",
    categoria: "uso-comum",
    porque:
      "Previsão de estoque sugere, não decide sobre pessoa nenhuma. Quem erra é a prateleira, não um direito.",
    oQuePediria:
      "Mostrar que é estimativa e deixar a decisão de compra com quem conhece a loja.",
    perguntaChave: "A máquina sugere ou ela manda?",
  },
  {
    id: "legenda-do-video",
    area: "Acessibilidade",
    titulo: "A legenda automática",
    cenario:
      "Uma plataforma gera legenda automática dos vídeos e o autor pode corrigir o texto antes de publicar.",
    categoria: "uso-comum",
    porque:
      "Legenda automática com correção amplia acesso. Erro de legenda se vê, se corrige e não decide sobre ninguém.",
    oQuePediria:
      "Marcar legenda automática como automática e dar editor simples de correção.",
    perguntaChave: "O erro aparece na tela e tem conserto fácil?",
  },
];

export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    if (caso.area.trim().length < 3) erros.push(`${caso.id}: area curta demais`);
    for (const campo of [
      "titulo",
      "cenario",
      "porque",
      "oQuePediria",
      "perguntaChave",
    ] as const) {
      if (caso[campo].trim().length < 10) {
        erros.push(`${caso.id}: campo ${campo} curto demais`);
      }
    }
    if (!(caso.categoria in ROTULOS)) {
      erros.push(`${caso.id}: categoria desconhecida`);
    }
  }
  for (const categoria of Object.keys(ROTULOS) as Categoria[]) {
    const total = casos.filter((c) => c.categoria === categoria).length;
    if (total < 3) erros.push(`categoria ${categoria} com só ${total} casos`);
  }
  return erros;
}

export function frescorVencido(hoje: Date): boolean {
  const validade = new Date(`${FONTE.validoAte}T23:59:59-03:00`);
  return hoje.getTime() > validade.getTime();
}
