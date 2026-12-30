/* ==========================================================================
   data.js — Dados científicos verificados, testes psicométricos e protocolos
   Zero linguagem de coach. Referências revisadas por pares e livros clínicos.
   ========================================================================== */

window.PDI_DATA = (function () {
  "use strict";

  const SCI_TOPICS = [
    { id: "all", label: "Todos os temas" },
    { id: "humor", label: "Humor & Ativação" },
    { id: "tdah", label: "TDAH & Funções Executivas" },
    { id: "estudo", label: "Estudo & Memória" },
    { id: "ia", label: "IA & Cognição" },
    { id: "impulso", label: "Compulsão & Impulso" },
    { id: "social", label: "Ansiedade Social & Dicção" },
    { id: "base", label: "Sono, Exercício & Hábitos" },
    { id: "profundidade", label: "Psicanálise, Humanismo & Existencial" }
  ];

  const ARTICLES = [
    {
      id: "dimidjian-2006",
      type: "article",
      topic: "humor",
      title: "Randomized trial of behavioral activation, cognitive therapy, and antidepressant medication in the acute treatment of adults with major depression",
      authors: "Dimidjian, S., Hollon, S. D., Dobson, K. S., et al.",
      year: 2006,
      venue: "Journal of Consulting and Clinical Psychology, 74(4), 658–670",
      url: "https://doi.org/10.1037/0022-006X.74.4.658",
      conceito: "Ativação Comportamental (BA): a ação antecede o estado de ânimo; esperar motivação para agir mantém o ciclo depressivo.",
      evidencia: "Ensaio clínico randomizado (n=241): em depressão moderada a grave, a Ativação Comportamental teve eficácia equivalente à paroxetina e superior à terapia cognitiva tradicional.",
      oQueFazer: "Agendar micro-ações mensuráveis por horário (Protocolo Mínimo), independentemente do humor do dia.",
      comoFazer: [
        "Defina uma versão mínima de 5–10 min para dias de baixa energia.",
        "Execute a tarefa no horário marcado antes de avaliar se há disposição.",
        "Registre o humor antes e depois para testar a hipótese com dados."
      ]
    },
    {
      id: "jacobson-2001",
      type: "article",
      topic: "humor",
      title: "Behavioral activation treatment for depression: Returning to contextual roots",
      authors: "Jacobson, N. S., Martell, C. R., & Dimidjian, S.",
      year: 2001,
      venue: "Clinical Psychology: Science and Practice, 8(3), 255–270",
      url: "https://onlinelibrary.wiley.com/doi/abs/10.1093/clipsy.8.3.255",
      conceito: "Análise funcional da esquiva: isolamento, ruminação e jogos funcionam como reforço negativo (alívio imediato que piora a depressão a médio prazo).",
      evidencia: "Estudo de desmantelamento clínico demonstrou que alterar contingências ambientais e reduzir esquiva explica a maior parte da melhora na TCC para depressão.",
      oQueFazer: "Mapear o padrão Gatilho → Resposta de Esquiva → Alívio Curto → Custo Longo (TRAP → TRAC).",
      comoFazer: [
        "Identifique o horário exato em que a esquiva começa (ex.: após travar num texto).",
        "Troque a resposta de fuga por uma ação alternativa concreta de 2 minutos.",
        "Meça frequência semanal de fuga, não perfeição."
      ]
    },
    {
      id: "kessler-2005",
      type: "article",
      topic: "tdah",
      title: "The World Health Organization Adult ADHD Self-Report Scale (ASRS): a short screening scale for use in the general population",
      authors: "Kessler, R. C., Adler, L., Ames, M., et al.",
      year: 2005,
      venue: "Psychological Medicine, 35(2), 245–256",
      url: "https://pubmed.ncbi.nlm.nih.gov/15841682/",
      conceito: "Triagem padronizada de TDAH adulto pela OMS (ASRS-v1.1 Parte A, 6 itens) com pontos de corte específicos por item.",
      evidencia: "Validação populacional com alta sensibilidade e especificidade para identificar adultos que precisam de avaliação psiquiátrica formal de TDAH.",
      oQueFazer: "Preencher a Parte A com honestidade e levar o escore item a item ao psiquiatra para investigação diferencial.",
      comoFazer: [
        "Responda pensando nos últimos 6 meses, sem minimizar nem exagerar.",
        "Considere corte oficial: itens 1–3 ≥ 2 ('Às vezes') e itens 4–6 ≥ 3 ('Frequentemente').",
        "Use o resultado como triagem para consulta médica, nunca como autodiagnóstico."
      ]
    },
    {
      id: "safren-2010",
      type: "article",
      topic: "tdah",
      title: "Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms",
      authors: "Safren, S. A., Sprich, S., Mimiaga, M. J., et al.",
      year: 2010,
      venue: "JAMA, 304(8), 875–880",
      url: "https://pubmed.ncbi.nlm.nih.gov/20736471/",
      conceito: "Treino de habilidades externas (calendário único, lista priorizada, divisão de tarefas e controle de distração) para compensar déficits executivos.",
      evidencia: "Ensaio clínico randomizado no JAMA (n=86): TCC estruturada para TDAH reduziu significativamente sintomas residuais em adultos já medicados, com manutenção em 12 meses.",
      oQueFazer: "Externalizar a memória de trabalho: tirar tarefas da cabeça para um único sistema visível com blocos curtos.",
      comoFazer: [
        "Use um único lugar para tarefas do dia (máximo 3 itens prioritários).",
        "Quebre qualquer tarefa travada em subetapas de no máximo 15 minutos.",
        "Bloqueie estímulos concorrentes (celular fora do alcance) durante o bloco."
      ]
    },
    {
      id: "roediger-2006",
      type: "article",
      topic: "estudo",
      title: "Test-enhanced learning: Taking memory tests improves long-term retention",
      authors: "Roediger, H. L., & Karpicke, J. D.",
      year: 2006,
      venue: "Psychological Science, 17(3), 249–255",
      url: "https://pubmed.ncbi.nlm.nih.gov/16507066/",
      conceito: "Efeito de Testagem (Testing Effect): tentar lembrar ativamente sem olhar o texto consolida muito mais memória do que reler passivamente.",
      evidencia: "Experimentos controlados mostraram que grupos que praticaram recuperação ativa retiveram cerca de 50% mais conteúdo após 1 semana do que grupos que apenas releram.",
      oQueFazer: "Substituir releitura passiva por fechamento do livro e evocação escrita ou falada em 1–3 frases.",
      comoFazer: [
        "Leia apenas 1 parágrafo ou seção curta (máximo 3–5 minutos).",
        "Feche o texto e explique com suas palavras o que entendeu.",
        "Volte ao texto somente para checar lacunas e corrigir erros."
      ]
    },
    {
      id: "dunlosky-2013",
      type: "article",
      topic: "estudo",
      title: "Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology",
      authors: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T.",
      year: 2013,
      venue: "Psychological Science in the Public Interest, 14(1), 4–58",
      url: "https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html",
      conceito: "Ranking de 10 técnicas de estudo por eficácia empírica: Prática de Recuperação e Prática Espaçada lideram; grifar e reler têm baixa utilidade.",
      evidencia: "Revisão abrangente de centenas de estudos cognitivos classificou prática distribuída e testes práticos como 'alta utilidade' em diversas idades e matérias.",
      oQueFazer: "Estudar 15–25 min por dia de forma espaçada com auto-perguntas, em vez de maratonas raras de releitura.",
      comoFazer: [
        "Elimine grifar passivamente como técnica principal.",
        "Transforme cada seção lida em 2 perguntas curtas de revisão.",
        "Revise as perguntas após 1 dia, 3 dias e 7 dias."
      ]
    },
    {
      id: "sweller-1988",
      type: "article",
      topic: "estudo",
      title: "Cognitive load during problem solving: Effects on learning",
      authors: "Sweller, J.",
      year: 1988,
      venue: "Cognitive Science, 12(2), 257–285",
      url: "https://doi.org/10.1207/s15516709cog1202_4",
      conceito: "Teoria da Carga Cognitiva: a memória de trabalho tem capacidade limitada; excesso de carga intrínseca + distração + autocrítica gera travamento real, não 'preguiça'.",
      evidencia: "Modelo experimental fundamental da psicologia cognitiva que explica por que problemas densos sem exemplos resolvidos saturam a memória de trabalho e bloqueiam a aprendizagem.",
      oQueFazer: "Reduzir a unidade de estudo ao menor bloco processável e usar exemplos resolvidos antes de tentar sozinho.",
      comoFazer: [
        "Se travar num parágrafo por 3 minutos, marque '?' e anote a dúvida em 1 linha.",
        "Descarregue variáveis no papel em vez de segurar tudo na cabeça.",
        "Volte ao trecho difícil depois de ver um exemplo concreto."
      ]
    },
    {
      id: "bastani-2025",
      type: "article",
      topic: "ia",
      title: "Generative AI without guardrails can harm learning: Evidence from high school mathematics",
      authors: "Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakci, O., & Mariman, R.",
      year: 2025,
      venue: "Proceedings of the National Academy of Sciences (PNAS)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/",
      conceito: "Efeito muleta da IA: pedir respostas prontas melhora o desempenho imediato, mas reduz a retenção quando a ferramenta é retirada.",
      evidencia: "Experimento de campo randomizado (n≈1.000): estudantes com acesso irrestrito a IA acertaram mais no treino, porém pontuaram 17% pior na prova sem IA do que o grupo controle.",
      oQueFazer: "Usar a Regra 70/30: produzir seu próprio rascunho/hipótese antes de pedir revisão ou pistas graduais à IA.",
      comoFazer: [
        "Escreva sua tentativa inicial (mesmo imperfeita) por 10 minutos sem IA.",
        "Peça à IA críticas, contraexemplos ou explicação socrática — não a solução pronta.",
        "Reescreva ou implemente a correção com suas próprias mãos."
      ]
    },
    {
      id: "lee-2025",
      type: "article",
      topic: "ia",
      title: "The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects",
      authors: "Lee, H.-P., Sarkar, A., Tankelevitch, L., et al. (Microsoft Research & CMU)",
      year: 2025,
      venue: "CHI 2025 (ACM Conference on Human Factors in Computing Systems)",
      url: "https://www.microsoft.com/en-us/research/blog/the-future-of-ai-in-knowledge-work-tools-for-thought-at-chi-2025/",
      conceito: "Atrofia do pensamento crítico sob alta confiança na IA: quanto maior a delegação automática, menor o engajamento em verificação e julgamento próprio.",
      evidencia: "Estudo com 319 profissionais do conhecimento (936 tarefas reais): alta confiança na IA associou-se a menor esforço de pensamento crítico; maior autoconfiança no domínio preservou verificação ativa.",
      oQueFazer: "Inverter o papel: você define o critério de qualidade e audita a saída da IA, nunca o contrário.",
      comoFazer: [
        "Antes do prompt, anote 2 critérios que a resposta precisa atender.",
        "Exija fontes ou justificativa passo a passo e teste 1 ponto por conta própria.",
        "Feche a aba da IA ao final e resuma o aprendizado em 3 linhas."
      ]
    },
    {
      id: "risko-2016",
      type: "article",
      topic: "ia",
      title: "Cognitive offloading",
      authors: "Risko, E. F., & Gilbert, S. J.",
      year: 2016,
      venue: "Trends in Cognitive Sciences, 20(9), 676–688",
      url: "https://pubmed.ncbi.nlm.nih.gov/27542527/",
      conceito: "Cognitive Offloading: delegar memória ou raciocínio para dispositivos externos reduz carga momentânea, mas altera a formação de traços de memória interna.",
      evidencia: "Revisão teórica e empírica mostra que delegação útil libera capacidade para tarefas complexas, enquanto delegação indiscriminada prejudica evocação e senso de competência.",
      oQueFazer: "Delegar logística (agenda, alarmes, checklists) e preservar o esforço nas habilidades que você quer construir (leitura, código, escrita).",
      comoFazer: [
        "Externalize prazos, remédios e compromissos sem culpa.",
        "Mantenha esforço ativo nas tarefas-alvo de carreira e estudo.",
        "Registre 1 tarefa semanal resolvida 100% sem assistência de IA."
      ]
    },
    {
      id: "kraus-2018",
      type: "article",
      topic: "impulso",
      title: "Compulsive sexual behaviour disorder in the ICD-11",
      authors: "Kraus, S. W., Krueger, R. B., Briken, P., et al.",
      year: 2018,
      venue: "World Psychiatry, 17(1), 109–110",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5775124/",
      conceito: "Transtorno do Comportamento Sexual Compulsivo (CID-11): classificado como transtorno de controle de impulsos, definido por perda de controle persistente (≥ 6 meses) e prejuízo funcional, não por culpa moral.",
      evidencia: "Consenso do grupo de trabalho da OMS para a CID-11 diferenciando compulsão real de conflito moral ou busca por regulação emocional.",
      oQueFazer: "Tratar o padrão como regulação de impulso e gatilhos ambientais — sem vergonha paralisante e sem rótulo moral.",
      comoFazer: [
        "Separe fissura fisiológica/tédio de necessidade de aprovação externa.",
        "Remova gatilhos de acesso fácil no horário crítico (celular fora da cama).",
        "Aplique Urge Surfing (observar a onda por 3–10 min sem agir)."
      ]
    },
    {
      id: "bothe-2022",
      type: "article",
      topic: "impulso",
      title: "The Compulsive Sexual Behavior Disorder Scale (CSBD-19): An international validation study",
      authors: "Bőthe, B., Potenza, M. N., Griffiths, M. D., et al.",
      year: 2022,
      venue: "Journal of Behavioral Addictions / PMC",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8939427/",
      conceito: "Cinco dimensões clínicas da compulsão sexual: controle, saliência, recaída, insatisfação e consequências negativas.",
      evidencia: "Validação psicométrica transcultural robusta da escala CSBD-19 baseada diretamente nos critérios da CID-11.",
      oQueFazer: "Monitorar em qual dimensão está o maior prejuízo (ex.: usar sexo/pornografia como anestesia emocional após frustração).",
      comoFazer: [
        "Registre o antecedente emocional de cada episódio (tédio, solidão, culpa, estresse).",
        "Crie 2 rotas alternativas de descarga rápida (banho frio, caminhada de 5 min, sair do quarto).",
        "Reavalie o escore no Dia 1 e no Dia 90 para medir redução objetiva."
      ]
    },
    {
      id: "hayes-2006",
      type: "article",
      topic: "humor",
      title: "Acceptance and Commitment Therapy: Model, processes and outcomes",
      authors: "Hayes, S. C., Luoma, J. B., Bond, F. W., Masuda, A., & Lillis, J.",
      year: 2006,
      venue: "Behaviour Research and Therapy, 44(1), 1–25",
      url: "https://pubmed.ncbi.nlm.nih.gov/16300724/",
      conceito: "Flexibilidade Psicológica (ACT): desfusão cognitiva (ver um pensamento como evento mental, não como fato) + ação comprometida com valores mesmo com desconforto.",
      evidencia: "Meta-análise de processos e resultados clínicos mostrou tamanhos de efeito consistentes da ACT em depressão, ansiedade, impulsividade e dor psicológica.",
      oQueFazer: "Trocar 'sou um peso vivo' por 'estou tendo o pensamento de que sou um peso vivo' e executar a próxima ação pequena.",
      comoFazer: [
        "Nomeie o pensamento autocrítico em terceira pessoa ('minha mente está gerando o rótulo X').",
        "Não tente discutir ou provar o contrário no pico emocional.",
        "Direcione atenção para a menor ação concreta do Protocolo Mínimo."
      ]
    },
    {
      id: "mayo-wilson-2014",
      type: "article",
      topic: "social",
      title: "Psychological and pharmacological interventions for social anxiety disorder in adults: a systematic review and network meta-analysis",
      authors: "Mayo-Wilson, E., Dias, S., Mavranezouli, I., et al.",
      year: 2014,
      venue: "The Lancet Psychiatry, 1(5), 368–376",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4287862/",
      conceito: "Exposição graduada e redução de comportamentos de segurança na TCC individual são a intervenção psicológica de primeira linha para ansiedade social.",
      evidencia: "Meta-análise em rede (101 ensaios clínicos, n=13.164): TCC individual apresentou o maior tamanho de efeito sustentado para ansiedade social em adultos.",
      oQueFazer: "Subir uma escada de exposição em 5 degraus calibrados (do mais leve ao mais desafiador), mantendo contato até a ansiedade cair pela metade.",
      comoFazer: [
        "Comece pelo Degrau 1 (leitura em voz alta e gravação de 2 min sozinho).",
        "Repita o mesmo degrau 3–5 vezes até o desconforto diminuir antes de subir.",
        "Retire gradualmente muletas (evitar olhar, falar rápido demais para acabar logo)."
      ]
    },
    {
      id: "noetel-2024",
      type: "article",
      topic: "base",
      title: "Effect of exercise for depression: systematic review and network meta-analysis of randomised controlled trials",
      authors: "Noetel, M., Sanders, T., Gallardo-Gómez, D., et al.",
      year: 2024,
      venue: "BMJ, 384, e075847",
      url: "https://doi.org/10.1136/bmj-2023-075847",
      conceito: "Exercício estruturado (caminhada, corrida, treino de força) atua como intervenção antidepressiva direta com efeito dose-dependente.",
      evidencia: "Revisão sistemática e meta-análise no BMJ (218 ensaios clínicos, n=14.170): caminhada/corrida e musculação produziram reduções moderadas a grandes em sintomas depressivos.",
      oQueFazer: "Manter um treino mínimo viável (caminhada de 15 min ou 2 séries básicas em casa) em dias difíceis e progressão gradual de força nos dias estáveis.",
      comoFazer: [
        "Separe a roupa de treino na noite anterior para zerar atrito.",
        "Em dias de baixa energia, cumpra apenas 10–15 min de caminhada.",
        "Nos dias estáveis, faça 3x/semana de treino de força simples (empurrar, puxar, agachar)."
      ]
    },
    {
      id: "watson-2015",
      type: "article",
      topic: "base",
      title: "Recommended amount of sleep for a healthy adult: A joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society",
      authors: "Watson, N. F., Badr, M. S., Belenky, G., et al.",
      year: 2015,
      venue: "Journal of Clinical Sleep Medicine, 11(6), 591–592",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/",
      conceito: "Privação de sono (< 7h) compromete diretamente córtex pré-frontal, memória de trabalho, controle inibitório e regulação de humor.",
      evidencia: "Consenso clínico da AASM/SRS baseado em extensa literatura epidemiológica e experimental: adultos necessitam regularmente de 7 ou mais horas por noite.",
      oQueFazer: "Ancorar horário fixo de acordar e criar um limite de desligamento de telas 45 min antes de dormir.",
      comoFazer: [
        "Defina um horário fixo para acordar (variação máxima de 1h no fim de semana).",
        "Carregue o celular fora do alcance da cama.",
        "Use luz natural nos primeiros 15 min após acordar."
      ]
    },
    {
      id: "lally-2010",
      type: "article",
      topic: "base",
      title: "How are habits formed: Modelling habit formation in the real world",
      authors: "Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J.",
      year: 2010,
      venue: "European Journal of Social Psychology, 40(6), 998–1009",
      url: "https://doi.org/10.1002/ejsp.674",
      conceito: "Formação de hábitos segue uma curva assintótica com mediana de 66 dias (variação de 18 a 254 dias); falhar 1 dia isolado não zera a automaticidade.",
      evidencia: "Estudo longitudinal diário (n=96) desmentiu o mito dos '21 dias' e mostrou que deslizes pontuais não destroem o aprendizado desde que a retomada seja imediata.",
      oQueFazer: "Abandonar o perfeccionismo tudo-ou-nada e aplicar a regra operacional de não falhar dois dias seguidos.",
      comoFazer: [
        "Vincule cada novo hábito a uma pista fixa existente (ex.: após café da manhã).",
        "Se perder um dia, retome no dia seguinte pelo Protocolo Mínimo.",
        "Avalie consistência em janelas de 90 dias, não em dias isolados."
      ]
    },
    {
      id: "gollwitzer-2006",
      type: "article",
      topic: "tdah",
      title: "Implementation intentions and goal achievement: A meta-analysis of effects and processes",
      authors: "Gollwitzer, P. M., & Sheeran, P.",
      year: 2006,
      venue: "Advances in Experimental Social Psychology, 38, 69–119",
      url: "https://www.sciencedirect.com/science/chapter/bookseries/pii/S0065260106380021",
      conceito: "Intenções de Implementação ('Se X acontecer, então farei Y'): transferem o controle da ação de 'força de vontade' para uma pista situacional específica.",
      evidencia: "Meta-análise de 94 estudos independentes (n > 8.000): tamanho de efeito médio a grande (d = 0,65) no cumprimento de metas, inclusive em populações com déficit executivo.",
      oQueFazer: "Escrever 3 a 5 planos 'Se → Então' para os momentos exatos de travamento, fissura ou fuga.",
      comoFazer: [
        "Especifique um gatilho observável (hora, local ou evento exato).",
        "Escolha uma ação de resposta que dure menos de 2 minutos para iniciar.",
        "Revise seus planos salvos no domingo e ajuste os que não dispararam."
      ]
    },
    {
      id: "stanley-brown-2012",
      type: "article",
      topic: "base",
      title: "Safety Planning Intervention: A Brief Intervention to Mitigate Suicide Risk",
      authors: "Stanley, B., & Brown, G. K.",
      year: 2012,
      venue: "Cognitive and Behavioral Practice, 19(2), 256–264",
      url: "https://doi.org/10.1016/j.cbpra.2011.01.001",
      conceito: "Intervenção de Plano de Segurança (SPI): roteiro escrito e priorizado, construído antes da crise, para atravessar episódios de constrição cognitiva ('visão em túnel') em 6 degraus práticos.",
      evidencia: "Protocolo padrão-ouro em psiquiatria e emergência clínica (validado em ensaios clínicos e adotado internacionalmente), associado à redução de comportamento suicida e maior engajamento no tratamento médico.",
      oQueFazer: "Preencher o Plano de Segurança num dia estável e mantê-lo acessível em 1 toque no celular, sem depender de improvisar no pico de sobrecarga.",
      comoFazer: [
        "Liste seus sinais precoces de sobrecarga (insônia, falta de medicação prescrita, isolamento).",
        "Defina ações físicas imediatas sem telas (água fria, sair do quarto, respiração 4s/6s).",
        "Mantenha salvos os contatos reais: pessoa de confiança, CVV 188 (24h), CAPS e SAMU 192."
      ]
    },
    {
      id: "shedler-2010",
      type: "article",
      topic: "profundidade",
      title: "The Efficacy of Psychodynamic Psychotherapy",
      authors: "Shedler, J.",
      year: 2010,
      venue: "American Psychologist, 65(2), 98–109",
      url: "https://pubmed.ncbi.nlm.nih.gov/20141265/",
      conceito: "Psicoterapia psicodinâmica foca em afetos evitados, padrões relacionais recorrentes (compulsão à repetição) e defesas — buscando mudança estrutural além do alívio sintomático imediato.",
      evidencia: "Revisão de meta-análises mostrando tamanhos de efeito tão grandes quanto outras terapias empiricamente validadas, com ganhos que continuam crescendo após o término do tratamento.",
      oQueFazer: "Mapear padrões repetitivos nos vínculos e fugas em vez de tratar cada recaída como um evento isolado.",
      comoFazer: [
        "Identifique o roteiro emocional recorrente antes de agir no impulso (ex.: rejeição → vergonha → fuga).",
        "Coloque o afeto evitado em palavras no Exercício 8 (Mapa de Repetição & Falso Self).",
        "Observe onde a busca por aprovação externa substitui o que você realmente sente."
      ]
    },
    {
      id: "leichsenring-2023",
      type: "article",
      topic: "profundidade",
      title: "The status of psychodynamic psychotherapy as an empirically supported treatment for common mental disorders – an umbrella review based on updated criteria",
      authors: "Leichsenring, F., Abbass, A., Heim, N., Keefe, J. R., Kisely, S., Luyten, P., Rabung, S., & Steinert, C.",
      year: 2023,
      venue: "World Psychiatry, 22(2), 286–304",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10168167/",
      conceito: "Avaliação guarda-chuva moderna das evidências empíricas da psicoterapia psicodinâmica em transtornos depressivos, ansiosos e de personalidade.",
      evidencia: "Umbrella review publicada na World Psychiatry (2023) confirmando eficácia robusta e manutenção dos ganhos em seguimento de longo prazo para depressão e transtornos comuns.",
      oQueFazer: "Integrar ferramentas comportamentais diárias (chão) com elaboração emocional profunda dos conflitos de identidade e vínculo.",
      comoFazer: [
        "Use os protocolos comportamentais para estabilizar sono, medicação e estudo.",
        "Reserve um espaço semanal estruturado para elaborar afetos, culpa e padrões relacionais sem atuação impulsiva.",
        "Discuta com seu médico se psicoterapia psicodinâmica/focal faz sentido junto ao acompanhamento psiquiátrico."
      ]
    },
    {
      id: "vos-2015",
      type: "article",
      topic: "profundidade",
      title: "Existential therapies: A meta-analysis of their effects on psychological outcomes",
      authors: "Vos, J., Craig, M., & Cooper, M.",
      year: 2015,
      venue: "Journal of Consulting and Clinical Psychology, 83(1), 115–128",
      url: "https://pubmed.ncbi.nlm.nih.gov/25045907/",
      conceito: "Terapias existenciais e centradas no sentido trabalham explicitamente vazio existencial, responsabilidade pelas escolhas, isolamento e direção de vida.",
      evidencia: "Meta-análise de 21 ensaios clínicos randomizados mostrando efeitos positivos significativos no aumento de sentido de vida (d = 0,65) e redução de psicopatologia e sofrimento.",
      oQueFazer: "Substituir a anestesia do vazio (estímulos rápidos) por 1 compromisso concreto de sentido (obra, vínculo genuíno ou postura) por semana.",
      comoFazer: [
        "Diferencie 'tédio/vazio existencial' de 'preguiça' — o vazio pede direção, não autoflagelo.",
        "Escolha 1 projeto pequeno com autoria própria nesta semana (Exercício 10).",
        "Assuma 1 responsabilidade concreta sem terceirizar a culpa para o passado."
      ]
    },
    {
      id: "elliott-2021",
      type: "article",
      topic: "profundidade",
      title: "Research on humanistic-experiential psychotherapies: Updated review",
      authors: "Elliott, R., Watson, J., Timulak, L., & Sharbanee, J.",
      year: 2021,
      venue: "Bergin and Garfield's Handbook of Psychotherapy and Behavior Change (7ª ed., Wiley)",
      url: "https://www.wiley.com/en-ca/Bergin+and+Garfield%27s+Handbook+of+Psychotherapy+and+Behavior+Change%2C+7th+Edition-p-9781119536567",
      conceito: "Psicoterapias humanistas-experienciais (centradas na pessoa e focadas na emoção): promovem congruência entre Self Real e Self Ideal e reduzem vergonha internalizada.",
      evidencia: "Síntese meta-analítica abrangente de décadas de ensaios clínicos demonstrando grandes ganhos pré-pós e equivalência clínica em depressão, dificuldade relacional e autocrítica severa.",
      oQueFazer: "Trocar o julgamento condenatório ('sou um coitado/medíocre') por observação honesta do ponto real atual (congruência).",
      comoFazer: [
        "Identifique qual 'condição de valor' externa está gerando vergonha (Exercício 9).",
        "Descreva sua realidade atual sem adjetivos humilhantes — apenas fatos e necessidades.",
        "Tome 1 decisão diária baseada no seu valor real, não na necessidade de impressionar."
      ]
    }
  ];

  const BOOKS = [
    {
      id: "book-barkley",
      type: "book",
      topic: "tdah",
      title: "Taking Charge of Adult ADHD (2ª ed.)",
      authors: "Russell A. Barkley, PhD",
      year: 2022,
      venue: "Guilford Press (Psicologia Clínica / Neuropsicologia)",
      url: "https://www.guilford.com/books/Taking-Charge-of-Adult-ADHD/Russell-Barkley/9781462546855",
      conceito: "TDAH como transtorno de autorregulação e funções executivas (não falta de inteligência): o foco é engenheirar o ambiente no ponto de desempenho.",
      evidencia: "Síntese de mais de 40 anos de pesquisa neuropsicológica sobre TDAH, inibição comportamental e manejo de tempo.",
      oQueFazer: "Tornar o tempo visível (timers físicos/na tela) e colocar recompensas e pistas imediatas no local da tarefa.",
      comoFazer: [
        "Use timers visuais de 3 min e 15 min para reduzir cegueira temporal.",
        "Externalize regras e listas perto da mesa de trabalho.",
        "Divida projetos grandes em entregas curtas com feedback rápido."
      ]
    },
    {
      id: "book-martell",
      type: "book",
      topic: "humor",
      title: "Behavioral Activation for Depression: A Clinician's Guide",
      authors: "Christopher R. Martell, Sona Dimidjian & Ruth Herman-Dunn",
      year: 2010,
      venue: "Guilford Press (Manual Clínico)",
      url: "https://www.guilford.com/books/Behavioral-Activation-for-Depression/Martell-Dimidjian-Herman-Dunn/9781462510177",
      conceito: "Manual original da Ativação Comportamental moderna: agir de fora para dentro seguindo um plano, não o estado interno momentâneo.",
      evidencia: "Protocolo diretamente testado nos ensaios clínicos de Dimidjian et al. (2006) e adotado em diretrizes clínicas internacionais.",
      oQueFazer: "Usar monitoramento de atividades e humor para identificar quais rotinas geram estabilidade real.",
      comoFazer: [
        "Acompanhe 6 comportamentos-chave no rastreador diário.",
        "Observe quais atividades reduzem ruminação após 15 minutos.",
        "Priorize continuidade sobre intensidade."
      ]
    },
    {
      id: "book-hayes",
      type: "book",
      topic: "humor",
      title: "Acceptance and Commitment Therapy: The Process and Practice of Mindful Change (2ª ed.)",
      authors: "Steven C. Hayes, Kirk D. Strosahl & Kelly G. Wilson",
      year: 2012,
      venue: "Guilford Press (Ciência Comportamental Contextual)",
      url: "https://www.guilford.com/books/Acceptance-and-Commitment-Therapy/Hayes-Strosahl-Wilson/9781462528943",
      conceito: "Hexaflex da ACT: aceitação de desconforto inevitável, desfusão cognitiva, contato com o presente e ações guiadas por valores.",
      evidencia: "Base teórica e clínica respaldada por mais de 1.000 ensaios clínicos randomizados em saúde mental.",
      oQueFazer: "Parar de lutar para 'eliminar' tristeza ou culpa antes de agir; carregar o desconforto enquanto executa o passo útil.",
      comoFazer: [
        "Diferencie dor limpa (término, frustração) de sofrimento sujo (autodepreciação constante).",
        "Defina 2 valores práticos (ex.: responsabilidade, autonomia) e 1 ação diária ligada a eles.",
        "Pratique desfusão quando surgirem rótulos globais sobre si mesmo."
      ]
    },
    {
      id: "book-make-it-stick",
      type: "book",
      topic: "estudo",
      title: "Make It Stick: The Science of Successful Learning",
      authors: "Peter C. Brown, Henry L. Roediger III & Mark A. McDaniel",
      year: 2014,
      venue: "Harvard University Press (Psicologia Cognitiva)",
      url: "https://www.hup.harvard.edu/books/9780674729018",
      conceito: "Dificuldade desejável: aprender de verdade parece mais difícil na hora do que reler, porque exige recuperação ativa, espaçamento e intercalação.",
      evidencia: "Escrito pelos próprios psicólogos cognitivos autores dos estudos clássicos sobre Testing Effect.",
      oQueFazer: "Trocar sensação de fluência (ler e achar que entendeu) por testes curtos de explicação sem consulta.",
      comoFazer: [
        "Ao fim de cada bloco de 15 min, escreva 3 tópicos de cabeça.",
        "Intercale revisão de conceitos antigos com material novo.",
        "Trate o erro na tentativa inicial como sinal de aprendizado, não de incapacidade."
      ]
    },
    {
      id: "book-beck",
      type: "book",
      topic: "humor",
      title: "Cognitive Behavior Therapy: Basics and Beyond (3ª ed.)",
      authors: "Judith S. Beck, PhD",
      year: 2021,
      venue: "Guilford Press (Manual de Referência em TCC)",
      url: "https://www.guilford.com/books/Cognitive-Behavior-Therapy/Judith-Beck/9781462544196",
      conceito: "Modelo cognitivo: situações ativam pensamentos automáticos distorcidos (ex.: tudo-ou-nada, rotulação global) que amplificam emoções e esquiva.",
      evidencia: "Manual padrão internacional de formação em Terapia Cognitivo-Comportamental baseada em evidências.",
      oQueFazer: "Testar pensamentos absolutos ('sou medíocre em tudo') como hipóteses verificáveis, não sentenças definitivas.",
      comoFazer: [
        "Escreva o pensamento automático exato no momento da crise.",
        "Liste 2 evidências contrárias concretas (ex.: tarefas que concluiu recentemente, problemas que resolveu no trabalho ou estudo).",
        "Formule uma avaliação realista e neutra (sem positividade artificial)."
      ]
    },
    {
      id: "book-safren",
      type: "book",
      topic: "tdah",
      title: "Mastering Your Adult ADHD: A Cognitive-Behavioral Treatment Program (2ª ed.)",
      authors: "Steven A. Safren, Susan E. Sprich, Carol A. Perlman & Michael W. Otto",
      year: 2017,
      venue: "Oxford University Press (Treatments That Work)",
      url: "https://academic.oup.com/book/1231",
      conceito: "Programa passo a passo de TCC para TDAH adulto: organização, redução de distratibilidade, pensamento adaptativo e manejo de procrastinação.",
      evidencia: "Protocolo validado no ensaio clínico randomizado publicado no JAMA (Safren et al., 2010).",
      oQueFazer: "Aplicar o bloco de 'adiamento de distração': anotar o impulso num papel e voltar à tarefa até o timer tocar.",
      comoFazer: [
        "Mantenha um bloco de papel ao lado para despejar pensamentos intrusivos.",
        "Use a técnica de dividir tarefas em passos de 5 a 15 minutos.",
        "Faça a revisão semanal todo domingo para calibrar a semana seguinte."
      ]
    },
    {
      id: "book-marlatt",
      type: "book",
      topic: "impulso",
      title: "Relapse Prevention: Maintenance Strategies in the Treatment of Addictive Behaviors (2ª ed.)",
      authors: "G. Alan Marlatt & Dennis M. Donovan",
      year: 2005,
      venue: "Guilford Press (Psicologia Clínica / Dependências)",
      url: "https://www.guilford.com/books/Relapse-Prevention/Marlatt-Donovan/9781593856298",
      conceito: "Urge Surfing e Efeito da Violação da Abstinência (AVE): um deslize só vira recaída crônica quando seguido de culpa extrema e pensamento 'já perdi tudo'.",
      evidencia: "Modelo de prevenção de recaídas mais estudado na psicologia clínica de comportamentos aditivos e impulsivos.",
      oQueFazer: "Tratar qualquer fissura como uma onda temporária (pico e queda em minutos) e qualquer deslize como dado de ajuste ambiental.",
      comoFazer: [
        "Use o timer de Urge Surfing (3–10 min) para observar a curva da fissura sem agir.",
        "Se ocorrer um deslize, analise o gatilho em 2 linhas em vez de se punir.",
        "Retome o protocolo na refeição ou manhã seguinte sem esperar 'segunda-feira'."
      ]
    },
    {
      id: "book-baddeley",
      type: "book",
      topic: "estudo",
      title: "Working Memory, Thought, and Action",
      authors: "Alan Baddeley, PhD",
      year: 2007,
      venue: "Oxford University Press (Psicologia Cognitiva)",
      url: "https://academic.oup.com/book/12299",
      conceito: "Modelo multicomponente da memória de trabalho (executivo central, alça fonológica e esboço visuoespacial): explica como estresse e ruído sequestram a compreensão leitora.",
      evidencia: "Obra central de um dos pesquisadores mais citados mundialmente em memória humana.",
      oQueFazer: "Usar leitura em voz alta ou marcação visual para engajar a alça fonológica e reduzir o devaneio durante a leitura.",
      comoFazer: [
        "Leia trechos difíceis em voz baixa ou média para manter a alça fonológica ocupada.",
        "Desenhe setas ou diagramas simples (esboço visuoespacial) para relações complexas.",
        "Estude em blocos curtos antes que a fadiga esgote o executivo central."
      ]
    },
    {
      id: "book-hope-social",
      type: "book",
      topic: "social",
      title: "Managing Social Anxiety: A Cognitive-Behavioral Therapy Approach (3ª ed.)",
      authors: "Debra A. Hope, Richard G. Heimberg & Cynthia L. Turk",
      year: 2019,
      venue: "Oxford University Press (Treatments That Work)",
      url: "https://academic.oup.com/book/28516",
      conceito: "Protocolo de exposição social graduada e experimentos comportamentais para reduzir ansiedade de desempenho e evitação comunicativa.",
      evidencia: "Um dos protocolos de TCC para ansiedade social mais validados em ensaios clínicos controlados.",
      oQueFazer: "Montar uma hierarquia de situações sociais e de fala em ordem crescente de dificuldade, praticando sem ensaio obsessivo.",
      comoFazer: [
        "Pratique dicção em voz alta 10 min/dia para ganhar fluência motora.",
        "Grave 2 minutos por semana explicando um conceito técnico e ouça de forma objetiva.",
        "Faça 1 micro-interação social planejada por semana (ex.: pergunta breve ou opinião curta)."
      ]
    },
    {
      id: "book-freud-1914",
      type: "book",
      topic: "profundidade",
      title: "Recordar, Repetir e Elaborar (1914) / Além do Princípio do Prazer (1920)",
      authors: "Sigmund Freud",
      year: 1914,
      venue: "Obras Completas (Companhia das Letras / Standard Edition)",
      url: "https://www.companhiadasletras.com.br/livro/9788535917468/historia-de-uma-neurose-infantil-e-outros-textos",
      conceito: "Compulsão à repetição e acting-out: o que não é simbolizado em palavras tende a ser reencenado em atos repetitivos (nos vínculos e nas fugas).",
      evidencia: "Texto técnico fundador da clínica psicanalítica sobre como transformar atuação impulsiva em elaboração consciente.",
      oQueFazer: "Interromper a repetição automática perguntando: 'Que cena antiga ou afeto estou reencenando agora?'",
      comoFazer: [
        "Anote episódios em que o mesmo desfecho (culpa, briga, fuga) se repetiu.",
        "Antes do ato impulsivo, escreva 2 frases sobre o sentimento real por baixo da urgência.",
        "Use o Exercício 8 para transformar atuação em linguagem."
      ]
    },
    {
      id: "book-winnicott-1965",
      type: "book",
      topic: "profundidade",
      title: "O Ambiente e os Processos de Maturação (The Maturational Processes and the Facilitating Environment)",
      authors: "Donald W. Winnicott",
      year: 1965,
      venue: "Artmed / Routledge (Psicanálise Clínica)",
      url: "https://www.routledge.com/The-Maturational-Processes-and-the-Facilitating-Environment-Studies-in-the/Winnicott/p/book/9780946439843",
      conceito: "Self Verdadeiro vs. Falso Self: quando nos moldamos para agradar e obter aprovação externa, o Falso Self protege, mas gera exaustão e sensação de farsa.",
      evidencia: "Referência clássica da psicanálise das relações objetais aplicada à clínica de identidade, vergonha e autenticidade.",
      oQueFazer: "Reconhecer em quais situações você veste uma máscara para conseguir validação (especialmente afetiva/feminina) e praticar gestos espontâneos reais.",
      comoFazer: [
        "Observe quando você diz 'sim' ou se molda apenas para evitar rejeição.",
        "Diferencie desejo genuíno de busca por aplauso.",
        "Construa espaços onde você pode existir sem performance."
      ]
    },
    {
      id: "book-bowlby-1988",
      type: "book",
      topic: "profundidade",
      title: "Uma Base Segura (A Secure Base: Clinical Applications of Attachment Theory)",
      authors: "John Bowlby",
      year: 1988,
      venue: "Artmed / Routledge (Teoria do Apego)",
      url: "https://www.routledge.com/A-Secure-Base-Clinical-Applications-of-Attachment-Theory/Bowlby/p/book/9780415355278",
      conceito: "Teoria do Apego: modelos internos de vínculo explicam como medo de abandono, necessidade de validação e reações defensivas operam nos relacionamentos.",
      evidencia: "Base empírica de décadas em psicologia do desenvolvimento e clínica relacional sobre regulação afetiva e vínculos seguros.",
      oQueFazer: "Compreender seu estilo de apego e os gatilhos de abandono/rejeição para construir vínculos responsáveis sem depender de validação constante.",
      comoFazer: [
        "Identifique o medo central ativado em conflitos afetivos (rejeição, inadequação, controle).",
        "Pratique regulação emocional antes de responder no calor do conflito.",
        "Construa uma base segura interna e uma rede real (não apenas um relacionamento)."
      ]
    },
    {
      id: "book-rogers-1961",
      type: "book",
      topic: "profundidade",
      title: "Tornar-se Pessoa (On Becoming a Person)",
      authors: "Carl R. Rogers, PhD",
      year: 1961,
      venue: "WMF Martins Fontes / Houghton Mifflin (Psicologia Humanista)",
      url: "https://www.harpercollins.com/products/on-becoming-a-person-carl-r-rogers",
      conceito: "Incongruência (abismo entre Self Real e Self Ideal), condições de valor e congruência: 'O curioso paradoxo é que quando me aceito exatamente como sou, então posso mudar'.",
      evidencia: "Obra fundadora da abordagem centrada na pessoa, apoiada por extensa pesquisa em processo psicoterapêutico.",
      oQueFazer: "Desmontar exigências impossíveis de perfeição (perfeição absoluta, 'gênio', aprovação total) e partir honestamente do seu Self Real de hoje.",
      comoFazer: [
        "Escreva sem filtro a diferença entre quem você acha que 'deveria' ser e quem você é hoje (Exercício 9).",
        "Abandone rótulos globais humilhantes ('coitado', 'peso vivo') em favor de descrições verdadeiras.",
        "Faça 1 escolha congruente hoje que respeite seus limites e valores reais."
      ]
    },
    {
      id: "book-yalom-1980",
      type: "book",
      topic: "profundidade",
      title: "Psicoterapia Existencial (Existential Psychotherapy)",
      authors: "Irvin D. Yalom, MD",
      year: 1980,
      venue: "Basic Books (Psiquiatria & Psicoterapia Existencial)",
      url: "https://www.basicbooks.com/titles/irvin-d-yalom/existential-psychotherapy/9780465021475/",
      conceito: "Os 4 dados últimos da existência: Liberdade & Responsabilidade (autoria da própria vida), Isolamento Existencial, Sentido e Finitude do tempo.",
      evidencia: "Tratado clínico de referência mundial na psiquiatria existencial (Stanford), integrando filosofia existencial e prática clínica rigorosa.",
      oQueFazer: "Assumir autoria ativa das escolhas presentes e usar a consciência do tempo limitado de forma construtiva para viver projetos reais.",
      comoFazer: [
        "Troque 'não consigo' por 'estou escolhendo evitar agora — qual é o custo real disso?'.",
        "Aceite que nenhum vínculo externo preenche sozinho sua identidade.",
        "Direcione sua energia para 1 escolha de autoria real nesta semana (Exercício 10)."
      ]
    },
    {
      id: "book-frankl-1946",
      type: "book",
      topic: "profundidade",
      title: "Em Busca de Sentido (Man's Search for Meaning)",
      authors: "Viktor E. Frankl, MD, PhD",
      year: 1946,
      venue: "Vozes / Beacon Press (Logoterapia & Análise Existencial)",
      url: "https://www.beacon.org/Mans-Search-for-Meaning-P1379.aspx",
      conceito: "Vazio existencial, vontade de sentido e derreflexão (sair da hiper-observação autocrítica voltando-se para uma obra, um vínculo genuíno ou uma postura ética).",
      evidencia: "Obra fundadora da Logoterapia, cujos princípios de terapias centradas no sentido são corroborados por meta-análises modernas (Vos et al., 2015).",
      oQueFazer: "Praticar derreflexão: sair do loop obsessivo sobre 'o que há de errado comigo' engajando-se em uma contribuição concreta fora do próprio umbigo.",
      comoFazer: [
        "Quando o vazio apertar à noite, nomeie: 'isto é vazio existencial pedindo sentido, não mais estímulo'.",
        "Defina 1 micro-obra concreta (estudo, código, ajuda real a alguém) para os próximos 7 dias.",
        "Avalie seu progresso pela postura que você escolhe manter, não só pelo resultado imediato."
      ]
    },
    {
      id: "book-kierkegaard-1844",
      type: "book",
      topic: "profundidade",
      epistemicTag: "Fundamento Filosófico / Teórico",
      title: "O Conceito de Angústia (Begrebet Angest / The Concept of Anxiety)",
      authors: "Søren Kierkegaard",
      year: 1844,
      venue: "Vozes / Princeton University Press (Filosofia Existencial)",
      url: "https://plato.stanford.edu/entries/kierkegaard/",
      conceito: "Angústia como 'vertigem da liberdade': diferente do medo (que aponta para um objeto definido), a angústia nasce diante da possibilidade aberta de escolher — e é por isso que a mente tenta fugir para distrações automáticas.",
      evidencia: "Nota epistêmica: obra de relevância filosófica e intelectual clássica; não constitui, por si mesma, evidência científica de eficácia terapêutica. Aprofunda a compreensão existencial da escolha, enquanto as intervenções clínicas seguem estudos empíricos.",
      oQueFazer: "Parar de tratar a angústia diante de uma decisão difícil como defeito ou sinal de fuga, reconhecendo-a como o preço natural de ter liberdade de escolha.",
      comoFazer: [
        "Quando travar diante de uma tarefa ou decisão, pergunte: 'Isto é medo de um perigo real ou angústia de escolher um caminho?'",
        "Nomeie em voz baixa: 'Estou diante de uma possibilidade aberta; não preciso anestesiar isso agora.'",
        "Escolha 1 passo pequeno e concreto de 10 minutos para sair da paralisia e sustentar a decisão."
      ]
    },
    {
      id: "book-fromm-1941",
      type: "book",
      topic: "profundidade",
      epistemicTag: "Fundamento Filosófico / Teórico",
      title: "O Medo à Liberdade (Escape from Freedom)",
      authors: "Erich Fromm",
      year: 1941,
      venue: "LTC / Farrar & Rinehart (Psicanálise Social & Humanismo)",
      url: "https://en.wikipedia.org/wiki/Fear_of_Freedom",
      conceito: "Mecanismos de fuga da liberdade (conformismo autômato, submissão à aprovação externa e destrutividade) vs. liberdade positiva: realizar-se pelo trabalho criativo, pensamento próprio e vínculo sem simbiose.",
      evidencia: "Nota epistêmica: obra de relevância filosófica, sociológica e intelectual; não constitui, por si mesma, evidência científica de eficácia terapêutica. Ilumina os padrões de dependência de aprovação, complementando protocolos clínicos baseados em evidências.",
      oQueFazer: "Trocar a fuga para o piloto automático ou para a validação externa pela liberdade positiva: criar algo com as próprias mãos e se relacionar sem precisar ser 'salvo'.",
      comoFazer: [
        "Mapeie 1 situação do dia em que você entrou em 'conformismo autômato' (delegar tudo à IA, rolar telas ou agradar para ser aceito).",
        "Diferencie 'liberdade de' (não ter ninguém cobrando) de 'liberdade para' (escolher construir uma habilidade real).",
        "Pratique 1 bloco diário de criação espontânea sem buscar aplauso imediato."
      ]
    },
    {
      id: "book-may-1953",
      type: "book",
      topic: "profundidade",
      epistemicTag: "Fundamento Filosófico / Teórico",
      title: "O Homem à Procura de Si Mesmo (Man's Search for Himself)",
      authors: "Rollo May",
      year: 1953,
      venue: "Vozes / W. W. Norton (Psicologia Existencial)",
      url: "https://openlibrary.org/books/OL19677938M/Man%27s_search_for_himself",
      conceito: "Vazio interior, solidão e perda do centro próprio: quando uma pessoa perde a referência interna, passa a depender do olhar alheio para se sentir real. A saída envolve coragem de existir e escolher apesar da ansiedade construtiva.",
      evidencia: "Nota epistêmica: obra de relevância filosófica e intelectual na psicologia existencial; não constitui, por si mesma, evidência científica de eficácia terapêutica. Serve para aprofundar autoconhecimento e autoria, ao lado das intervenções clínicas validadas.",
      oQueFazer: "Reconstruir um centro próprio (valores, rotina e limites internos) para não oscilar completamente conforme a rejeição ou aprovação de outras pessoas.",
      comoFazer: [
        "Quando sentir vazio ou carência intensa, resista por 10 minutos a buscar validação externa imediata.",
        "Escreva 3 linhas respondendo: 'O que eu mesmo valorizo e respeito nesta situação, independentemente de plateia?'",
        "Trate a ansiedade de se posicionar como ansiedade construtiva — sinal de que você está saindo da passividade."
      ]
    },
    {
      id: "book-maslow-1962",
      type: "book",
      topic: "profundidade",
      epistemicTag: "Fundamento Filosófico / Teórico",
      title: "Introdução à Psicologia do Ser (Toward a Psychology of Being)",
      authors: "Abraham H. Maslow",
      year: 1962,
      venue: "Eldorado / Van Nostrand (Psicologia Humanista)",
      url: "https://openlibrary.org/books/OL21135636M/Toward_a_psychology_of_being",
      conceito: "Motivação de Deficiência (D-motivation: agir para tapar buracos de carência e medo) vs. Motivação de Ser/Crescimento (B-motivation: aprender e criar por interesse genuíno), autoatualização e Complexo de Jonas (evitar a própria capacidade por medo do peso de crescer).",
      evidencia: "Nota epistêmica: obra de relevância filosófica e teórica fundadora da psicologia humanista; não constitui, por si mesma, evidência científica de eficácia terapêutica. Oferece lentes úteis para diferenciar carência de crescimento, complementando métodos empíricos.",
      oQueFazer: "Reconhecer quando você sabota um projeto por Complexo de Jonas (medo de tentar de verdade e assumir responsabilidade pelo próprio potencial) e cultivar pequenas ações de Motivação B.",
      comoFazer: [
        "Antes de uma ação (estudar, falar com alguém, programar), classifique: 'Isto é Motivação D (tapar buraco/aprovação) ou Motivação B (construção genuína)?'",
        "Identifique 1 área onde você se chama de 'medíocre' para evitar o esforço real de se desenvolver (Complexo de Jonas).",
        "Reserve 20 minutos por semana para aprender ou construir algo pelo puro valor de entender, sem comparar com ninguém."
      ]
    }
  ];

  const DOMAINS = [
    {
      id: "estabilidade",
      title: "1. Estabilidade Psiquiátrica & Sono",
      badge: "Infraestrutura",
      horizons: {
        1: {
          inertia: [
            "Interrupções recorrentes dos medicamentos prescritos por custo geram rebote de humor e irritabilidade.",
            "Sono irregular (< 6h) agrava fadiga, travamento mental e ideação em dias críticos."
          ],
          build: [
            "Fluxo regular no SUS/Farmácia Estadual + reserva de 14 dias elimina falhas de medicação.",
            "Horário de acordar estável e ≥ 7h de sono reduzem oscilações bruscas."
          ]
        },
        3: {
          inertia: [
            "Ciclos repetidos de descompensação tornam qualquer plano profissional ou afetivo instável.",
            "Desgaste acumulado eleva risco de afastamento e isolamento prolongado."
          ],
          build: [
            "Estabilidade clínica previsível permite ajuste fino psiquiátrico baseado em métricas quinzenais.",
            "Base fisiológica sustentada dá chão para decisões de longo prazo."
          ]
        },
        5: {
          inertia: [
            "Cronificação de episódios depressivos e dependência crescente de suporte emergencial.",
            "Sensação cristalizada de incapacidade por tentar construir sem base neuroquímica."
          ],
          build: [
            "Autogestão madura da saúde mental com prevenção precoce de recaídas (Plano Stanley-Brown).",
            "Energia cognitiva preservada para carreira, estudos e relacionamentos estáveis."
          ]
        }
      }
    },
    {
      id: "cognicao",
      title: "2. Cognição, Leitura & Uso de IA",
      badge: "Habilidade",
      horizons: {
        1: {
          inertia: [
            "Delegação total à IA atrofia raciocínio próprio e aprofunda insegurança técnica.",
            "Travamento em parágrafos continua levando à desistência imediata e fuga para jogos."
          ],
          build: [
            "Regra 70/30 + Recuperação Ativa restauram confiança em resolver problemas sem muleta.",
            "Timer anti-travamento (3 min / 15 min) transforma leitura em hábito diário curto e sustentável."
          ]
        },
        3: {
          inertia: [
            "Dependência passiva de ferramentas torna o perfil facilmente substituível no mercado.",
            "Dificuldade persistente de sustentar entrevistas técnicas ou explicações ao vivo."
          ],
          build: [
            "Domínio sólido de fundamentos técnicos (sistemas, código, IA) explicado com clareza própria.",
            "Acúmulo de ~15–20 livros técnicos/científicos lidos com notas de evocação ativa."
          ]
        },
        5: {
          inertia: [
            "Defasagem real de competência técnica acompanhada de ansiedade de avaliação constante.",
            "Estagnação em funções operacionais com baixa autonomia."
          ],
          build: [
            "Autonomia intelectual comprovada: IA como acelerador auditado por julgamento técnico forte.",
            "Capacidade de aprender domínios novos de forma metódica e previsível."
          ]
        }
      }
    },
    {
      id: "impulso",
      title: "3. Controle Sexual, Jogos & Relacionamentos",
      badge: "Regulação",
      horizons: {
        1: {
          inertia: [
            "Uso de sexo/pornografia e aprovação feminina como anestesia repete culpa e machuca parceiras.",
            "Jogos como fuga consomem noites e alimentam autodepreciação na manhã seguinte."
          ],
          build: [
            "Urge Surfing e barreiras ambientais reduzem episódios impulsivos e devolvem agência.",
            "Responsabilidade objetiva pós-término: foco em reparo de conduta sem buscar validação imediata."
          ]
        },
        3: {
          inertia: [
            "Padrão relacional repetitivo (busca de validação → negligência/erro → culpa → término).",
            "Isolamento afetivo ou vínculos marcados por desconfiança e instabilidade."
          ],
          build: [
            "Relacionamento consigo mesmo menos reativo; lazer (jogos) volta a ser escolha limitada, não fuga.",
            "Capacidade real de construir vínculo afetivo baseado em respeito e previsibilidade."
          ]
        },
        5: {
          inertia: [
            "Histórico acumulado de rupturas e arrependimento reforçando crença de inadequação.",
            "Perda de anos produtivos em ciclos curtos de dopamina barata."
          ],
          build: [
            "Controle de impulsos automatizado e postura ética consistente nos vínculos pessoais.",
            "Respeito próprio construído por coerência entre valores e ações diárias."
          ]
        }
      }
    },
    {
      id: "comunicacao",
      title: "4. Dicção, Fala & Vida Social",
      badge: "Exposição",
      horizons: {
        1: {
          inertia: [
            "Evitação de fala em público mantém ansiedade social alta e dicção travada.",
            "Timidez vira desculpa fixa para não apresentar projetos nem fazer entrevistas."
          ],
          build: [
            "10 min/dia de leitura em voz alta + gravação semanal de 2 min melhoram clareza e ritmo.",
            "Subida nos 5 degraus de exposição reduz ansiedade por habituação real."
          ]
        },
        3: {
          inertia: [
            "Oportunidades de trabalho remoto e liderança técnica perdidas na etapa de entrevista.",
            "Círculo social cada vez mais estreito e dependência emocional de poucas pessoas."
          ],
          build: [
            "Comunicação técnica clara em reuniões, apresentações e entrevistas em português/inglês.",
            "Rede social mais saudável construída por interações consistentes e sem máscara."
          ]
        },
        5: {
          inertia: [
            "Isolamento consolidado e subaproveitamento profissional crônico.",
            "Desconforto social intenso mesmo em interações cotidianas simples."
          ],
          build: [
            "Fluência comunicativa confiável para negociar, ensinar e colaborar globalmente.",
            "Presença social tranquila, sem necessidade de provar valor o tempo todo."
          ]
        }
      }
    },
    {
      id: "carreira",
      title: "5. Carreira, Inglês & Renda",
      badge: "Autonomia",
      horizons: {
        1: {
          inertia: [
            "Renda apertada continua comprometendo até a compra dos medicamentos prescritos.",
            "Projetos iniciados e abandonados na primeira semana sem portfólio verificável."
          ],
          build: [
            "Rotina de 15–30 min/dia gera entregas reais de portfólio e evolução mensurável em inglês.",
            "Menor estresse financeiro ao resolver medicação pelo SUS e focar em skills vendáveis."
          ]
        },
        3: {
          inertia: [
            "Manutenção da mesma faixa salarial e frustração crescente ao comparar-se com colegas.",
            "Falta de histórico consistente para disputar vagas remotas internacionais."
          ],
          build: [
            "Portfólio técnico demonstrável + preparo sistemático para entrevistas remotas.",
            "Acesso concreto a oportunidades melhor remuneradas e projetos internacionais."
          ]
        },
        5: {
          inertia: [
            "Vulnerabilidade financeira persistente e sensação de tempo perdido aos 30 anos.",
            "Dependência de soluções improvisadas sem reserva."
          ],
          build: [
            "Autonomia financeira, reserva estável e carreira construída sobre competência verificável.",
            "Liberdade de escolha profissional baseada em histórico real de execução."
          ]
        }
      }
    },
    {
      id: "corpo",
      title: "6. Corpo, Força & Energia Física",
      badge: "Fisiologia",
      horizons: {
        1: {
          inertia: [
            "Sedentarismo piora sono, disposição cognitiva e sintomas depressivos.",
            "Insatisfação corporal alimenta vergonha social e baixa autoeficácia."
          ],
          build: [
            "Caminhada mínima + 3x/semana de treino de força produzem ganho visível de energia e postura.",
            "Efeito antidepressivo direto do exercício (Noetel et al., BMJ 2024)."
          ]
        },
        3: {
          inertia: [
            "Ganho de peso/perda muscular, dores posturais e cansaço crônico no fim do dia.",
            "Menor resiliência ao estresse psicológico."
          ],
          build: [
            "Composição corporal significativamente mais forte e condicionamento cardiovascular estável.",
            "Treino consolidado como regulador natural de estresse e sono."
          ]
        },
        5: {
          inertia: [
            "Risco metabólico precoce e fadiga basal que dificulta qualquer retomada.",
            "Desconexão persistente do próprio corpo."
          ],
          build: [
            "Saúde física sólida entrando nos 30 anos, sustentando foco, humor e autonomia.",
            "Hábito físico automatizado sem depender de empolgação."
          ]
        }
      }
    }
  ];

  const PHASES = {
    1: {
      title: "Fase 1 (Dias 1–30): Estabilização Fisiológica & Quebra do Ciclo Tudo-ou-Nada",
      goal: "Objetivo único desta fase: zerar falhas de medicação, estabilizar sono, medir linha de base (4 testes) e instalar o Protocolo Mínimo sem tentar resolver tudo de uma vez.",
      criteria: "Critério de passagem para Fase 2: ≥ 85% de adesão à medicação, 4 testes preenchidos e média ≥ 4 dias/semana no Protocolo Mínimo.",
      steps: [
        {
          area: "Medicação & SUS",
          minimo: "Tomar a medicação prescrita no horário com alarme fixo.",
          alvo: "Levar lista ao psiquiatra + consultar REMUME na UBS e critérios da Farmácia Estadual para reserva de 14 dias.",
          mecanismo: "Sem estabilidade neuroquímica, intervenções cognitivas perdem tração."
        },
        {
          area: "Sono & Telas",
          minimo: "Acordar no horário-âncora (± 45 min) e deixar celular carregando fora da cama.",
          alvo: "Desligar telas 45 min antes de deitar e dormir ≥ 7h (Watson et al., 2015).",
          mecanismo: "Restaura função pré-frontal, memória de trabalho e controle inibitório."
        },
        {
          area: "Leitura & Anti-Travamento",
          minimo: "Ler 1 página ou 5 min com timer; se travar 3 min, marcar '?' e avançar.",
          alvo: "1 bloco de 15 min de leitura + escrever 2 frases de evocação sem olhar (Roediger & Karpicke, 2006).",
          mecanismo: "Reduz sobrecarga na memória de trabalho (Sweller, 1988) e quebra o abandono."
        },
        {
          area: "Regulação de Impulso",
          minimo: "Ao surgir fissura ou vontade de fugir para jogos, acionar timer de 3 min (Urge Surfing).",
          alvo: "Completar 10 min de Urge Surfing + sair do quarto ou trocar de atividade sem telas.",
          mecanismo: "Desacopla gatilho da resposta automática de reforço negativo (Marlatt, 2005)."
        },
        {
          area: "Dicção (Degrau 1)",
          minimo: "Ler 1 parágrafo em voz alta articulando bem consoantes (2 min).",
          alvo: "10 min de leitura em voz alta + 1 gravação de 2 min na semana para checar ritmo.",
          mecanismo: "Treino motor fonatório e exposição inicial de baixíssimo risco."
        },
        {
          area: "Exercício Base",
          minimo: "10 min de caminhada ao ar livre ou 2 séries leves em casa.",
          alvo: "25–30 min de caminhada rápida ou treino de força básico (3x/semana).",
          mecanismo: "Efeito antidepressivo direto e melhora da arquitetura do sono (BMJ, 2024)."
        }
      ]
    },
    2: {
      title: "Fase 2 (Dias 31–60): Recuperação Ativa, Regra 70/30 de IA & Exposição Social",
      goal: "Com o chão estável, reconstruir autonomia cognitiva (parar de delegar tudo à IA), subir na escada de exposição social e consolidar treino de força.",
      criteria: "Critério de passagem para Fase 3: reteste quinzenal PHQ-9/GAD-7 registrado, ≥ 3 tarefas/semana na Regra 70/30 e Degrau 3 de exposição concluído.",
      steps: [
        {
          area: "Uso Ativo de IA (70/30)",
          minimo: "Antes de abrir a IA, escrever 3 linhas de hipótese ou esboço próprio.",
          alvo: "Produzir 70% da solução sozinho e usar a IA apenas para revisão crítica e contraexemplos (Bastani et al., 2025).",
          mecanismo: "Evita cognitive offloading passivo e reconstrói senso real de competência."
        },
        {
          area: "Estudo Espaçado",
          minimo: "1 bloco de 15 min + responder 2 perguntas criadas no dia anterior.",
          alvo: "2 blocos de 15–20 min com prática espaçada (revisão em D+1, D+3, D+7; Dunlosky et al., 2013).",
          mecanismo: "Consolidação de longo prazo superior à releitura passiva."
        },
        {
          area: "Dicção & Fala (Degraus 2–3)",
          minimo: "Gravar áudio de 2 min explicando um conceito técnico sem ler script.",
          alvo: "Participar ativamente com 1 fala curta estruturada em reunião ou conversa semanal.",
          mecanismo: "Exposição graduada com redução de comportamentos de segurança (Lancet Psychiatry, 2014)."
        },
        {
          area: "Lazer Estruturado (Jogos)",
          minimo: "Só abrir jogos após cumprir o Protocolo Mínimo do dia, com timer de encerramento.",
          alvo: "Limite fixo de tempo de jogo em dias definidos, nunca como anestesia após frustração.",
          mecanismo: "Retira o jogo da função de esquiva experiencial (Jacobson et al., 2001)."
        },
        {
          area: "Treino de Força",
          minimo: "15 min de mobilidade + 2 exercícios compostos em casa.",
          alvo: "3 sessões/semana de 35–45 min com progressão registrada de repetições/carga.",
          mecanismo: "Autoeficácia mensurável e regulação neuroquímica sustentada."
        },
        {
          area: "Responsabilidade Afetiva",
          minimo: "Não buscar validação feminina impulsiva em apps/mensagens para aliviar carência.",
          alvo: "Revisão semanal objetiva de conduta: agir com transparência e respeito aos limites alheios.",
          mecanismo: "Ação comprometida com valores (ACT, Hayes et al., 2006) no lugar de busca de aprovação."
        }
      ]
    },
    3: {
      title: "Fase 3 (Dias 61–90): Autonomia Técnica, Comunicação Clara & Manutenção",
      goal: "Consolidar a automaticidade dos hábitos (curva de ~66 dias, Lally et al., 2010), concluir 1 entrega técnica autoral e reavaliar os 4 testes no Dia 90.",
      criteria: "Fechamento do ciclo de 90 dias: comparação Dia 1 vs. Dia 90 nos 4 testes, 1 entrega técnica 100% explicável em voz alta e plano de manutenção.",
      steps: [
        {
          area: "Entrega Técnica Autoral",
          minimo: "20 min/dia avançando em 1 projeto próprio (código, sistema ou estudo de caso).",
          alvo: "Finalizar e documentar 1 projeto resolvido com autonomia, explicável linha a linha sem IA.",
          mecanismo: "Evidência concreta contra a crença distorcida de 'não sirvo para nada'."
        },
        {
          area: "Exposição (Degraus 4–5)",
          minimo: "Fazer 1 explicação técnica em voz alta de 3 min (vídeo ou colega).",
          alvo: "Conduzir 1 apresentação curta ou simulação de entrevista técnica de 10 min.",
          mecanismo: "Habituação e desconfirmação prática de previsões catastróficas."
        },
        {
          area: "Leitura Contínua",
          minimo: "15 min/dia de livro técnico ou não-ficção com notas curtas.",
          alvo: "Concluir 1 livro inteiro no trimestre usando síntese ativa por capítulo.",
          mecanismo: "Prova comportamental de que a leitura é treinável quando a carga cognitiva é calibrada."
        },
        {
          area: "Prevenção de Recaídas",
          minimo: "Revisar os planos 'Se → Então' todo domingo (5 min).",
          alvo: "Atualizar Plano de Segurança e mapa de gatilhos para os próximos 90 dias.",
          mecanismo: "Evita o Efeito de Violação da Abstinência (Marlatt, 2005)."
        },
        {
          area: "Saúde & Medicação",
          minimo: "Manter estoque ≥ 14 dias e horário fixo.",
          alvo: "Levar relatório impresso de 90 dias (PHQ-9, GAD-7, ASRS, CSBD) à consulta psiquiátrica.",
          mecanismo: "Decisão médica informada por dados longitudinais reais."
        },
        {
          area: "Exercício Consolidado",
          minimo: "Manter regra de nunca falhar 2 dias seguidos no movimento.",
          alvo: "3–4 treinos/semana com registro de evolução de carga e condicionamento.",
          mecanismo: "Estabilidade física e psicológica de longo prazo."
        }
      ]
    }
  };

  const IF_THEN_PRESETS = {
    travar: {
      trigger: "eu travar no mesmo parágrafo por mais de 3 minutos",
      action: "marco '?' na margem, anoto a dúvida em 1 linha, levanto por 60s e avanço para o próximo trecho."
    },
    fissura: {
      trigger: "surgir fissura sexual ou busca impulsiva de aprovação à noite",
      action: "aciono o timer de Urge Surfing (3 min), deixo o celular na mesa e saio do quarto para beber água fria."
    },
    ia: {
      trigger: "eu tiver vontade de colar uma tarefa inteira na IA sem tentar",
      action: "escrevo minha hipótese ou rascunho em 3 linhas primeiro e peço à IA apenas crítica (Regra 70/30)."
    },
    jogo: {
      trigger: "eu sentir vontade de abrir um jogo logo após frustração ou tédio",
      action: "faço primeiro 5 minutos do Protocolo Mínimo do dia antes de decidir se vou jogar."
    },
    sono: {
      trigger: "o alarme das 22h30 tocar",
      action: "coloco o celular para carregar fora do alcance da cama e abro um livro em papel por 10 minutos."
    }
  };

  const TESTS = {
    phq9: {
      id: "phq9",
      name: "PHQ-9 — Sintomas Depressivos",
      citation: "Kroenke, Spitzer & Williams (2001). Referência: últimas 2 semanas.",
      disclaimer: "Instrumento validado de rastreio e acompanhamento. Não substitui diagnóstico médico.",
      maxScore: 27,
      options: [
        { value: 0, label: "0 · Nenhuma vez" },
        { value: 1, label: "1 · Vários dias" },
        { value: 2, label: "2 · Mais da metade dos dias" },
        { value: 3, label: "3 · Quase todos os dias" }
      ],
      questions: [
        "Pouco interesse ou pouco prazer em fazer as coisas",
        "Se sentir 'para baixo', deprimido(a) ou sem perspectiva",
        "Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume",
        "Se sentir cansado(a) ou com pouca energia",
        "Falta de apetite ou comendo demais",
        "Se sentir mal consigo mesmo(a) — ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo(a)",
        "Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão",
        "Lentidão para se movimentar ou falar, a ponto de outras pessoas perceberem — ou o oposto: estar tão agitado(a) ou irrequieto(a) que você fica andando de um lado para o outro muito mais do que de costume",
        "Pensar em se ferir de alguma maneira ou que seria melhor estar morto(a)"
      ],
      interpret: function (answers) {
        const total = answers.reduce((a, b) => a + (b || 0), 0);
        const item9 = answers[8] || 0;
        let band = "Mínimo (0–4)";
        let color = "emerald";
        let advice = "Sintomas depressivos em faixa mínima no momento. Manter rotina de proteção (medicação, sono e exercício).";
        if (total >= 20) {
          band = "Grave (20–27)";
          color = "rose";
          advice = "Faixa grave. Prioridade máxima: contato próximo com psiquiatra/CAPS, revisão da medicação e ativação do Plano de Segurança.";
        } else if (total >= 15) {
          band = "Moderadamente grave (15–19)";
          color = "rose";
          advice = "Faixa moderadamente grave. Recomenda-se avaliação psiquiátrica prioritária e foco exclusivo no Protocolo Mínimo.";
        } else if (total >= 10) {
          band = "Moderado (10–14)";
          color = "amber";
          advice = "Faixa moderada. Levar ao psiquiatra para acompanhar resposta medicamentosa e manter Ativação Comportamental diária.";
        } else if (total >= 5) {
          band = "Leve (5–9)";
          color = "sky";
          advice = "Faixa leve. Acompanhar a cada 14 dias e sustentar sono, exercício e Protocolo Mínimo.";
        }
        return { total, band, color, advice, item9Alert: item9 >= 1, item9Value: item9 };
      }
    },
    gad7: {
      id: "gad7",
      name: "GAD-7 — Sintomas de Ansiedade",
      citation: "Spitzer, Kroenke, Williams & Löwe (2006). Referência: últimas 2 semanas.",
      disclaimer: "Instrumento validado de rastreio. Não substitui avaliação clínica.",
      maxScore: 21,
      options: [
        { value: 0, label: "0 · Nenhuma vez" },
        { value: 1, label: "1 · Vários dias" },
        { value: 2, label: "2 · Mais da metade dos dias" },
        { value: 3, label: "3 · Quase todos os dias" }
      ],
      questions: [
        "Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)",
        "Não ser capaz de impedir ou de controlar as preocupações",
        "Preocupar-se muito com diversas coisas",
        "Dificuldade para relaxar",
        "Ficar tão agitado(a) que se torna difícil permanecer sentado(a)",
        "Ficar facilmente aborrecido(a) ou irritado(a)",
        "Sentir medo como se algo horrível fosse acontecer"
      ],
      interpret: function (answers) {
        const total = answers.reduce((a, b) => a + (b || 0), 0);
        let band = "Mínimo (0–4)";
        let color = "emerald";
        let advice = "Ansiedade em faixa mínima nas últimas 2 semanas.";
        if (total >= 15) {
          band = "Grave (15–21)";
          color = "rose";
          advice = "Ansiedade intensa. Levar pontuação ao psiquiatra e priorizar respiração 4-6, sono e blocos curtos.";
        } else if (total >= 10) {
          band = "Moderado (10–14)";
          color = "amber";
          advice = "Ponto de corte clínico (≥ 10) para investigação de ansiedade. Discutir na consulta e aplicar exposição graduada.";
        } else if (total >= 5) {
          band = "Leve (5–9)";
          color = "sky";
          advice = "Ansiedade leve. Monitorar a cada 14 dias e usar planos Se → Então para reduzir ruminação.";
        }
        return { total, band, color, advice };
      }
    },
    asrs: {
      id: "asrs",
      name: "ASRS-v1.1 (Parte A) — Triagem de TDAH Adulto (OMS)",
      citation: "Kessler et al. (2005), Organização Mundial da Saúde. Referência: últimos 6 meses.",
      disclaimer: "Corte oficial OMS: Itens 1–3 positivos se ≥ 2; Itens 4–6 positivos se ≥ 3. ≥ 4 itens positivos = triagem positiva (requer avaliação psiquiátrica diferencial, pois depressão e sono ruim também afetam atenção).",
      maxScore: 6,
      options: [
        { value: 0, label: "0 · Nunca" },
        { value: 1, label: "1 · Raramente" },
        { value: 2, label: "2 · Às vezes" },
        { value: 3, label: "3 · Frequentemente" },
        { value: 4, label: "4 · Muito frequentemente" }
      ],
      questions: [
        "Com que frequência você tem dificuldade para terminar os últimos detalhes de um projeto, depois que as partes desafiadoras já foram feitas?",
        "Com que frequência você tem dificuldade para colocar as coisas em ordem quando precisa fazer uma tarefa que exige organização?",
        "Com que frequência você tem problemas para se lembrar de compromissos ou obrigações?",
        "Quando você tem uma tarefa que exige muito raciocínio, com que frequência você evita ou adia começar?",
        "Com que frequência você fica se mexendo ou remexendo com as mãos ou os pés quando precisa ficar sentado(a) por muito tempo?",
        "Com que frequência você se sente excessivamente ativo(a) e compelido(a) a fazer coisas, como se estivesse 'ligado(a) num motor'?"
      ],
      interpret: function (answers) {
        const cutoffs = [2, 2, 2, 3, 3, 3];
        let positives = 0;
        for (let i = 0; i < 6; i++) {
          if ((answers[i] || 0) >= cutoffs[i]) positives++;
        }
        const sumRaw = answers.reduce((a, b) => a + (b || 0), 0);
        const positive = positives >= 4;
        return {
          total: positives,
          rawSum: sumRaw,
          positive,
          band: positive ? "Triagem Positiva (" + positives + "/6 itens no corte)" : "Triagem Negativa (" + positives + "/6 itens no corte)",
          color: positive ? "amber" : "emerald",
          advice: positive
            ? "Sinais altamente consistentes com sintomas de TDAH adulto na triagem da OMS. Levar ao psiquiatra para avaliação clínica diferencial (descartando efeitos de depressão, ansiedade e sono) e aplicar protocolos de memória de trabalho."
            : "Abaixo do corte oficial (4/6) da OMS. Ainda assim, dificuldades pontuais de atenção podem estar ligadas a humor, sono ou carga cognitiva — vale discutir com o médico."
        };
      }
    },
    csbd: {
      id: "csbd",
      name: "Controle Sexual & Busca de Aprovação (Rastreio Exploratório)",
      citation: "Inspirado nas dimensões da CID-11 / CSBD-19 (Kraus et al., 2018; Bőthe et al., 2022) + subescala separada de aprovação externa.",
      disclaimer: "Rastreio exploratório de acompanhamento pessoal (Dia 1 vs. Dia 90). Não substitui a escala completa CSBD-19 nem diagnóstico clínico.",
      maxScore: 40,
      options: [
        { value: 0, label: "0 · Nunca" },
        { value: 1, label: "1 · Raramente" },
        { value: 2, label: "2 · Às vezes" },
        { value: 3, label: "3 · Frequentemente" },
        { value: 4, label: "4 · Quase sempre" }
      ],
      questions: [
        "[Controle] Tive dificuldade para interromper ou limitar comportamentos sexuais/pornografia mesmo decidindo parar",
        "[Saliência] Pensamentos ou buscas sexuais ocuparam tempo e foco que eu precisava para trabalho, estudo ou sono",
        "[Regulação] Recorri a sexo, pornografia ou flerte compulsivo para aliviar tristeza, tédio, ansiedade ou frustração",
        "[Recaída] Tentei reduzir ou controlar esse comportamento e voltei ao mesmo padrão pouco depois",
        "[Prejuízo] O comportamento sexual causou prejuízo real a relacionamentos, rotina ou respeito próprio",
        "[Persistência] Continuei repetindo o comportamento mesmo quando já não gerava satisfação genuína",
        "[Impulso] Agi por impulso sexual antes de avaliar as consequências para mim ou para outra pessoa",
        "[Ocultação] Escondi, menti ou quebrei acordos relacionados a esse comportamento",
        "[Aprovação 1] Busquei atenção ou validação feminina para me sentir momentaneamente menos inadequado",
        "[Aprovação 2] Meu humor ou senso de valor oscilou fortemente conforme recebia ou não aprovação afetiva/sexual"
      ],
      interpret: function (answers) {
        let compulsao = 0;
        for (let i = 0; i < 8; i++) compulsao += (answers[i] || 0);
        const aprovacao = (answers[8] || 0) + (answers[9] || 0);
        const total = compulsao + aprovacao;
        let band = "Baixo impacto (" + total + "/40)";
        let color = "emerald";
        let advice = "Baixa interferência atual. Manter higiene ambiental e clareza de valores nos relacionamentos.";
        if (compulsao >= 18) {
          band = "Sinal alto de perda de controle (Compulsão " + compulsao + "/32 · Aprovação " + aprovacao + "/8)";
          color = "rose";
          advice = "Alto sinal de compulsão/regulação emocional disfuncional. Levar ao psiquiatra, aplicar barreiras de ambiente e Urge Surfing diário.";
        } else if (compulsao >= 10 || aprovacao >= 5) {
          band = "Sinal moderado (Compulsão " + compulsao + "/32 · Aprovação " + aprovacao + "/8)";
          color = "amber";
          advice = "Padrão moderado de fuga ou busca de aprovação. Mapear gatilhos noturnos, usar planos Se → Então e reavaliar no Dia 90.";
        }
        return { total, compulsao, aprovacao, band, color, advice };
      }
    }
  };

  const TRACKER_HABITS = [
    {
      id: "meds_sono",
      name: "1. Medicação + Sono-Âncora",
      minDesc: "Mínimo: medicação prescrita no horário",
      targetDesc: "Alvo: medicação prescrita + ≥ 7h de sono sem celular na cama"
    },
    {
      id: "estudo",
      name: "2. Leitura / Estudo Ativo",
      minDesc: "Mínimo: 5 min ou 1 página (regra 3 min anti-travamento)",
      targetDesc: "Alvo: ≥ 15 min + resumo de evocação sem consultar"
    },
    {
      id: "ia_70_30",
      name: "3. Uso Ativo de IA (Regra 70/30)",
      minDesc: "Mínimo: escrever hipótese própria antes de 1 prompt",
      targetDesc: "Alvo: produzir rascunho próprio e usar IA só para revisão"
    },
    {
      id: "impulso",
      name: "4. Controle de Impulso & Jogos",
      minDesc: "Mínimo: aplicar timer 3 min (Urge Surfing) diante do gatilho",
      targetDesc: "Alvo: zero fuga compulsiva + jogos só após Protocolo Mínimo"
    },
    {
      id: "diccao",
      name: "5. Dicção & Exposição Graduada",
      minDesc: "Mínimo: 2 min de leitura articulada em voz alta",
      targetDesc: "Alvo: 10 min em voz alta ou 1 passo da escada social"
    },
    {
      id: "exercicio",
      name: "6. Exercício Físico",
      minDesc: "Mínimo: 10 min de caminhada ou 2 séries em casa",
      targetDesc: "Alvo: ≥ 25 min caminhada rápida ou treino de força"
    }
  ];


  /* ===== v7 · Matriz de Convergências e Divergências (NotebookLM + ChatGPT) ===== */
  const AUTHOR_MATRIX = {
    epistemicTag: "Fundamento Filosófico / Teórico",
    epistemicNote: "Kierkegaard (O Conceito de Angústia), Erich Fromm (O Medo à Liberdade), Rollo May (O Homem à Procura de Si Mesmo) e Abraham Maslow (Introdução à Psicologia do Ser) possuem relevância filosófica e intelectual, mas não constituem, por si mesmas, evidências científicas de eficácia terapêutica. Matriz montada a partir das sínteses do seu NotebookLM e do seu ChatGPT.",
    authors: [
      { id: "kierkegaard", name: "Kierkegaard", work: "O Conceito de Angústia (1844)", color: "var(--accent)" },
      { id: "fromm", name: "Fromm", work: "O Medo à Liberdade (1941)", color: "var(--rose)" },
      { id: "may", name: "Rollo May", work: "O Homem à Procura de Si Mesmo (1953)", color: "var(--sky)" },
      { id: "maslow", name: "Maslow", work: "Introdução à Psicologia do Ser (1962)", color: "var(--emerald)" }
    ],
    dimensions: [
      {
        id: "paralisia", label: "Paralisia diante da escolha",
        cells: {
          kierkegaard: { nlm: "“Vertigem da liberdade”: olhar para o aberto das próprias possibilidades. Escolher exige deixar outras alternativas de lado e assumir responsabilidade sem garantias.", gpt: "A pessoa pode ficar paralisada não por falta de alternativas, mas pela dificuldade de assumir as consequências de uma delas e renunciar às demais." },
          fromm: { nlm: "A individuação deu a “liberdade de”, mas não a “liberdade para”. A paralisia vem do isolamento, da dúvida e da impotência após romper vínculos protetores.", gpt: "A independência não traz necessariamente segurança. A pessoa pode desejar ser livre e, ao mesmo tempo, procurar uma estrutura externa que decida por ela." },
          may: { nlm: "“Vazio existencial” e obscurecimento da autoconsciência: apatia defensiva, indecisão e a convicção de não conseguir dirigir a própria trajetória.", gpt: "Quando a pessoa não reconhece claramente sentimentos, desejos e valores, perde referências internas. A questão é também a partir de quem se está escolhendo." },
          maslow: { nlm: "Complexo de Jonas: medo da própria grandeza, evitação da responsabilidade e fuga dos próprios talentos; dizer-se “medíocre” antes de tentar.", gpt: "Tensão entre a necessidade de segurança e a possibilidade de crescimento; desenvolver capacidades pode ser vivido como ameaça." }
        }
      },
      {
        id: "fuga", label: "Fuga para prazer ou validação",
        cells: {
          kierkegaard: { nlm: "“Agarrar-se à finitude”: regressão ao estágio estético (prazeres imediatos, celular, jogos), apego a dogmatismos ou medir-se pela regra alheia.", gpt: "Distrações podem suspender temporariamente a necessidade de decidir. O problema não está no prazer em si, mas na função que ele desempenha." },
          fromm: { nlm: "Conformismo de autômato, orientação mercantil (“quem vocês querem que eu seja?”), autoritarismo/simbiose, consumo e destrutividade.", gpt: "Três mecanismos de fuga: conformismo autômato, autoritarismo e destrutividade. Depender de aprovação é aplicação contemporânea, não exemplo original do autor." },
          may: { nlm: "Sem clareza do que sente ou valoriza, funciona “de fora para dentro” (o “homem oco”), usando aprovação e gratificações imediatas como anestesia.", gpt: "A busca por estímulos e aprovação pode evitar o contato com o vazio e a solidão; a identidade passa a depender de como se é percebido." },
          maslow: { nlm: "Recuo para a Motivação de Deficiência (D): tapar carências, buscar segurança e aprovação, evitando os Valores do Ser (B); também a dessacralização.", gpt: "Motivação D (carências e segurança) × Motivação B (capacidades e valor intrínseco). A motivação D não é necessariamente patológica." }
        }
      },
      {
        id: "autoria", label: "Medo da própria autoria",
        cells: {
          kierkegaard: { nlm: "Recusa do “salto qualitativo” rumo a uma existência singular; submissão à opinião da massa para evitar a responsabilidade intransferível de existir por si.", gpt: "Enquanto a possibilidade é só imaginada, não é preciso assumir consequências. Escolher torna uma possibilidade abstrata parte da própria existência." },
          fromm: { nlm: "Servidão voluntária a autoridades, bolhas ou dogmas, abrindo mão do pensamento e do sentimento espontâneos por medo da solidão.", gpt: "Assumir a autoria é deixar a segurança da submissão a expectativas externas. A alternativa é a liberdade positiva: espontaneidade e vínculos não simbióticos." },
          may: { nlm: "Falta de “coragem ontológica” para sustentar a ansiedade da diferenciação; recolhimento a uma “gaiola” comportamental e ao conformismo.", gpt: "Construir um centro próprio exige tolerar desaprovação, discordância e solidão. Nem toda ansiedade é construtiva." },
          maslow: { nlm: "O esforço e a coragem contínuos para sustentar potenciais, e o temor de rejeição ligado à individuação, levam a um modo de vida adaptativo.", gpt: "O Complexo de Jonas: temer não só as limitações, mas também as próprias potencialidades e as responsabilidades que elas trazem." }
        }
      },
      {
        id: "divergencias", label: "Onde divergem",
        cells: {
          kierkegaard: { nlm: "Matriz: existencialismo filosófico e teologia. Superação teórica: salto qualitativo e existência singular.", gpt: "Investiga a relação do indivíduo com a possibilidade de escolher. Perspectiva filosófico-existencial. Problema central: angústia da possibilidade." },
          fromm: { nlm: "Matriz: psicanálise social e teoria crítica. Superação teórica: liberdade positiva via trabalho espontâneo e amor produtivo.", gpt: "Investiga as condições sociais e psicológicas que levam a renunciar à liberdade. Perspectiva psicossocial. Problema central: peso da liberdade." },
          may: { nlm: "Matriz: psicologia existencial-fenomenológica. Superação teórica: resgate do centro próprio e coragem ontológica.", gpt: "Investiga a capacidade de reconhecer a própria identidade e orientar-se por referências internas. Perspectiva psicológico-existencial." },
          maslow: { nlm: "Matriz: psicologia humanista. Superação teórica: superar as defesas rumo aos Valores do Ser (B-values).", gpt: "Investiga os fundamentos motivacionais da ação e a resistência ao desenvolvimento das próprias potencialidades. Perspectiva humanista." }
        }
      }
    ],
    convergences: {
      nlm: [
        "Liberdade como fonte de tensão: os quatro rejeitam tratá-la como mero conforto; ela gera ansiedade ou angústia e exige elaboração.",
        "Conformismo como defesa: adaptação passiva, dependência de validação externa e perda da singularidade reduzem o peso da responsabilidade individual.",
        "A ansiedade não é reduzida a defeito mecânico: aparece como sinal de possibilidade aberta, tensão de individuação ou conflito entre segurança e crescimento."
      ],
      gpt: [
        "A liberdade pode ser experimentada como fonte de desconforto.",
        "O comportamento de fuga pode proporcionar segurança temporária.",
        "A autonomia não se resume à ausência de restrições externas.",
        "O desenvolvimento pessoal pode envolver conflitos, ansiedade e resistência.",
        "Uma existência orientada só por expectativas externas pode comprometer a autonomia."
      ]
    },
    readings: [
      { author: "Kierkegaard", q: "Que possibilidade está sendo evitada?" },
      { author: "Fromm", q: "Que responsabilidade está sendo delegada?" },
      { author: "Rollo May", q: "De onde vem o desejo de estudar?" },
      { author: "Maslow", q: "Que necessidade orienta cada comportamento?" }
    ]
  };

  
  /* ==================== v12: VÍDEOS POV & TRILHA GUIADA ==================== */
  // Duração é lida dinamicamente via metadata do <video> (não fixar duração).
  // Capítulos opcionais: preencher chapters: [{ t: 0, label: "..." }, ...] quando disponíveis; vazio/ausente fica oculto.
  const POV_VIDEOS = [
    {
      id: "etapa1",
      stage: 1,
      title: "Etapa 1 · Parafuso cognitivo: força bruta, 100% IA ou regra 70/30",
      shortTitle: "Parafuso & Regra 70/30",
      src: "videos/etapa1-parafuso-ia.mp4?v=13",
      poster: "videos/etapa1-poster.jpg?v=13",
      exerciseId: "desabstracao_autossabotagem",
      epistemicTag: "",
      chapters: [{"t":0,"label":"Cena & Desculpa"},{"t":54,"label":"A conta depois"},{"t":76,"label":"Só A vs. Só B"},{"t":122,"label":"Mas eu já tentei"},{"t":143,"label":"Mecanismo (Sweller/Arnsten)"},{"t":193,"label":"Ao vivo: Desabstrair + 70/30"},{"t":248,"label":"Ação agora"}]
    },
    {
      id: "etapa2",
      stage: 2,
      title: "Etapa 2 · Fuga rápida, repressão na marra ou regra dos 10 minutos",
      shortTitle: "Fuga vs. Ação Mínima",
      src: "videos/etapa2-fuga-autossabotagem.mp4?v=13",
      poster: "videos/etapa2-poster.jpg?v=13",
      exerciseId: "abc",
      epistemicTag: "",
      chapters: [{"t":0,"label":"22h30 & Fuga rápida"},{"t":59,"label":"Quem paga a conta"},{"t":83,"label":"Só A vs. Só B"},{"t":121,"label":"Autopunição ≠ Reparação"},{"t":143,"label":"Vergonha vs. Culpa & Onda"},{"t":189,"label":"Passo a passo & Reparação"},{"t":246,"label":"Ação hoje à noite"}]
    },
    {
      id: "etapa3",
      stage: 3,
      title: "Etapa 3 · Aprovação externa, paralisia ou autoria própria",
      shortTitle: "Raízes & Autoria",
      src: "videos/etapa3-raizes-autoria.mp4?v=13",
      poster: "videos/etapa3-poster.jpg?v=13",
      exerciseId: "filosofia_autonomia",
      epistemicTag: "Fundamento Filosófico / Teórico (não evidência clínica por si só)",
      chapters: [{"t":0,"label":"Domingo: Zero escolha"},{"t":56,"label":"Modo espectador"},{"t":75,"label":"Camaleão vs. Isolamento"},{"t":113,"label":"Medo de ser medíocre"},{"t":136,"label":"4 Lentes Filosóficas"},{"t":201,"label":"4 passos para autoria"},{"t":253,"label":"1 combinado seu"}]
    },
    {
      id: "etapa4",
      stage: 4,
      title: "Etapa 4 · Dia ruim: forçar ou sumir vs. Piso de 2 minutos",
      shortTitle: "Dia Ruim · Piso 2 min",
      src: "videos/etapa4-dia-ruim-reconstrucao.mp4?v=13",
      poster: "videos/etapa4-poster.jpg?v=13",
      exerciseId: "psiquiatra",
      epistemicTag: "",
      chapters: [{"t":0,"label":"Dia ruim & Remédio"},{"t":59,"label":"Quando o fio arrebenta"},{"t":83,"label":"100% na marra vs. Sumir"},{"t":122,"label":"Para que servem 2 min?"},{"t":143,"label":"Ativação & Segurança"},{"t":188,"label":"Protocolo + CVV 188 / SUS"},{"t":262,"label":"Prepare o chão hoje"}]
    }
  ];

  const TRAIL_STAGES = [
    {
      n: 1,
      id: "etapa1",
      title: "O parafuso e a IA",
      subtitle: "Por que você trava no meio das coisas e entrega o problema inteiro para a IA",
      videoId: "etapa1",
      videoContext: "Assista sem pressa. O vídeo compara tentar na força bruta, jogar 100% para a IA e usar a regra 70/30.",
      truth: {
        intro: "Sem suavizar. Leia uma linha por vez.",
        lines: [
          { label: "O que você faz", text: "Quando uma tarefa fica abstrata ou trava no meio de um parágrafo, você abre a IA e entrega o problema inteiro." },
          { label: "O que você conta para si", text: "“É mais rápido”, “eu não consigo aprender mesmo”, “depois eu leio com calma”." },
          { label: "O que isso custa", text: "Cada vez que a IA faz inteiro, a tarefa sai e você fica igual. O músculo de quebrar um problema em partes continua sem treino — e a sensação de fraude cresce." },
          { label: "Quem paga", text: "Você, na próxima vez que precisar pensar sem muleta: numa entrevista, numa conversa difícil ou num trabalho que dependa da sua cabeça." },
          { label: "Se continuar igual (tendência)", text: "Em 1 ano, delegar tudo tende a virar reflexo automático até para decisões simples. Em 5 anos, a rotina e o mercado tendem a cobrar autonomia que não foi construída." },
          { label: "O que ainda está na sua mão", text: "Fazer um rascunho ruim de 5 minutos antes de abrir a IA. Um passo torto feito por você ensina mais ao seu cérebro do que dez respostas prontas." }
        ],
        question: "Qual foi a última coisa que você entregou inteira para a IA antes de tentar 5 minutos sozinho — e o que exatamente você estava evitando sentir naquele minuto?",
        placeholder: "Escreva em 2 ou 3 linhas, sem floreio..."
      },
      why: {
        intro: "Três mecanismos explicam por que a cabeça trava antes mesmo de começar:",
        epistemicTag: "",
        ideas: [
          { title: "Memória de trabalho lota rápido", text: "Quando um problema é abstrato demais, o cérebro tenta segurar tudo ao mesmo tempo, satura e desliga a atenção (Sweller, 1988; Baddeley, 2007)." },
          { title: "Falta desabstração, não inteligência", text: "Travamento generalizado costuma ser função executiva pedindo recorte concreto — um passo pequeno e visível em vez da tarefa inteira (Barkley, 2022)." },
          { title: "Terceirização cognitiva atrofia a prática", text: "Delegar o rascunho inicial à IA reduz o esforço produtivo e a retenção do que se tenta aprender (Risko & Gilbert, 2016; Bastani et al., 2025; Lee et al., 2025)." }
        ],
        diagramId: "memoria",
        articleIdx: [6, 7, 8, 9, 2],
        bookIdx: [7, 0, 3]
      },
      practice: {
        exerciseId: "desabstracao_autossabotagem",
        intro: "Pegue uma tarefa real que está parada hoje e quebre em um passo concreto de 2 minutos aqui mesmo."
      },
      close: {
        actionTitle: "Ação concreta de hoje",
        actionText: "Na próxima tarefa que travar, escreva 3 linhas suas num papel ou bloco antes de abrir a IA.",
        testId: "asrs",
        testPrompt: "Opcional: fazer a triagem rápida de atenção e função executiva (ASRS-v1.1, 6 perguntas)",
        nextLabel: "Ir para a Etapa 2"
      }
    },
    {
      n: 2,
      id: "etapa2",
      title: "A fuga e a autossabotagem",
      subtitle: "Por que o alívio rápido vira culpa — e por que dá vontade de largar tudo para se machucar",
      videoId: "etapa2",
      videoContext: "O vídeo mostra o que acontece quando você cede ao alívio rápido, quando tenta reprimir na marra e como funciona a pausa de 10 minutos.",
      truth: {
        intro: "Sem suavizar. Leia uma linha por vez.",
        lines: [
          { label: "O que você faz", text: "Quando a frustração, o tédio ou a vergonha sobem, você corre para o alívio rápido — sexo, aprovação externa, tela, jogo — ou larga tudo de uma vez." },
          { label: "O que você conta para si", text: "“Só hoje para esfriar a cabeça”, ou “já estraguei mesmo, tanto faz desistir de tudo”." },
          { label: "O que isso custa", text: "O alívio dura minutos. A ressaca moral dura dias — e desistir para sentir o golpe vira um jeito silencioso de se punir sem precisar mudar nada." },
          { label: "Quem paga", text: "Você e quem está por perto. Quando você usa outra pessoa para tampar um vazio ou larga compromissos no impulso, alguém sempre absorve o impacto." },
          { label: "Se continuar igual (tendência)", text: "Em 1 ano, o ciclo fissura → alívio → culpa → abandono tende a ficar mais curto e mais automático. Em 5 anos, a lista de coisas começadas e largadas tende a virar a única história que você acredita sobre si." },
          { label: "O que ainda está na sua mão", text: "Adiar o impulso por 10 minutos sem se xingar, e voltar à rotina com 2 minutos no dia seguinte sem zerar o placar." }
        ],
        question: "Da última vez que você largou algo ou buscou alívio rápido, qual foi o alívio imediato — e qual conta chegou nas 24 horas seguintes?",
        placeholder: "Descreva o gatilho, o alívio curto e o custo real depois..."
      },
      why: {
        intro: "Não é falta de caráter; é um circuito de reforço que se retroalimenta:",
        epistemicTag: "",
        ideas: [
          { title: "Reforço negativo treina a fuga", text: "Cada vez que a distração ou o impulso alivia o desconforto na hora, o cérebro aprende a repetir a fuga mais rápido na próxima vez (Hayes et al., 2006; Dimidjian et al., 2006)." },
          { title: "A fissura sobe, faz pico e desce", text: "O impulso parece infinito, mas costuma cair se você atravessa o pico sem agir por 10 a 15 minutos (Marlatt & Donovan, 2005)." },
          { title: "Punição não gera disciplina", text: "Largar tudo depois de um deslize transforma um erro isolado em abandono total. Na leitura psicanalítica (fundamento teórico), repetir a falha pode funcionar como autopunição familiar (Freud, 1914)." }
        ],
        diagramId: "ciclo",
        articleIdx: [0, 12, 10, 11],
        bookIdx: [1, 6, 9]
      },
      practice: {
        exerciseId: "abc",
        intro: "Mapeie um episódio recente de fuga ou abandono para enxergar exatamente onde cortar o circuito."
      },
      close: {
        actionTitle: "Ação concreta de hoje",
        actionText: "Na próxima vontade forte de fugir ou largar tudo, marque 10 minutos no relógio e mude de cômodo antes de decidir.",
        testId: "csbd",
        testPrompt: "Opcional: fazer o rastreio exploratório de controle de impulsos e busca de aprovação (10 perguntas)",
        nextLabel: "Ir para a Etapa 3"
      }
    },
    {
      n: 3,
      id: "etapa3",
      title: "As raízes e a autoria",
      subtitle: "Por que você busca validação fora, repete mágoas e trava diante das próprias escolhas",
      videoId: "etapa3",
      videoContext: "Esta etapa combina psicologia clínica com fundamentos filosóficos/teóricos (Kierkegaard, Fromm, Rollo May, Maslow) — úteis para reflexão, não como evidência clínica de eficácia por si só.",
      truth: {
        intro: "Sem suavizar. Leia uma linha por vez.",
        lines: [
          { label: "O que você faz", text: "Mede o próprio valor pela aprovação de quem está olhando — ou se esconde atrás de metas passadas que não existem mais para não precisar escolher hoje." },
          { label: "O que você conta para si", text: "“Se eu tivesse feito diferente antes, hoje eu seria alguém”, ou “se eu pedir desculpa o suficiente, o peso passa”." },
          { label: "O que isso custa", text: "Entender o seu padrão não apaga o que você fez com quem se machucou. Pedir desculpa para aliviar a sua culpa ainda é sobre você, não sobre o outro." },
          { label: "Quem paga", text: "Quem esperava cuidado e recebeu impulsividade ou defesa — e você mesmo, preso num passado já fechado enquanto o presente passa sem autoria." },
          { label: "Se continuar igual (tendência)", text: "Em 1 ano, a busca por validação externa tende a repetir o mesmo tipo de vínculo desgastado. Em 5 anos, viver reagindo ao olhar dos outros tende a deixar a sensação de não ter conduzido a própria vida." },
          { label: "O que ainda está na sua mão", text: "Parar de negociar com o passado, assumir um erro concreto sem desculpa pronta e fazer hoje uma escolha pequena que seja sua — mesmo com desconforto." }
        ],
        question: "Qual comportamento seu machucou alguém (ou sabotou você) que você costuma explicar em vez de assumir de forma direta — e que mudança concreta de conduta isso exige agora?",
        placeholder: "Sem desculpa pronta: o fato, quem pagou e o que muda na prática..."
      },
      why: {
        intro: "Três chaves teóricas para entender vergonha, máscara e autoria (note o estatuto de cada fonte):",
        epistemicTag: "Fundamento Filosófico / Teórico (não evidência clínica por si só)",
        ideas: [
          { title: "Máscara para ser aceito", text: "Quando o valor próprio depende de cumprir um ideal rígido, nasce a distância entre o que você mostra e o que sente (Winnicott, 1965; Rogers, 1961 — fundamentos teóricos/humanistas)." },
          { title: "Angústia diante da escolha", text: "Ter liberdade sem roteiro pronto gera vertigem; fugir para aprovação ou distração evita o risco de escolher e errar (Kierkegaard, 1844; Fromm, 1941 — fundamento filosófico)." },
          { title: "Autoria começa no pequeno", text: "Construir centro próprio não exige um plano grandioso: começa em cumprir uma decisão real, pequena e sua no presente (Rollo May, 1953; Maslow, 1962 — fundamento filosófico/teórico)." }
        ],
        diagramId: "fundamentos",
        articleIdx: [22, 21, 20],
        bookIdx: [10, 12, 15, 16, 17, 18]
      },
      practice: {
        exerciseId: "filosofia_autonomia",
        intro: "Identifique onde você está fugindo da escolha hoje e defina uma decisão concreta que seja sua."
      },
      close: {
        actionTitle: "Ação concreta de hoje",
        actionText: "Escolha uma decisão pequena que você vem adiando à espera de aprovação — e execute ainda hoje sem pedir permissão.",
        testId: "gad7",
        testPrompt: "Opcional: fazer o rastreio de sintomas de ansiedade (GAD-7, 7 perguntas)",
        nextLabel: "Ir para a Etapa 4"
      }
    },
    {
      n: 4,
      id: "etapa4",
      title: "O dia ruim e a reconstrução",
      subtitle: "Como proteger o básico no dia pesado sem punição e sem voltar ao zero",
      videoId: "etapa4",
      videoContext: "O vídeo compara tentar compensar tudo na marra, sumir por completo e aplicar o Piso Mínimo de 2 Minutos.",
      truth: {
        intro: "Sem suavizar. Leia uma linha por vez.",
        lines: [
          { label: "O que você faz", text: "Nos dias pesados, tenta compensar tudo de uma vez na marra — ou some por inteiro e interrompe até o básico que te mantém de pé." },
          { label: "O que você conta para si", text: "“Se eu não fizer perfeito, não vale nada”, ou “hoje não adianta fazer nada mesmo”." },
          { label: "O que isso custa", text: "Ficar sem o básico (sono, medicação prescrita, contato médico) transforma um dia ruim numa queda de semanas." },
          { label: "Quem paga", text: "O seu corpo, a sua estabilidade no dia seguinte e as pessoas que torcem para você ficar bem e veem você sumir sem avisar." },
          { label: "Se continuar igual (tendência)", text: "Em 1 ano, o padrão tudo-ou-nada tende a alternar picos curtos de esforço com recaídas longas. Em 5 anos, a exaustão desse vai-e-vem tende a pesar muito mais do que a constância mínima pesaria." },
          { label: "O que ainda está na sua mão", text: "Tratar o dia ruim como protocolo, não como sentença: manter medicação e acompanhamento médico em dia, fazer o piso de 2 minutos e pedir ajuda real quando o túnel fechar." }
        ],
        question: "O que você costuma abandonar primeiro quando entra num dia ruim — e qual é o passo mínimo de 2 minutos que você consegue proteger mesmo sem vontade?",
        placeholder: "Ex.: o que largo primeiro e qual piso mínimo cabe num dia pesado..."
      },
      why: {
        intro: "Na queda de energia, estratégia vence força de vontade:",
        epistemicTag: "",
        ideas: [
          { title: "Chão fisiológico vem antes da motivação", text: "Sono regular, movimento físico e continuidade da medicação prescrita têm efeito consistente sobre a estabilidade do humor (Noetel et al., BMJ 2024; Watson et al., 2015)." },
          { title: "Consistência mínima vence picos isolados", text: "Hábitos se consolidam pela repetição frequente — perder um dia não zera o processo se houver reentrada simples (Lally et al., 2010)." },
          { title: "Visão em túnel pede plano escrito antes da crise", text: "Na dor aguda, o campo mental estreita; ter passos e contatos definidos antes (Stanley & Brown, 2012) protege sem depender de clareza na hora." }
        ],
        diagramId: "crise",
        articleIdx: [18, 14, 15, 16, 13],
        bookIdx: [4, 8]
      },
      practice: {
        exerciseId: "psiquiatra",
        intro: "Organize fatos objetivos para o acompanhamento médico — incluindo custo/acesso à medicação e dias difíceis."
      },
      close: {
        actionTitle: "Ação concreta de hoje",
        actionText: "Defina seu piso mínimo de 2 minutos para o próximo dia ruim e deixe salvo no seu Plano de Segurança (botão Dia ruim no topo).",
        testId: "phq9",
        testPrompt: "Opcional: fazer o rastreio de sintomas depressivos (PHQ-9, 9 perguntas)",
        nextLabel: "Concluir trilha e ver meus registros"
      }
    }
  ];

  return {
    POV_VIDEOS,
    TRAIL_STAGES,
    SCI_TOPICS,
    ARTICLES,
    BOOKS,
    DOMAINS,
    PHASES,
    IF_THEN_PRESETS,
    TESTS,
    TRACKER_HABITS,
    AUTHOR_MATRIX
  };
})();
