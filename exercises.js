/* ==========================================================================
   exercises.js — 13 Exercícios Clínicos Preenchíveis + Dossiê Consolidado (.md)
   Salva tudo em localStorage (via state.exercises) e reúne tudo em 1 clique.
   Zero linguagem de coach.
   ========================================================================== */

window.PDI_EXERCISES = (function () {
  "use strict";

  const DEFINITIONS = [
    {
      id: "abc",
      shortLabel: "1. Análise ABC",
      title: "1. Análise Funcional ABC (Esquiva & Reforço Negativo)",
      citation: "Jacobson, Martell & Dimidjian (2001) — Ativação Comportamental",
      intro: "Mapeie o ciclo real de um episódio de fuga (jogos, travamento, impulso) para achar o ponto exato de corte.",
      fields: [
        { key: "gatilho", label: "A · Gatilho / Antecedente (hora, lugar, situação):", type: "text", placeholder: "Ex.: 21h30, travei no parágrafo 3 e fiquei irritado" },
        { key: "comportamento", label: "B · Comportamento (o que fiz em seguida):", type: "text", placeholder: "Ex.: fechei o texto e abri jogo por 2 horas" },
        { key: "consequenciaCurta", label: "C1 · Consequência imediata (5–20 min):", type: "text", placeholder: "Ex.: alívio momentâneo da frustração" },
        { key: "consequenciaLonga", label: "C2 · Consequência horas depois:", type: "text", placeholder: "Ex.: dormi tarde, culpa e sensação de atraso" },
        { key: "pontoCorte", label: "Ponto de corte para a próxima vez (ação de até 2 min):", type: "textarea", placeholder: "Ex.: ao travar 3 min, marco '?', bebo água e avanço 1 parágrafo antes de decidir qualquer coisa." }
      ]
    },
    {
      id: "desfusao",
      shortLabel: "2. Desfusão (ACT)",
      title: "2. Desfusão Cognitiva (ACT — Hayes)",
      citation: "Hayes et al. (2006, 2012) — Terapia de Aceitação e Compromisso",
      intro: "Separe o evento mental do fato objetivo. Você não precisa acreditar no rótulo para executar a próxima ação pequena.",
      fields: [
        { key: "pensamento", label: "Pensamento literal / rótulo automático:", type: "text", placeholder: "Ex.: 'Sou um peso vivo e não consigo estudar nada'" },
        { key: "desfundido", label: "Frase desfundida (comece com 'Estou tendo o pensamento de que...'):", type: "textarea", placeholder: "Ex.: Estou tendo o pensamento de que sou um peso vivo — isso é um evento mental sob cansaço, não uma sentença." },
        { key: "valor", label: "Valor prático importante neste momento:", type: "text", placeholder: "Ex.: autonomia técnica, estabilidade, respeito próprio" },
        { key: "microAcao", label: "Próxima micro-ação concreta (≤ 2 min) mesmo com desconforto:", type: "text", placeholder: "Ex.: abrir o caderno e ler 1 parágrafo com o timer de 3 min" }
      ]
    },
    {
      id: "termino",
      shortLabel: "3. Pós-Término",
      title: "3. Inventário de Responsabilidade Pós-Término",
      citation: "ACT + TCC — Responsabilidade objetiva sem autodepreciação paralisante",
      intro: "Transforme culpa difusa em reparo de conduta verificável, respeitando integralmente o espaço da outra pessoa (sem contato/perseguição).",
      fields: [
        { key: "padrao", label: "Padrão ou erro específico que cometi:", type: "textarea", placeholder: "Ex.: busquei validação externa impulsiva / falhei em cumprir acordos" },
        { key: "impacto", label: "Impacto real causado (factual, sem minimizar nem dramatizar):", type: "textarea", placeholder: "Ex.: quebrou confiança e gerou sofrimento desnecessário" },
        { key: "controle", label: "O que depende exclusivamente de mim mudar:", type: "textarea", placeholder: "Ex.: tratar impulsividade, manter medicação e não usar aprovação como anestesia" },
        { key: "conduta", label: "Conduta concreta daqui em diante (sem contato ou invasão):", type: "textarea", placeholder: "Ex.: manter zero contato não solicitado e cumprir meu protocolo de regulação semanal" }
      ]
    },
    {
      id: "estudo_ia",
      shortLabel: "4. Estudo & IA 70/30",
      title: "4. Estudo Anti-Travamento & Regra 70/30 com IA",
      citation: "Sweller (1988); Roediger & Karpicke (2006); Bastani et al. (PNAS, 2025)",
      intro: "Registre sua tentativa própria ANTES de consultar a IA e feche o bloco com evocação sem olhar o material.",
      fields: [
        { key: "tema", label: "Tema / trecho estudado:", type: "text", placeholder: "Ex.: Replicação de banco de dados — cap. 5" },
        { key: "duvida", label: "Dúvida marcada com '?' após 3 min de travamento:", type: "text", placeholder: "Ex.: diferença prática entre replicação síncrona e assíncrona" },
        { key: "hipotese", label: "Minha hipótese / rascunho ANTES de abrir a IA (70%):", type: "textarea", placeholder: "Escreva o que você acha ou seu código/esboço inicial sem ajuda..." },
        { key: "ajuste", label: "Ajuste após revisão crítica da IA (30%):", type: "textarea", placeholder: "Qual lacuna ou contraexemplo a IA apontou?" },
        { key: "evocacao", label: "Evocação sem consultar (2–3 frases com suas palavras):", type: "textarea", placeholder: "Feche a aba da IA/livro e explique o conceito de cabeça..." }
      ]
    },
    {
      id: "exposicao",
      shortLabel: "5. Exposição & Dicção",
      title: "5. Registro de Exposição Social & Dicção (TCC)",
      citation: "Mayo-Wilson et al. (Lancet Psychiatry, 2014); Hope, Heimberg & Turk (2019)",
      intro: "Compare o que você temia com o que realmente aconteceu e observe a queda da ansiedade por habituação.",
      fields: [
        {
          key: "degrau",
          label: "Degrau / tipo de treino:",
          type: "select",
          options: [
            "Degrau 1 — Leitura articulada em voz alta (sozinho)",
            "Degrau 2 — Gravação de áudio/vídeo de 2 min sem script",
            "Degrau 3 — Micro-interação planejada 1-a-1",
            "Degrau 4 — Fala curta em reunião ou grupo pequeno",
            "Degrau 5 — Apresentação ou simulação de entrevista"
          ]
        },
        { key: "ansAntes", label: "Ansiedade ANTES (0 a 10):", type: "number", min: 0, max: 10, placeholder: "0–10" },
        { key: "previsao", label: "Previsão temida (o que achei que ia acontecer):", type: "text", placeholder: "Ex.: vou travar totalmente e vão perceber minha voz tremendo" },
        { key: "realidade", label: "O que aconteceu de fato (observação objetiva):", type: "textarea", placeholder: "Ex.: falei um pouco rápido nos primeiros 20s, depois estabilizou e entenderam o ponto." },
        { key: "ansDepois", label: "Ansiedade DEPOIS (0 a 10):", type: "number", min: 0, max: 10, placeholder: "0–10" }
      ]
    },
    {
      id: "domingo",
      shortLabel: "6. Revisão Domingo",
      title: "6. Revisão Semanal de Domingo (15–20 min)",
      citation: "Safren et al. (JAMA, 2010) — Monitoramento executivo semanal",
      intro: "Feche a semana com dados objetivos: estoque de remédios, padrão de gatilhos e 1 ajuste único de ambiente.",
      fields: [
        { key: "adesaoMeds", label: "Quantos dias (0 a 7) tomou os 3 medicamentos no horário?", type: "number", min: 0, max: 7, placeholder: "0–7" },
        { key: "estoqueDias", label: "Dias de estoque de medicação restantes (meta ≥ 14):", type: "number", min: 0, max: 180, placeholder: "Ex.: 18" },
        { key: "funcionou", label: "O que funcionou bem nesta semana?", type: "textarea", placeholder: "Ex.: timer de 3 min evitou desistir da leitura em 4 dias" },
        { key: "quebrou", label: "Onde o ciclo quebrou (horário e gatilho)?", type: "textarea", placeholder: "Ex.: quinta à noite após dormir menos de 6h" },
        { key: "ajusteUnico", label: "1 ajuste concreto de ambiente para a próxima semana:", type: "textarea", placeholder: "Ex.: deixar carregador fora do quarto a partir das 22h30" }
      ]
    },
    {
      id: "psiquiatra",
      shortLabel: "7. Roteiro Psiquiatra",
      title: "7. Roteiro para Conversar com o Psiquiatra",
      citation: "Stanley & Brown (2012) · Preparação objetiva para consulta médica",
      intro: "Organize fatos objetivos para levar à consulta (ou enviar no Dossiê Consolidado): pensamentos de crise, adesão/custo da medicação prescrita, atenção/TDAH, sono e dúvidas diretas.",
      fields: [
        { key: "criseFreq", label: "Frequência e intensidade de pensamentos de crise ou desesperança nas últimas 2 semanas:", type: "textarea", placeholder: "Ex.: 2 noites após ficar sem remédio; intensidade 6/10, passou após ligar para amigo" },
        { key: "adesaoCusto", label: "Adesão e custo da medicação prescrita (nomes, dias sem tomar, impacto financeiro / SUS):", type: "textarea", placeholder: "Ex.: fiquei 3 dias sem o remédio X por custo; preciso de receita para CAPS/FEME-MA" },
        { key: "atencaoTdah", label: "Travamentos de atenção, leitura e memória de trabalho (possível investigação de TDAH):", type: "textarea", placeholder: "Ex.: travo no mesmo parágrafo após 3 min; ASRS-v1.1 acima do corte" },
        { key: "sonoEnergia", label: "Padrão de sono, energia diurna e efeitos colaterais percebidos:", type: "textarea", placeholder: "Ex.: dormindo às 2h, acordando cansado; sonolência à tarde" },
        { key: "duvidasMed", label: "2 a 3 perguntas objetivas para fazer ao psiquiatra na consulta:", type: "textarea", placeholder: "Ex.: 1) Há equivalente gratuito no SUS/REMUME? 2) Vale investigar TDAH formalmente?" }
      ]
    },
    {
      id: "psicanalise_padrao",
      shortLabel: "8. Repetição & Falso Self",
      title: "8. Mapa de Repetição & Falso Self (Psicanálise / Winnicott)",
      citation: "Freud (1914) · Winnicott (1965) · Shedler (2010) — Simbolização",
      intro: "Vá abaixo da superfície do impulso: identifique o roteiro repetitivo, a máscara de aprovação (Falso Self) e o afeto real que precisa ganhar palavras.",
      fields: [
        { key: "padraoRepetido", label: "Que padrão ou roteiro percebo que estou repetindo (nos vínculos, nos estudos ou na fuga)?", type: "textarea", placeholder: "Ex.: começo motivado, travo, sinto vergonha, busco validação ou fuga e depois me puno" },
        { key: "mascaraFalsoSelf", label: "Que 'máscara' (Falso Self) usei recentemente para buscar aprovação ou evitar rejeição?", type: "textarea", placeholder: "Ex.: fingir que entendi, buscar aprovação feminina para me sentir válido, esconder insegurança" },
        { key: "afetoEvitado", label: "Que dor ou afeto difícil tentei evitar sentir quando atuei no impulso?", type: "textarea", placeholder: "Ex.: sensação de solidão, medo de não ser suficiente, tristeza após o término" },
        { key: "emPalavras", label: "Se eu colocar esse afeto em palavras honestas (sem atuar), o que ele realmente diz?", type: "textarea", placeholder: "Ex.: 'Estou magoado e com medo de ficar sozinho, mas atuar no impulso só piora isso'" }
      ]
    },
    {
      id: "humanismo_congruencia",
      shortLabel: "9. Congruência (Rogers)",
      title: "9. Diário de Congruência & Condições de Valor (Humanismo / Rogers)",
      citation: "Carl R. Rogers (1961) · Elliott et al. (2021) — Abordagem Centrada na Pessoa",
      intro: "Aproxime o Self Ideal (cobranças impossíveis) do Self Real (quem você é hoje) para sair da vergonha paralisante e conseguir mudar de verdade.",
      fields: [
        { key: "cobrancaIdeal", label: "Que cobrança do 'Self Ideal' ou condição de valor está me paralisando hoje?", type: "textarea", placeholder: "Ex.: 'Eu deveria ter passado no ITA / deveria ser genial sem esforço / deveria agradar todos'" },
        { key: "verdadeAtual", label: "Qual é a verdade honesta e sem humilhação sobre o meu ponto atual (Self Real)?", type: "textarea", placeholder: "Ex.: 'Tenho 25 anos, concluí o ensino médio, trabalho com TI e IA, e estou reconstruindo foco e saúde'" },
        { key: "escolhaAutentica", label: "Que 1 escolha eu faria hoje se não precisasse impressionar ninguém?", type: "textarea", placeholder: "Ex.: 'Estudar 15 minutos no meu ritmo real e ir dormir às 23h sem culpa'" }
      ]
    },
    {
      id: "existencial_sentido",
      shortLabel: "10. Autoria & Sentido",
      title: "10. Inventário Existencial de Autoria & Sentido (Yalom / Frankl)",
      citation: "Irvin D. Yalom (1980) · Viktor E. Frankl (1946) · Vos et al. (2015)",
      intro: "Troque a anestesia do vazio existencial por autoria concreta: responsabilidade no presente e 1 ação real com sentido nos próximos 7 dias.",
      fields: [
        { key: "terceirizando", label: "Onde estou terceirizando minha liberdade/responsabilidade hoje (culpando o passado ou esperando salvamento)?", type: "textarea", placeholder: "Ex.: 'Esperar sentir vontade mágica para estudar ou esperar alguém me validar para me respeitar'" },
        { key: "vazioAnestesiado", label: "Que vazio ou tédio existencial tentei anestesiar esta semana (e com qual estímulo)?", type: "textarea", placeholder: "Ex.: 'Sexta à noite senti vazio e joguei 4 horas sem nem gostar'" },
        { key: "acaoSentido7d", label: "Que 1 ação concreta traz sentido real (obra, vínculo genuíno ou postura ética) nos próximos 7 dias?", type: "textarea", placeholder: "Ex.: 'Construir 1 módulo próprio de código sem copiar da IA e conversar honestamente com 1 amigo'" }
      ]
    },
    {
      id: "filosofia_autonomia",
      shortLabel: "11. Angústia, Liberdade & Ser",
      title: "11. Mapa de Angústia, Liberdade & Motivação (Kierkegaard · Fromm · May · Maslow)",
      citation: "Fundamento Filosófico / Teórico · Kierkegaard (1844) · Fromm (1941) · Rollo May (1953) · Maslow (1962)",
      intro: "Reflexão existencial e de autoria (relevância filosófica e intelectual; não constitui por si mesma evidência clínica empírica). Mapeie onde você foge da liberdade e transforme carência em escolha concreta.",
      fields: [
        { key: "vertigemLiberdade", label: "1. Onde senti 'vertigem da liberdade' (evitei escolher ou adiei uma decisão)? (Kierkegaard)", type: "textarea", placeholder: "Ex.: 'Adiei decidir meu horário fixo de estudo e abri o jogo para não encarar a escolha'" },
        { key: "fugaAprovacao", label: "2. Em que momento fugi da liberdade buscando aprovação externa ou piloto automático? (Fromm / Rollo May)", type: "textarea", placeholder: "Ex.: 'Mandei a IA fazer tudo sem pensar ou busquei validação externa para aliviar o vazio'" },
        { key: "motivacaoJonas", label: "3. Minha ação hoje nasce de carência/medo (Motivação D) ou de construção genuína (Motivação B)? Onde aparece o Complexo de Jonas (medo de tentar e crescer)? (Maslow)", type: "textarea", placeholder: "Ex.: 'Motivação D na hora da carência; Complexo de Jonas quando digo que sou medíocre para não tentar estudar de verdade'" },
        { key: "escolhaAutonoma", label: "4. Qual é 1 escolha autônoma concreta que sustento hoje mesmo com desconforto?", type: "textarea", placeholder: "Ex.: 'Estudar 15 minutos no meu ritmo, sem celular por perto e sem depender de elogio'" }
      ]
    },
    {
      id: "autoinvestigacao_profunda",
      shortLabel: "12. Auto-Investigação Profunda",
      title: "12. Auto-Investigação Profunda (Kierkegaard, Fromm, May & Maslow)",
      citation: "Fundamento Filosófico / Teórico · Perguntas das sínteses do NotebookLM e do ChatGPT · Kierkegaard (1844) · Fromm (1941) · Rollo May (1953) · Maslow (1962)",
      intro: "Diário de observação (relevância filosófica e intelectual; não constitui, por si mesma, evidência clínica de eficácia terapêutica). As perguntas ficam abertas à observação, sem pressupor que todo adiamento seja uma fuga existencial. Parte A: síntese do NotebookLM. Parte B: síntese do ChatGPT.",
      fields: [
        { key: "nlmVertigem", label: "A1 · Vertigem decisional (Kierkegaard — NotebookLM): Em quais situações desta semana estou chamando de “preguiça” ou “incapacidade” algo que, na prática, é a tentativa de anestesiar a angústia diante de uma escolha ainda aberta, agarrando-me a distrações ou rotinas automáticas?", type: "textarea", placeholder: "Descreva a situação, o dia e a distração usada, sem se julgar." },
        { key: "nlmConformismo", label: "A2 · Conformismo e mercantilização (Fromm — NotebookLM): Quais das minhas metas, opiniões ou vínculos nascem de atividade espontânea e quais operam como “conformismo de autômato” ou adaptação mercantil (“quem esperam que eu seja?”) para evitar o isolamento?", type: "textarea", placeholder: "Separe: o que vem de mim / o que vem da expectativa de outros." },
        { key: "nlmVazio", label: "A3 · Vazio e funcionamento externo (Rollo May — NotebookLM): Quando fico sem distrações ou plateia, o que aparece sob a sensação de vazio, e em que medida uso a narrativa de impotência para abrir mão do meu centro próprio?", type: "textarea", placeholder: "O que aparece quando não há distração nem plateia?" },
        { key: "nlmJonas", label: "A4 · Fuga da capacidade (Maslow — NotebookLM): Em qual domínio prático estou usando o rótulo de mediocridade ou priorizando alívio imediato (Motivação D) para evitar o esforço e a responsabilidade de desenvolver uma capacidade real (Motivação B)?", type: "textarea", placeholder: "Ex.: estudos, trabalho, um projeto próprio." },
        { key: "nlmAutoria", label: "A5 · Evasão da autoria (síntese — NotebookLM): Diante do desconforto de decisões já tomadas ou adiadas, com que frequência recorro a explicações externas (determinismo, culpa alheia ou circunstâncias) para evitar me reconhecer como autor das minhas escolhas?", type: "textarea", placeholder: "Observe a frequência e as explicações mais comuns." },
        { key: "gptPossibilidade", label: "B1 · A possibilidade (Kierkegaard — ChatGPT): O que se tornaria concreto, irreversível ou de minha responsabilidade caso eu finalmente tomasse a decisão que venho adiando?", type: "textarea", placeholder: "O que mudaria de fato depois da decisão?" },
        { key: "gptFuga", label: "B2 · A fuga (Fromm — ChatGPT): Em quais situações entrego a outras pessoas, hábitos ou sistemas a responsabilidade de pensar e decidir por mim? Que segurança encontro nisso?", type: "textarea", placeholder: "Pessoas, hábitos ou sistemas — e a segurança que oferecem." },
        { key: "gptIdentidade", label: "B3 · A identidade (Rollo May — ChatGPT): Quais dos meus desejos permaneceriam se ninguém pudesse conhecer, admirar ou aprovar minhas realizações?", type: "textarea", placeholder: "Desejos que continuariam sem plateia." },
        { key: "gptPotencialidade", label: "B4 · A potencialidade (Maslow — ChatGPT): O que me inquieta mais: descobrir que não possuo determinada capacidade ou descobrir que a possuo e ter de assumir as responsabilidades decorrentes dela?", type: "textarea", placeholder: "Qual das duas inquieta mais, e em que situação?" },
        { key: "gptFuncao", label: "B5 · A função do comportamento (integração — ChatGPT): Quando interrompo uma atividade para buscar prazer imediato, o que eu estava sentindo nos instantes anteriores: angústia, tédio, solidão, insegurança, cansaço ou medo de falhar? O que mudou depois?", type: "textarea", placeholder: "Antes: ... / Depois: ..." }
      ]
    },
    {
      id: "desabstracao_autossabotagem",
      shortLabel: "13. Desabstração & Anti-Autossabotagem",
      title: "13. Desabstração em 3 Passos & Freio na Autossabotagem (Reentrada em 2 Minutos)",
      citation: "Carga cognitiva (Sweller, 1988) · Função executiva / memória de trabalho (Baddeley, 2007) · Cognitive offloading (Risko & Gilbert, 2016) · Ativação Comportamental (Dimidjian et al., 2006) · Implementation intentions (Gollwitzer, 1999)",
      intro: "Para quando uma tarefa dá 'parafuso' e a saída rápida é mandar a IA fazer, ou quando aparece a vontade de largar tudo para se machucar. O objetivo não é se cobrar: é transformar o abstrato em um passo concreto e manter o fio vivo com uma versão mínima de 2 minutos, sem punição e sem voltar ao zero.",
      fields: [
        { key: "tarefaAbstrata", label: "1 · Qual tarefa abstrata me deu 'parafuso' hoje (estudo, código, leitura, jogo, arte)?", type: "textarea", placeholder: "Ex.: ler o capítulo 2 / começar um código / entender um enunciado" },
        { key: "passoConcreto", label: "2 · Desabstração: qual é o menor passo concreto de 5 minutos que eu faço SEM IA antes de pedir ajuda?", type: "textarea", placeholder: "Ex.: escrever em 1 linha o que o parágrafo diz, com minhas palavras" },
        { key: "sinalAutossabotagem", label: "3 · Sinal de autossabotagem ('quero largar tudo para me machucar'): o que disparou isso agora?", type: "textarea", placeholder: "Ex.: errei duas vezes seguidas e pensei que não adianta continuar" },
        { key: "reentradaMinima", label: "4 · Reentrada sem punição: qual é a versão mínima de 2 minutos que mantém o fio vivo hoje?", type: "textarea", placeholder: "Ex.: abrir o material e ler só o título e a primeira frase; marcar no Diário" }
      ]
    }
  ];

  function getById(id) {
    return DEFINITIONS.find((d) => d.id === id) || DEFINITIONS[0];
  }

  function countAllEntries(exercisesMap) {
    if (!exercisesMap || typeof exercisesMap !== "object") return 0;
    let total = 0;
    for (const def of DEFINITIONS) {
      const arr = exercisesMap[def.id];
      if (Array.isArray(arr)) total += arr.length;
    }
    return total;
  }

  function buildFullDossier(state, DATA, todayIsoStr) {
    const lines = [
      "# DOSSIÊ CONSOLIDADO — PDI BASEADO EM EVIDÊNCIAS (90 DIAS)",
      "- **Documento:** Dossiê Pessoal (PDI 90 Dias)",
      "- **Data de exportação:** " + todayIsoStr,
      "- **Aviso:** Registro estruturado de autorrastreio e exercícios comportamentais (não constitui diagnóstico clínico).",
      ""
    ];

    // 1. Testes Psicométricos
    lines.push("## 1. Bateria de 4 Testes (Histórico)");
    if (!state.testHistory || !state.testHistory.length) {
      lines.push("_Nenhum teste salvo no histórico até o momento._");
    } else {
      for (const h of state.testHistory) {
        let extra = "";
        if (h.extra && typeof h.extra.item9 === "number") extra = " | PHQ-9 Item 9: " + h.extra.item9;
        if (h.extra && typeof h.extra.compulsao === "number") {
          extra = " | Compulsão: " + h.extra.compulsao + "/32 · Aprovação: " + h.extra.aprovacao + "/8";
        }
        lines.push("- **" + h.date + " · " + h.testId.toUpperCase() + ":** " + h.total + " — " + h.band + extra);
      }
    }
    lines.push("");

    // 2. Plano de Segurança
    lines.push("## 2. Plano de Segurança (Stanley-Brown)");
    const sf = state.safety || {};
    lines.push("- **Sinais iniciais:** " + (sf.signals || "_não preenchido_"));
    lines.push("- **Ações de desaceleração (sem telas):** " + (sf.coping || "_não preenchido_"));
    lines.push("- **Contatos de confiança / CAPS / Psiquiatra:** " + (sf.contacts || "_não preenchido_"));
    lines.push("");

    // 3. Planos Se -> Então
    lines.push("## 3. Planos Se → Então (Implementation Intentions)");
    if (!state.ifThen || !state.ifThen.length) {
      lines.push("_Nenhum plano salvo._");
    } else {
      for (const p of state.ifThen) {
        lines.push("- **SE** " + p.trigger + " → **ENTÃO** " + p.action);
      }
    }
    lines.push("");

    // 4. Rastreador Diário
    lines.push("## 4. Resumo do Rastreador Diário");
    const trackerKeys = Object.keys(state.tracker || {}).sort().slice(-14);
    if (!trackerKeys.length) {
      lines.push("_Nenhum dia registrado ainda._");
    } else {
      for (const iso of trackerKeys) {
        const rec = state.tracker[iso];
        const done = DATA.TRACKER_HABITS.filter((h) => {
          const v = rec && rec.habits && rec.habits[h.id];
          return v === "min" || v === "target" || v === "pausa";
        }).length;
        const notePart = rec && rec.note ? " — Nota: " + rec.note.replace(/\n+/g, " ") : "";
        lines.push("- **" + iso + ":** " + done + "/6 protocolos" + notePart);
      }
    }
    lines.push("");


    // 4b. Respostas de "A Verdade" (Trilha Guiada)
    const truthMap = state.truthAnswers || {};
    const truthKeys = Object.keys(truthMap).sort();
    const hasTruth = truthKeys.some((k) => Array.isArray(truthMap[k]) && truthMap[k].length > 0);
    if (hasTruth) {
      lines.push("## Respostas de 'A Verdade' (Trilha Guiada)");
      for (const k of truthKeys) {
        const list = Array.isArray(truthMap[k]) ? truthMap[k] : [];
        if (!list.length) continue;
        const st = DATA.TRAIL_STAGES && DATA.TRAIL_STAGES.find((s) => String(s.n) === String(k));
        lines.push("", "### Etapa " + k + (st ? " — " + st.title : ""));
        for (const item of list) {
          lines.push("- **" + (item.date || "—") + ":** " + String(item.text || "").replace(/\n+/g, " "));
        }
      }
      lines.push("");
    }

    // 5. Todos os 13 Exercícios Preenchidos
    lines.push("## 5. Exercícios Clínicos Preenchidos");
    const exMap = state.exercises || {};
    let anyEx = false;
    for (const def of DEFINITIONS) {
      const entries = Array.isArray(exMap[def.id]) ? exMap[def.id] : [];
      if (!entries.length) continue;
      anyEx = true;
      lines.push("", "### " + def.title + " (" + entries.length + " registro(s))");
      for (const ent of entries) {
        lines.push("- **Data:** " + (ent.date || "—"));
        for (const f of def.fields) {
          const val = ent.values && ent.values[f.key] != null ? String(ent.values[f.key]).trim() : "";
          if (val) {
            lines.push("  - **" + f.label.replace(/:$/, "") + ":** " + val.replace(/\n+/g, " "));
          }
        }
      }
    }
    if (!anyEx) {
      lines.push("_Nenhum exercício preenchido ainda._");
    }

    return lines.join("\n");
  }

  return {
    DEFINITIONS,
    getById,
    countAllEntries,
    buildFullDossier
  };
})();
