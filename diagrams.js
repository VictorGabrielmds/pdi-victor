/* ==========================================================================
   diagrams.js — 5 Diagramas Científicos SVG Interativos + Metadados dos Nós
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
            "Cheque o chão fisiológico: tomou os 3 remédios? Dormiu < 6h?",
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
    }
  };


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
    ]
  };

  for (const key of Object.keys(DIAGRAMS)) {
    DIAGRAMS[key].timeline = TIMELINES[key] || [];
    const origRender = DIAGRAMS[key].renderSvg;
    DIAGRAMS[key].renderSvg = function (selected, isPlaying) {
      let svg = origRender(selected);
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
