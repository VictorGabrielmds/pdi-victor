/* ==========================================================================
   diagrams.js — 9 Cenas Animadas com Personagens + Diagramas Científicos SVG Interativos + Metadados dos Nós
   Cada nó clicável abre mecanismo, evidência, ação concreta e timer integrado.
   ========================================================================== */

window.PDI_DIAGRAMS = (function () {
  "use strict";

  const DIAGRAMS = {
    ciclo: {
      id: "ciclo",
      title: "1. Ciclo Funcional: Esquiva Experiencial & Reforço Negativo",
      subtitle: "Por que a fuga traz alívio imediato, mas piora a depressão e a culpa horas depois (Jacobson et al., 2001; Hayes et al., 2006).",
      defaultNode: "gatilho",
      timer: null,
      nodes: {
        gatilho: {
          title: "1. Gatilho Interno ou Externo",
          badge: "Antecedente",
          badgeClass: "badge-sky",
          mechanism: "Um evento real (travar em um parágrafo, tédio à noite, lembrança do término, falta de sono/remédio) ativa desconforto fisiológico e pensamentos autocríticos.",
          evidence: "Jacobson, Martell & Dimidjian (2001): a depressão se mantém menos pelo evento inicial e mais pelo padrão de resposta que se segue.",
          steps: [
            "Nomeie o gatilho em 1 frase factual ('travei no parágrafo 2' em vez de 'sou burro').",
            "Cheque o chão fisiológico: tomou a medicação prescrita? Dormiu < 6h?",
            "Lembre-se: desconforto inicial é dado neutro, não ordem para fugir."
          ]
        },
        esquiva: {
          title: "2. Resposta de Esquiva (Fuga)",
          badge: "Comportamento-problema",
          badgeClass: "badge-rose",
          mechanism: "Para desligar o desconforto rápido, o cérebro recorre a anestésicos de baixo atrito: abrir jogos, pornografia/sexo impulsivo, buscar validação feminina ou delegar tudo à IA.",
          evidence: "Hayes et al. (2006): a esquiva experiencial reduz a dor por minutos, mas estreita drasticamente o repertório de vida.",
          steps: [
            "Crie atrito físico: celular fora da cama, jogos fechados até cumprir o Protocolo Mínimo.",
            "Acione um plano 'Se → Então' pré-definido antes de negociar com a vontade.",
            "Adie a fuga por 3 minutos (Timer de Urge Surfing ou Anti-Travamento)."
          ]
        },
        alivio: {
          title: "3. Alívio Imediato (Reforço Negativo)",
          badge: "Armadilha Neural",
          badgeClass: "badge-amber",
          mechanism: "A retirada rápida do desprazer fortalece a conexão neural (reforço negativo). O cérebro aprende: 'da próxima vez que doer, fuja ainda mais rápido'.",
          evidence: "Princípio clássico de aprendizagem operante aplicado à depressão clínica (Dimidjian et al., 2006).",
          steps: [
            "Reconheça o alívio de 10 minutos como um empréstimo com juros altos.",
            "Não confunda redução momentânea de tensão com solução do problema.",
            "Observe o horário em que esse pico acontece para ajustar o ambiente."
          ]
        },
        custo: {
          title: "4. Custo Tardio (Culpa & Queda de Autoeficácia)",
          badge: "Consequência",
          badgeClass: "badge-rose",
          mechanism: "Horas depois surgem tarefas acumuladas, vergonha, sensação de incapacidade e pensamentos globais ('sou um peso vivo'), realimentando o próximo gatilho.",
          evidence: "Marlatt & Donovan (2005): o Efeito da Violação da Abstinência transforma 1 deslize em abandono completo da semana.",
          steps: [
            "Corte a autoflagelação: culpa extrema gera mais esquiva, não disciplina.",
            "Aplique a regra operacional: nunca falhar 2 dias seguidos.",
            "Retome na próxima janela com a menor ação do Protocolo Mínimo."
          ]
        },
        saida: {
          title: "Rota de Saída: Ativação Comportamental (TRAC)",
          badge: "Intervenção Científica",
          badgeClass: "badge-emerald",
          mechanism: "Substitui a esquiva por uma micro-ação orientada por plano (5–15 min). O humor melhora DEPOIS da ação, não antes.",
          evidence: "Dimidjian et al. (2006): Ativação Comportamental empatou com antidepressivo em depressão moderada/grave.",
          steps: [
            "Execute apenas o Protocolo Mínimo (ex.: 5 min de leitura ou 10 min de caminhada).",
            "Meça o desconforto antes e depois de 10 minutos.",
            "Registre no Rastreador para construir evidência visual de continuidade."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama do Ciclo de Esquiva e Reforço Negativo">
          <defs>
            <marker id="arrRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rose)"/>
            </marker>
            <marker id="arrEm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/>
            </marker>
          </defs>

          <!-- Setas do ciclo vicioso -->
          <path d="M 245 75 L 435 75" stroke="var(--rose)" stroke-width="2.2" fill="none" marker-end="url(#arrRose)"/>
          <path d="M 555 118 L 555 198" stroke="var(--rose)" stroke-width="2.2" fill="none" marker-end="url(#arrRose)"/>
          <path d="M 435 245 L 245 245" stroke="var(--rose)" stroke-width="2.2" fill="none" marker-end="url(#arrRose)"/>
          <path d="M 135 198 L 135 118" stroke="var(--rose)" stroke-width="2.2" fill="none" marker-end="url(#arrRose)"/>

          <!-- Seta da saída -->
          <path d="M 135 118 C 135 160, 290 310, 345 335" stroke="var(--emerald)" stroke-width="2.6" stroke-dasharray="6 4" fill="none" marker-end="url(#arrEm)"/>
          <text x="275" y="160" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">CICLO DE REFORÇO NEGATIVO</text>

          <!-- Nó 1: Gatilho -->
          <g class="${cls("gatilho")}" data-node="gatilho">
            <rect x="30" y="35" width="210" height="78" rx="12" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
            <text x="48" y="61" fill="var(--sky)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. GATILHO</text>
            <text x="48" y="81" fill="var(--text)" font-size="13" font-weight="700">Travamento, tédio ou culpa</text>
            <text x="48" y="99" fill="var(--text-muted)" font-size="11">Ativa desconforto interno</text>
          </g>

          <!-- Nó 2: Esquiva -->
          <g class="${cls("esquiva")}" data-node="esquiva">
            <rect x="440" y="35" width="230" height="78" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/>
            <text x="458" y="61" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. RESPOSTA DE ESQUIVA</text>
            <text x="458" y="81" fill="var(--text)" font-size="13" font-weight="700">Jogos, sexo/aprovação, IA</text>
            <text x="458" y="99" fill="var(--text-muted)" font-size="11">Fuga imediata do desprazer</text>
          </g>

          <!-- Nó 3: Alívio -->
          <g class="${cls("alivio")}" data-node="alivio">
            <rect x="440" y="205" width="230" height="78" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="458" y="231" fill="var(--accent-text)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. ALÍVIO CURTO (5–20 MIN)</text>
            <text x="458" y="251" fill="var(--text)" font-size="13" font-weight="700">Reforço Negativo</text>
            <text x="458" y="269" fill="var(--text-muted)" font-size="11">Cérebro grava a fuga como saída</text>
          </g>

          <!-- Nó 4: Custo -->
          <g class="${cls("custo")}" data-node="custo">
            <rect x="30" y="205" width="210" height="78" rx="12" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="2"/>
            <text x="48" y="231" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">4. CUSTO TARDIO</text>
            <text x="48" y="251" fill="var(--text)" font-size="13" font-weight="700">Vergonha &amp; estagnação</text>
            <text x="48" y="269" fill="var(--text-muted)" font-size="11">Alimenta o próximo gatilho</text>
          </g>

          <!-- Nó 5: Saída -->
          <g class="${cls("saida")}" data-node="saida">
            <rect x="195" y="320" width="330" height="72" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/>
            <text x="215" y="345" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">SAÍDA CIENTÍFICA · ATIVAÇÃO COMPORTAMENTAL</text>
            <text x="215" y="366" fill="var(--text)" font-size="13" font-weight="700">Protocolo Mínimo (5–15 min) + Plano Se → Então</text>
            <text x="215" y="382" fill="var(--text-muted)" font-size="11">Clique para ver os 3 passos práticos</text>
          </g>
        </svg>`;
      }
    },

    urge: {
      id: "urge",
      title: "2. Curva da Fissura (Urge Surfing — Marlatt)",
      subtitle: "Todo impulso tem subida, pico e queda natural em minutos se você não o alimentar. Clique nos pontos da curva ou use o timer guiado.",
      defaultNode: "pico",
      timer: {
        id: "urge",
        label: "Timer de Urge Surfing (Respiração 4s–6s)",
        presets: [
          { label: "3 min (Mínimo)", seconds: 180 },
          { label: "10 min (Onda Completa)", seconds: 600 }
        ],
        withBreath: true
      },
      nodes: {
        disparo: {
          title: "Minuto 0–2: Disparo da Fissura",
          badge: "Início da Onda",
          badgeClass: "badge-sky",
          mechanism: "Gatilho (tédio, solidão, tela à noite, frustração) dispara ativação autonômica e urgência dopaminérgica.",
          evidence: "Kraus et al. (2018) e Bőthe et al. (2022): na CID-11, o comportamento sexual compulsivo opera como falha de controle inibitório frente a gatilhos afetivos/ambientais.",
          steps: [
            "Reconheça em voz baixa: 'Isto é uma onda de fissura, não uma necessidade real'.",
            "Afaste-se do gatilho físico (deixe o celular na mesa e levante).",
            "Inicie o timer de 3 minutos antes de tomar qualquer decisão."
          ]
        },
        pico: {
          title: "Minuto 3–7: Pico da Onda (Onde a Maioria Cede)",
          badge: "Ponto Crítico",
          badgeClass: "badge-rose",
          mechanism: "A mente produz a ilusão de que a urgência vai subir para sempre até você ceder. Na prática fisiológica, o sistema nervoso não sustenta o pico indefinidamente.",
          evidence: "Marlatt & Donovan (2005): observar sensações corporais sem agir (Urge Surfing) promove extinção gradual da resposta condicionada.",
          steps: [
            "Acompanhe o ritmo respiratório: 4 segundos inspirando, 6 segundos expirando.",
            "Localize onde a urgência aparece no corpo (peito, agitação nas mãos, mandíbula).",
            "Não tente 'apagar' o pensamento — apenas aguarde o ponteiro passar do pico."
          ]
        },
        queda: {
          title: "Minuto 8–15: Queda Natural & Extinção",
          badge: "Habituação",
          badgeClass: "badge-emerald",
          mechanism: "Sem reforço, a ativação autonômica cai. Cada onda atravessada sem ceder enfraquece a força do gatilho nas próximas noites.",
          evidence: "Aprendizagem inibitória: cada exposição ao impulso sem fuga cria uma nova memória competitiva de controle.",
          steps: [
            "Mude de contexto imediatamente (água fria no rosto, sair do quarto, caminhar 5 min).",
            "Marque o sucesso no Rastreador (Protocolo Mínimo cumprido).",
            "Anote em 1 linha qual foi o gatilho para fortalecer seu plano Se → Então."
          ]
        },
        ceder: {
          title: "Linha Tracejada: O que Acontece Quando Cede",
          badge: "Reforço do Ciclo",
          badgeClass: "badge-amber",
          mechanism: "Ceder corta a curva artificialmente no pico, ensinando ao cérebro que a única forma de baixar o desconforto é repetir o impulso.",
          evidence: "Reforço intermitente torna o hábito ainda mais resistente à extinção.",
          steps: [
            "Se houver deslize, evite o pensamento 'já estraguei tudo' (AVE).",
            "Feche a aba/app imediatamente sem estender o episódio.",
            "Analise qual barreira física faltou (ex.: celular na cama)."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva da Fissura Urge Surfing">
          <!-- Eixos -->
          <line x1="65" y1="295" x2="675" y2="295" stroke="var(--border-strong)" stroke-width="2"/>
          <line x1="65" y1="45" x2="65" y2="295" stroke="var(--border-strong)" stroke-width="2"/>
          <text x="16" y="175" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)" transform="rotate(-90 16 175)">INTENSIDADE DA FISSURA</text>
          <text x="330" y="330" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">TEMPO (MINUTOS)</text>

          <!-- Marcações de tempo -->
          <text x="90" y="313" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">0 min</text>
          <text x="275" y="313" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">3–7 min</text>
          <text x="530" y="313" fill="var(--text-soft)" font-size="11" font-family="var(--font-mono)">10–15 min</text>

          <!-- Área sob a curva -->
          <path d="M 85 280 C 160 270, 225 75, 310 75 C 395 75, 460 240, 640 278 L 640 295 L 85 295 Z" fill="var(--indigo-soft)" opacity="0.45"/>
          <!-- Curva principal -->
          <path d="M 85 280 C 160 270, 225 75, 310 75 C 395 75, 460 240, 640 278" stroke="var(--sky)" stroke-width="3.5" fill="none"/>
          <!-- Linha de ceder -->
          <path d="M 310 75 L 365 270 L 420 270" stroke="var(--rose)" stroke-width="2.2" stroke-dasharray="6 4" fill="none"/>

          <!-- Nós clicáveis -->
          <g class="${cls("disparo")}" data-node="disparo">
            <circle cx="135" cy="245" r="14" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2.5"/>
            <text x="135" y="249" text-anchor="middle" fill="var(--sky)" font-size="11" font-weight="800">1</text>
            <rect x="85" y="175" width="132" height="44" rx="8" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="1.5"/>
            <text x="95" y="194" fill="var(--sky)" font-size="10" font-family="var(--font-mono)" font-weight="700">DISPARO (0–2m)</text>
            <text x="95" y="210" fill="var(--text)" font-size="11" font-weight="600">Gatilho + urgência</text>
          </g>

          <g class="${cls("pico")}" data-node="pico">
            <circle cx="310" cy="75" r="16" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2.5"/>
            <text x="310" y="79" text-anchor="middle" fill="var(--rose)" font-size="12" font-weight="800">2</text>
            <rect x="338" y="42" width="185" height="48" rx="8" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="1.8"/>
            <text x="350" y="61" fill="var(--rose)" font-size="10" font-family="var(--font-mono)" font-weight="700">PICO DA ONDA (3–7m)</text>
            <text x="350" y="78" fill="var(--text)" font-size="11" font-weight="600">Respirar 4s–6s sem agir</text>
          </g>

          <g class="${cls("queda")}" data-node="queda">
            <circle cx="545" cy="252" r="15" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.5"/>
            <text x="545" y="256" text-anchor="middle" fill="var(--emerald)" font-size="12" font-weight="800">3</text>
            <rect x="490" y="175" width="175" height="48" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8"/>
            <text x="502" y="194" fill="var(--emerald)" font-size="10" font-family="var(--font-mono)" font-weight="700">QUEDA NATURAL (10–15m)</text>
            <text x="502" y="211" fill="var(--text)" font-size="11" font-weight="600">Extinção do impulso</text>
          </g>

          <g class="${cls("ceder")}" data-node="ceder">
            <rect x="325" y="232" width="142" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
            <text x="335" y="251" fill="var(--accent-text)" font-size="10" font-family="var(--font-mono)" font-weight="700">SE CEDER NO PICO</text>
            <text x="335" y="267" fill="var(--text)" font-size="11" font-weight="600">Reforça a próxima onda</text>
          </g>
        </svg>`;
      }
    },

    memoria: {
      id: "memoria",
      title: "3. Memória de Trabalho & Travamento na Leitura",
      subtitle: "Por que você 'entra em parafuso' num parágrafo: sobrecarga real de memória de trabalho (Baddeley, 2007; Sweller, 1988), não defeito moral.",
      defaultNode: "gargalo",
      timer: {
        id: "antitrav",
        label: "Timer Anti-Travamento (Regra dos 3 min / Bloco 15 min)",
        presets: [
          { label: "3 min (Limite por parágrafo)", seconds: 180 },
          { label: "15 min (Bloco de Estudo)", seconds: 900 }
        ],
        withBreath: false
      },
      nodes: {
        intrinseca: {
          title: "Carga Intrínseca (Densidade do Texto)",
          badge: "Entrada 1",
          badgeClass: "badge-sky",
          mechanism: "Conceitos novos, vocabulário técnico ou frases longas exigem manter várias peças simultâneas na memória de trabalho.",
          evidence: "Sweller (1988): quando a soma das cargas ultrapassa ~4 itens simultâneos, a compreensão trava.",
          steps: [
            "Reduza a unidade: leia 1 parágrafo por vez, não '1 capítulo'.",
            "Use um exemplo resolvido antes de enfrentar teoria pura.",
            "Escreva termos novos no papel para tirar da cabeça."
          ]
        },
        ruido: {
          title: "Carga Estranha (Distração + Autocrítica + Sono Ruim)",
          badge: "Entrada 2 (Vilão)",
          badgeClass: "badge-rose",
          mechanism: "Notificações, cansaço e o diálogo interno ('não consigo entender nada, sou burro') consomem preciosa capacidade do executivo central.",
          evidence: "Baddeley (2007) e Safren et al. (2010): ansiedade e distratibilidade competem diretamente pelos mesmos recursos da compreensão leitora.",
          steps: [
            "Celular em outro cômodo ou modo avião durante o bloco de 15 min.",
            "Use um papel de 'despejo de distração' para anotar impulsos sem parar.",
            "Leia trechos difíceis em voz baixa para ocupar a alça fonológica."
          ]
        },
        gargalo: {
          title: "Gargalo da Memória de Trabalho (~4 blocos)",
          badge: "Onde Ocorre o Parafuso",
          badgeClass: "badge-amber",
          mechanism: "Quando Entrada 1 + Entrada 2 excedem o limite, ocorre saturação: você relê a mesma frase 5 vezes sem absorver nada e sente frustração aguda.",
          evidence: "Teoria da Carga Cognitiva (Sweller, 1988): o travamento é um limite arquitetural do cérebro humano, agravado por TDAH/depressão.",
          steps: [
            "Regra dos 3 minutos: travou por 3 min? PARE de reler.",
            "Marque '?' na margem e escreva a dúvida exata em 1 linha.",
            "Avance para o próximo parágrafo — muitas vezes o contexto seguinte resolve."
          ]
        },
        recuperacao: {
          title: "Saída: Recuperação Ativa (Memória de Longo Prazo)",
          badge: "Consolidação",
          badgeClass: "badge-emerald",
          mechanism: "Fechar o texto e explicar em 1–3 frases próprias obriga o cérebro a organizar o conceito e gravá-lo na memória de longo prazo.",
          evidence: "Roediger & Karpicke (2006) e Dunlosky et al. (2013): prática de recuperação produz ~50% mais retenção em 1 semana do que reler.",
          steps: [
            "Ao fim do bloco de 15 min, feche o livro/PDF.",
            "Escreva ou fale em voz alta 2 ideias que entendeu.",
            "Crie 2 perguntas curtas para revisar amanhã (espaçamento)."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de Memória de Trabalho e Carga Cognitiva">
          <defs>
            <marker id="arrSky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--sky)"/>
            </marker>
            <marker id="arrEm3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/>
            </marker>
          </defs>

          <!-- Setas -->
          <path d="M 220 95 L 272 150" stroke="var(--sky)" stroke-width="2.2" fill="none" marker-end="url(#arrSky)"/>
          <path d="M 220 245 L 272 190" stroke="var(--rose)" stroke-width="2.2" fill="none" marker-end="url(#arrSky)"/>
          <path d="M 455 170 L 502 170" stroke="var(--emerald)" stroke-width="2.5" fill="none" marker-end="url(#arrEm3)"/>

          <!-- Entrada 1 -->
          <g class="${cls("intrinseca")}" data-node="intrinseca">
            <rect x="25" y="48" width="195" height="86" rx="12" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
            <text x="42" y="72" fill="var(--sky)" font-size="10" font-family="var(--font-mono)" font-weight="700">CARGA INTRÍNSECA</text>
            <text x="42" y="93" fill="var(--text)" font-size="13" font-weight="700">Texto denso / novo</text>
            <text x="42" y="112" fill="var(--text-muted)" font-size="11">Quebrar em 1 parágrafo</text>
          </g>

          <!-- Entrada 2 -->
          <g class="${cls("ruido")}" data-node="ruido">
            <rect x="25" y="205" width="195" height="86" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/>
            <text x="42" y="229" fill="var(--rose)" font-size="10" font-family="var(--font-mono)" font-weight="700">CARGA ESTRANHA</text>
            <text x="42" y="250" fill="var(--text)" font-size="13" font-weight="700">Autocrítica + celular</text>
            <text x="42" y="269" fill="var(--text-muted)" font-size="11">Rouba memória de trabalho</text>
          </g>

          <!-- Gargalo -->
          <g class="${cls("gargalo")}" data-node="gargalo">
            <rect x="275" y="102" width="180" height="136" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/>
            <text x="292" y="128" fill="var(--accent-text)" font-size="10" font-family="var(--font-mono)" font-weight="700">MEMÓRIA DE TRABALHO</text>
            <text x="292" y="152" fill="var(--text)" font-size="14" font-weight="800">Limite: ~4 itens</text>
            <text x="292" y="174" fill="var(--text-muted)" font-size="11">Lotou = "parafuso"</text>
            <text x="292" y="196" fill="var(--text)" font-size="11" font-weight="700">Regra dos 3 min:</text>
            <text x="292" y="213" fill="var(--text-muted)" font-size="11">Marcar "?" e avançar</text>
          </g>

          <!-- Saída -->
          <g class="${cls("recuperacao")}" data-node="recuperacao">
            <rect x="505" y="108" width="190" height="124" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/>
            <text x="522" y="133" fill="var(--emerald)" font-size="10" font-family="var(--font-mono)" font-weight="700">LONGO PRAZO</text>
            <text x="522" y="155" fill="var(--text)" font-size="13" font-weight="700">Recuperação Ativa</text>
            <text x="522" y="175" fill="var(--text-muted)" font-size="11">Fechar texto e explicar</text>
            <text x="522" y="193" fill="var(--text-muted)" font-size="11">em 2 frases próprias</text>
            <text x="522" y="213" fill="var(--emerald)" font-size="10" font-family="var(--font-mono)" font-weight="700">+50% retenção (7d)</text>
          </g>
        </svg>`;
      }
    },

    ia: {
      id: "ia",
      title: "4. Cognitive Offloading (IA Passiva) vs. Regra 70/30",
      subtitle: "Por que mandar a IA fazer tudo gera sensação de inutilidade — e como inverter o papel com base em Bastani et al. (PNAS, 2025) e Lee et al. (CHI, 2025).",
      defaultNode: "ativa",
      timer: null,
      nodes: {
        passiva: {
          title: "Rota A: Delegação Total (IA como Muleta)",
          badge: "Prejuízo Comprovado",
          badgeClass: "badge-rose",
          mechanism: "Você cola o problema, copia a resposta pronta e pula o esforço de formulação. O resultado sai rápido, mas nenhum traço de memória ou esquema mental é formado.",
          evidence: "Bastani et al. (2025, PNAS): alunos com IA sem guardrails tiveram desempenho 17% inferior quando avaliados sem a ferramenta. Lee et al. (2025, CHI): alta confiança na IA reduziu pensamento crítico.",
          steps: [
            "Observe o padrão: entregar sem entender reforça a crença 'não sirvo para nada'.",
            "Evite prompts do tipo 'faça tudo para mim do zero'.",
            "Nunca envie código ou texto que você não consiga explicar em 30 segundos."
          ]
        },
        offloading: {
          title: "Cognitive Offloading Seletivo (Onde Delegar)",
          badge: "Uso Inteligente",
          badgeClass: "badge-sky",
          mechanism: "Delegar memória logística (alarmes, checklists, busca de sintaxe) libera energia sem prejudicar o núcleo das suas habilidades.",
          evidence: "Risko & Gilbert (2016, Trends in Cognitive Sciences): o offloading ajuda quando protege o recurso cognitivo para o julgamento central.",
          steps: [
            "Delegue: formatação, boilerplate repetitivo, lembretes de medicação e agenda.",
            "Não delegue: diagnóstico do problema, arquitetura, leitura-base e escrita de argumentos."
          ]
        },
        ativa: {
          title: "Rota B: Regra 70/30 (IA como Tutor Socrático)",
          badge: "Protocolo Recomendado",
          badgeClass: "badge-emerald",
          mechanism: "Você faz os primeiros 70% (hipótese, rascunho ou tentativa de 10 min) e usa a IA nos 30% finais para crítica, testes de borda e feedback.",
          evidence: "Roediger & Karpicke (2006) + Bastani et al. (2025): esforço prévio seguido de feedback corretivo maximiza aprendizagem duradoura.",
          steps: [
            "Passo 1 (10 min sem IA): escreva sua hipótese ou esboço imperfeito.",
            "Passo 2 (Prompt crítico): 'Aponte falhas lógicas no meu rascunho sem reescrever tudo'.",
            "Passo 3 (Fechamento): implemente a correção sozinho e resuma o porquê em 2 linhas."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre IA Passiva e Regra 70/30">
          <!-- Rota A: Passiva -->
          <g class="${cls("passiva")}" data-node="passiva">
            <rect x="25" y="25" width="670" height="92" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/>
            <text x="45" y="50" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">ROTA A · IA PASSIVA (MULETA)</text>
            <text x="45" y="74" fill="var(--text)" font-size="14" font-weight="700">Prompt direto → Copiar resposta → Zero evocação própria</text>
            <text x="45" y="96" fill="var(--text-muted)" font-size="11.5">PNAS 2025: -17% em prova sem IA · CHI 2025: queda de pensamento crítico e autoeficácia</text>
          </g>

          <!-- Meio: Offloading seletivo -->
          <g class="${cls("offloading")}" data-node="offloading">
            <rect x="135" y="134" width="450" height="66" rx="12" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
            <text x="155" y="158" fill="var(--sky)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">FILTRO · COGNITIVE OFFLOADING SELETIVO (RISKO &amp; GILBERT, 2016)</text>
            <text x="155" y="180" fill="var(--text)" font-size="12.5" font-weight="600">Delegar logística (agenda/alarmes) · Preservar esforço em habilidades-alvo</text>
          </g>

          <!-- Rota B: Ativa 70/30 -->
          <g class="${cls("ativa")}" data-node="ativa">
            <rect x="25" y="218" width="670" height="98" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.4"/>
            <text x="45" y="244" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">ROTA B · REGRA 70/30 (RECUPERAÇÃO ATIVA + CRÍTICA)</text>
            <text x="45" y="268" fill="var(--text)" font-size="14" font-weight="700">1. Seu rascunho (10 min) → 2. IA critica lacunas → 3. Você corrige e explica</text>
            <text x="45" y="291" fill="var(--text-muted)" font-size="11.5">Reconstrói autonomia técnica, memória de longo prazo e confiança em entrevistas</text>
          </g>
        </svg>`;
      }
    },

    exposicao: {
      id: "exposicao",
      title: "5. Escada de Exposição Graduada & Treino de Dicção",
      subtitle: "Ansiedade social e dicção travada melhoram por habituação e treino motor gradual (Mayo-Wilson et al., Lancet Psychiatry 2014), não por 'coragem súbita'.",
      defaultNode: "degrau1",
      timer: {
        id: "diccao",
        label: "Timer de Treino de Dicção (Leitura em Voz Alta)",
        presets: [
          { label: "2 min (Protocolo Mínimo)", seconds: 120 },
          { label: "10 min (Treino Completo)", seconds: 600 }
        ],
        withBreath: false
      },
      nodes: {
        degrau1: {
          title: "Degrau 1: Leitura Articulada Sozinho (Dias 1–14)",
          badge: "Desconforto ~2/10",
          badgeClass: "badge-sky",
          mechanism: "Treina coordenação respiração-articulação e desacelera a velocidade de fala sem pressão de audiência.",
          evidence: "Exposição inicial de baixo custo ativa aprendizado motor sem disparar fuga (Hope, Heimberg & Turk, 2019).",
          steps: [
            "Leia 10 min/dia em voz alta (ou 2 min no Protocolo Mínimo).",
            "Articule claramente finais de palavras e pausas na pontuação.",
            "Não volte atrás para corrigir tropeços — siga o fluxo."
          ]
        },
        degrau2: {
          title: "Degrau 2: Gravação de 2 Minutos Sem Script (Dias 15–30)",
          badge: "Desconforto ~4/10",
          badgeClass: "badge-sky",
          mechanism: "Permite ouvir a própria voz com critério técnico objetivo (ritmo, clareza, pausas) em vez de julgamento emocional.",
          evidence: "Feedback em vídeo/áudio na TCC corrige distorções de autoimagem na ansiedade social.",
          steps: [
            "Escolha 1 assunto técnico que estudou na semana e explique por 2 min.",
            "Ouça buscando apenas 1 ajuste (ex.: falar 15% mais devagar).",
            "Compare a gravação da Semana 4 com a Semana 1."
          ]
        },
        degrau3: {
          title: "Degrau 3: Micro-Interação Planejada 1-a-1 (Dias 31–45)",
          badge: "Desconforto ~5/10",
          badgeClass: "badge-amber",
          mechanism: "Testa na prática previsões catastróficas ('vão achar estranho') em contextos reais curtos.",
          evidence: "Mayo-Wilson et al. (2014): exposição com experimentos comportamentais é o componente mais eficaz para ansiedade social.",
          steps: [
            "Faça 1 pergunta curta ou comentário objetivo para um colega/atendente por semana.",
            "Mantenha contato visual por 2–3 segundos sem acelerar a fala.",
            "Observe o resultado real vs. o que você temia."
          ]
        },
        degrau4: {
          title: "Degrau 4: Fala Curta em Reunião ou Grupo Pequeno (Dias 46–70)",
          badge: "Desconforto ~7/10",
          badgeClass: "badge-amber",
          mechanism: "Permite experimentar o pico e a queda da ansiedade durante a fala (habituação in vivo).",
          evidence: "Permanecer na situação até a ansiedade cair evita reforço negativo da esquiva.",
          steps: [
            "Prepare 3 tópicos-chave (não decore texto palavra por palavra).",
            "Fale nos primeiros 15 min da reunião para não acumular ansiedade antecipatória.",
            "Aceite tremor ou voz tensa nos primeiros 30s — ela estabiliza."
          ]
        },
        degrau5: {
          title: "Degrau 5: Apresentação ou Simulação de Entrevista (Dias 71–90)",
          badge: "Desconforto ~8/10",
          badgeClass: "badge-emerald",
          mechanism: "Consolida competência comunicativa transferível para entrevistas remotas e apresentações profissionais.",
          evidence: "Generalização contextual da exposição graduada reduz recaída de evitação.",
          steps: [
            "Apresente seu projeto autoral da Fase 3 em 5–10 minutos (gravado ou ao vivo).",
            "Responda 3 perguntas imprevistas usando pausa de 2 segundos antes de falar.",
            "Registre a evolução objetiva no fechamento dos 90 dias."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escada de Exposição Graduada em 5 Degraus">
          <text x="30" y="34" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">CLIQUE EM CADA DEGRAU PARA VER O PROTOCOLO E USAR O TIMER DE DICÇÃO</text>

          <g class="${cls("degrau1")}" data-node="degrau1">
            <rect x="30" y="255" width="128" height="72" rx="10" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
            <text x="42" y="278" fill="var(--sky)" font-size="10" font-family="var(--font-mono)" font-weight="700">DEGRAU 1</text>
            <text x="42" y="297" fill="var(--text)" font-size="12" font-weight="700">Voz alta sozinho</text>
            <text x="42" y="314" fill="var(--text-muted)" font-size="10.5">2–10 min/dia</text>
          </g>

          <g class="${cls("degrau2")}" data-node="degrau2">
            <rect x="166" y="208" width="128" height="72" rx="10" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
            <text x="178" y="231" fill="var(--sky)" font-size="10" font-family="var(--font-mono)" font-weight="700">DEGRAU 2</text>
            <text x="178" y="250" fill="var(--text)" font-size="12" font-weight="700">Áudio de 2 min</text>
            <text x="178" y="267" fill="var(--text-muted)" font-size="10.5">Revisão objetiva</text>
          </g>

          <g class="${cls("degrau3")}" data-node="degrau3">
            <rect x="302" y="160" width="128" height="72" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="314" y="183" fill="var(--accent-text)" font-size="10" font-family="var(--font-mono)" font-weight="700">DEGRAU 3</text>
            <text x="314" y="202" fill="var(--text)" font-size="12" font-weight="700">Interação 1-a-1</text>
            <text x="314" y="219" fill="var(--text-muted)" font-size="10.5">1x por semana</text>
          </g>

          <g class="${cls("degrau4")}" data-node="degrau4">
            <rect x="438" y="112" width="128" height="72" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="450" y="135" fill="var(--accent-text)" font-size="10" font-family="var(--font-mono)" font-weight="700">DEGRAU 4</text>
            <text x="450" y="154" fill="var(--text)" font-size="12" font-weight="700">Fala em grupo</text>
            <text x="450" y="171" fill="var(--text-muted)" font-size="10.5">3 tópicos curtos</text>
          </g>

          <g class="${cls("degrau5")}" data-node="degrau5">
            <rect x="574" y="64" width="128" height="72" rx="10" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/>
            <text x="586" y="87" fill="var(--emerald)" font-size="10" font-family="var(--font-mono)" font-weight="700">DEGRAU 5</text>
            <text x="586" y="106" fill="var(--text)" font-size="12" font-weight="700">Apresentação</text>
            <text x="586" y="123" fill="var(--text-muted)" font-size="10.5">Entrevista 10m</text>
          </g>
        </svg>`;
      }
    },

    crise: {
      id: "crise",
      title: "6. Crise & Visão em Túnel (Plano de Segurança · Stanley-Brown)",
      subtitle: "Como a sobrecarga estreita o campo de visão (constrição cognitiva) e como cada passo clínico reabre o horizonte com segurança (Stanley & Brown, 2012).",
      defaultNode: "tunel",
      timer: { label: "Respiração de Desaceleração (3 min)", withBreath: true, presets: [{ label: "3 min", seconds: 180 }] },
      nodes: {
        tunel: {
          title: "1. Reconhecer a Visão em Túnel",
          badge: "Estado Temporário",
          badgeClass: "badge-amber",
          mechanism: "Exaustão, privação de sono, falha na medicação prescrita e culpa intensa produzem constrição cognitiva: o campo de atenção se estreita e o cérebro faz uma dor passageira parecer definitiva.",
          evidence: "Stanley & Brown (2012): crises de desesperança funcionam em ondas limitadas no tempo; nomear o estreitamento cognitivo reduz a fusão com pensamentos absolutos.",
          steps: [
            "Diga em voz alta: 'Estou em visão em túnel por sobrecarga — isso é temporário, não é uma sentença'.",
            "Cheque se houve falha nos medicamentos ou sono abaixo de 6 horas nas últimas 48h.",
            "Adie qualquer decisão definitiva enquanto o nível de ativação estiver alto."
          ]
        },
        corpo: {
          title: "2. Quebrar a Escalada no Corpo (Sem Telas)",
          badge: "Regulação Física",
          badgeClass: "badge-sky",
          mechanism: "No pico de sobrecarga emocional, debater pensamentos na cabeça costuma alimentar a espiral. Intervenções físicas diretas reduzem a ativação autonômica em poucos minutos.",
          evidence: "Stanley & Brown (2012) — Degraus 1 e 2 do Plano de Segurança: estratégias internas de desaceleração e segurança do ambiente.",
          steps: [
            "Lave o rosto e os pulsos com água fria por 30 segundos (reflexo de desaceleração).",
            "Saia do quarto e afaste o celular/telas por pelo menos 10 minutos.",
            "Faça 5 ciclos de respiração lenta (4s puxando pelo nariz, 6s soltando pela boca) e afaste meios de risco."
          ]
        },
        rede: {
          title: "3. Acionar a Rede Real Antes Que Piore",
          badge: "Apoio Imediato",
          badgeClass: "badge-emerald",
          mechanism: "O isolamento fecha o túnel; o contato com outro ser humano interrompe o monólogo interno e traz perspectiva externa real.",
          evidence: "Stanley & Brown (2012) — Degraus 3 a 5: acionar pessoas de confiança e serviços profissionais de crise (CVV 188, CAPS, SAMU 192).",
          steps: [
            "Envie mensagem direta para 1 pessoa de confiança ('Não estou bem hoje, podemos conversar 10 min?').",
            "Ligue 188 ou acesse cvv.org.br (CVV — atendimento gratuito e sigiloso 24h).",
            "Em risco imediato ou descompensação aguda, procure o CAPS ou acione o SAMU 192."
          ]
        },
        psiquiatra: {
          title: "4. Levar o Registro ao Psiquiatra",
          badge: "Cuidado Médico",
          badgeClass: "badge-indigo",
          mechanism: "Recaídas de humor e pensamentos de crise são sinais clínicos objetivos de que a medicação, o fornecimento contínuo ou o sono precisam de ajuste médico.",
          evidence: "Adesão contínua à farmacoterapia e acompanhamento psiquiátrico estruturado são fatores protetores centrais na prevenção de novas crises.",
          steps: [
            "Preencha o Exercício 7 (Roteiro para o Psiquiatra) na aba Exercícios.",
            "Exporte o Dossiê Consolidado (.md) ou imprima o resumo clínico para levar na consulta.",
            "Peça orientação sobre acesso contínuo à medicação prescrita via UBS/REMUME, CAPS ou Farmácia Estadual."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano de Segurança Stanley-Brown e Visão em Túnel">
          <defs>
            <marker id="arrCrise" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/>
            </marker>
          </defs>
          <path d="M 335 72 L 385 72" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrCrise)"/>
          <path d="M 540 124 L 540 164" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrCrise)"/>
          <path d="M 385 218 L 335 218" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrCrise)"/>
          <g class="${cls("tunel")}" data-node="tunel">
            <rect x="28" y="28" width="305" height="92" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
            <text x="46" y="54" fill="var(--accent-text)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. RECONHECER A VISÃO EM TÚNEL</text>
            <text x="46" y="76" fill="var(--text)" font-size="13" font-weight="700">Sobrecarga temporária, não sentença</text>
            <text x="46" y="96" fill="var(--text-muted)" font-size="11">Falta de remédio, sono e culpa estreitam o foco</text>
          </g>
          <g class="${cls("corpo")}" data-node="corpo">
            <rect x="387" y="28" width="305" height="92" rx="12" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="2"/>
            <text x="405" y="54" fill="var(--sky)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. DESACELERAR NO CORPO (SEM TELAS)</text>
            <text x="405" y="76" fill="var(--text)" font-size="13" font-weight="700">Água fria · sair do quarto · 4s/6s</text>
            <text x="405" y="96" fill="var(--text-muted)" font-size="11">Afastar meios de risco e baixar ativação</text>
          </g>
          <g class="${cls("rede")}" data-node="rede">
            <rect x="387" y="172" width="305" height="92" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/>
            <text x="405" y="198" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. ACIONAR A REDE REAL</text>
            <text x="405" y="220" fill="var(--text)" font-size="13" font-weight="700">Confiança · CVV 188 · CAPS · SAMU 192</text>
            <text x="405" y="240" fill="var(--text-muted)" font-size="11">Quebrar o isolamento antes que piore</text>
          </g>
          <g class="${cls("psiquiatra")}" data-node="psiquiatra">
            <rect x="28" y="172" width="305" height="92" rx="12" fill="var(--bg-card)" stroke="var(--indigo)" stroke-width="2.2"/>
            <text x="46" y="198" fill="var(--indigo)" font-size="11" font-family="var(--font-mono)" font-weight="700">4. LEVAR REGISTRO AO PSIQUIATRA</text>
            <text x="46" y="220" fill="var(--text)" font-size="13" font-weight="700">Ajuste clínico, medicação e sono</text>
            <text x="46" y="240" fill="var(--text-muted)" font-size="11">Use o Exercício 7 + Dossiê Consolidado</text>
          </g>
        </svg>`;
      }
    },

    psicanalise: {
      id: "psicanalise",
      title: "7. Psicanálise: Compulsão à Repetição, Falso Self e Elaboração",
      subtitle: "Por que o que não ganha palavras se repete como ato e como a simbolização quebra a máscara do Falso Self (Freud, 1914; Winnicott, 1965; Shedler, 2010).",
      defaultNode: "repeticao",
      timer: null,
      nodes: {
        repeticao: {
          title: "1. Compulsão à Repetição (Freud)",
          badge: "Padrão Inconsciente",
          badgeClass: "badge-rose",
          mechanism: "Aquilo que não foi simbolizado e elaborado em palavras tende a ser reencenado em atos (acting-out): o mesmo roteiro de fuga, autossabotagem ou conflito nos vínculos volta a ocorrer.",
          evidence: "Freud (1914, 'Recordar, Repetir e Elaborar'); Shedler (2010) & Leichsenring et al. (2023): trabalhar padrões relacionais recorrentes gera mudança duradoura.",
          steps: [
            "Identifique o roteiro que se repete (não apenas o episódio isolado de hoje).",
            "Pergunte: 'Onde já vivi esse mesmo final de culpa, fuga ou rejeição antes?'",
            "Registre o padrão no Exercício 8 (Mapa de Repetição & Falso Self)."
          ]
        },
        falsoself: {
          title: "2. Falso Self & Busca de Aprovação (Winnicott)",
          badge: "Máscara Social",
          badgeClass: "badge-amber",
          mechanism: "Para evitar rejeição, constrói-se uma máscara adaptativa (Falso Self) voltada a agradar ou impressionar. Essa performance exige energia constante e gera sensação de vazio e farsa.",
          evidence: "Winnicott (1965, 'O Ambiente e os Processos de Maturação'): o Falso Self protege o núcleo vulnerável, mas impede vitalidade e autenticidade.",
          steps: [
            "Note quando a busca por aprovação feminina ou social vira tentativa de provar que você tem valor.",
            "Separe 'o que eu quero de verdade' de 'o que faria alguém me aprovar'.",
            "Permita-se 1 gesto honesto sem performance nesta semana."
          ]
        },
        afeto: {
          title: "3. O Afeto Real Por Baixo do Impulso",
          badge: "Camada Profunda",
          badgeClass: "badge-sky",
          mechanism: "Sob o impulso (jogos, sexo compulsivo, autocrítica dura) há um afeto primário difícil de tolerar: solidão, vergonha, luto pelo término ou medo de abandono (Bowlby, 1988).",
          evidence: "Clínica psicodinâmica e teoria do apego (Bowlby, 1988): sintomas impulsivos frequentemente funcionam como reguladores precários de dor relacional.",
          steps: [
            "Antes de agir no impulso, pause 60 segundos e nomeie a emoção exata no corpo.",
            "Diferencie raiva/urgência (superfície) de tristeza, solidão ou medo (raiz).",
            "Tolere sentir o afeto sem precisar apagá-lo na hora."
          ]
        },
        simbolizacao: {
          title: "4. Simbolização & Mentalização (Elaborar em Palavras)",
          badge: "Elaboração",
          badgeClass: "badge-emerald",
          mechanism: "Quando o afeto ganha linguagem e contexto ('estou sentindo rejeição e medo'), o sistema deixa de precisar atuar no impulso. Elaborar transforma sintoma em escolha consciente.",
          evidence: "Shedler (2010) & Fonagy (mentalização): colocar estados internos em palavras reduz atuação impulsiva e aumenta autonomia emocional.",
          steps: [
            "Escreva 3 linhas honestas no Exercício 8 antes de ceder ao impulso.",
            "Observe como o impulso perde força quando o sentimento real é nomeado.",
            "Leve os padrões recorrentes para elaboração clínica contínua."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Psicanálise: Compulsão à Repetição, Falso Self e Elaboração">
          <defs><marker id="arrPsi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--sky)"/></marker></defs>
          <path d="M 335 72 L 385 72" stroke="var(--sky)" stroke-width="2.2" fill="none" marker-end="url(#arrPsi)"/>
          <path d="M 540 124 L 540 164" stroke="var(--sky)" stroke-width="2.2" fill="none" marker-end="url(#arrPsi)"/>
          <path d="M 385 218 L 335 218" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrPsi)"/>
          <g class="${cls("repeticao")}" data-node="repeticao"><rect x="28" y="28" width="305" height="92" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/><text x="46" y="54" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. COMPULSÃO À REPETIÇÃO</text><text x="46" y="76" fill="var(--text)" font-size="13" font-weight="700">O não-dito volta como ato</text><text x="46" y="96" fill="var(--text-muted)" font-size="11">Mesmo roteiro em vínculos e fugas (Freud)</text></g>
          <g class="${cls("falsoself")}" data-node="falsoself"><rect x="387" y="28" width="305" height="92" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="405" y="54" fill="var(--accent-text)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. FALSO SELF (WINNICOTT)</text><text x="405" y="76" fill="var(--text)" font-size="13" font-weight="700">Máscara de aprovação externa</text><text x="405" y="96" fill="var(--text-muted)" font-size="11">Consome energia e gera sensação de farsa</text></g>
          <g class="${cls("afeto")}" data-node="afeto"><rect x="387" y="172" width="305" height="92" rx="12" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="2"/><text x="405" y="198" fill="var(--sky)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. AFETO REAL POR BAIXO</text><text x="405" y="220" fill="var(--text)" font-size="13" font-weight="700">Tristeza, vergonha, medo de rejeição</text><text x="405" y="240" fill="var(--text-muted)" font-size="11">Impulso age como curto-circuito da dor</text></g>
          <g class="${cls("simbolizacao")}" data-node="simbolizacao"><rect x="28" y="172" width="305" height="92" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/><text x="46" y="198" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">4. SIMBOLIZAÇÃO &amp; ELABORAÇÃO</text><text x="46" y="220" fill="var(--text)" font-size="13" font-weight="700">Colocar o afeto em palavras</text><text x="46" y="240" fill="var(--text-muted)" font-size="11">Quebra a repetição (Exercício 8)</text></g>
        </svg>`;
      }
    },

    humanismo: {
      id: "humanismo",
      title: "8. Psicologia Humanista: Self Real vs. Self Ideal e Congruência",
      subtitle: "Como condições de valor criam vergonha paralisante e como a congruência libera a mudança real (Carl Rogers, 1961; Elliott et al., 2021).",
      defaultNode: "condicoes",
      timer: null,
      nodes: {
        condicoes: {
          title: "1. Condições de Valor (Rogers)",
          badge: "Exigência Externa",
          badgeClass: "badge-amber",
          mechanism: "Regras internalizadas de que você só teria valor se cumprisse um ideal rígido (perfeição, aprovação total, nunca falhar). Quando a vida foge do roteiro, o valor próprio desaba.",
          evidence: "Carl Rogers (1961, 'Tornar-se Pessoa'): condições de valor distorcem a experiência organísmica e alimentam autocrítica crônica.",
          steps: [
            "Liste as regras invisíveis de valor ('eu só presto se...').",
            "Pergunte: de onde veio essa régua? Ela ajuda você a agir ou só paralisa?",
            "Troque aprovação condicionada por respeito baseado em fatos."
          ]
        },
        incongruencia: {
          title: "2. Incongruência: Abismo Self Ideal × Self Real",
          badge: "Conflito Interno",
          badgeClass: "badge-rose",
          mechanism: "Quanto maior a distância entre o Self Ideal inatingível e o Self Real de hoje, maiores a vergonha, a ansiedade e a vontade de se esconder em fugas.",
          evidence: "Elliott et al. (2021): reduzir incongruência e autocrítica severa está diretamente associado à melhora sustentada em depressão e autoestima.",
          steps: [
            "Observe o abismo sem se atacar: o sofrimento vem da distância da régua, não de 'ser defeituoso'.",
            "Compare-se com sua linha de base real de ontem, não com um ideal fictício.",
            "Registre esse contraste no Exercício 9."
          ]
        },
        paradoxo: {
          title: "3. O Paradoxo da Mudança (Aceitar para Transformar)",
          badge: "Ponto de Virada",
          badgeClass: "badge-sky",
          mechanism: "Rogers descreveu: 'Quando me aceito exatamente como sou, então posso mudar'. Rejeitar o Self Real ('sou um coitado') trava a energia; enxergar o ponto real libera movimento.",
          evidence: "Psicologia Humanista (Rogers, 1961): autoaceitação honesta não é acomodação — é o pré-requisito psicológico para crescer sem colapsar.",
          steps: [
            "Substitua rótulos humilhantes por fatos objetivos do seu ponto de partida atual.",
            "Reconheça o que você já construiu (ensino médio, trabalho em TI/IA, buscar ajuda médica).",
            "Aceite o limite de hoje para planejar o degrau real de amanhã."
          ]
        },
        congruencia: {
          title: "4. Congruência & Escolhas Autênticas",
          badge: "Integração",
          badgeClass: "badge-emerald",
          mechanism: "Os dois círculos se aproximam: o que você pensa, sente e faz passa a caminhar na mesma direção, sem precisar impressionar ninguém.",
          evidence: "Elliott et al. (2021): maior congruência reduz esgotamento emocional e fortalece vínculos genuínos.",
          steps: [
            "Escolha 1 ação hoje alinhada ao que importa para você, mesmo sem aplauso.",
            "Fale com honestidade sobre seus limites sem máscara.",
            "Revise seu Diário de Congruência (Exercício 9) toda semana."
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Psicologia Humanista: Self Real vs Self Ideal e Congruência">
          <defs><marker id="arrHum" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/></marker></defs>
          <path d="M 335 72 L 385 72" stroke="var(--emerald)" stroke-width="2.2" fill="none" marker-end="url(#arrHum)"/>
          <path d="M 540 124 L 540 164" stroke="var(--emerald)" stroke-width="2.2" fill="none" marker-end="url(#arrHum)"/>
          <path d="M 385 218 L 335 218" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrHum)"/>
          <g class="${cls("condicoes")}" data-node="condicoes"><rect x="28" y="28" width="305" height="92" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="46" y="54" fill="var(--accent-text)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. CONDIÇÕES DE VALOR</text><text x="46" y="76" fill="var(--text)" font-size="13" font-weight="700">Régua rígida: ITA, perfeição</text><text x="46" y="96" fill="var(--text-muted)" font-size="11">Aprovação condicionada gera medo de falhar</text></g>
          <g class="${cls("incongruencia")}" data-node="incongruencia"><rect x="387" y="28" width="305" height="92" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/><text x="405" y="54" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. INCONGRUÊNCIA (ABISMO)</text><text x="405" y="76" fill="var(--text)" font-size="13" font-weight="700">Self Ideal × Self Real distantes</text><text x="405" y="96" fill="var(--text-muted)" font-size="11">Vergonha crônica e paralisia (Rogers)</text></g>
          <g class="${cls("paradoxo")}" data-node="paradoxo"><rect x="387" y="172" width="305" height="92" rx="12" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="2"/><text x="405" y="198" fill="var(--sky)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. PARADOXO DA MUDANÇA</text><text x="405" y="220" fill="var(--text)" font-size="13" font-weight="700">Enxergar o real libera ação</text><text x="405" y="240" fill="var(--text-muted)" font-size="11">Fatos honestos no lugar de humilhação</text></g>
          <g class="${cls("congruencia")}" data-node="congruencia"><rect x="28" y="172" width="305" height="92" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/><text x="46" y="198" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">4. CONGRUÊNCIA</text><text x="46" y="220" fill="var(--text)" font-size="13" font-weight="700">Respeito próprio de dentro p/ fora</text><text x="46" y="240" fill="var(--text-muted)" font-size="11">Escolhas autênticas (Exercício 9)</text></g>
        </svg>`;
      }
    },

    existencial: {
      id: "existencial",
      title: "9. Existencialismo & Logoterapia: Liberdade, Vazio e Sentido",
      subtitle: "Os 4 dados existenciais (Yalom, 1980) e a construção prática de sentido no lugar da anestesia do vazio (Frankl, 1946; Vos et al., 2015).",
      defaultNode: "liberdade",
      timer: null,
      nodes: {
        liberdade: {
          title: "1. Liberdade & Responsabilidade (Autoria)",
          badge: "Yalom · Dado 1",
          badgeClass: "badge-sky",
          mechanism: "Você não escolheu tudo o que aconteceu no passado, mas só você pode ser o autor das respostas no presente. Terceirizar a autoria ('não tenho jeito') mantém a impotência.",
          evidence: "Irvin Yalom (1980, 'Psicoterapia Existencial'): assumir responsabilidade pelas escolhas atuais é o eixo da mudança existencial.",
          steps: [
            "Troque 'eu não consigo' por 'o que estou escolhendo fazer agora nos próximos 15 minutos?'",
            "Assuma 1 decisão concreta hoje sem esperar motivação mágica.",
            "Reconheça sua autoria também ao reparar erros nos vínculos."
          ]
        },
        solidao: {
          title: "2. Solidão Existencial & Vínculos Saudáveis",
          badge: "Yalom · Dado 2",
          badgeClass: "badge-indigo",
          mechanism: "Nenhuma outra pessoa pode viver sua vida ou preencher sozinha o núcleo da sua identidade. Quando esperamos salvamento afetivo, sobrecarregamos o relacionamento.",
          evidence: "Yalom (1980): vínculos maduros surgem do encontro entre duas pessoas inteiras, não da fusão desesperada por validação.",
          steps: [
            "Diferencie estar sozinho (condição administrável) de ser indigno (pensamento distorcido).",
            "Construa rotina e identidade própria antes de buscar outro relacionamento.",
            "Cultive amizades e conversas reais fora do eixo de validação romântica."
          ]
        },
        vazio: {
          title: "3. Vazio Existencial vs. Anestesia (Frankl)",
          badge: "Logoterapia",
          badgeClass: "badge-rose",
          mechanism: "Viktor Frankl mostrou que a ausência de sentido gera 'vazio existencial' — frequentemente anestesiado com excesso de jogos, sexo impulsivo ou consumo passivo de telas.",
          evidence: "Viktor Frankl (1946) & Vos, Craig & Cooper (2015): terapias focadas em sentido reduzem sofrimento e aumentam propósito (d = 0,65).",
          steps: [
            "Quando o tédio apertar à noite, reconheça: 'isto é falta de direção, não falta de dopamina'.",
            "Pratique derreflexão: saia da ruminação sobre si mesmo engajando-se em algo útil.",
            "Mapeie no Exercício 10 qual vazio você tentou anestesiar nesta semana."
          ]
        },
        sentido: {
          title: "4. Finitude Construtiva & Sentido Prático",
          badge: "Autoria de Vida",
          badgeClass: "badge-emerald",
          mechanism: "O tempo de vida é limitado — e é justamente isso que dá peso real às escolhas de hoje. Segundo Frankl, sentido nasce em 3 vias: uma obra, um vínculo genuíno e a postura ética diante das dificuldades.",
          evidence: "Frankl (1946) & Yalom (1980): consciência construtiva da finitude orienta prioridades reais para viver com mais presença e responsabilidade.",
          steps: [
            "Defina 1 micro-obra concreta para os próximos 7 dias (estudo, projeto técnico ou serviço real).",
            "Escolha 1 gesto de cuidado genuíno com alguém da sua rede real.",
            "Feche o domingo perguntando: 'Que escolha desta semana honrou quem eu quero ser?'"
          ]
        }
      },
      renderSvg: function (selected) {
        const cls = (id) => "svg-node" + (selected === id ? " selected" : "");
        return `
        <svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Existencialismo e Logoterapia: Liberdade, Solidão, Vazio e Sentido">
          <defs><marker id="arrEx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/></marker></defs>
          <path d="M 335 72 L 385 72" stroke="var(--emerald)" stroke-width="2.2" fill="none" marker-end="url(#arrEx)"/>
          <path d="M 540 124 L 540 164" stroke="var(--emerald)" stroke-width="2.2" fill="none" marker-end="url(#arrEx)"/>
          <path d="M 385 218 L 335 218" stroke="var(--emerald)" stroke-width="2.4" fill="none" marker-end="url(#arrEx)"/>
          <g class="${cls("liberdade")}" data-node="liberdade"><rect x="28" y="28" width="305" height="92" rx="12" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="2"/><text x="46" y="54" fill="var(--sky)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. LIBERDADE &amp; AUTORIA</text><text x="46" y="76" fill="var(--text)" font-size="13" font-weight="700">Responsabilidade no presente</text><text x="46" y="96" fill="var(--text-muted)" font-size="11">Ninguém escolhe no seu lugar (Yalom)</text></g>
          <g class="${cls("solidao")}" data-node="solidao"><rect x="387" y="28" width="305" height="92" rx="12" fill="var(--bg-card)" stroke="var(--indigo)" stroke-width="2"/><text x="405" y="54" fill="var(--indigo)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. SOLIDÃO EXISTENCIAL</text><text x="405" y="76" fill="var(--text)" font-size="13" font-weight="700">Sustentar-se por dentro</text><text x="405" y="96" fill="var(--text-muted)" font-size="11">Vínculos maduros sem buscar salvamento</text></g>
          <g class="${cls("vazio")}" data-node="vazio"><rect x="387" y="172" width="305" height="92" rx="12" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/><text x="405" y="198" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. VAZIO EXISTENCIAL (FRANKL)</text><text x="405" y="220" fill="var(--text)" font-size="13" font-weight="700">Anestesia alivia minutos, aumenta vazio</text><text x="405" y="240" fill="var(--text-muted)" font-size="11">Derreflexão: sair do loop autocrítico</text></g>
          <g class="${cls("sentido")}" data-node="sentido"><rect x="28" y="172" width="305" height="92" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/><text x="46" y="198" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">4. TEMPO &amp; SENTIDO PRÁTICO</text><text x="46" y="220" fill="var(--text)" font-size="13" font-weight="700">Obra · vínculo genuíno · postura</text><text x="46" y="240" fill="var(--text-muted)" font-size="11">Cada semana conta (Exercício 10)</text></g>
        </svg>`;
      }
    },

    /* ---------- 10. FILOSOFIA CLÍNICA: ANGÚSTIA, LIBERDADE, CENTRO PRÓPRIO E SER ---------- */
    fundamentos: {
      id: "fundamentos",
      title: "10. Filosofia Clínica: Angústia, Liberdade, Centro Próprio e Ser",
      subtitle: "Kierkegaard (1844) · Fromm (1941) · Rollo May (1953) · Maslow (1962) — Fundamento Filosófico / Teórico",
      epistemicTag: "Fundamento Filosófico / Teórico",
      epistemicNote: "Estas 4 obras possuem relevância filosófica e intelectual para aprofundar compreensão existencial e de sentido, mas não constituem, por si mesmas, evidências científicas de eficácia terapêutica. As intervenções clínicas seguem os estudos empíricos.",
      defaultNode: "vertigem",
      nodes: {
        vertigem: {
          title: "1. Kierkegaard (1844): A Vertigem da Liberdade",
          badge: "Fundamento Filosófico · Kierkegaard",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Em 'O Conceito de Angústia' (1844), Kierkegaard distingue medo (que tem objeto definido) de angústia — a vertigem sentida diante da possibilidade aberta de escolher. Travar ou fugir para telas costuma ser tentar escapar dessa vertigem.",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica). Aprofunda a leitura existencial da paralisia diante de escolhas reais.",
          steps: [
            "Quando sentir aperto antes de decidir ou estudar, nomeie: 'Isto é a vertigem da liberdade, não uma sentença de incapacidade.'",
            "Evite anestesiar o desconforto nos primeiros 5 minutos.",
            "Transforme a possibilidade aberta em 1 escolha concreta pequena hoje."
          ]
        },
        fuga: {
          title: "2. Fromm (1941): Fuga da Liberdade vs. Liberdade Positiva",
          badge: "Fundamento Filosófico · Fromm",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Em 'O Medo à Liberdade' (1941), Erich Fromm descreve mecanismos de fuga (conformismo autômato, submissão à aprovação externa, destrutividade) usados para não carregar o peso da autonomia — em contraste com a liberdade positiva (ação criativa e vínculo sem simbiose).",
          evidence: "Relevância filosófica e teórico-social (não constitui evidência empírica de eficácia terapêutica). Ajuda a identificar onde você entrega as rédeas à aprovação ou ao piloto automático.",
          steps: [
            "Observe onde você age como 'autômato' (delegando tudo à IA ou buscando validação automática).",
            "Solte 1 fio de dependência externa por dia fazendo uma escolha por critério próprio.",
            "Pratique liberdade positiva: produza 1 trecho autoral (código, resumo ou conversa honesta)."
          ]
        },
        centro: {
          title: "3. Rollo May (1953): Do Vazio ao Centro Próprio",
          badge: "Fundamento Filosófico · Rollo May",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Em 'O Homem à Procura de Si Mesmo' (1953), Rollo May analisa o vazio interior e a perda do centro próprio: sem referência interna, o sujeito depende do olhar alheio para se sentir real. A reconstrução exige coragem de existir e escolher apesar da ansiedade construtiva.",
          evidence: "Relevância filosófica e existencial (não constitui evidência empírica de eficácia terapêutica). Complementa o trabalho clínico de identidade e limites.",
          steps: [
            "Ao sentir vazio ou carência, pause antes de buscar aprovação externa imediata.",
            "Pergunte-se: 'Qual é o meu eixo aqui, mesmo se ninguém estiver olhando?'",
            "Use a ansiedade construtiva como sinal de movimento real, não como motivo para recuar."
          ]
        },
        ser: {
          title: "4. Maslow (1962): Motivação D vs. B e Complexo de Jonas",
          badge: "Fundamento Filosófico · Maslow",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Em 'Introdução à Psicologia do Ser' (1962), Maslow contrapõe a Motivação de Deficiência (D: tapar buracos de carência e medo) à Motivação de Ser (B: criar e aprender por valor genuíno), e descreve o Complexo de Jonas — recuar diante da própria capacidade por medo do peso de crescer.",
          evidence: "Relevância teórica e filosófica na psicologia humanista (não constitui evidência empírica de eficácia terapêutica). Ajuda a diferenciar fuga por carência de crescimento autêntico.",
          steps: [
            "Verifique se sua ação hoje nasce de carência/medo (D) ou de construção genuína (B).",
            "Reconheça o Complexo de Jonas quando você se diminui para não assumir o esforço de aprender.",
            "Dedique 1 bloco semanal a criar ou estudar algo por curiosidade real e autoria."
          ]
        }
      },
      renderSvg(selected) {
        const s = (id) => (selected === id ? "selected" : "");
        return `
          <svg viewBox="0 0 720 268" role="img" aria-label="Diagrama Filosofia Clínica: Kierkegaard, Fromm, Rollo May e Maslow">
            <defs>
              <marker id="arr-fund" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
              </marker>
            </defs>
            <path d="M 186 116 L 210 116" stroke="var(--accent)" stroke-width="2.3" fill="none" marker-end="url(#arr-fund)"/>
            <path d="M 358 116 L 382 116" stroke="var(--sky)" stroke-width="2.3" fill="none" marker-end="url(#arr-fund)"/>
            <path d="M 530 116 L 554 116" stroke="var(--emerald)" stroke-width="2.3" fill="none" marker-end="url(#arr-fund)"/>

            <g class="svg-node ${s("vertigem")}" data-node="vertigem">
              <rect x="24" y="64" width="162" height="106" rx="14" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="2"/>
              <text x="105" y="92" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">1. KIERKEGAARD</text>
              <text x="105" y="114" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Vertigem da</text>
              <text x="105" y="132" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Liberdade</text>
              <text x="105" y="154" text-anchor="middle" fill="var(--text-muted)" font-size="10">Angústia ≠ medo</text>
            </g>

            <g class="svg-node ${s("fuga")}" data-node="fuga">
              <rect x="210" y="64" width="148" height="106" rx="14" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="2"/>
              <text x="284" y="92" text-anchor="middle" fill="var(--rose)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">2. FROMM</text>
              <text x="284" y="114" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Fuga vs.</text>
              <text x="284" y="132" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Lib. Positiva</text>
              <text x="284" y="154" text-anchor="middle" fill="var(--text-muted)" font-size="10">Sair do piloto aut.</text>
            </g>

            <g class="svg-node ${s("centro")}" data-node="centro">
              <rect x="382" y="64" width="148" height="106" rx="14" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
              <text x="456" y="92" text-anchor="middle" fill="var(--sky)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">3. ROLLO MAY</text>
              <text x="456" y="114" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Do Vazio ao</text>
              <text x="456" y="132" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Centro Próprio</text>
              <text x="456" y="154" text-anchor="middle" fill="var(--text-muted)" font-size="10">Coragem de existir</text>
            </g>

            <g class="svg-node ${s("ser")}" data-node="ser">
              <rect x="554" y="64" width="148" height="106" rx="14" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/>
              <text x="628" y="92" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">4. MASLOW</text>
              <text x="628" y="114" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Motivação B &amp;</text>
              <text x="628" y="132" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">C. de Jonas</text>
              <text x="628" y="154" text-anchor="middle" fill="var(--text-muted)" font-size="10">Criar em vez de tapar</text>
            </g>

            <text x="360" y="218" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">FUNDAMENTO FILOSÓFICO / TEÓRICO · NÃO SUBSTITUI EVIDÊNCIA CLÍNICA EMPÍRICA</text>
            <text x="360" y="242" text-anchor="middle" fill="var(--text-muted)" font-size="11">Clique nos 4 pensadores ou dê Play para ouvir a explicação passo a passo</text>
          </svg>
        `;
      }
    },

    /* ===== v7 · Sínteses NotebookLM + ChatGPT (Fundamento Filosófico / Teórico) ===== */
    abismo: {
      id: "abismo",
      title: "11. O Corredor das Possibilidades & a Âncora da Finitude",
      subtitle: "Kierkegaard (1844) · Rollo May (1953) — síntese NotebookLM + ChatGPT · Fundamento Filosófico / Teórico",
      epistemicTag: "Fundamento Filosófico / Teórico",
      epistemicNote: "Cena inspirada nas propostas visuais do NotebookLM (o aberto do possível e a âncora da finitude) e do ChatGPT (o corredor das possibilidades). As obras de Kierkegaard e Rollo May possuem relevância filosófica e intelectual, mas não constituem, por si mesmas, evidências científicas de eficácia terapêutica.",
      defaultNode: "portas",
      timer: null,
      nodes: {
        portas: {
          title: "1. Diante de várias portas (Kierkegaard)",
          badge: "Fundamento Filosófico · Kierkegaard",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "No 'corredor das possibilidades' (proposta do ChatGPT), a pessoa está diante de várias portas e não atravessa nenhuma. Para Kierkegaard, a angústia não tem objeto definido: ela nasce da abertura das possibilidades. A paralisia pode vir não da falta de alternativas, mas da dificuldade de assumir as consequências de uma delas e renunciar às demais.",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica). É uma hipótese interpretativa sobre o adiamento, não uma explicação causal comprovada.",
          steps: [
            "Observe se o travamento acontece justamente quando há mais de um caminho aberto.",
            "Pergunta do ChatGPT: 'Que possibilidade está sendo evitada?'",
            "Não é preciso responder tudo agora: apenas nomeie as portas que estão abertas."
          ]
        },
        tensoes: {
          title: "2. Duas forças opostas: atração e recuo",
          badge: "Fundamento Filosófico · Kierkegaard · May",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "A síntese do NotebookLM descreve a ambivalência da angústia como 'antipatia simpatizante e simpatia antipatizante': uma força puxa para a possibilidade, outra recua diante da responsabilidade. Escolher um caminho implica deixar outros de lado e assumir responsabilidade sem garantias prévias. Para Rollo May, entra também a falta de 'coragem ontológica' para sustentar a ansiedade que acompanha a diferenciação.",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica). May observa que a ansiedade pode acompanhar o desenvolvimento da autonomia, mas isso não significa que toda ansiedade seja construtiva.",
          steps: [
            "Separe as duas forças: o que me atrai nesta escolha? Do que estou recuando?",
            "Tratar o travamento como 'preguiça' pode esconder essa ambivalência (NotebookLM).",
            "Registre as duas frases no Exercício 12, sem se julgar."
          ]
        },
        ancora: {
          title: "3. A âncora da finitude: rotina automática, distração, apatia",
          badge: "Fundamento Filosófico · Kierkegaard · May",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Para cessar a tontura, a pessoa 'agarra-se à finitude para nela firmar-se' (NotebookLM): prende-se a uma âncora pesada — rotina automática, distrações rápidas como celular e jogos, ou a apatia defensiva que May descreve. O ChatGPT lembra: o problema não está no prazer em si, mas na função que ele desempenha.",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica). Distrações podem suspender temporariamente a necessidade de decidir; o alívio não resolve necessariamente o conflito original.",
          steps: [
            "Identifique qual é a sua 'âncora' mais frequente quando uma decisão fica aberta.",
            "Pergunte qual função ela cumpre: descansar, ou adiar o confronto com a escolha?",
            "Sem condenar o prazer: observe a função, não o objeto."
          ]
        },
        escolha: {
          title: "4. Atravessar uma porta: da possibilidade à existência concreta",
          badge: "Fundamento Filosófico · Kierkegaard · May",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Enquanto uma possibilidade permanece apenas imaginada, não é preciso assumir suas consequências. Escolher significa transformar uma possibilidade abstrata em parte da própria existência (ChatGPT). Para May, isso pede recuperar o centro próprio; para Kierkegaard, o 'salto qualitativo' rumo a uma existência singular (NotebookLM).",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica). O propósito não é eliminar a angústia nem condenar o prazer, e sim compreender a função dos comportamentos.",
          steps: [
            "Escolha 1 porta e 1 passo pequeno e concreto que caiba hoje.",
            "Aceite que atravessar uma porta deixa as outras para trás — isso faz parte de escolher.",
            "Leve a observação ao psiquiatra se o travamento vier junto de sofrimento intenso."
          ]
        }
      },
      renderSvg(selected) {
        const s = (id) => (selected === id ? "selected" : "");
        const node = (id, x, num, l1, l2, col) => `
            <g class="svg-node ${s(id)}" data-node="${id}">
              <rect x="${x}" y="58" width="156" height="104" rx="14" fill="var(--bg-card)" stroke="${col}" stroke-width="2"/>
              <text x="${x + 78}" y="86" text-anchor="middle" fill="${col}" font-size="11" font-family="var(--font-mono)" font-weight="700">${num}</text>
              <text x="${x + 78}" y="112" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${l1}</text>
              <text x="${x + 78}" y="132" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${l2}</text>
            </g>`;
        return `
          <svg viewBox="0 0 720 262" role="img" aria-label="Diagrama: corredor das possibilidades e âncora da finitude">
            <defs>
              <marker id="arr-abismo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
              </marker>
            </defs>
            <path d="M 176 110 L 196 110" stroke="var(--accent)" stroke-width="2.3" fill="none" marker-end="url(#arr-abismo)"/>
            <path d="M 352 110 L 372 110" stroke="var(--accent)" stroke-width="2.3" fill="none" marker-end="url(#arr-abismo)"/>
            <path d="M 528 110 L 548 110" stroke="var(--emerald)" stroke-width="2.3" fill="none" marker-end="url(#arr-abismo)"/>
            ${node("portas", 20, "1. PORTAS", "Várias", "possibilidades", "var(--accent)")}
            ${node("tensoes", 196, "2. AMBIVALÊNCIA", "Atração ×", "recuo", "var(--sky)")}
            ${node("ancora", 372, "3. ÂNCORA", "Finitude ·", "distração", "var(--rose)")}
            ${node("escolha", 548, "4. ESCOLHA", "Atravessar", "1 porta", "var(--emerald)")}
            <text x="360" y="204" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">FUNDAMENTO FILOSÓFICO / TEÓRICO · NÃO SUBSTITUI EVIDÊNCIA CLÍNICA EMPÍRICA</text>
            <text x="360" y="230" text-anchor="middle" fill="var(--text-muted)" font-size="11">Clique em cada etapa ou dê Play para ouvir a explicação passo a passo</text>
          </svg>
        `;
      }
    },

    conformismo: {
      id: "conformismo",
      title: "12. O Circuito do Conformismo e da Fuga",
      subtitle: "Erich Fromm (1941), com Kierkegaard e Rollo May — síntese NotebookLM + ChatGPT · Fundamento Filosófico / Teórico",
      epistemicTag: "Fundamento Filosófico / Teórico",
      epistemicNote: "Cena inspirada no 'Circuito do Conformismo de Autômato' (NotebookLM) e no 'Circuito da fuga' (ChatGPT). A obra de Fromm possui relevância filosófica e intelectual, mas não constitui, por si mesma, evidência científica de eficácia terapêutica.",
      defaultNode: "individuacao",
      timer: null,
      nodes: {
        individuacao: {
          title: "1. Individuação: 'liberdade de' sem 'liberdade para'",
          badge: "Fundamento Filosófico · Fromm",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Para Fromm, a individuação trouxe a 'liberdade de' (emancipação de amarras tradicionais), mas não garantiu a 'liberdade para' (realização positiva da individualidade). Romper vínculos protetores sem fortalecer o eu pode gerar isolamento, dúvida, impotência e insignificância. A pessoa pode desejar ser livre e, ao mesmo tempo, procurar uma estrutura externa que decida por ela.",
          evidence: "Relevância filosófica e teórico-social (não constitui evidência empírica de eficácia terapêutica).",
          steps: [
            "Note em que áreas você ganhou independência, mas ainda se sente sem direção.",
            "Pergunta do ChatGPT: 'Que responsabilidade está sendo delegada?'",
            "Registre sem culpa: é uma observação, não um veredito."
          ]
        },
        isolamento: {
          title: "2. Medo à liberdade: a necessidade de aliviar a solidão",
          badge: "Fundamento Filosófico · Fromm",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Diante do isolamento, a psique busca eliminar a insegurança. Fromm descreve mecanismos de fuga: o conformismo autômato, o autoritarismo (buscar segurança na submissão ou no domínio) e a destrutividade. A dependência excessiva de aprovação afetiva é uma aplicação contemporânea desses conceitos, não um exemplo original do autor (ChatGPT).",
          evidence: "Relevância filosófica e teórico-social (não constitui evidência empírica de eficácia terapêutica).",
          steps: [
            "Observe o que aparece logo antes de buscar aprovação ou uma regra externa.",
            "Nomeie a sensação: solidão, dúvida, insegurança?",
            "Se a angústia estiver intensa, isso é assunto para o acompanhamento com o psiquiatra."
          ]
        },
        adaptacao: {
          title: "3. Conformismo autômato e orientação mercantil",
          badge: "Fundamento Filosófico · Fromm · May",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "No conformismo autômato, o pensamento próprio é substituído pela reprodução de comportamentos, opiniões e expectativas externas. Na orientação mercantil, a pergunta 'quem sou eu?' vira 'quem vocês querem que eu seja?'. Rollo May descreve algo próximo: funcionar 'de fora para dentro', dependendo de como se é percebido.",
          evidence: "Relevância filosófica e intelectual (não constitui evidência empírica de eficácia terapêutica).",
          steps: [
            "Liste 1 meta ou opinião sua e pergunte: ela nasceu de mim ou da expectativa de alguém?",
            "Perceba se você pede confirmação mesmo quando já tem elementos para julgar por conta própria.",
            "Anote no Exercício 12."
          ]
        },
        alivio: {
          title: "4. Alívio provisório: o circuito recomeça",
          badge: "Fundamento Filosófico · Fromm",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "A adaptação traz pertencimento e alívio provisórios, mas anula a autoria e reforça a dependência da validação externa, e o circuito recomeça (NotebookLM). O ChatGPT resume: o alívio não implica necessariamente a resolução do conflito original. Fromm contrapõe a isso a liberdade positiva: espontaneidade, pensamento independente, atividade criativa e vínculos não simbióticos.",
          evidence: "Relevância filosófica e teórico-social (não constitui evidência empírica de eficácia terapêutica).",
          steps: [
            "Compare o alívio de minutos com o que fica horas depois.",
            "Experimente 1 escolha pequena feita por critério próprio, sem pedir confirmação antes.",
            "Liberdade positiva não é autossuficiência: vínculos genuínos continuam importantes."
          ]
        }
      },
      renderSvg(selected) {
        const s = (id) => (selected === id ? "selected" : "");
        const node = (id, x, y, num, l1, l2, col) => `
            <g class="svg-node ${s(id)}" data-node="${id}">
              <rect x="${x}" y="${y}" width="230" height="84" rx="14" fill="var(--bg-card)" stroke="${col}" stroke-width="2"/>
              <text x="${x + 115}" y="${y + 26}" text-anchor="middle" fill="${col}" font-size="11" font-family="var(--font-mono)" font-weight="700">${num}</text>
              <text x="${x + 115}" y="${y + 50}" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">${l1}</text>
              <text x="${x + 115}" y="${y + 70}" text-anchor="middle" fill="var(--text-muted)" font-size="11">${l2}</text>
            </g>`;
        return `
          <svg viewBox="0 0 720 330" role="img" aria-label="Diagrama: circuito do conformismo e da fuga, segundo Fromm">
            <defs>
              <marker id="arr-conf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
              </marker>
            </defs>
            <path d="M 290 82 L 426 82" stroke="var(--rose)" stroke-width="2.3" fill="none" marker-end="url(#arr-conf)"/>
            <path d="M 545 124 L 545 176" stroke="var(--rose)" stroke-width="2.3" fill="none" marker-end="url(#arr-conf)"/>
            <path d="M 430 218 L 294 218" stroke="var(--rose)" stroke-width="2.3" fill="none" marker-end="url(#arr-conf)"/>
            <path d="M 175 176 L 175 124" stroke="var(--rose)" stroke-width="2.3" fill="none" marker-end="url(#arr-conf)"/>
            ${node("individuacao", 60, 40, "1. INDIVIDUAÇÃO", "“Liberdade de”", "sem “liberdade para”", "var(--sky)")}
            ${node("isolamento", 430, 40, "2. MEDO À LIBERDADE", "Isolamento", "e insegurança", "var(--accent)")}
            ${node("alivio", 430, 176, "4. ALÍVIO PROVISÓRIO", "Pertencimento", "ilusório · recomeça", "var(--emerald)")}
            ${node("adaptacao", 60, 176, "3. CONFORMISMO", "Autômato ·", "orientação mercantil", "var(--rose)")}
            <text x="360" y="146" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">CICLO</text>
            <text x="360" y="162" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">FECHADO</text>
            <text x="360" y="292" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">FUNDAMENTO FILOSÓFICO / TEÓRICO · NÃO SUBSTITUI EVIDÊNCIA CLÍNICA EMPÍRICA</text>
            <text x="360" y="314" text-anchor="middle" fill="var(--text-muted)" font-size="11">Clique em cada etapa ou dê Play para ouvir a explicação passo a passo</text>
          </svg>
        `;
      }
    },

    bifurcacao: {
      id: "bifurcacao",
      title: "13. A Bifurcação entre Segurança e Crescimento",
      subtitle: "Abraham Maslow (1962) — síntese NotebookLM + ChatGPT · Fundamento Filosófico / Teórico",
      epistemicTag: "Fundamento Filosófico / Teórico",
      epistemicNote: "Cena inspirada na 'Bifurcação entre Segurança e Crescimento' (NotebookLM) e nas 'Duas direções da motivação' (ChatGPT). A obra de Maslow possui relevância filosófica e intelectual, mas não constitui, por si mesma, evidência científica de eficácia terapêutica.",
      defaultNode: "instante",
      timer: null,
      nodes: {
        instante: {
          title: "1. O instante de escolha",
          badge: "Fundamento Teórico · Maslow",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "Maslow permite compreender a dificuldade de agir como uma tensão entre a necessidade de segurança e a possibilidade de crescimento. Embora haja um impulso à autoatualização, o desenvolvimento pode ser bloqueado pelo conflito entre esse impulso e as forças defensivas de segurança.",
          evidence: "Relevância teórica na psicologia humanista (não constitui evidência empírica de eficácia terapêutica). Pergunta do ChatGPT: 'Que necessidade orienta cada comportamento?'",
          steps: [
            "Antes de agir, pare um instante e observe qual necessidade está falando mais alto.",
            "Segurança e crescimento podem coexistir; não são uma oposição moral (ChatGPT).",
            "Anote a observação no Exercício 12."
          ]
        },
        deficiencia: {
          title: "2. Direção da deficiência (Motivação D) e Complexo de Jonas",
          badge: "Fundamento Teórico · Maslow",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "A Motivação de Deficiência (D) orienta-se pela satisfação de necessidades, redução de carências e busca de segurança e aprovação. O Complexo de Jonas descreve o medo da própria grandeza: temer não só as limitações, mas também as próprias potencialidades e as responsabilidades que elas trazem. A pessoa pode dizer que é 'medíocre' antes mesmo de tentar.",
          evidence: "Relevância teórica na psicologia humanista (não constitui evidência empírica de eficácia terapêutica). A motivação de deficiência não é necessariamente patológica: segurança, pertencimento e afeto são necessidades legítimas (ChatGPT).",
          steps: [
            "Perceba quando o rótulo 'sou medíocre' aparece antes de qualquer tentativa.",
            "Não trate a busca de segurança como defeito: ela é legítima.",
            "Observe se o alívio imediato está substituindo algo que você valoriza."
          ]
        },
        crescimento: {
          title: "3. Direção do crescimento (Motivação B e Valores do Ser)",
          badge: "Fundamento Teórico · Maslow",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "A Motivação de crescimento (B) orienta-se pelo desenvolvimento das capacidades e pelo valor intrínseco da experiência. O vetor de autoatualização envolve aceitar a vulnerabilidade, sustentar disciplina e expressar autoria, superando as defesas rumo aos Valores do Ser (B-values).",
          evidence: "Relevância teórica na psicologia humanista (não constitui evidência empírica de eficácia terapêutica).",
          steps: [
            "Escolha 1 atividade que tenha valor por si mesma, não pela aprovação que traz.",
            "Aceite que crescer expõe limitações — isso faz parte do processo.",
            "Um bloco pequeno e regular vale mais como observação do que uma promessa grande."
          ]
        },
        coexistencia: {
          title: "4. As duas direções podem coexistir",
          badge: "Fundamento Teórico · Maslow",
          badgeClass: "badge-amber",
          evidenceLabel: "Nota Epistêmica & Obra",
          mechanism: "O ChatGPT destaca que as duas direções podem coexistir e não constituem uma oposição moral. A investigação não busca condenar o prazer nem transformar autonomia em autossuficiência: busca entender que necessidade orienta cada comportamento. Pergunta de Maslow (ChatGPT): 'O que me inquieta mais: descobrir que não possuo determinada capacidade ou descobrir que a possuo e ter de assumir as responsabilidades decorrentes dela?'",
          evidence: "Relevância teórica na psicologia humanista (não constitui evidência empírica de eficácia terapêutica). No PDI, este eixo filosófico permanece complementar ao eixo clínico baseado em evidências e ao acompanhamento profissional.",
          steps: [
            "Em vez de se classificar como D ou B, observe a proporção ao longo da semana.",
            "Registre a pergunta de Maslow no Exercício 12.",
            "Leve as observações ao psiquiatra se quiser discuti-las clinicamente."
          ]
        }
      },
      renderSvg(selected) {
        const s = (id) => (selected === id ? "selected" : "");
        return `
          <svg viewBox="0 0 720 330" role="img" aria-label="Diagrama: bifurcação entre segurança e crescimento, segundo Maslow">
            <defs>
              <marker id="arr-bif" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
              </marker>
            </defs>
            <path d="M 196 150 C 250 150, 250 80, 300 80" stroke="var(--emerald)" stroke-width="2.3" fill="none" marker-end="url(#arr-bif)"/>
            <path d="M 196 150 C 250 150, 250 222, 300 222" stroke="var(--rose)" stroke-width="2.3" fill="none" marker-end="url(#arr-bif)"/>
            <path d="M 530 80 C 610 80, 620 120, 640 132" stroke="var(--sky)" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#arr-bif)"/>
            <path d="M 530 222 C 610 222, 620 182, 640 170" stroke="var(--sky)" stroke-width="2" stroke-dasharray="5 4" fill="none" marker-end="url(#arr-bif)"/>

            <g class="svg-node ${s("instante")}" data-node="instante">
              <rect x="20" y="112" width="176" height="76" rx="14" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="2"/>
              <text x="108" y="144" text-anchor="middle" fill="var(--accent-text)" font-size="11" font-family="var(--font-mono)" font-weight="700">1. INSTANTE DE</text>
              <text x="108" y="166" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">ESCOLHA</text>
            </g>
            <g class="svg-node ${s("crescimento")}" data-node="crescimento">
              <rect x="300" y="42" width="230" height="76" rx="14" fill="var(--bg-card)" stroke="var(--emerald)" stroke-width="2"/>
              <text x="415" y="70" text-anchor="middle" fill="var(--emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">3. CRESCIMENTO (B)</text>
              <text x="415" y="94" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Valores do Ser · autoria</text>
            </g>
            <g class="svg-node ${s("deficiencia")}" data-node="deficiencia">
              <rect x="300" y="184" width="230" height="76" rx="14" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="2"/>
              <text x="415" y="212" text-anchor="middle" fill="var(--rose)" font-size="11" font-family="var(--font-mono)" font-weight="700">2. DEFICIÊNCIA (D)</text>
              <text x="415" y="236" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">Segurança · Complexo de Jonas</text>
            </g>
            <g class="svg-node ${s("coexistencia")}" data-node="coexistencia">
              <rect x="596" y="112" width="108" height="76" rx="14" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="2"/>
              <text x="650" y="144" text-anchor="middle" fill="var(--sky)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">4. COEXISTEM</text>
              <text x="650" y="166" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">sem moral</text>
            </g>
            <text x="360" y="292" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">FUNDAMENTO FILOSÓFICO / TEÓRICO · NÃO SUBSTITUI EVIDÊNCIA CLÍNICA EMPÍRICA</text>
            <text x="360" y="314" text-anchor="middle" fill="var(--text-muted)" font-size="11">Clique em cada etapa ou dê Play para ouvir a explicação passo a passo</text>
          </svg>
        `;
      }
    },
  };


  /* ==================== CENAS ANIMADAS COM PERSONAGENS (6 DIAGRAMAS) ==================== */
  function renderCharacterScene(key, selected) {
    const frame = (tag, subtitle, body) =>
      '<g class="char-scene">' +
        '<rect x="14" y="8" width="692" height="164" rx="14" class="char-stage-bg"/>' +
        '<text x="30" y="29" fill="var(--sky)" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + tag + '</text>' +
        '<text x="690" y="29" text-anchor="end" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">' + subtitle + '</text>' +
        body +
      '</g>';

    if (key === "ciclo") {
      const cfg = {
        gatilho: { label: "CENA · GATILHO", sub: "Peso leve (30%) · travado no parágrafo", slouch: 6, weightH: 22, weightCol: "var(--sky)", weightLbl: "Desconforto", phone: false, timer: false, erect: false },
        esquiva: { label: "CENA · FUGA IMEDIATA", sub: "Peso subindo (55%) · mão no celular", slouch: 14, weightH: 34, weightCol: "var(--rose)", weightLbl: "Esquiva", phone: true, timer: false, erect: false },
        alivio:  { label: "CENA · ALÍVIO DE 10 MIN", sub: "Reforço negativo (70%)", slouch: 10, weightH: 42, weightCol: "var(--accent)", weightLbl: "Alívio curto", phone: true, timer: false, erect: false },
        custo:   { label: "CENA · DIA SEGUINTE", sub: "Peso acumulado (95%) · postura curva", slouch: 22, weightH: 54, weightCol: "var(--rose)", weightLbl: "Culpa + Atraso", phone: false, timer: false, erect: false },
        saida:   { label: "CENA · ATIVAÇÃO (5 MIN)", sub: "Postura ereta · peso caindo (15%)", slouch: 0, weightH: 14, weightCol: "var(--emerald)", weightLbl: "Leveza", phone: false, timer: true, erect: true }
      }[selected] || { label: "CENA · CICLO", sub: "", slouch: 6, weightH: 22, weightCol: "var(--sky)", weightLbl: "Peso", phone: false, timer: false, erect: false };

      const headY = 74 + cfg.slouch;
      const headX = 248 + (cfg.slouch * 0.65);
      const torsoPath = cfg.erect
        ? "M 248 92 L 248 134"
        : "M 248 134 Q " + (248 + cfg.slouch * 0.8) + " 110 " + headX + " " + (headY + 14);
      const armPath = cfg.phone
        ? "M " + headX + " " + (headY + 20) + " L 335 122"
        : cfg.timer
          ? "M 248 104 L 316 118"
          : "M " + headX + " " + (headY + 22) + " L 296 128";

      const body =
        // Desk & chair
        '<line x1="160" y1="138" x2="490" y2="138" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="215" y="138" width="10" height="24" rx="3" fill="var(--border-strong)"/>' +
        '<rect x="440" y="138" width="10" height="24" rx="3" fill="var(--border-strong)"/>' +
        // Book on desk
        '<rect x="292" y="124" width="48" height="12" rx="3" fill="var(--bg-card)" stroke="' + (cfg.erect ? "var(--emerald)" : "var(--sky)") + '" stroke-width="1.8"/>' +
        (selected === "gatilho" ? '<circle cx="316" cy="104" r="11" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="1.5" class="char-float"/><text x="316" y="108" text-anchor="middle" fill="var(--sky)" font-size="13" font-weight="800">?</text>' : '') +
        // Phone / game glow
        (cfg.phone ? '<g class="char-float"><rect x="355" y="104" width="26" height="34" rx="5" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/><circle cx="368" cy="121" r="4" fill="var(--rose)"/><text x="392" y="118" fill="var(--rose)" font-size="10.5" font-weight="700">' + (selected === "alivio" ? "Alívio 10 min" : "Celular / Jogo") + '</text></g>' : '') +
        // 5-min timer on desk
        (cfg.timer ? '<g class="char-float"><circle cx="368" cy="116" r="18" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.2"/><text x="368" y="120" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-family="var(--font-mono)" font-weight="800">5m</text><text x="396" y="114" fill="var(--emerald)" font-size="11" font-weight="700">Protocolo Mínimo</text><text x="396" y="128" fill="var(--text-muted)" font-size="10">1º passo concluído ✓</text></g>' : '') +
        // Character
        '<g>' +
          '<circle cx="' + headX + '" cy="' + headY + '" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="' + torsoPath + '" stroke="var(--text)" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
          '<path d="' + armPath + '" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<path d="M 248 134 L 234 156 M 248 134 L 266 156" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round"/>' +
        '</g>' +
        // Weight block meter on right
        '<g class="' + (cfg.erect ? "" : "char-weight") + '">' +
          '<rect x="520" y="' + (146 - cfg.weightH) + '" width="150" height="' + cfg.weightH + '" rx="8" fill="' + cfg.weightCol + '" fill-opacity="0.22" stroke="' + cfg.weightCol + '" stroke-width="2"/>' +
          '<text x="595" y="' + (146 - cfg.weightH / 2 + 4) + '" text-anchor="middle" fill="' + cfg.weightCol + '" font-size="11" font-family="var(--font-mono)" font-weight="700">' + cfg.weightLbl + '</text>' +
          '<text x="595" y="162" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">CARGA EMOCIONAL</text>' +
        '</g>';
      return frame(cfg.label, cfg.sub, body);
    }

    if (key === "urge") {
      const waveMap = {
        disparo: { label: "CENA · ONDA SUBINDO (0–2 MIN)", sub: "Celular longe · nomear a onda", peakY: 98, col: "var(--sky)", breath: false, note: "É só uma onda temporária" },
        pico:    { label: "CENA · PICO DA FISSURA (3–7 MIN)", sub: "Respiração 4s puxa · 6s solta", peakY: 54, col: "var(--rose)", breath: true, note: "Puxa 4s · Solta 6s" },
        queda:   { label: "CENA · QUEDA NATURAL (10–15 MIN)", sub: "Sem reforço a onda baixa sozinha", peakY: 122, col: "var(--emerald)", breath: false, note: "Impulso enfraquecido ✓" },
        ceder:   { label: "CENA · RETOMAR SEM CULPA", sub: "Fechar aba e voltar ao protocolo", peakY: 72, col: "var(--accent)", breath: true, note: "Deslize ≠ fracasso total" }
      }[selected] || { label: "CENA · URGE SURFING", sub: "", peakY: 54, col: "var(--rose)", breath: true, note: "" };

      const wavePath = "M 30 148 C 120 148, 220 " + waveMap.peakY + ", 340 " + waveMap.peakY + " C 460 " + waveMap.peakY + ", 540 148, 690 148 L 690 164 L 30 164 Z";
      const charY = waveMap.peakY + 14;
      const body =
        '<g class="char-wave-drift">' +
          '<path d="' + wavePath + '" fill="' + waveMap.col + '" fill-opacity="0.16" stroke="' + waveMap.col + '" stroke-width="2.4"/>' +
        '</g>' +
        // Character standing balanced on wave
        '<g transform="translate(340,' + (charY - 36) + ')">' +
          '<ellipse cx="0" cy="40" rx="26" ry="5" fill="var(--bg-card)" stroke="' + waveMap.col + '" stroke-width="2"/>' +
          (waveMap.breath ? '<circle cx="0" cy="12" r="22" fill="none" stroke="var(--emerald)" stroke-width="2.5" stroke-dasharray="4 3" class="char-breathe-ring"/>' : '') +
          '<circle cx="0" cy="-8" r="11" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.3"/>' +
          '<path d="M 0 3 L 0 26 M -16 12 L 16 12 M 0 26 L -10 38 M 0 26 L 10 38" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        // Phone placed away on left
        '<g>' +
          '<rect x="52" y="96" width="24" height="38" rx="4" fill="var(--bg-card)" stroke="var(--text-muted)" stroke-width="1.6"/>' +
          '<line x1="48" y1="134" x2="80" y2="96" stroke="var(--emerald)" stroke-width="2.2"/>' +
          '<text x="64" y="148" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Celular longe</text>' +
        '</g>' +
        '<rect x="492" y="50" width="186" height="34" rx="8" fill="var(--bg-card)" stroke="' + waveMap.col + '" stroke-width="1.6"/>' +
        '<text x="585" y="71" text-anchor="middle" fill="' + waveMap.col + '" font-size="11" font-weight="700">' + waveMap.note + '</text>';
      return frame(waveMap.label, waveMap.sub, body);
    }

    if (key === "memoria") {
      const mCfg = {
        intrinseca:  { label: "CENA · CARGA INTRÍNSECA", sub: "1 de 4 slots em uso", slots: ["Parágrafo"], overflow: false, clean: false },
        ruido:       { label: "CENA · CARGA ESTRANHA", sub: "3 de 4 slots ocupados por ruído", slots: ["Parágrafo", "Sono < 6h", "Celular"], overflow: false, clean: false },
        gargalo:     { label: "CENA · TRANSBORDAMENTO (~4 ITENS)", sub: "Memória lotada → travamento", slots: ["Parágrafo", "Sono < 6h", "Celular", "Cobrança"], overflow: true, clean: false },
        recuperacao: { label: "CENA · RECUPERAÇÃO ATIVA", sub: "Livro fechado · explicar 2 ideias", slots: ["? (3 min)", "2 ideias"], overflow: false, clean: true }
      }[selected] || { label: "CENA · MEMÓRIA", sub: "", slots: ["Parágrafo"], overflow: false, clean: false };

      let slotsSvg = "";
      for (let i = 0; i < 4; i++) {
        const x = 225 + i * 98;
        const filled = i < mCfg.slots.length;
        const col = mCfg.clean ? "var(--emerald)" : (mCfg.overflow ? "var(--rose)" : (i === 0 ? "var(--sky)" : "var(--accent)"));
        slotsSvg += '<rect x="' + x + '" y="52" width="88" height="34" rx="7" fill="' + (filled ? col : "var(--bg-card)") + '" fill-opacity="' + (filled ? "0.22" : "1") + '" stroke="' + (filled ? col : "var(--border-strong)") + '" stroke-width="1.8"/>';
        slotsSvg += '<text x="' + (x + 44) + '" y="73" text-anchor="middle" fill="' + (filled ? "var(--text)" : "var(--text-muted)") + '" font-size="10.5" font-weight="700">' + (filled ? mCfg.slots[i] : "Livre") + '</text>';
      }
      const overflowSvg = mCfg.overflow
        ? '<g class="char-overflow"><rect x="622" y="48" width="70" height="36" rx="7" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"/><text x="657" y="69" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="800">TRAVOU!</text></g>'
        : '';
      const charBlock =
        '<g transform="translate(120, 74)">' +
          '<circle cx="0" cy="14" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="M 0 27 L 0 64 M 0 40 L -16 54 M 0 40 L 18 52 M 0 64 L -12 86 M 0 64 L 12 86" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          (mCfg.clean ? '<path d="M 22 10 Q 32 14 22 18 M 28 5 Q 42 14 28 23" stroke="var(--emerald)" stroke-width="2" fill="none" class="char-float"/>' : '') +
        '</g>' +
        '<text x="415" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">' +
          (mCfg.clean ? "Distrações removidas · livro fechado · 2 ideias explicadas em voz alta ✓" : "4 SLOTS DA MEMÓRIA DE TRABALHO (Baddeley & Sweller)") +
        '</text>' +
        '<rect x="225" y="126" width="382" height="24" rx="6" fill="var(--bg-card)" stroke="' + (mCfg.clean ? "var(--emerald)" : mCfg.overflow ? "var(--rose)" : "var(--border-strong)") + '" stroke-width="1.5"/>' +
        '<text x="416" y="142" text-anchor="middle" fill="' + (mCfg.clean ? "var(--emerald)" : mCfg.overflow ? "var(--rose)" : "var(--text)") + '" font-size="10.5" font-weight="700">' +
          (mCfg.clean ? "Memória consolidada no longo prazo" : mCfg.overflow ? "Regra dos 3 min: marque '?' e avance para o próximo trecho" : "Cada distração rouba 1 slot útil de leitura") +
        '</text>';
      return frame(mCfg.label, mCfg.sub, slotsSvg + overflowSvg + charBlock);
    }

    if (key === "ia") {
      const iCfg = {
        passiva:    { label: "CENA · IA PASSIVA (MULETA)", sub: "Autonomia caindo (20%)", pct: 20, col: "var(--rose)", arrowTxt: "100% terceirizado →", note: "Cópia sem esforço reduz retenção" },
        offloading: { label: "CENA · OFFLOADING SELETIVO", sub: "Autonomia preservada (65%)", pct: 65, col: "var(--sky)", arrowTxt: "Só logística (agenda) →", note: "Esforço mantido nas habilidades-alvo" },
        ativa:      { label: "CENA · REGRA 70/30 ATIVA", sub: "Autonomia crescendo (92%)", pct: 92, col: "var(--emerald)", arrowTxt: "70% seu rascunho ⇄ 30% crítica", note: "Você escreve, IA critica, você corrige ✓" }
      }[selected] || { label: "CENA · IA", sub: "", pct: 65, col: "var(--sky)", arrowTxt: "", note: "" };

      const barW = Math.round((iCfg.pct / 100) * 190);
      const body =
        // Character left
        '<g transform="translate(105, 68)">' +
          '<circle cx="0" cy="14" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="M 0 27 L 0 64 M 0 40 L 22 46 M 0 40 L -14 54 M 0 64 L -10 86 M 0 64 L 12 86" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<text x="0" y="98" text-anchor="middle" fill="var(--text-muted)" font-size="10">Você</text>' +
        '</g>' +
        // Flow arrow between user and AI box
        '<line x1="150" y1="108" x2="345" y2="108" stroke="' + iCfg.col + '" stroke-width="2.8" stroke-dasharray="6 4"/>' +
        '<text x="248" y="98" text-anchor="middle" fill="' + iCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + iCfg.arrowTxt + '</text>' +
        '<text x="248" y="128" text-anchor="middle" fill="var(--text-muted)" font-size="10">' + iCfg.note + '</text>' +
        // AI Box
        '<rect x="358" y="76" width="92" height="62" rx="10" fill="var(--bg-card)" stroke="' + iCfg.col + '" stroke-width="2.2"/>' +
        '<text x="404" y="105" text-anchor="middle" fill="' + iCfg.col + '" font-size="13" font-family="var(--font-mono)" font-weight="800">IA</text>' +
        '<text x="404" y="123" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">' + (selected === "ativa" ? "Revisora crítica" : selected === "offloading" ? "Logística" : "Faz tudo") + '</text>' +
        // Autonomy Gauge on right
        '<text x="480" y="84" fill="var(--text)" font-size="11" font-family="var(--font-mono)" font-weight="700">AUTONOMIA: ' + iCfg.pct + '%</text>' +
        '<rect x="480" y="94" width="190" height="22" rx="11" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
        '<rect x="480" y="94" width="' + barW + '" height="22" rx="11" fill="' + iCfg.col + '" fill-opacity="0.78"/>' +
        '<text x="480" y="134" fill="var(--text-muted)" font-size="9.5">Retenção + pensamento crítico</text>';
      return frame(iCfg.label, iCfg.sub, body);
    }

    if (key === "exposicao") {
      const idxMap = { degrau1: 0, degrau2: 1, degrau3: 2, degrau4: 3, degrau5: 4 };
      const idx = idxMap[selected] != null ? idxMap[selected] : 0;
      const anx = [78, 64, 50, 36, 22][idx];
      const lbls = ["1. Voz alta", "2. Gravar 2m", "3. 1-a-1", "4. Grupo", "5. 10 min"];
      const col = idx >= 3 ? "var(--emerald)" : (idx >= 1 ? "var(--sky)" : "var(--accent)");

      let stairs = "";
      for (let i = 0; i < 5; i++) {
        const sx = 46 + i * 94;
        const sy = 142 - i * 18;
        const sh = 18 + i * 18;
        const active = i === idx;
        stairs += '<rect x="' + sx + '" y="' + sy + '" width="88" height="' + sh + '" rx="5" fill="' + (active ? col : "var(--bg-card)") + '" fill-opacity="' + (active ? "0.24" : "1") + '" stroke="' + (active ? col : "var(--border-strong)") + '" stroke-width="' + (active ? "2.2" : "1.4") + '"/>';
        stairs += '<text x="' + (sx + 44) + '" y="' + (sy + 14) + '" text-anchor="middle" fill="' + (active ? "var(--text)" : "var(--text-muted)") + '" font-size="9.5" font-weight="700">' + lbls[i] + '</text>';
      }
      const cx = 46 + idx * 94 + 44;
      const cy = 142 - idx * 18 - 34;
      const thermH = Math.round((anx / 100) * 86);
      const thermCol = anx > 60 ? "var(--rose)" : anx > 38 ? "var(--accent)" : "var(--emerald)";
      const body =
        stairs +
        // Character on current step
        '<g transform="translate(' + cx + ',' + cy + ')" class="char-float">' +
          '<circle cx="0" cy="6" r="8" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.1"/>' +
          '<path d="M 0 14 L 0 28 M -9 20 L 9 20 M 0 28 L -6 36 M 0 28 L 6 36" stroke="var(--text)" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        // Anxiety Thermometer on right
        '<text x="615" y="54" text-anchor="middle" fill="var(--text)" font-size="10" font-family="var(--font-mono)" font-weight="700">ANSIEDADE</text>' +
        '<rect x="603" y="62" width="24" height="86" rx="12" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
        '<rect x="606" y="' + (145 - thermH) + '" width="18" height="' + thermH + '" rx="9" fill="' + thermCol + '" fill-opacity="0.82"/>' +
        '<text x="615" y="162" text-anchor="middle" fill="' + thermCol + '" font-size="10.5" font-family="var(--font-mono)" font-weight="800">' + anx + '% · Habituação</text>';
      return frame("CENA · ESCADA DE EXPOSIÇÃO (DEGRAU " + (idx + 1) + "/5)", "Ansiedade cai com exposição repetida", body);
    }


    if (key === "psicanalise") {
      const pCfg = {
        repeticao:    { label: "CENA · COMPULSÃO À REPETIÇÃO (FREUD)", sub: "Mesmo roteiro em loop", maskX: 255, col: "var(--rose)", bubble: "De novo o mesmo final...", loop: true, words: false },
        falsoself:    { label: "CENA · FALSO SELF (WINNICOTT)", sub: "Máscara buscando aprovação", maskX: 238, col: "var(--accent)", bubble: "Preciso agradar / provar valor", loop: false, words: false },
        afeto:        { label: "CENA · AFETO REAL POR BAIXO", sub: "Tristeza, vergonha, medo de rejeição", maskX: 288, col: "var(--sky)", bubble: "Por baixo do impulso há dor real", loop: false, words: false },
        simbolizacao: { label: "CENA · SIMBOLIZAÇÃO & ELABORAÇÃO", sub: "Dor ganha linguagem → loop quebra", maskX: 330, col: "var(--emerald)", bubble: "'Estou triste e com medo — não preciso fugir'", loop: false, words: true }
      }[selected] || { label: "CENA · PSICANÁLISE", sub: "", maskX: 255, col: "var(--sky)", bubble: "", loop: false, words: false };

      const body =
        // Repetition loop track on left
        (pCfg.loop ? '<path d="M 65 112 A 42 26 0 1 1 149 112 A 42 26 0 1 1 65 112" fill="none" stroke="var(--rose)" stroke-width="2.2" stroke-dasharray="5 4" class="char-tunnel"/><text x="107" y="115" text-anchor="middle" fill="var(--rose)" font-size="9.5" font-weight="700">REPETIÇÃO</text>' : '<rect x="52" y="92" width="112" height="36" rx="8" fill="var(--bg-card)" stroke="' + pCfg.col + '" stroke-width="1.5"/><text x="108" y="114" text-anchor="middle" fill="' + pCfg.col + '" font-size="10" font-weight="700">' + (pCfg.words ? "Loop quebrado ✓" : "Afeto interno") + '</text>') +
        // Character
        '<g transform="translate(220, 68)">' +
          '<circle cx="0" cy="14" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="M 0 27 L 0 64 M -14 40 L 18 40 M 0 64 L -10 86 M 0 64 L 10 86" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<text x="0" y="98" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Self Real</text>' +
        '</g>' +
        // Floating Mask ("Falso Self") peeling away as elaboration grows
        '<g transform="translate(' + pCfg.maskX + ', 72)" class="char-float">' +
          '<rect x="-14" y="0" width="28" height="24" rx="8" fill="var(--bg-card)" stroke="' + pCfg.col + '" stroke-width="2" opacity="' + (pCfg.words ? "0.35" : "0.95") + '"/>' +
          '<circle cx="-5" cy="9" r="2" fill="' + pCfg.col + '"/><circle cx="5" cy="9" r="2" fill="' + pCfg.col + '"/>' +
          '<path d="M -6 16 Q 0 20 6 16" stroke="' + pCfg.col + '" stroke-width="1.6" fill="none"/>' +
          '<text x="0" y="37" text-anchor="middle" fill="' + pCfg.col + '" font-size="9">' + (pCfg.words ? "Sem máscara" : "Falso Self") + '</text>' +
        '</g>' +
        // Speech/symbolization box on right
        '<rect x="392" y="64" width="290" height="62" rx="12" fill="var(--bg-card)" stroke="' + pCfg.col + '" stroke-width="2"/>' +
        '<text x="537" y="90" text-anchor="middle" fill="' + pCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + (pCfg.words ? "PALAVRAS > ATUAÇÃO" : "MECANISMO PSICODINÂMICO") + '</text>' +
        '<text x="537" y="110" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">' + pCfg.bubble + '</text>';
      return frame(pCfg.label, pCfg.sub, body);
    }

    if (key === "humanismo") {
      const hCfg = {
        condicoes:     { label: "CENA · CONDIÇÕES DE VALOR (ROGERS)", sub: "Exigência externa rígida", dist: 155, col: "var(--accent)", note: "Régua inatingível gera medo de falhar" },
        incongruencia: { label: "CENA · INCONGRUÊNCIA (ABISMO)", sub: "Self Real rejeitado × Self Ideal distante", dist: 175, col: "var(--rose)", note: "Abismo = vergonha crônica e paralisia" },
        paradoxo:      { label: "CENA · PARADOXO DA MUDANÇA", sub: "Enxergar o real aproxima os círculos", dist: 85, col: "var(--sky)", note: "Aceitar o ponto real libera movimento" },
        congruencia:   { label: "CENA · CONGRUÊNCIA (INTEGRAÇÃO)", sub: "Self Real e valores alinhados", dist: 28, col: "var(--emerald)", note: "Mudança autêntica de dentro para fora ✓" }
      }[selected] || { label: "CENA · HUMANISMO", sub: "", dist: 120, col: "var(--sky)", note: "" };

      const leftX = 360 - hCfg.dist;
      const rightX = 360 + hCfg.dist;
      const body =
        // Connecting tension line
        '<line x1="' + leftX + '" y1="96" x2="' + rightX + '" y2="96" stroke="' + hCfg.col + '" stroke-width="2" stroke-dasharray="5 4"/>' +
        // Self Real circle + character
        '<circle cx="' + leftX + '" cy="96" r="46" fill="var(--sky)" fill-opacity="0.14" stroke="var(--sky)" stroke-width="2.2"/>' +
        '<text x="' + leftX + '" y="92" text-anchor="middle" fill="var(--sky)" font-size="11" font-weight="800">SELF REAL</text>' +
        '<text x="' + leftX + '" y="108" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Quem você é hoje</text>' +
        // Self Ideal circle
        '<circle cx="' + rightX + '" cy="96" r="46" fill="' + hCfg.col + '" fill-opacity="0.14" stroke="' + hCfg.col + '" stroke-width="2.2" class="char-float"/>' +
        '<text x="' + rightX + '" y="92" text-anchor="middle" fill="' + hCfg.col + '" font-size="11" font-weight="800">SELF IDEAL</text>' +
        '<text x="' + rightX + '" y="108" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">' + (selected === "congruencia" ? "Valores possíveis" : "Perfeição / ITA") + '</text>' +
        '<text x="360" y="158" text-anchor="middle" fill="' + hCfg.col + '" font-size="11" font-family="var(--font-mono)" font-weight="700">' + hCfg.note + '</text>';
      return frame(hCfg.label, hCfg.sub, body);
    }

    if (key === "existencial") {
      const eCfg = {
        liberdade: { label: "CENA · LIBERDADE & AUTORIA (YALOM)", sub: "Dado 1 · Responsabilidade no presente", idx: 0, col: "var(--sky)", note: "Você é o autor das escolhas de hoje" },
        solidao:   { label: "CENA · SOLIDÃO EXISTENCIAL (YALOM)", sub: "Dado 2 · Sustentar-se por dentro", idx: 1, col: "var(--indigo)", note: "Vínculos saudáveis sem buscar salvamento" },
        vazio:     { label: "CENA · VAZIO EXISTENCIAL (FRANKL)", sub: "Dado 3 · Anestesia ≠ Sentido", idx: 2, col: "var(--rose)", note: "Estímulo rápido não preenche falta de sentido" },
        sentido:   { label: "CENA · TEMPO & SENTIDO PRÁTICO", sub: "Dado 4 · Finitude construtiva", idx: 3, col: "var(--emerald)", note: "Obra · vínculo genuíno · postura ética ✓" }
      }[selected] || { label: "CENA · EXISTENCIAL", sub: "", idx: 0, col: "var(--emerald)", note: "" };

      const pillars = ["1. Liberdade", "2. Solidão", "3. Vazio", "4. Sentido"];
      let pSvg = "";
      for (let i = 0; i < 4; i++) {
        const px = 210 + i * 118;
        const active = i === eCfg.idx;
        pSvg += '<rect x="' + px + '" y="56" width="106" height="66" rx="10" fill="' + (active ? eCfg.col : "var(--bg-card)") + '" fill-opacity="' + (active ? "0.22" : "1") + '" stroke="' + (active ? eCfg.col : "var(--border-strong)") + '" stroke-width="' + (active ? "2.4" : "1.4") + '"/>';
        pSvg += '<text x="' + (px + 53) + '" y="86" text-anchor="middle" fill="' + (active ? "var(--text)" : "var(--text-muted)") + '" font-size="11" font-weight="800">' + pillars[i] + '</text>';
        pSvg += '<text x="' + (px + 53) + '" y="104" text-anchor="middle" fill="' + (active ? eCfg.col : "var(--text-muted)") + '" font-size="9">' + (active ? "Em foco" : "Dado existencial") + '</text>';
      }
      const body =
        '<g transform="translate(108, 64)" class="char-float">' +
          '<circle cx="0" cy="14" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="M 0 27 L 0 64 M -14 40 L 18 36 M 0 64 L -10 86 M 0 64 L 10 86" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<text x="0" y="98" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Autoria</text>' +
        '</g>' +
        pSvg +
        '<text x="440" y="152" text-anchor="middle" fill="' + eCfg.col + '" font-size="11" font-family="var(--font-mono)" font-weight="700">' + eCfg.note + '</text>';
      return frame(eCfg.label, eCfg.sub, body);
    }


    if (key === "fundamentos") {
      const fCfg = {
        vertigem: { label: "CENA · KIERKEGAARD (1844) · VERTIGEM DA LIBERDADE", sub: "Fundamento filosófico · possibilidade aberta", col: "var(--accent)", note: "Angústia = vertigem de poder escolher (não anestesiar)" },
        fuga:     { label: "CENA · FROMM (1941) · FUGA VS. LIBERDADE POSITIVA", sub: "Fundamento filosófico · cortar fios externos", col: "var(--rose)", note: "Soltar fios de aprovação/autômato → autoria ativa" },
        centro:   { label: "CENA · ROLLO MAY (1953) · CENTRO PRÓPRIO", sub: "Fundamento filosófico · eixo interno firme", col: "var(--sky)", note: "Reconstruir eixo interno em vez de viver pelo olhar alheio" },
        ser:      { label: "CENA · MASLOW (1962) · MOTIVAÇÃO D → B & JONAS", sub: "Fundamento teórico · sair do 'tapar buraco'", col: "var(--emerald)", note: "Superar Complexo de Jonas → criar por valor genuíno ✓" }
      }[selected] || { label: "CENA · FILOSOFIA CLÍNICA", sub: "", col: "var(--accent)", note: "" };

      let sceneBody = "";
      if (selected === "vertigem") {
        // Personagem diante de 3 portas/caminhos abertos sentindo vertigem
        sceneBody =
          '<g transform="translate(150, 56)" class="char-float">' +
            '<circle cx="0" cy="14" r="13" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
            '<path d="M 0 27 L 0 64 M -14 42 L 16 36 M 0 64 L -10 86 M 0 64 L 10 86" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
            '<path d="M -22 8 Q 0 -6 22 8" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 3" fill="none"/>' +
          '</g>' +
          '<path d="M 190 96 L 285 68 M 190 96 L 285 96 M 190 96 L 285 124" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>' +
          '<rect x="296" y="48" width="110" height="32" rx="8" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<text x="351" y="68" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Porta A · Estudo</text>' +
          '<rect x="296" y="84" width="110" height="32" rx="8" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<text x="351" y="104" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Porta B · Vínculo</text>' +
          '<rect x="296" y="120" width="110" height="32" rx="8" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.4"/>' +
          '<text x="351" y="140" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Porta C · Adiar</text>' +
          '<rect x="444" y="62" width="218" height="66" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<text x="553" y="88" text-anchor="middle" fill="var(--accent-text)" font-size="11" font-weight="800">Nomear a vertigem</text>' +
          '<text x="553" y="108" text-anchor="middle" fill="var(--text-muted)" font-size="10">Escolher 1 passo de 10 min</text>';
      } else if (selected === "fuga") {
        // Personagem soltando fios de marionete da aprovação externa / piloto automático
        sceneBody =
          '<line x1="120" y1="42" x2="220" y2="42" stroke="var(--rose)" stroke-width="3" stroke-linecap="round"/>' +
          '<text x="170" y="38" text-anchor="middle" fill="var(--rose)" font-size="9.5" font-weight="700">Aprovação / Piloto Aut.</text>' +
          '<path d="M 140 44 L 154 78 M 200 44 L 186 78" stroke="var(--rose)" stroke-width="1.6" stroke-dasharray="4 4"/>' +
          '<text x="170" y="66" text-anchor="middle" fill="var(--rose)" font-size="13" font-weight="800">✂</text>' +
          '<g transform="translate(170, 68)">' +
            '<circle cx="0" cy="12" r="12" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
            '<path d="M 0 24 L 0 58 M -16 36 L 16 36 M 0 58 L -10 78 M 0 58 L 10 78" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
          '</g>' +
          '<path d="M 248 102 L 336 102" stroke="var(--emerald)" stroke-width="2.4" stroke-dasharray="6 4"/>' +
          '<g transform="translate(416, 62)" class="char-float">' +
            '<circle cx="0" cy="14" r="13" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.4"/>' +
            '<path d="M 0 27 L 0 64 M -15 38 L 18 30 M 0 64 L -10 86 M 0 64 L 10 86" stroke="var(--emerald)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '</g>' +
          '<rect x="478" y="62" width="186" height="66" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8"/>' +
          '<text x="571" y="88" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="800">Liberdade Positiva</text>' +
          '<text x="571" y="108" text-anchor="middle" fill="var(--text-muted)" font-size="10">Criação ativa · vínculo livre</text>';
      } else if (selected === "centro") {
        // Personagem reconstruindo eixo interno firme vs olhares externos
        sceneBody =
          '<circle cx="112" cy="76" r="18" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
          '<text x="112" y="80" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Olhar 1</text>' +
          '<circle cx="112" cy="122" r="18" fill="var(--bg-card)" stroke="var(--border-strong)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
          '<text x="112" y="126" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Olhar 2</text>' +
          '<circle cx="350" cy="96" r="52" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="2.2" class="char-breathe-ring"/>' +
          '<line x1="350" y1="48" x2="350" y2="144" stroke="var(--sky)" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<g transform="translate(350, 60)">' +
            '<circle cx="0" cy="12" r="12" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
            '<path d="M 0 24 L 0 56 M -14 36 L 14 36 M 0 56 L -9 76 M 0 56 L 9 76" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '</g>' +
          '<rect x="466" y="60" width="198" height="72" rx="12" fill="var(--bg-card)" stroke="var(--sky)" stroke-width="1.8"/>' +
          '<text x="565" y="86" text-anchor="middle" fill="var(--sky)" font-size="11" font-weight="800">Eixo Interno Firme</text>' +
          '<text x="565" y="106" text-anchor="middle" fill="var(--text-muted)" font-size="10">Valores próprios · coragem</text>' +
          '<text x="565" y="122" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Ansiedade construtiva</text>';
      } else {
        // Maslow: saindo de Motivação D (tapar buraco) para Motivação B (construção genuína)
        sceneBody =
          '<rect x="44" y="58" width="186" height="72" rx="12" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<text x="137" y="84" text-anchor="middle" fill="var(--rose)" font-size="11" font-weight="800">Motivação D (Carência)</text>' +
          '<text x="137" y="104" text-anchor="middle" fill="var(--text-muted)" font-size="10">Tapar buraco · aprovação</text>' +
          '<text x="137" y="120" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Complexo de Jonas (recuo)</text>' +
          '<path d="M 242 94 L 322 94" stroke="var(--emerald)" stroke-width="2.6"/>' +
          '<g transform="translate(362, 60)" class="char-float">' +
            '<circle cx="0" cy="12" r="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.4"/>' +
            '<path d="M 0 24 L 0 56 M -14 38 L 18 26 M 0 56 L -9 76 M 0 56 L 9 76" stroke="var(--emerald)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '</g>' +
          '<rect x="434" y="58" width="230" height="72" rx="12" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2"/>' +
          '<text x="549" y="84" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="800">Motivação B (Crescimento)</text>' +
          '<text x="549" y="104" text-anchor="middle" fill="var(--text)" font-size="10">Criar · aprender por interesse real</text>' +
          '<text x="549" y="120" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Assumir a própria capacidade ✓</text>';
      }

      const body =
        sceneBody +
        '<text x="360" y="158" text-anchor="middle" fill="' + fCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + fCfg.note + '</text>';
      return frame(fCfg.label, fCfg.sub, body);
    }


    if (key === "abismo") {
      const aCfg = {
        portas:  { label: "CENA · CORREDOR DAS POSSIBILIDADES", sub: "Kierkegaard · várias portas abertas", col: "var(--accent)", note: "Paralisia pode vir do excesso de possibilidade, não da falta dela" },
        tensoes: { label: "CENA · ATRAÇÃO × RECUO", sub: "Kierkegaard · May · ambivalência da angústia", col: "var(--sky)", note: "Uma força atrai a possibilidade; outra recua da responsabilidade" },
        ancora:  { label: "CENA · ÂNCORA DA FINITUDE", sub: "Rotina automática · distração · apatia", col: "var(--rose)", note: "O problema não é o prazer em si, mas a função que ele cumpre" },
        escolha: { label: "CENA · ATRAVESSAR UMA PORTA", sub: "Da possibilidade à existência concreta", col: "var(--emerald)", note: "Escolher torna concreto o que era só imaginado" }
      }[selected] || { label: "CENA · CORREDOR DAS POSSIBILIDADES", sub: "", col: "var(--accent)", note: "" };
      const doors = [
        { x: 372, label: "Porta A", sub: "Estudo" },
        { x: 452, label: "Porta B", sub: "Vínculo" },
        { x: 532, label: "Porta C", sub: "Trabalho" },
        { x: 612, label: "Porta D", sub: "Adiar" }
      ].map((d, i) => {
        const open = selected === "escolha" && i === 0;
        const stroke = open ? "var(--emerald)" : (selected === "portas" ? "var(--accent)" : "var(--border-strong)");
        return '<g' + (open ? ' class="char-float"' : '') + '>' +
          '<rect x="' + d.x + '" y="52" width="62" height="92" rx="6" fill="' + (open ? "var(--emerald-soft)" : "var(--bg-card)") + '" stroke="' + stroke + '" stroke-width="' + (open ? 2.6 : 1.8) + '"/>' +
          '<path d="M ' + (d.x + 6) + ' 52 Q ' + (d.x + 31) + ' 40 ' + (d.x + 56) + ' 52" fill="none" stroke="' + stroke + '" stroke-width="1.6"/>' +
          '<circle cx="' + (d.x + 50) + '" cy="100" r="2.6" fill="' + stroke + '"/>' +
          '<text x="' + (d.x + 31) + '" y="84" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">' + d.label + '</text>' +
          '<text x="' + (d.x + 31) + '" y="100" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">' + d.sub + '</text>' +
          '</g>';
      }).join("");
      const px = selected === "escolha" ? 300 : 150;
      let extra = "";
      if (selected === "portas") {
        extra =
          '<path d="M 176 100 L 366 80 M 176 100 L 366 96 M 176 100 L 366 106 M 176 100 L 366 122" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 4" fill="none" class="anim-flow-path"/>' +
          '<text x="150" y="44" text-anchor="middle" fill="var(--accent-text)" font-size="10.5" font-weight="700">O aberto do possível</text>';
      } else if (selected === "tensoes") {
        extra =
          '<g class="char-float"><path d="M 166 96 L 330 96" stroke="var(--emerald)" stroke-width="3" marker-end="url(#arr-abismo)"/><text x="250" y="88" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="700">Atração pela possibilidade →</text></g>' +
          '<g class="char-float"><path d="M 136 118 L 40 118" stroke="var(--rose)" stroke-width="3" marker-end="url(#arr-abismo)"/><text x="88" y="136" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="700">← Recuo diante da</text><text x="88" y="148" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="700">responsabilidade</text></g>';
      } else if (selected === "ancora") {
        extra =
          '<path d="M 138 112 Q 100 124 70 128" stroke="var(--rose)" stroke-width="2.4" fill="none"/>' +
          '<g class="char-weight"><rect x="30" y="112" width="58" height="36" rx="6" fill="var(--rose)" fill-opacity="0.22" stroke="var(--rose)" stroke-width="2"/>' +
          '<text x="59" y="128" text-anchor="middle" fill="var(--rose)" font-size="9.5" font-weight="800">ÂNCORA</text>' +
          '<text x="59" y="141" text-anchor="middle" fill="var(--rose)" font-size="8.5">finitude</text></g>' +
          '<rect x="214" y="118" width="22" height="32" rx="4" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="1.8" class="char-float"/>' +
          '<text x="236" y="130" fill="var(--rose)" font-size="10" font-weight="700">Celular ·</text><text x="236" y="143" fill="var(--rose)" font-size="10" font-weight="700">jogo · rotina</text>';
      } else if (selected === "escolha") {
        extra =
          '<path d="M 318 104 L 366 100" stroke="var(--emerald)" stroke-width="2.6" marker-end="url(#arr-abismo)" class="anim-flow-path"/>' +
          '<path d="M 286 116 Q 200 150 92 140" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="3 4" fill="none"/>' +
          '<rect x="30" y="124" width="58" height="30" rx="6" fill="var(--bg-card)" stroke="var(--text-muted)" stroke-width="1.4"/>' +
          '<text x="59" y="143" text-anchor="middle" fill="var(--text-muted)" font-size="9">âncora solta</text>';
      }
      const body =
        '<line x1="28" y1="150" x2="692" y2="150" stroke="var(--border-strong)" stroke-width="2.4" stroke-linecap="round"/>' +
        extra + doors +
        '<g transform="translate(' + px + ', 0)">' +
          '<circle cx="0" cy="70" r="12" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.4"/>' +
          '<path d="M 0 82 L 0 118 M -14 96 L 14 94 M 0 118 L -10 148 M 0 118 L 10 148" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          (selected === "portas" || selected === "tensoes" ? '<path d="M -20 62 Q 0 50 20 62" stroke="' + aCfg.col + '" stroke-width="1.8" stroke-dasharray="3 3" fill="none" class="char-float"/>' : '') +
        '</g>' +
        '<text x="360" y="166" text-anchor="middle" fill="' + aCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + aCfg.note + '</text>';
      return frame(aCfg.label, aCfg.sub, body);
    }

    if (key === "conformismo") {
      const kCfg = {
        individuacao: { label: "CENA · 1. INDIVIDUAÇÃO", sub: "Fromm · “liberdade de” sem “liberdade para”", col: "var(--sky)", active: 0, note: "Independência sem direção pode trazer isolamento" },
        isolamento:   { label: "CENA · 2. MEDO À LIBERDADE", sub: "Fromm · aliviar a insegurança", col: "var(--accent)", active: 1, note: "Desejar ser livre e buscar quem decida por mim" },
        adaptacao:    { label: "CENA · 3. CONFORMISMO AUTÔMATO", sub: "Fromm · “Quem vocês querem que eu seja?”", col: "var(--rose)", active: 2, note: "Funcionar de fora para dentro (May)" },
        alivio:       { label: "CENA · 4. ALÍVIO PROVISÓRIO", sub: "Pertencimento ilusório · o ciclo recomeça", col: "var(--emerald)", active: 3, note: "O alívio não resolve necessariamente o conflito original" }
      }[selected] || { label: "CENA · CIRCUITO DO CONFORMISMO", sub: "", col: "var(--rose)", active: 0, note: "" };
      const stations = [
        { x: 118, y: 62, t: "1. Individuação", c: "var(--sky)" },
        { x: 470, y: 62, t: "2. Medo à liberdade", c: "var(--accent)" },
        { x: 470, y: 118, t: "3. Conformismo", c: "var(--rose)" },
        { x: 118, y: 118, t: "4. Alívio provisório", c: "var(--emerald)" }
      ];
      const boxes = stations.map((st, i) => {
        const on = i === kCfg.active;
        return '<rect x="' + st.x + '" y="' + st.y + '" width="134" height="32" rx="9" fill="' + (on ? "var(--bg-card)" : "var(--bg-subtle)") + '" stroke="' + st.c + '" stroke-width="' + (on ? 2.8 : 1.3) + '"' + (on ? ' class="char-float"' : '') + '/>' +
          '<text x="' + (st.x + 67) + '" y="' + (st.y + 20) + '" text-anchor="middle" fill="' + (on ? "var(--text)" : "var(--text-muted)") + '" font-size="10.5" font-weight="700">' + st.t + '</text>';
      }).join("");
      const arrows =
        '<path d="M 254 78 L 466 78" stroke="var(--rose)" stroke-width="2" fill="none" marker-end="url(#arr-conf)" class="anim-flow-path"/>' +
        '<path d="M 537 94 L 537 116" stroke="var(--rose)" stroke-width="2" fill="none" marker-end="url(#arr-conf)" class="anim-flow-path"/>' +
        '<path d="M 468 134 L 256 134" stroke="var(--rose)" stroke-width="2" fill="none" marker-end="url(#arr-conf)" class="anim-flow-path"/>' +
        '<path d="M 185 118 L 185 96" stroke="var(--rose)" stroke-width="2" fill="none" marker-end="url(#arr-conf)" class="anim-flow-path"/>';
      let mid = "";
      if (selected === "adaptacao") {
        mid = '<text x="360" y="104" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="700">“Quem vocês querem</text><text x="360" y="117" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="700">que eu seja?”</text>';
      } else if (selected === "individuacao") {
        mid = '<text x="360" y="110" text-anchor="middle" fill="var(--sky)" font-size="10" font-weight="700">sem vínculos protetores</text>';
      } else if (selected === "isolamento") {
        mid = '<text x="360" y="110" text-anchor="middle" fill="var(--accent-text)" font-size="10" font-weight="700">solidão · dúvida</text>';
      } else {
        mid = '<text x="360" y="110" text-anchor="middle" fill="var(--emerald)" font-size="10" font-weight="700">autoria adiada</text>';
      }
      // character in center-bottom area? place small figure left of loop? Loop occupies center. Put figure at bottom strip.
      const body =
        arrows + boxes + mid +
        '<text x="360" y="166" text-anchor="middle" fill="' + kCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + kCfg.note + '</text>';
      return frame(kCfg.label, kCfg.sub, body);
    }

    if (key === "bifurcacao") {
      const bCfg = {
        instante:    { label: "CENA · INSTANTE DE ESCOLHA", sub: "Maslow · segurança × crescimento", col: "var(--accent)", note: "Que necessidade orienta cada comportamento?" },
        deficiencia: { label: "CENA · MOTIVAÇÃO D · COMPLEXO DE JONAS", sub: "Segurança · aprovação · “sou medíocre”", col: "var(--rose)", note: "Motivação D não é defeito: segurança e afeto são legítimos" },
        crescimento: { label: "CENA · MOTIVAÇÃO B · VALORES DO SER", sub: "Vulnerabilidade · disciplina · autoria", col: "var(--emerald)", note: "Crescer por valor intrínseco, não por aprovação" },
        coexistencia:{ label: "CENA · AS DUAS DIREÇÕES COEXISTEM", sub: "Sem oposição moral", col: "var(--sky)", note: "As duas direções podem coexistir e não são uma oposição moral" }
      }[selected] || { label: "CENA · BIFURCAÇÃO", sub: "", col: "var(--accent)", note: "" };
      const upOn = selected === "crescimento" || selected === "coexistencia";
      const dnOn = selected === "deficiencia" || selected === "coexistencia";
      const figX = selected === "crescimento" ? 300 : selected === "deficiencia" ? 300 : 170;
      const figY = selected === "crescimento" ? 44 : selected === "deficiencia" ? 96 : 76;
      const body =
        '<path d="M 236 100 C 300 100, 310 62, 372 58" stroke="var(--emerald)" stroke-width="' + (upOn ? 3.2 : 1.8) + '" fill="none" marker-end="url(#arr-bif)"' + (upOn ? ' class="anim-flow-path"' : ' opacity="0.55"') + '/>' +
        '<path d="M 236 108 C 300 108, 310 140, 372 144" stroke="var(--rose)" stroke-width="' + (dnOn ? 3.2 : 1.8) + '" fill="none" marker-end="url(#arr-bif)"' + (dnOn ? ' class="anim-flow-path"' : ' opacity="0.55"') + '/>' +
        '<rect x="376" y="40" width="300" height="40" rx="10" fill="var(--bg-card)" stroke="var(--emerald)" stroke-width="' + (upOn ? 2.6 : 1.4) + '"/>' +
        '<text x="526" y="57" text-anchor="middle" fill="var(--emerald)" font-size="10.5" font-weight="800">Crescimento · Motivação B</text>' +
        '<text x="526" y="72" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Valores do Ser · disciplina · autoria</text>' +
        '<rect x="376" y="124" width="300" height="40" rx="10" fill="var(--bg-card)" stroke="var(--rose)" stroke-width="' + (dnOn ? 2.6 : 1.4) + '"/>' +
        '<text x="526" y="141" text-anchor="middle" fill="var(--rose)" font-size="10.5" font-weight="800">Deficiência · Motivação D</text>' +
        '<text x="526" y="156" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">Segurança · aprovação · Complexo de Jonas</text>' +
        '<g transform="translate(' + figX + ', ' + figY + ')"><g class="char-float">' +
          '<circle cx="0" cy="8" r="11" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.3"/>' +
          '<path d="M 0 19 L 0 46 M -13 30 L 13 30 M 0 46 L -9 64 M 0 46 L 9 64" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
        '</g></g>' +
        (selected === "instante" ? '<circle cx="170" cy="104" r="40" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 4" class="char-breathe-ring"/>' : '') +
        '<text x="360" y="168" text-anchor="middle" fill="' + bCfg.col + '" font-size="10" font-family="var(--font-mono)" font-weight="700">' + bCfg.note + '</text>';
      return frame(bCfg.label, bCfg.sub, body);
    }

    // Scene 6: crise — Visão em Túnel & Plano de Segurança Stanley-Brown (100% clinical & safe)
    const cCfg = {
      tunel:      { label: "CENA · VISÃO EM TÚNEL (CONSTRIÇÃO COGNITIVA)", sub: "Campo estreito · estado temporário", rx: 58, ry: 44, col: "var(--accent)", note: "Sobrecarga estreita a visão — não é sentença", badges: ["Sono < 6h", "Sem remédio", "Culpa"] },
      corpo:      { label: "CENA · QUEBRAR A ESCALADA NO CORPO", sub: "Campo reabrindo · sem telas", rx: 135, ry: 58, col: "var(--sky)", note: "Água fria · sair do quarto · 4s/6s", badges: ["Água fria", "Sem telas", "4s / 6s"] },
      rede:       { label: "CENA · ACIONAR A REDE REAL", sub: "Apoio humano visível", rx: 235, ry: 66, col: "var(--emerald)", note: "Confiança · CVV 188 · CAPS · SAMU 192", badges: ["Confiança", "CVV 188 (24h)", "CAPS / 192"] },
      psiquiatra: { label: "CENA · CUIDADO MÉDICO CONTÍNUO", sub: "Horizonte aberto · acompanhamento", rx: 325, ry: 72, col: "var(--emerald)", note: "Dossiê + ajuste dos 3 remédios + sono ✓", badges: ["Psiquiatra", "3 Remédios", "Sono"] }
    }[selected] || { label: "CENA · PLANO DE SEGURANÇA", sub: "", rx: 58, ry: 44, col: "var(--accent)", note: "", badges: [] };

    const body =
      // Dark vignette background representing tunnel constriction, with expanding safe aperture ellipse
      '<rect x="28" y="38" width="664" height="122" rx="10" fill="var(--bg)" fill-opacity="0.72"/>' +
      '<ellipse cx="360" cy="99" rx="' + cCfg.rx + '" ry="' + cCfg.ry + '" fill="' + cCfg.col + '" fill-opacity="0.14" stroke="' + cCfg.col + '" stroke-width="2.4" class="char-tunnel"/>' +
      // Character safely centered inside aperture
      '<g transform="translate(360, 68)">' +
        (selected === "corpo" ? '<circle cx="0" cy="24" r="24" fill="none" stroke="var(--sky)" stroke-width="2.2" stroke-dasharray="4 3" class="char-breathe-ring"/>' : '') +
        '<circle cx="0" cy="10" r="11" fill="var(--bg-card)" stroke="var(--text)" stroke-width="2.3"/>' +
        '<path d="M 0 21 L 0 46 M -14 31 L 14 31 M 0 46 L -10 62 M 0 46 L 10 62" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round" fill="none"/>' +
      '</g>' +
      // Support / factor pills around the aperture
      '<rect x="44" y="54" width="112" height="26" rx="13" fill="var(--bg-card)" stroke="' + cCfg.col + '" stroke-width="1.4"/>' +
      '<text x="100" y="71" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">' + cCfg.badges[0] + '</text>' +
      '<rect x="564" y="54" width="112" height="26" rx="13" fill="var(--bg-card)" stroke="' + cCfg.col + '" stroke-width="1.4"/>' +
      '<text x="620" y="71" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">' + cCfg.badges[1] + '</text>' +
      '<rect x="564" y="114" width="112" height="26" rx="13" fill="var(--bg-card)" stroke="' + cCfg.col + '" stroke-width="1.4"/>' +
      '<text x="620" y="131" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">' + cCfg.badges[2] + '</text>' +
      '<text x="360" y="152" text-anchor="middle" fill="' + cCfg.col + '" font-size="10.5" font-family="var(--font-mono)" font-weight="700">' + cCfg.note + '</text>';
    return frame(cCfg.label, cCfg.sub, body);
  }

  const TIMELINES = {
    ciclo: [
      { nodeId: "gatilho", durationMs: 4200, caption: "Passo 1/5: Um gatilho (travar no texto, tédio ou culpa) ativa desconforto fisiológico.", speech: "Passo 1. Um gatilho como travar num parágrafo, tédio à noite ou culpa ativa desconforto físico e mental." },
      { nodeId: "esquiva", durationMs: 4500, caption: "Passo 2/5: Para desligar a dor rápido, surge a fuga: jogos, sexo impulsivo ou delegar tudo à IA.", speech: "Passo 2. Para desligar o desconforto rápido, o cérebro busca fuga em jogos, impulsos sexuais ou delegação total à inteligência artificial." },
      { nodeId: "alivio", durationMs: 4500, caption: "Passo 3/5: O alívio de 10 minutos gera reforço negativo — o cérebro grava a fuga como saída.", speech: "Passo 3. O alívio imediato funciona como reforço negativo e ensina o cérebro a fugir ainda mais rápido da próxima vez." },
      { nodeId: "custo", durationMs: 4500, caption: "Passo 4/5: Horas depois chegam vergonha, atraso e autocrítica, realimentando o gatilho.", speech: "Passo 4. Horas depois chegam o atraso, a vergonha e a autocrítica, que alimentam o próximo gatilho." },
      { nodeId: "saida", durationMs: 5200, caption: "Passo 5/5: A saída científica é a Ativação Comportamental: Protocolo Mínimo de 5 a 15 min antes de negociar com o humor.", speech: "Passo 5. A saída científica é a Ativação Comportamental: cumprir apenas o Protocolo Mínimo de 5 a 15 minutos, com um plano Se Então." }
    ],
    urge: [
      { nodeId: "disparo", durationMs: 4200, caption: "Passo 1/4: Entre 0 e 2 min o gatilho dispara urgência. Nomeie a onda e afaste o celular.", speech: "Passo 1. Nos primeiros dois minutos, o gatilho dispara urgência. Nomeie o impulso como uma onda temporária e afaste o celular." },
      { nodeId: "pico", durationMs: 5000, caption: "Passo 2/4: Entre 3 e 7 min ocorre o pico. Respire 4s inspirando e 6s expirando sem agir.", speech: "Passo 2. Entre três e sete minutos a onda chega ao pico. Respire quatro segundos inspirando e seis segundos expirando, sem ceder." },
      { nodeId: "queda", durationMs: 4800, caption: "Passo 3/4: Entre 10 e 15 min a ativação cai naturalmente. Cada onda atravessada enfraquece o impulso.", speech: "Passo 3. Sem reforço, entre dez e quinze minutos a fissura cai sozinha, enfraquecendo o condicionamento nas próximas noites." },
      { nodeId: "ceder", durationMs: 4500, caption: "Passo 4/4: Ceder no pico corta a curva artificialmente e reforça a próxima onda. Se houver deslize, retome sem culpa extrema.", speech: "Passo 4. Ceder no pico reforça a próxima onda. Se ocorrer um deslize, feche a aba e retome o protocolo sem entrar em culpa paralisante." }
    ],
    memoria: [
      { nodeId: "intrinseca", durationMs: 4200, caption: "Passo 1/4: Texto denso gera carga intrínseca. Reduza a unidade para 1 parágrafo de cada vez.", speech: "Passo 1. Um texto denso gera carga intrínseca. Divida o estudo em um parágrafo por vez." },
      { nodeId: "ruido", durationMs: 4500, caption: "Passo 2/4: Celular, cansaço e autocrítica criam carga estranha que rouba sua memória de trabalho.", speech: "Passo 2. Notificações, sono ruim e autocrítica criam carga estranha que compete pela mesma memória de trabalho." },
      { nodeId: "gargalo", durationMs: 5000, caption: "Passo 3/4: A memória de trabalho suporta ~4 itens. Lotou? Regra dos 3 min: marque '?' e avance.", speech: "Passo 3. A memória de trabalho tem limite de cerca de quatro itens. Quando lota, acontece o travamento. Aplique a regra dos três minutos: marque interrogação e avance." },
      { nodeId: "recuperacao", durationMs: 4800, caption: "Passo 4/4: Feche o texto e explique 2 ideias com suas palavras — recuperação ativa consolida a memória.", speech: "Passo 4. Ao fechar o texto e explicar duas ideias com suas próprias palavras, a recuperação ativa consolida a memória de longo prazo." }
    ],
    ia: [
      { nodeId: "passiva", durationMs: 4800, caption: "Passo 1/3: Na IA passiva (muleta), você copia sem esforço prévio — estudos mostram queda de retenção e pensamento crítico.", speech: "Passo 1. Na delegação total à inteligência artificial, o esforço próprio desaparece, prejudicando a retenção e o pensamento crítico." },
      { nodeId: "offloading", durationMs: 4500, caption: "Passo 2/3: Use offloading seletivo: delegue logística (alarmes, agenda), preserve esforço nas habilidades-alvo.", speech: "Passo 2. Use delegação seletiva: terceirize logística como agenda e alarmes, mas preserve o esforço nas habilidades que você quer dominar." },
      { nodeId: "ativa", durationMs: 5200, caption: "Passo 3/3: Aplique a Regra 70/30: faça seu rascunho de 10 min primeiro, use a IA para crítica e implemente a correção sozinho.", speech: "Passo 3. Aplique a Regra 70 por 30: escreva seu rascunho por dez minutos, peça críticas à IA e corrija com suas próprias mãos." }
    ],
    exposicao: [
      { nodeId: "degrau1", durationMs: 4000, caption: "Degrau 1/5: Comece lendo em voz alta sozinho (2 a 10 min/dia) para treinar articulação e ritmo.", speech: "Degrau 1. Comece lendo em voz alta sozinho de dois a dez minutos por dia para treinar articulação e ritmo." },
      { nodeId: "degrau2", durationMs: 4200, caption: "Degrau 2/5: Grave 2 minutos explicando um tema técnico sem script e ouça buscando só 1 ajuste.", speech: "Degrau 2. Grave dois minutos explicando um assunto técnico sem ler roteiro e ouça buscando apenas um ajuste objetivo." },
      { nodeId: "degrau3", durationMs: 4200, caption: "Degrau 3/5: Faça 1 micro-interação planejada 1-a-1 por semana para testar previsões catastróficas.", speech: "Degrau 3. Faça uma micro-interação planejada por semana para testar na prática se o medo se confirma." },
      { nodeId: "degrau4", durationMs: 4400, caption: "Degrau 4/5: Fale brevemente em reunião ou grupo usando 3 tópicos curtos, sem fugir nos primeiros 30s.", speech: "Degrau 4. Faça uma fala curta em reunião ou grupo usando três tópicos, permanecendo na situação até a ansiedade baixar." },
      { nodeId: "degrau5", durationMs: 4600, caption: "Degrau 5/5: Conduza uma apresentação ou simulação de entrevista de 10 min para consolidar a fluência.", speech: "Degrau 5. Conduza uma apresentação curta ou simulação de entrevista de dez minutos para consolidar sua fluência comunicativa." }
    ],
    crise: [
      { nodeId: "tunel", durationMs: 5200, caption: "Passo 1/4: Exaustão, falta de medicação prescrita e culpa geram visão em túnel — dor temporária parece permanente, mas não é sentença.", speech: "Primeiro passo. Em momentos de exaustão, falta dos remédios ou culpa intensa, o cérebro entra em visão em túnel. Reconhecer isso como um estado temporário já é o primeiro corte." },
      { nodeId: "corpo", durationMs: 5000, caption: "Passo 2/4: Quebre a escalada no corpo sem telas: água fria, sair do quarto, respiração 4s/6s e afastar meios de risco.", speech: "Segundo passo. Quebre a escalada no corpo sem telas: água fria, sair do quarto, respiração lenta e afastar meios de risco." },
      { nodeId: "rede", durationMs: 5200, caption: "Passo 3/4: Acione a rede real antes que piore: pessoa de confiança, CVV 188 (24h gratuito), CAPS ou SAMU 192.", speech: "Terceiro passo. Acione a sua rede real: pessoa de confiança, CVV 188 gratuito 24 horas, CAPS ou SAMU 192 em risco imediato." },
      { nodeId: "psiquiatra", durationMs: 5000, caption: "Passo 4/4: Leve o Exercício 7 e o Dossiê Consolidado ao psiquiatra para ajustar medicação, sono e acompanhamento.", speech: "Quarto passo. Leve o registro estruturado ao psiquiatra para ajustar medicação, sono e acompanhamento contínuo." }
    ],
    psicanalise: [
      { nodeId: "repeticao", durationMs: 5200, caption: "Passo 1/4: Compulsão à repetição (Freud): o que não ganha palavras tende a voltar como ato nos vínculos e nas fugas.", speech: "Primeiro passo. Na psicanálise, aquilo que não foi colocado em palavras tende a voltar como ato." },
      { nodeId: "falsoself", durationMs: 5200, caption: "Passo 2/4: Falso Self (Winnicott): a máscara para buscar aprovação externa consome energia e gera sensação de farsa.", speech: "Segundo passo. Buscar aprovação externa constrói um falso self que consome energia e gera sensação de farsa." },
      { nodeId: "afeto", durationMs: 5200, caption: "Passo 3/4: Por baixo do impulso há um afeto difícil (tristeza, vergonha, rejeição); agir funciona como curto-circuito.", speech: "Terceiro passo. Por baixo do impulso existe um afeto difícil como tristeza, vergonha ou rejeição." },
      { nodeId: "simbolizacao", durationMs: 5200, caption: "Passo 4/4: Simbolização: pausar e colocar o afeto real em palavras quebra a necessidade de repetir o sintoma.", speech: "Quarto passo. A saída psicanalítica é colocar o afeto real em palavras antes de atuar." }
    ],
    humanismo: [
      { nodeId: "condicoes", durationMs: 5200, caption: "Passo 1/4: Condições de valor (Rogers): regras rígidas de perfeição (perfeição, nunca falhar) distorcem o valor próprio.", speech: "Primeiro passo. Condições de valor são regras rígidas sobre o que precisaríamos ser para merecer respeito." },
      { nodeId: "incongruencia", durationMs: 5200, caption: "Passo 2/4: Incongruência: o abismo entre o Self Ideal inatingível e o Self Real alimenta vergonha e paralisia.", speech: "Segundo passo. O abismo entre o self ideal e o self real cria incongruência, vergonha e paralisia." },
      { nodeId: "paradoxo", durationMs: 5200, caption: "Passo 3/4: Paradoxo da mudança (Rogers): você só transforma aquilo que primeiro aceita enxergar com honestidade.", speech: "Terceiro passo. Você só consegue transformar aquilo que primeiro aceita enxergar com honestidade." },
      { nodeId: "congruencia", durationMs: 5200, caption: "Passo 4/4: Congruência: aproximar Self Real e valores possíveis constrói respeito próprio de dentro para fora.", speech: "Quarto passo. A congruência aproxima o self real de escolhas autênticas, construindo respeito próprio." }
    ],
    existencial: [
      { nodeId: "liberdade", durationMs: 5200, caption: "Passo 1/4: Liberdade & responsabilidade (Yalom): mesmo com passado difícil, só você pode ser autor das escolhas de hoje.", speech: "Primeiro passo. Liberdade com responsabilidade significa assumir autoria das escolhas no presente." },
      { nodeId: "solidao", durationMs: 5200, caption: "Passo 2/4: Solidão existencial: nenhuma aprovação externa substitui sustentar-se por dentro em vínculos maduros.", speech: "Segundo passo. Nenhuma aprovação externa preenche sozinha o centro da sua identidade." },
      { nodeId: "vazio", durationMs: 5200, caption: "Passo 3/4: Vazio existencial (Frankl): anestesiar falta de sentido com estímulos rápidos alivia minutos e aumenta o vazio.", speech: "Terceiro passo. Anestesiar o vazio existencial com estímulos rápidos alivia minutos e aumenta o vazio." },
      { nodeId: "sentido", durationMs: 5400, caption: "Passo 4/4: Finitude construtiva & sentido: cada semana conta para viver escolhas reais (obra, vínculo genuíno e postura).", speech: "Quarto passo. Justamente porque o tempo é limitado, cada semana conta para construir sentido real." }
    ],
    fundamentos: [
      { nodeId: "vertigem", durationMs: 5600, caption: "Passo 1/4 · Kierkegaard (1844): A angústia é a vertigem da liberdade diante de possibilidades abertas — nomeie-a em vez de anestesiar.", speech: "Primeiro passo. Kierkegaard chamou a angústia de vertigem da liberdade. Ela nasce diante da possibilidade real de escolher, e não deve ser anestesiada." },
      { nodeId: "fuga", durationMs: 5800, caption: "Passo 2/4 · Fromm (1941): Fuga da liberdade (aprovação externa e piloto automático) versus liberdade positiva (autoria e criação ativa).", speech: "Segundo passo. Erich Fromm mostrou que fugimos da liberdade pelo conformismo autômato ou pela submissão à aprovação externa. A saída é a liberdade positiva, criando com autoria." },
      { nodeId: "centro", durationMs: 5800, caption: "Passo 3/4 · Rollo May (1953): Sair do vazio interior reconstruindo um centro próprio e a coragem de escolher apesar da ansiedade construtiva.", speech: "Terceiro passo. Rollo May ensina que o vazio interior cresce quando vivemos pelo olhar alheio. Reconstruir um centro próprio exige coragem de escolher apesar da ansiedade." },
      { nodeId: "ser", durationMs: 6000, caption: "Passo 4/4 · Maslow (1962): Trocar Motivação D (tapar buraco) por Motivação B (crescimento genuíno) e encarar o Complexo de Jonas.", speech: "Quarto passo. Abraham Maslow distinguiu agir por carência de agir por crescimento genuíno, e alertou sobre o Complexo de Jonas, que é recuar por medo da própria capacidade. Lembrando: estas quatro obras são fundamento filosófico e teórico, não evidência clínica empírica." }
    ],
    abismo: [
      { nodeId: "portas", durationMs: 5600, caption: "Passo 1/4 · Kierkegaard: no corredor das possibilidades, a pessoa está diante de várias portas e não atravessa nenhuma. A angústia nasce da abertura do possível.", speech: "Primeiro passo. No corredor das possibilidades, a pessoa está diante de várias portas e não atravessa nenhuma. Para Kierkegaard, a angústia nasce justamente da abertura das possibilidades." },
      { nodeId: "tensoes", durationMs: 5800, caption: "Passo 2/4 · Ambivalência: uma força atrai a possibilidade; outra recua diante da responsabilidade. May fala da coragem de sustentar essa ansiedade.", speech: "Segundo passo. A angústia é ambivalente. Uma força atrai a pessoa para a possibilidade, e outra a faz recuar diante da responsabilidade. Rollo May fala da coragem de sustentar essa ansiedade." },
      { nodeId: "ancora", durationMs: 5800, caption: "Passo 3/4 · Âncora da finitude: para cessar a tontura, a pessoa se prende à rotina automática, à distração ou à apatia. O problema não é o prazer, mas a função que ele cumpre.", speech: "Terceiro passo. Para cessar a tontura, a pessoa se agarra à finitude: a rotina automática, a distração ou a apatia. O problema não está no prazer em si, mas na função que ele cumpre." },
      { nodeId: "escolha", durationMs: 6000, caption: "Passo 4/4 · Atravessar uma porta torna concreto o que era apenas imaginado. Fundamento filosófico e teórico, não evidência clínica empírica.", speech: "Quarto passo. Atravessar uma porta torna concreto aquilo que era apenas imaginado. Lembrando: estas obras são fundamento filosófico e teórico, não evidência clínica empírica." }
    ],
    conformismo: [
      { nodeId: "individuacao", durationMs: 5600, caption: "Passo 1/4 · Fromm: a individuação trouxe a “liberdade de”, mas não garantiu a “liberdade para”. Pode surgir isolamento e insegurança.", speech: "Primeiro passo. Para Erich Fromm, a individuação trouxe a liberdade de, mas não garantiu a liberdade para. Sem vínculos protetores, podem surgir isolamento e insegurança." },
      { nodeId: "isolamento", durationMs: 5600, caption: "Passo 2/4 · Medo à liberdade: a pessoa pode desejar ser livre e, ao mesmo tempo, procurar uma estrutura externa que decida por ela.", speech: "Segundo passo. Diante do medo à liberdade, a pessoa pode desejar ser livre e, ao mesmo tempo, procurar uma estrutura externa que decida por ela." },
      { nodeId: "adaptacao", durationMs: 5800, caption: "Passo 3/4 · Conformismo autômato e orientação mercantil: “quem sou eu?” vira “quem vocês querem que eu seja?”.", speech: "Terceiro passo. No conformismo autômato, o pensamento próprio é trocado pelas expectativas externas. Na orientação mercantil, a pergunta quem sou eu vira: quem vocês querem que eu seja?" },
      { nodeId: "alivio", durationMs: 6000, caption: "Passo 4/4 · Alívio provisório: o pertencimento ilusório adia a autoria e o circuito recomeça. Fromm contrapõe a liberdade positiva. Fundamento filosófico e teórico.", speech: "Quarto passo. A adaptação traz um alívio provisório, mas o circuito recomeça. Fromm contrapõe a isso a liberdade positiva, com pensamento próprio e vínculos sem submissão. Estas obras são fundamento filosófico e teórico." }
    ],
    bifurcacao: [
      { nodeId: "instante", durationMs: 5400, caption: "Passo 1/4 · Maslow: no instante de escolha há uma tensão entre a necessidade de segurança e a possibilidade de crescimento.", speech: "Primeiro passo. Para Maslow, no instante de escolha existe uma tensão entre a necessidade de segurança e a possibilidade de crescimento." },
      { nodeId: "deficiencia", durationMs: 6000, caption: "Passo 2/4 · Motivação D: buscar segurança e reduzir carências. O Complexo de Jonas é temer as próprias potencialidades. Motivação D não é defeito.", speech: "Segundo passo. A motivação de deficiência busca segurança e aprovação. O Complexo de Jonas é o medo das próprias potencialidades. Mas a motivação de deficiência não é um defeito: segurança e afeto são necessidades legítimas." },
      { nodeId: "crescimento", durationMs: 5600, caption: "Passo 3/4 · Motivação B: desenvolver capacidades pelo valor intrínseco da experiência, aceitando a vulnerabilidade e a autoria.", speech: "Terceiro passo. A motivação de crescimento desenvolve as capacidades pelo valor da própria experiência, aceitando a vulnerabilidade e a autoria." },
      { nodeId: "coexistencia", durationMs: 6000, caption: "Passo 4/4 · As duas direções podem coexistir e não são uma oposição moral. Fundamento filosófico e teórico, complementar ao acompanhamento clínico.", speech: "Quarto passo. As duas direções podem coexistir e não formam uma oposição moral. Este eixo é fundamento filosófico e teórico, complementar ao acompanhamento clínico." }
    ],


  };

  for (const key of Object.keys(DIAGRAMS)) {
    DIAGRAMS[key].timeline = TIMELINES[key] || [];
    const origRender = DIAGRAMS[key].renderSvg;
    DIAGRAMS[key].renderSvg = function (selected, isPlaying) {
      let svg = origRender(selected);
      const vbMatch = svg.match(/viewBox="0 0 720 (\d+)"/);
      if (vbMatch) {
        const origH = Number(vbMatch[1]);
        const newH = origH + 182;
        const sceneSvg = renderCharacterScene(key, selected);
        svg = svg
          .replace(/viewBox="0 0 720 \d+"/, 'viewBox="0 0 720 ' + newH + '"')
          .replace(/(<svg[^>]*>)/, '$1\n' + sceneSvg + '\n<g transform="translate(0, 180)">')
          .replace(/<\/svg>\s*$/, '</g>\n</svg>');
      }
      if (isPlaying) {
        svg = svg
          .replace(/class="svg-node selected"/g, 'class="svg-node selected playing"')
          .replace(/<path([^>]*stroke="var(--(rose|emerald|sky))"[^>]*)>/g, (m, attrs) => {
            if (attrs.includes("anim-flow-path")) return m;
            return '<path class="anim-flow-path"' + attrs + ">";
          });
      }
      return svg;
    };
  }

  return DIAGRAMS;
})();
