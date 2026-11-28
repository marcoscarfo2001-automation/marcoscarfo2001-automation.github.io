// ---------- Dati dei progetti ----------
// I progetti di lavoro sono anonimizzati: niente nomi di aziende, clienti o sistemi interni.
// hook: la frase della figurina · story: i paragrafi del dettaglio
// gallery: [immagine, didascalia, sfondo scuro?]
const projects = [
  {
    id: "agente",
    group: "lavoro",
    kind: "Agente AI",
    year: "2026",
    title: "Agente Preventivi",
    foot: "In azienda, 2026",
    hook: "Il tecnico manda un vocale su WhatsApp e riceve il preventivo in PDF, senza aprire il gestionale.",
    cover: "chat",
    tags: ["n8n", "GPT-4.1", "Whisper", "WhatsApp API", "ERP API"],
    story: [
      "I tecnici descrivono il lavoro con un vocale o un messaggio su WhatsApp. L'agente capisce cosa serve, riconosce il cliente, crea l'offerta nel gestionale e rimanda il preventivo in chat come PDF.",
      "Dietro ci sono due agenti AI in fila. Il primo trasforma la richiesta in dati ordinati, il secondo compila il modello del preventivo. Quando manca un'informazione l'agente la chiede al tecnico, così nel documento finiscono solo dati verificati.",
      "Il cliente viene trovato anche se il nome è scritto male, ma la scelta finale la conferma sempre il tecnico. Possono usarlo solo i numeri autorizzati, e ogni messaggio in arrivo è verificato con una firma.",
    ],
    role: "Progettazione del flusso, prompt engineering, logica di matching in JavaScript, documentazione tecnica e guida per i tecnici.",
    gallery: [
      ["assets/agente-fasi.jpg", "Le 5 fasi dell'agente", true],
      ["assets/agente-flusso.jpg", "Ingresso del messaggio e gestione della sessione"],
      ["assets/agente-agente1.jpg", "Agente 1: comprensione e dati mancanti"],
      ["assets/agente-agente2.jpg", "Agente 2: compilazione del template", true],
    ],
  },
  {
    id: "corsi",
    group: "lavoro",
    kind: "Automazione",
    year: "2026",
    title: "Corsi online automatici",
    foot: "In azienda, 2026",
    hook: "Quando un'azienda compra un corso online, codici di accesso e attestato arrivano senza che nessuno li prepari a mano.",
    cover: "flow",
    tags: ["n8n", "Shopify", "API e-learning", "Outlook", "Data Tables"],
    story: [
      "Appena un ordine viene pagato sull'e-commerce, l'azienda cliente nasce sulla piattaforma e-learning con i suoi codici di attivazione. A intervalli regolari un secondo processo cerca i corsi conclusi, emette gli attestati e li invia.",
      "Ogni ordine e ogni attestato ha una riga in un registro, così nessuno viene lavorato due volte. Se manca la partita IVA ne viene creata una temporanea e l'amministrazione riceve un avviso per sostituirla.",
      "In caso di errore arriva una notifica con i dati utili per intervenire, e niente riparte da solo. È una scelta voluta, per non rischiare codici duplicati.",
    ],
    role: "Analisi del processo, progettazione e sviluppo del workflow, documentazione tecnica e operativa.",
    gallery: [
      ["assets/corsi-architettura.svg", "Architettura: due automazioni, due registri", true],
      ["assets/corsi-flusso-ordine.svg", "Ramo ordini: dal pagamento ai codici", true],
      ["assets/corsi-flusso-attestato.svg", "Ramo attestati: dal controllo alla trasmissione", true],
    ],
  },
  {
    id: "campo",
    group: "lavoro",
    kind: "App per i tecnici",
    year: "2026",
    title: "Gestionale da campo",
    foot: "In azienda, 2026",
    hook: "Un'app per i tecnici di un'azienda di impianti, che dal cantiere timbrano e fanno firmare il foglio di lavoro. Oggi è in produzione.",
    cover: "screens",
    tags: ["React", "Express", "PostgreSQL", "PWA", "Replit Agent"],
    story: [
      "Un'app da installare sul telefono. Il manager pianifica i turni, i tecnici timbrano con la verifica della posizione e compilano il foglio di lavoro dal cantiere, con foto e dettatura vocale. Alla fine il cliente firma e il PDF è pronto.",
      "La timbratura vale solo entro 80 metri dal magazzino. Le foto scattate senza rete restano sul telefono e partono da sole quando torna il segnale.",
      "Prima che le ore arrivino al gestionale, un semaforo mostra all'amministrazione quali giornate sono complete. L'applicazione l'ho sviluppata guidando l'agente AI di Replit, e oggi i tecnici la aprono ogni mattina.",
    ],
    role: "Progettazione funzionale su lavagna, architettura e integrazioni, sviluppo con l'agente AI di Replit, relazione tecnica.",
    gallery: [
      ["assets/campo-cal-desktop.jpg", "Pianificazione settimanale"],
      ["assets/campo-cal-mobile.jpg", "Il calendario da telefono"],
      ["assets/campo-menu.jpg", "Il menu dell'app"],
      ["assets/campo-fase.jpg", "Una fase del foglio di lavoro"],
      ["assets/campo-firme.jpg", "Doppia firma prima del PDF"],
      ["assets/campo-posizione.jpg", "Posizione di timbratura personalizzata"],
      ["assets/campo-dialog.jpg", "Verifica GPS al rientro"],
      ["assets/campo-sistema.jpg", "La progettazione, su lavagna"],
      ["assets/campo-grafo.jpg", "Il grafo delle entità, su lavagna"],
    ],
  },
  {
    id: "proforma",
    group: "lavoro",
    kind: "Automazione con AI",
    year: "2026",
    title: "Proforme automatiche",
    foot: "In azienda, 2026",
    hook: "Le proforme si preparano da sole dai lavori da fatturare, con l'AI che legge i dati delle offerte in PDF.",
    cover: "invoice",
    tags: ["n8n", "OpenAI", "Fatture in Cloud", "ERP API"],
    story: [
      "Il workflow trova nel gestionale i lavori pronti da fatturare e recupera il cliente. Un modello di AI legge i dati dell'offerta in PDF, poi la proforma nasce nel software di fatturazione già assegnata al centro di ricavo giusto.",
      "Un registro tiene traccia di ogni lavoro fatturato, così nessuno viene fatturato due volte. La risposta dell'AI viene controllata e, se non è affidabile, il workflow prosegue per una strada senza AI.",
      "Il modello dei dati l'abbiamo definito su carta e alla lavagna prima di scrivere un solo nodo.",
    ],
    role: "Progettazione e sviluppo in coppia con un collega, documentazione tecnica.",
    gallery: [
      ["assets/proforma-carta.jpg", "Il modello su carta"],
      ["assets/proforma-log.jpg", "Progettazione del registro"],
    ],
  },
  {
    id: "dataware",
    group: "uni",
    kind: "Tesi di laurea",
    year: "Università",
    title: "Dataware",
    foot: "Università, da solo",
    hook: "La mia tesi. Un sistema che legge le privacy policy e spiega, criterio per criterio, quanto rischi accettandole.",
    cover: "risk",
    rare: true,
    tags: ["Machine Learning", "RAG", "NLP", "GDPR", "Python"],
    story: [
      "Privacy policy e termini di servizio sono i documenti più firmati e meno compresi del digitale. I dieci criteri della tesi uniscono i principi del GDPR alla logica dei contratti, con punteggi da 1 a 5 e cinque classi di rischio.",
      "Oltre al modello supervisionato ho provato LDA e K-Means, che raggruppano le piattaforme per settore commerciale e non per rischio. Legal-BERT, addestrato su testi giuridici, non è andato oltre il modello più semplice.",
      "Nella validazione lo scarto medio dalla mia valutazione è di 1.7 punti. Ogni risultato si può aprire criterio per criterio, perché le regole del sistema sono pubbliche.",
      "I limiti sono dichiarati. Il dataset è piccolo, l'annotazione è in parte soggettiva e il sistema valuta solo ciò che le piattaforme scrivono nei documenti.",
    ],
    role: "Progetto individuale, dalla ricerca al dataset, dai modelli di ML al prototipo RAG, fino al design dell'app e alla tesi.",
    gallery: [
      ["assets/dataware-landing.jpg", "«Ogni Accetto ha un prezzo»"],
      ["assets/dataware-app1.jpg", "L'app: la community", true],
      ["assets/dataware-app2.jpg", "L'app: la scheda di una piattaforma", true],
      ["assets/dataware-analisi.jpg", "Analisi di una nuova policy"],
      ["assets/dataware-dataset.jpg", "Estratto del dataset"],
      ["assets/dataware-modelli.jpg", "Confronto tra i modelli"],
      ["assets/dataware-confusion.jpg", "Matrice di confusione del modello finale"],
    ],
  },
  {
    id: "playence",
    group: "uni",
    kind: "Hackathon aziendale",
    year: "1° posto",
    foot: "In squadra, in quattro",
    title: "Playence",
    hook: "Una piattaforma per allenarsi con un campione, con l'AI che dopo la sessione analizza i dati. Ha vinto l'hackathon.",
    cover: "phones",
    rare: true,
    badge: "1° posto",
    tags: ["Angular", "ASP.NET Core", "SQL Server", "n8n", "Wearable"],
    story: [
      "Il progetto ha vinto un hackathon aziendale. È una piattaforma che mette in contatto sportivi amatori e campioni per sessioni di allenamento esclusive.",
      "Dopo l'evento, i dati del coach e dei dispositivi indossabili passano da un flusso n8n con l'AI, che restituisce un'analisi della performance. Il frontend è in Angular, il backend in ASP.NET Core con SQL Server.",
      "Alla giuria abbiamo presentato anche il mercato, l'analisi SWOT e il modello di business, partendo da personas e scenari d'uso per tre profili di utente.",
    ],
    role: "Progettazione del flusso AI in n8n, architettura e presentazione, in un team di quattro persone.",
    gallery: [
      ["assets/playence-s1.jpg", "Dettaglio di un evento", true],
      ["assets/playence-s2.jpg", "Analisi della performance", true],
      ["assets/playence-s3.jpg", "Insight generati dall'AI", true],
      ["assets/playence-s4.jpg", "Accesso", true],
      ["assets/playence-arch.jpg", "Architettura e flusso n8n", true],
      ["assets/playence-db.jpg", "Schema del database"],
    ],
  },
  {
    id: "gufy",
    group: "uni",
    kind: "Design di un'app",
    year: "Università",
    title: "Gufy",
    foot: "Università, in coppia",
    hook: "Un'app per dormire in treno, con un gufo che ti sveglia poco prima della tua fermata.",
    cover: "gufy",
    tags: ["UX research", "Personas", "Storyboard", "Figma"],
    story: [
      "Un gufo veglia sul viaggiatore e lo sveglia al momento giusto, anche tramite un auricolare dedicato. Il progetto, fatto in coppia, segue tutta la progettazione centrata sull'utente, dal questionario al prototipo interattivo su Figma.",
      "Dalle risposte al questionario sono nati personas, scenari e requisiti. Su quella base abbiamo costruito il modello concettuale, gli user flow e lo storyboard.",
      "L'interfaccia chiede pochissima attenzione, perché chi la usa è spesso stanco.",
    ],
    role: "Ricerca utente, progettazione dell'interazione e prototipazione.",
    gallery: [
      ["assets/gufy-owl.jpg", "La mascotte"],
      ["assets/gufy-app1.jpg", "Benvenuto", true],
      ["assets/gufy-app2.jpg", "Inserimento del viaggio", true],
      ["assets/gufy-app3.jpg", "Anticipo della sveglia", true],
      ["assets/gufy-app4.jpg", "Pronto: ora puoi riposare", true],
      ["assets/gufy-story1.jpg", "Storyboard: si parte"],
      ["assets/gufy-story2.jpg", "Storyboard: ti sveglio io"],
      ["assets/gufy-pod.jpg", "Il GufyPod", true],
    ],
  },
  {
    id: "db",
    group: "uni",
    kind: "Database e analisi",
    year: "Università",
    title: "Streaming musicale",
    foot: "Università, da solo",
    hook: "Un piccolo Spotify fatto da zero, dal database alle analisi di cosa si ascolta per età e mese.",
    cover: "schema",
    tags: ["SQL", "Data Warehouse", "OLAP", "Clustering"],
    story: [
      "Il database di una piattaforma di streaming, progettato da zero passando per modello concettuale, ristrutturazione e modello logico.",
      "Sopra c'è un data warehouse a fiocco di neve per analizzare gli ascolti con le operazioni OLAP. Due modelli di data mining, una cluster analysis e un albero di decisione, cercano le tendenze per fascia d'età e mese dell'anno.",
    ],
    role: "Progetto individuale.",
    gallery: [
      ["assets/db-logico.jpg", "Modello logico"],
      ["assets/db-er.jpg", "Modello concettuale"],
      ["assets/db-dwh.jpg", "Data warehouse"],
    ],
  },
  {
    id: "appunti",
    group: "personale",
    kind: "Progetto personale",
    year: "2026",
    title: "APPunti",
    foot: "Personale, da solo",
    hook: "Un'app per i miei appunti: le cartelle diventano stelle, i temi costellazioni, e ogni linea dice perché due idee sono vicine.",
    cover: "stars",
    tags: ["Similarità tra testi", "Grafo", "Agenda", "Chat"],
    story: [
      "Guardo mille cose diverse, da un podcast sull'etica dell'AI a un dibattito su chi faccia la pizza migliore. Volevo un posto dove queste idee stessero vicino ai progetti, all'università e agli hobby, e soprattutto si parlassero.",
      "Ho studiato la similarità, cioè cosa rende vicini due appunti scritti a mesi di distanza e quando un legame merita di essere disegnato. Quelle domande sono diventate criteri, e i criteri linee.",
      "Le cartelle sono stelle, i temi che le attraversano costellazioni, e ogni linea porta scritto il suo perché. Intorno ci sono un'agenda e una chat a cui chiedere qualsiasi cosa.",
    ],
    role: "Progetto personale.",
    gallery: [],
  },
];

// ---------- A capo ----------
// l'ultima parola di paragrafi, titoli e didascalie resta attaccata alla penultima
function glueLastWord(root = document) {
  root.querySelectorAll("main p, main h1, main h2, main h3, figcaption, .card-hook, .m-story p, .m-hook").forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null;
    while (walker.nextNode()) if (walker.currentNode.textContent.trim()) last = walker.currentNode;
    if (!last) return;
    last.textContent = last.textContent.replace(/\s+(\S+)\s*$/, "\u00a0$1");
  });
}

// ---------- Comparsa ----------
// ogni blocco compare una volta sola, con un piccolo ritardo tra fratelli
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });
function observeReveal(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el) => {
    const sib = [...el.parentElement.children].filter((x) => x.classList.contains("reveal"));
    el.style.transitionDelay = `${sib.indexOf(el) * 90}ms`;
    io.observe(el);
  });
}

// ---------- Dataware: estratto del dataset della tesi (10 piattaforme su 60) ----------
const criteriaNames = ["Raccolta", "Condivisione", "Profilazione", "Conservazione", "Trasparenza", "Diritti", "Sicurezza", "Licenza", "Tutele", "Arbitrato"];
const platforms = [
  { name: "Threema", c: [1, 1, 1, 1, 1, 1, 1, 1, 2, 2], note: "Server propri in Svizzera, cifratura end-to-end, IP pseudonimizzati. È il punteggio più basso del dataset." },
  { name: "Revolut", c: [3, 2, 3, 2, 2, 1, 1, 2, 2, 1], note: "Diritti effettivi, sicurezza e tutele legali ai livelli migliori per un servizio finanziario." },
  { name: "Dropbox", c: [3, 3, 2, 2, 2, 2, 2, 1, 3, 3], note: "Licenza sui contenuti limitata al servizio. Pesano di più tutele contrattuali e arbitrato." },
  { name: "Google", c: [4, 4, 5, 2, 2, 1, 2, 3, 3, 1], note: "Profilazione al massimo, ma trasparenza, diritti esercitabili e sicurezza dichiarata abbassano la media." },
  { name: "Spotify", c: [3, 3, 3, 2, 2, 2, 3, 4, 3, 3], note: "Nessun criterio raggiunge gli estremi, ma il rischio è distribuito un po' ovunque e la licenza sui contenuti è il punto più alto." },
  { name: "Amazon", c: [4, 4, 4, 4, 2, 2, 2, 3, 3, 2], note: "Raccolta, condivisione, profilazione e conservazione sono tutte alte, come ci si aspetta da un ecosistema che vive di dati." },
  { name: "Shein", c: [4, 5, 4, 3, 2, 2, 2, 5, 4, 2], note: "Condivisione dei dati e licenza sui contenuti al massimo." },
  { name: "TikTok", c: [5, 5, 5, 4, 3, 2, 3, 4, 4, 4], note: "Raccolta, condivisione e profilazione al massimo, quindi una quantità molto ampia di dati personali." },
  { name: "AliExpress", c: [5, 5, 4, 4, 2, 3, 2, 5, 4, 5], note: "Licenza sui contenuti e arbitrato al massimo, con tutele legali molto sbilanciate verso la piattaforma." },
  { name: "HolaVPN", c: [5, 5, 5, 5, 5, 4, 4, 3, 5, 5], note: "Cede banda e risorse del dispositivo a terzi e lo chiama «value exchange». È dichiarato, ma l'utente difficilmente se ne rende conto." },
];
const riskClass = (s) => s <= 18 ? "Minimal risk" : s <= 26 ? "Low risk" : s <= 34 ? "Moderate risk" : s <= 42 ? "Significant risk" : "Critical risk";

const platformsEl = document.getElementById("platforms");
const criteriaEl = document.getElementById("criteria");
const marker = document.getElementById("marker");
const scoreN = document.getElementById("score-n");
let currentScore = 0;

platformsEl.innerHTML = platforms.map((p) =>
  `<button class="platform" role="tab" aria-selected="false" data-name="${p.name}">${p.name}</button>`
).join("");

criteriaEl.innerHTML =
  `<p class="crit-title">Il dettaglio di <b id="crit-name">TikTok</b>, criterio per criterio</p>` +
  criteriaNames.map((k) => `<div class="crit"><span>${k}</span><i></i><b></b></div>`).join("");
const critRows = [...criteriaEl.querySelectorAll(".crit")];

function selectPlatform(name) {
  const p = platforms.find((x) => x.name === name);
  const score = p.c.reduce((a, b) => a + b, 0);
  platformsEl.querySelectorAll(".platform").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.name === name);
    b.setAttribute("aria-selected", b.dataset.name === name);
  });
  marker.style.setProperty("--score", score);
  document.getElementById("score-class").textContent = riskClass(score);
  document.getElementById("score-note").textContent = p.note;
  document.getElementById("crit-name").textContent = p.name;
  critRows.forEach((row, i) => {
    row.querySelector("i").style.setProperty("--v", p.c[i]);
    row.querySelector("b").textContent = p.c[i];
  });
  animateNumber(scoreN, currentScore, score, 700);
  currentScore = score;
}
platformsEl.addEventListener("click", (e) => {
  const b = e.target.closest(".platform");
  if (b) selectPlatform(b.dataset.name);
});

function animateNumber(el, from, to, ms) {
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Le barre partono da zero e si riempiono quando la sezione entra in vista
const firstRun = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { selectPlatform("TikTok"); firstRun.disconnect(); }
}, { threshold: 0.3 });
firstRun.observe(criteriaEl);

// ---------- Copertine ----------
// Ogni copertina è disegnata su una tela fissa di 400×320 px e scalata sulla figurina (vedi fitCovers)
const covers = {
  chat: () => `<div class="cover cover-chat">
      <div class="bubble me voice"><span class="play">▶</span>
        <span class="wave">${[8, 14, 20, 12, 18, 22, 10, 16, 20, 9, 14, 18].map((h, i) => `<i style="--h:${h};--d:${i}"></i>`).join("")}</span>
        <small>0:14</small></div>
      <div class="bubble bot">Due clienti simili: quale intendi?
        <span class="opt">1 · Rossi Impianti &nbsp; 2 · Rossi Service</span></div>
      <div class="bubble me">1</div>
      <div class="bubble bot doc"><span class="pdf">PDF</span><span><b>Preventivo_DVR.pdf</b><small>✓ pronto e archiviato</small></span></div>
    </div>`,
  flow: () => `<div class="cover cover-flow">
      <div class="flow">
        <span class="node">Ordine</span><span class="node">Azienda</span><span class="node">Codici</span><span class="node">Attestato</span>
      </div>
      <div class="logs">
        <span><i></i>ordine #1042<b class="st"><em>processing</em><em>completed</em></b></span>
        <span><i></i>attestato #318<b class="st"><em>ready</em><em>sent</em></b></span>
      </div>
      <div class="cert"><i></i><i style="width:80%"></i><i style="width:70%"></i><i></i></div>
    </div>`,
  screens: () => `<div class="cover cover-screens">
      <img class="s1" src="assets/campo-fase.jpg" alt="" loading="lazy">
      <img class="s2" src="assets/campo-firme.jpg" alt="" loading="lazy">
      <img class="s3" src="assets/campo-dialog.jpg" alt="" loading="lazy">
    </div>`,
  invoice: () => `<div class="cover cover-invoice">
      <div class="sheet">
        <span class="h">PROFORMA</span>
        ${[0, 1, 2, 3, 4].map((d) => `<span class="ln" style="--d:${d}"><i></i><i></i></span>`).join("")}
        <span class="tot"><span>Totale</span><b>€ ••••</b></span>
      </div>
      <span class="ai-chip">AI · estrazione dati</span>
      <span class="pdf-chip">offerta.pdf →</span>
    </div>`,
  risk: () => {
    const t = platforms.find((p) => p.name === "TikTok");
    return `<div class="cover cover-risk">
      <span class="rk-label">TikTok, 10 criteri</span>
      <span class="rk-score">${t.c.reduce((a, b) => a + b, 0)}<small>/50</small></span>
      <span class="rk-class">${riskClass(t.c.reduce((a, b) => a + b, 0))}</span>
      <span class="rk-bars">${t.c.map((v, i) => `<i style="--v:${v};--d:${i}"></i>`).join("")}</span>
    </div>`;
  },
  phones: () => `<div class="cover cover-phones">
      <img class="logo" src="assets/playence-logo.png" alt="" loading="lazy">
      <img class="ph p1" src="assets/playence-s1.jpg" alt="" loading="lazy">
      <img class="ph p2" src="assets/playence-s2.jpg" alt="" loading="lazy">
    </div>`,
  gufy: () => `<div class="cover cover-gufy">
      <img class="owl" src="assets/gufy-owl.jpg" alt="" loading="lazy">
      <span class="sub">Dormi, ti sveglio io</span>
      <div class="rail-line"></div>
      <span class="stop" style="left:18%"></span>
      <span class="stop" style="left:42%"></span>
      <span class="stop me" style="left:66%"></span>
      <span class="stop" style="left:88%"></span>
    </div>`,
  stars: () => {
    const st = [[70, 80, "Università"], [130, 52], [176, 104], [112, 140], [262, 62, "Progetti"], [318, 112], [282, 170], [336, 214], [74, 226, "Podcast"], [156, 250], [222, 206]];
    const ln = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 6]];
    return `<div class="cover cover-stars"><svg viewBox="0 0 400 320" aria-hidden="true">
      ${ln.map(([a, b]) => `<line x1="${st[a][0]}" y1="${st[a][1]}" x2="${st[b][0]}" y2="${st[b][1]}"/>`).join("")}
      <line class="hot" x1="${st[3][0]}" y1="${st[3][1]}" x2="${st[10][0]}" y2="${st[10][1]}"/>
      ${st.map(([x, y, t], i) => `<circle cx="${x}" cy="${y}" r="${t ? 6 : 3.5}" class="${t ? "big" : ""}" style="--d:${i}"/>${t ? `<text x="${x + 12}" y="${y + 4}">${t}</text>` : ""}`).join("")}
    </svg><span class="why">Stesso tema: etica dell'AI</span></div>`;
  },
  schema: () => {
    const dims = [["Utente", 70, 50], ["Brano", 330, 50], ["Tempo", 40, 190], ["Artista", 360, 190], ["Genere", 200, 250]];
    const subs = [["Età", 70, -10, 0], ["Album", 330, -10, 1], ["Etichetta", 350, 250, 3]];
    return `<div class="cover cover-schema"><svg viewBox="0 -30 400 300" aria-hidden="true">
      ${dims.map(([, x, y]) => `<line x1="200" y1="130" x2="${x}" y2="${y}"/>`).join("")}
      ${subs.map(([, x, y, p]) => `<line x1="${dims[p][1]}" y1="${dims[p][2]}" x2="${x}" y2="${y}"/>`).join("")}
      ${[...dims, ...subs].map(([t, x, y]) => `<g class="dim"><rect x="${x - 38}" y="${y - 13}" width="76" height="26" rx="6"/><text x="${x}" y="${y}">${t}</text></g>`).join("")}
      <rect class="fact" x="148" y="110" width="104" height="40" rx="8"/><text class="fact" x="200" y="130">ASCOLTI</text>
    </svg></div>`;
  },
};

// ---------- Figurine ----------
const pad2 = (n) => String(n).padStart(2, "0");
const numberOf = (p) => pad2(projects.indexOf(p) + 1);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function cardHTML(p, i, back = false) {
  return `
  <button type="button" class="card${p.rare ? " is-rare" : ""}" data-id="${p.id}" data-index="${i}" aria-label="${p.title}: apri il progetto">
    <span class="card-flip">
      <span class="card-inner">
        <span class="card-top"><span class="card-no">${numberOf(p)}</span><span class="card-kind">${p.kind}</span></span>
        <span class="card-media">${covers[p.cover]()}${p.badge ? `<span class="seal">${p.badge}</span>` : ""}</span>
        <span class="card-body">
          <span class="card-title">${p.title}</span>
          <span class="card-hook">${p.hook}</span>
          <span class="card-stack">${p.tags.slice(0, 3).join(", ")}</span>
          <span class="card-foot"><span>${p.foot || p.year}</span><span class="card-open">Apri</span></span>
        </span>
      </span>
      ${back ? `<span class="card-back" aria-hidden="true"><b>MS</b></span>` : ""}
    </span>
  </button>`;
}

// Le copertine hanno misure fisse: le scalo sulla larghezza reale della figurina
const coverFit = new ResizeObserver((entries) => {
  entries.forEach((en) => en.target.style.setProperty("--s", en.contentRect.width / 400));
});
const fitCovers = (root) => root.querySelectorAll(".card-media").forEach((m) => coverFit.observe(m));

// Inclinazione e luce che seguono il puntatore
const canTilt = matchMedia("(hover: hover)").matches && !reduceMotion;
document.addEventListener("pointermove", (e) => {
  const inner = e.target.closest?.(".card-inner");
  if (!inner || !canTilt) return;
  const r = inner.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  inner.style.setProperty("--mx", `${px * 100}%`);
  inner.style.setProperty("--my", `${py * 100}%`);
  inner.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
  inner.style.setProperty("--rx", `${(0.5 - py) * 9}deg`);
});
document.addEventListener("pointerout", (e) => {
  const inner = e.target.closest?.(".card-inner");
  if (inner && !inner.contains(e.relatedTarget)) { inner.style.removeProperty("--rx"); inner.style.removeProperty("--ry"); }
});

// ---------- Apertura: il nome lettera per lettera ----------
document.querySelectorAll(".hero-name .line").forEach((line, li) => {
  const offset = li * 5;
  line.innerHTML = [...line.textContent].map((c, i) => `<span class="ch" style="--i:${i + offset}" aria-hidden="true">${c}</span>`).join("");
});

// ---------- Apertura: il mazzo che si mescola da solo ----------
// la carta davanti, due dietro un poco ruotate; quella appena passata vola via a sinistra
const stack = document.getElementById("stack");
const stackCount = document.getElementById("stack-count");
const stackTimer = document.getElementById("stack-timer");
const AUTO_MS = 4200;
let front = 0;
stack.innerHTML = projects.map((p, i) => cardHTML(p, i)).join("");
fitCovers(stack);
function layoutStack() {
  const cards = [...stack.children], n = cards.length;
  cards.forEach((c, i) => {
    const o = (i - front + n) % n;
    let t, op = 1;
    if (o === 0) t = "translate(0, 0) rotate(-2deg)";
    else if (o === 1) t = "translate(7%, -3%) rotate(4deg) scale(.96)";
    else if (o === 2) t = "translate(13%, -5.5%) rotate(9deg) scale(.92)";
    else if (o === n - 1) { t = "translate(-120%, 6%) rotate(-22deg)"; op = 0; }
    else { t = "translate(13%, -5.5%) rotate(9deg) scale(.9)"; op = 0; }
    c.style.transform = t;
    c.style.opacity = op;
    c.style.zIndex = n - o;
    c.style.pointerEvents = o === 0 ? "" : "none";
    c.classList.toggle("is-top", o === 0);
    c.tabIndex = o === 0 ? 0 : -1;
  });
  stackCount.textContent = `${pad2(front + 1)} / ${pad2(n)}`;
}
function goTo(i) { const n = stack.children.length; front = (i + n) % n; layoutStack(); restartAuto(); }

// avanza da solo finché il mazzo è in vista e nessuno ci sta sopra col puntatore
let autoId = null, stackVisible = false, stackHover = false, userTouched = false;
function restartAuto() {
  clearTimeout(autoId);
  stackTimer.classList.remove("run");
  if (reduceMotion || !stackVisible || stackHover || userTouched || document.hidden) return;
  void stackTimer.offsetWidth;
  stackTimer.style.setProperty("--dur", AUTO_MS + "ms");
  stackTimer.classList.add("run");
  autoId = setTimeout(() => goTo(front + 1), AUTO_MS);
}
new IntersectionObserver(([en]) => { stackVisible = en.isIntersecting; restartAuto(); }, { threshold: 0.4 }).observe(stack);
stack.addEventListener("pointerenter", () => { stackHover = true; restartAuto(); });
stack.addEventListener("pointerleave", () => { stackHover = false; restartAuto(); });
document.addEventListener("visibilitychange", restartAuto);
const stopAuto = () => { userTouched = true; restartAuto(); };

document.getElementById("stack-prev").addEventListener("click", () => { userTouched = true; goTo(front - 1); });
document.getElementById("stack-next").addEventListener("click", () => { userTouched = true; goTo(front + 1); });
stack.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") { e.preventDefault(); userTouched = true; goTo(front - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); userTouched = true; goTo(front + 1); }
  if (e.key === "Enter") { e.preventDefault(); openProject(projects[front].id); }
});
// trascina la carta: oltre una certa distanza passa alla successiva o alla precedente
let drag = null, dragged = false;
stack.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, card: stack.children[front] }; dragged = false; });
window.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 6) dragged = true;
  if (dragged) drag.card.style.transform = `translate(${dx}px, 0) rotate(${-2 + dx / 18}deg)`;
});
window.addEventListener("pointerup", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  drag = null;
  if (dx < -70) { stopAuto(); goTo(front + 1); } else if (dx > 70) { stopAuto(); goTo(front - 1); } else layoutStack();
});
window.addEventListener("pointercancel", () => { drag = null; layoutStack(); });

// all'apertura le carte arrivano dal basso, una alla volta
layoutStack();
if (!reduceMotion) {
  [...stack.children].forEach((c, i) => { c.style.transitionDelay = `${600 + (stack.children.length - 1 - i) * 70}ms`; });
  stack.classList.add("is-dealing");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    stack.classList.remove("is-dealing");
    setTimeout(() => [...stack.children].forEach((c) => { c.style.transitionDelay = ""; }), 1800);
  }));
}

// ---------- Il mazzo completo: le figurine si girano quando arrivi ----------
const album = document.getElementById("album");
const filtersEl = document.getElementById("filters");
let filter = "all";
filtersEl.querySelectorAll("button").forEach((b) => {
  const f = b.dataset.filter;
  b.querySelector("sup").textContent = f === "all" ? projects.length : projects.filter((p) => p.group === f).length;
});
const flipIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const cards = [...album.querySelectorAll(".card.is-back")];
    cards.forEach((c, k) => setTimeout(() => c.classList.remove("is-back"), k * 110));
    flipIO.disconnect();
  });
}, { threshold: 0.15 });
function renderAlbum(flip) {
  const list = filter === "all" ? projects : projects.filter((p) => p.group === filter);
  album.innerHTML = list.map((p, i) => cardHTML(p, i, true)).join("");
  fitCovers(album);
  glueLastWord(album);
  if (!reduceMotion) {
    album.querySelectorAll(".card").forEach((c) => c.classList.add("is-back"));
    if (flip === "now") requestAnimationFrame(() => album.querySelectorAll(".card").forEach((c, k) => setTimeout(() => c.classList.remove("is-back"), 60 + k * 90)));
    else { flipIO.observe(album); setTimeout(() => album.querySelectorAll(".card.is-back").forEach((c) => c.classList.remove("is-back")), 12000); }
  }
}
filtersEl.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.dataset.filter === filter) return;
  filter = b.dataset.filter;
  filtersEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  renderAlbum("now");
});
renderAlbum();

// ---------- Nel mezzo: le linee che collegano persone, io e tecnica ----------
const bridge = document.getElementById("bridge");
const bridgeSvg = document.getElementById("bridge-lines");
// ---------- L'omino ----------
// disegnato con forme semplici: tiene una linea per mano, sbatte le palpebre, saluta se lo tocchi
const ominoSVG = () => `<svg class="omino" viewBox="0 0 220 292" aria-hidden="true">
  <ellipse class="om-shadow" cx="110" cy="284" rx="46" ry="6"/>
  <g class="om-body">
    <rect class="om-suit" x="92" y="196" width="16" height="82" rx="7"/>
    <rect class="om-suit" x="112" y="196" width="16" height="82" rx="7"/>
    <ellipse class="om-shoe" cx="97" cy="279" rx="13" ry="6"/>
    <ellipse class="om-shoe" cx="124" cy="279" rx="13" ry="6"/>
    <path class="om-arm" d="M84 124 Q66 148 52 168"/>
    <circle class="om-cuff" cx="53" cy="166" r="6"/>
    <circle class="om-skin om-hand-l" cx="50" cy="172" r="8.5"/>
    <rect class="om-skin" x="103" y="94" width="14" height="22" rx="6"/>
    <rect class="om-suit" x="78" y="112" width="64" height="98" rx="20"/>
    <path class="om-shirt" d="M96 112 L110 150 L124 112 Z"/>
    <g class="om-tiegrp"><path class="om-tie" d="M106 115 L114 115 L112 123 L108 123 Z"/>
    <path class="om-tie" d="M108 123 L112 123 L115.5 152 L110 159 L104.5 152 Z"/></g>
    <path class="om-lapel" d="M96 112 L110 150 L95 134 L88 116 Z"/>
    <path class="om-lapel" d="M124 112 L110 150 L125 134 L132 116 Z"/>
    <path class="om-tie" d="M127 127 L136 127 L131.5 121 Z"/>
    <circle class="om-lapel" cx="110" cy="170" r="2.4"/>
    <circle class="om-lapel" cx="110" cy="185" r="2.4"/>
    <g class="om-arm-r"><path class="om-arm" d="M136 124 Q154 148 168 168"/><circle class="om-cuff" cx="167" cy="166" r="6"/><circle class="om-skin om-hand-r" cx="170" cy="172" r="8.5"/></g>
    <circle class="om-skin" cx="79" cy="73" r="6"/>
    <circle class="om-skin" cx="141" cy="73" r="6"/>
    <circle class="om-skin" cx="110" cy="69" r="32"/>
    <g class="om-curls"><circle class="om-hair" cx="84" cy="56" r="12"/><circle class="om-hair" cx="92" cy="42" r="13"/><circle class="om-hair" cx="106" cy="35" r="14"/><circle class="om-hair" cx="121" cy="36" r="13"/><circle class="om-hair" cx="134" cy="45" r="13"/><circle class="om-hair" cx="140" cy="58" r="10"/><circle class="om-hair" cx="79" cy="67" r="8"/><circle class="om-hair" cx="98" cy="47" r="10"/><circle class="om-hair" cx="116" cy="45" r="10"/><circle class="om-hair" cx="129" cy="53" r="9"/><circle class="om-hair" cx="142" cy="69" r="6"/></g>
    <path class="om-brow" d="M91 63 Q97 60 103 63"/>
    <path class="om-brow" d="M117 63 Q123 60 129 63"/>
    <g class="om-eyes"><ellipse class="om-dark om-eye" cx="97" cy="73" rx="4.2" ry="5.2"/><ellipse class="om-dark om-eye om-eye-r" cx="123" cy="73" rx="4.2" ry="5.2"/></g>
    <circle class="om-cheek" cx="89" cy="85" r="5"/>
    <circle class="om-cheek" cx="131" cy="85" r="5"/>
    <path class="om-smile" d="M101 86 Q110 94 119 86"/>
  </g>
</svg>`;
document.querySelectorAll("[data-omino]").forEach((w) => w.insertAdjacentHTML("beforeend", ominoSVG()));
// ogni clic una reazione diversa, con la sua frase nel fumetto
const reactions = [
  ["is-waving", "Ciao, sono Marco!"],
  ["is-jumping", "Partiamo?"],
  ["is-winking", "Te lo spiego in due righe."],
  ["is-tie", "Un attimo, sistemo la cravatta."],
  ["is-curls", "I ricci non si toccano!"],
  ["is-spin", "Un giro e torno al lavoro."],
];
const allReact = reactions.map((r) => r[0]);
function react(w, cls) {
  w.classList.remove(...allReact); void w.offsetWidth; w.classList.add(cls);
  clearTimeout(w._rt); w._rt = setTimeout(() => w.classList.remove(cls), 1700);
}
const wave = (w) => react(w, "is-waving");
let pauseLines = 0;
function say(w, text) {
  const bub = w.querySelector(".om-bubble");
  bub.classList.add("is-out");
  setTimeout(() => { bub.textContent = text; bub.classList.remove("is-out"); }, 220);
}
document.querySelectorAll("[data-omino]").forEach((w) => {
  w.tabIndex = 0;
  w.setAttribute("role", "button");
  w.setAttribute("aria-label", "L'omino: cliccalo");
  w.title = "Cliccami";
  let k = 0;
  const go = () => { const [cls, text] = reactions[k++ % reactions.length]; react(w, cls); say(w, text); pauseLines = Date.now() + 6000; };
  w.addEventListener("click", go);
  w.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});
// gli occhi seguono il puntatore, ovunque sia nella pagina
let lookRaf = 0;
addEventListener("pointermove", (e) => {
  if (lookRaf) return;
  lookRaf = requestAnimationFrame(() => {
    lookRaf = 0;
    document.querySelectorAll("[data-omino]").forEach((w) => {
      const r = w.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / 260, dy = (e.clientY - (r.top + r.height * 0.3)) / 260;
      w.style.setProperty("--look", Math.max(-1, Math.min(1, dx)).toFixed(2));
      w.style.setProperty("--look-y", Math.max(-1, Math.min(1, dy)).toFixed(2));
    });
  });
}, { passive: true });
// le domande che faccio prima di scrivere codice, una alla volta nel fumetto
const omLines = ["Come lavori oggi?", "Dove perdi tempo?", "Disegniamolo su un foglio.", "Questo si può automatizzare.", "Te lo spiego semplice."];
const omBubble = document.getElementById("om-bubble");
let omIndex = 0;
function nextLine() {
  if (Date.now() < pauseLines) return;
  omIndex = (omIndex + 1) % omLines.length;
  say(omBubble.parentElement, omLines[omIndex]);
}
if (!reduceMotion) {
  setInterval(() => { if (!document.hidden) nextLine(); }, 2800);
  const contactOm = document.querySelector(".om-contact");
  new IntersectionObserver(([en]) => { if (en.isIntersecting) wave(contactOm); }, { threshold: 0.6 }).observe(contactOm);
  setInterval(() => { const r = contactOm.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0 && !contactOm.matches(":hover")) wave(contactOm); }, 7000);
}
const bridgeOm = document.querySelector('[data-omino="bridge"]');
const NS = "http://www.w3.org/2000/svg";
function drawBridge() {
  bridgeSvg.innerHTML = "";
  if (getComputedStyle(bridgeSvg).display === "none") return;
  const b = bridge.getBoundingClientRect();
  const hand = (sel) => { const r = bridgeOm.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top]; };
  const [hlx, hly] = hand(".om-hand-l"), [hrx, hry] = hand(".om-hand-r");
  bridgeSvg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
  bridge.querySelectorAll("[data-node]").forEach((li, k) => {
    const r = li.getBoundingClientRect();
    const left = li.closest(".side-people") !== null;
    const x0 = left ? r.right - b.left : r.left - b.left, y0 = r.top + r.height / 2 - b.top;
    const x1 = left ? hlx : hrx, y1 = left ? hly : hry;
    const mx = (x0 + x1) / 2;
    // le persone portano verso di me, io porto verso la tecnica
    const d = left ? `M ${x0} ${y0} C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}` : `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y0}, ${x0} ${y0}`;
    ["base", "pulse"].forEach((cls) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("class", cls);
      bridgeSvg.appendChild(p);
      const len = p.getTotalLength();
      p.style.setProperty("--len", len);
      p.style.setProperty("--delay", `${(left ? 0 : 0.6) + (k % 4) * 0.18}s`);
      if (cls === "pulse") p.style.strokeDasharray = `${Math.min(40, len / 4)} ${len * 2}`;
    });
  });
}
// passando su una voce, la sua linea si accende
bridge.addEventListener("pointerover", (e) => {
  const li = e.target.closest("[data-node]");
  const nodes = [...bridge.querySelectorAll("[data-node]")];
  const paths = [...bridgeSvg.querySelectorAll("path.base")];
  paths.forEach((p, k) => { p.style.stroke = li && nodes[k] === li ? "var(--feature-accent)" : ""; });
  bridgeOm.style.setProperty("--look", li ? (li.closest(".side-people") ? -1 : 1) : 0);
});
addEventListener("resize", () => requestAnimationFrame(drawBridge));
document.fonts?.ready.then(drawBridge);
drawBridge();

// ---------- Metodo: l'onda si disegna mentre scorri ----------
const track = document.getElementById("method-track");
const msvg = document.getElementById("method-svg");
const mBase = msvg.querySelector(".m-base"), mDraw = msvg.querySelector(".m-draw"), mHead = msvg.querySelector(".m-head");
const stepItems = [...document.querySelectorAll("#steps li")];
let mLen = 0, mStops = [];
function curveThrough(pts) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y;
    if (Math.abs(dx) >= Math.abs(dy)) d += ` C ${a.x + dx / 2} ${a.y}, ${a.x + dx / 2} ${b.y}, ${b.x} ${b.y}`;
    else d += ` C ${a.x} ${a.y + dy / 2}, ${b.x} ${a.y + dy / 2}, ${b.x} ${b.y}`;
  }
  return d;
}
function buildMethod() {
  const t = track.getBoundingClientRect();
  msvg.setAttribute("viewBox", `0 0 ${t.width} ${t.height}`);
  const pts = stepItems.map((li) => {
    const r = li.querySelector(".step-dot").getBoundingClientRect();
    return { x: r.left + r.width / 2 - t.left, y: r.top + r.height / 2 - t.top };
  });
  const d = curveThrough(pts);
  mBase.setAttribute("d", d);
  mDraw.setAttribute("d", d);
  mLen = mDraw.getTotalLength();
  mDraw.style.strokeDasharray = `${mLen} ${mLen}`;
  // a che lunghezza della linea si trova ogni passo
  const probe = document.createElementNS(NS, "path");
  mStops = pts.map((_, i) => { if (i === 0) return 0; probe.setAttribute("d", curveThrough(pts.slice(0, i + 1))); return probe.getTotalLength(); });
  updateMethod();
}
function updateMethod() {
  const r = track.getBoundingClientRect();
  const k = reduceMotion ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / (r.height * 0.85)));
  const drawn = mLen * k;
  mDraw.style.strokeDashoffset = mLen - drawn;
  const p = mDraw.getPointAtLength(Math.max(0.01, drawn));
  mHead.setAttribute("cx", p.x); mHead.setAttribute("cy", p.y);
  mHead.style.opacity = k > 0 && k < 1 ? 1 : 0;
  stepItems.forEach((li, i) => li.classList.toggle("is-lit", drawn >= mStops[i] - 2));
}
addEventListener("scroll", updateMethod, { passive: true });
addEventListener("resize", () => requestAnimationFrame(buildMethod));
document.fonts?.ready.then(buildMethod);
buildMethod();

// ---------- Menu: bordo quando scorri ----------
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 8), { passive: true });

// ---------- Contatti: copia l'indirizzo ----------
const copyBtn = document.getElementById("copy-mail");
copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(copyBtn.dataset.mail); copyBtn.textContent = "Copiato"; }
  catch { copyBtn.textContent = "Seleziona e copia"; }
  copyBtn.classList.add("is-done");
  setTimeout(() => { copyBtn.textContent = "Copia l'indirizzo"; copyBtn.classList.remove("is-done"); }, 2200);
});

// ---------- Modale di dettaglio ----------
const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

function openProject(id) {
  const p = projects.find((x) => x.id === id);
  body.innerHTML = `
    <p class="m-meta"><span class="m-no">${numberOf(p)}</span> ${p.kind}, ${p.foot || p.year}</p>
    <h2 class="m-title" id="modal-title">${p.title}</h2>
    <p class="m-hook">${p.hook}</p>
    ${p.gallery.length ? `<div class="m-gallery-wrap">
      <button class="g-btn g-prev" aria-label="Scorri indietro">←</button>
      <div class="m-gallery">${p.gallery.map(([src, cap, dark], i) => `
        <figure><button class="frame${dark ? " dark" : ""}" data-index="${i}" aria-label="Ingrandisci: ${cap}"><img src="${src}" alt="${cap}"></button><figcaption>${cap}</figcaption></figure>`).join("")}</div>
      <button class="g-btn g-next" aria-label="Scorri avanti">→</button>
    </div>` : ""}
    <div class="m-cols">
      <div>
        <div class="m-story">${p.story.map((t) => `<p>${t}</p>`).join("")}</div>
      </div>
      <div class="m-side">
        <h3>Strumenti</h3>
        <p class="m-stack">${p.tags.join(", ")}</p>
        <h3>Il mio ruolo</h3>
        <p class="m-text">${p.role}</p>
      </div>
    </div>`;
  glueLastWord(body);
  currentGallery = p.gallery;
  modal.showModal();
  body.scrollTop = 0;
  setupGallery();
}

// Frecce della galleria: compaiono solo se c'è altro da vedere in quella direzione
function setupGallery() {
  const g = body.querySelector(".m-gallery");
  if (!g) return;
  const prev = body.querySelector(".g-prev"), next = body.querySelector(".g-next");
  const update = () => {
    prev.disabled = g.scrollLeft <= 4;
    next.disabled = g.scrollLeft >= g.scrollWidth - g.clientWidth - 4;
  };
  const step = () => g.clientWidth * 0.8;
  prev.addEventListener("click", () => g.scrollBy({ left: -step() }));
  next.addEventListener("click", () => g.scrollBy({ left: step() }));
  g.addEventListener("scroll", update, { passive: true });
  g.querySelectorAll("img").forEach((img) => img.addEventListener("load", update));
  update();
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) {
    if (card.parentElement === stack) {
      if (dragged) { dragged = false; return; }
      const i = +card.dataset.index;
      if (i !== front) { goTo(i); return; }
    }
    openProject(card.dataset.id);
    return;
  }
  const opener = e.target.closest("[data-open]");
  if (opener) openProject(opener.dataset.open);
});
modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

// ---------- Visualizzatore immagini ----------
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
let currentGallery = [];
let lbIndex = 0;

function showImage(i) {
  lbIndex = (i + currentGallery.length) % currentGallery.length;
  const [src, cap] = currentGallery[lbIndex];
  lbImg.src = src;
  lbImg.alt = cap;
  lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
  lightbox.querySelector(".lb-cap").textContent = cap;
  lightbox.querySelector(".lb-count").textContent = `${lbIndex + 1} / ${currentGallery.length}`;
  lightbox.classList.toggle("single", currentGallery.length < 2);
}

body.addEventListener("click", (e) => {
  const frame = e.target.closest(".frame");
  if (!frame) return;
  showImage(+frame.dataset.index);
  lightbox.showModal();
});
lightbox.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-lb]");
  if (btn) {
    if (btn.dataset.lb === "close") lightbox.close();
    else showImage(lbIndex + +btn.dataset.lb);
    return;
  }
  if (e.target === lightbox || e.target.classList.contains("lb-figure")) lightbox.close();
});
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") showImage(lbIndex + 1);
  if (e.key === "ArrowLeft") showImage(lbIndex - 1);
});


// ---------- Menu: segna la sezione che stai leggendo ----------
const navLinks = [...document.querySelectorAll(".nav nav a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

// ---------- Pannello di prova: palette e font ----------
const PALETTES = [
  ["ghiaccio", "Ghiaccio", "#e6eeff", "#1f45ff"],
  ["cobalto", "Cobalto", "#1d3fd1", "#ffffff"],
];
const root = document.documentElement;
const palEl = document.getElementById("tryout-pal");
palEl.innerHTML = PALETTES.map(([id, name, bg, a]) => `<button type="button" data-pal="${id}" aria-pressed="false"><span class="sw" style="background:${bg};--a:${a}"></span>${name}</button>`).join("");
function syncTryout() {
  palEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pal === root.dataset.pal));
  try { localStorage.setItem("ms-colori", JSON.stringify({ pal: root.dataset.pal })); } catch (e) {}
}
palEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; root.dataset.pal = b.dataset.pal; syncTryout(); });
const tryToggle = document.getElementById("tryout-toggle"), tryPanel = document.getElementById("tryout-panel");
tryToggle.addEventListener("click", () => {
  const open = tryPanel.hidden;
  tryPanel.hidden = !open;
  tryToggle.setAttribute("aria-expanded", open);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !tryPanel.hidden) { tryPanel.hidden = true; tryToggle.setAttribute("aria-expanded", "false"); } });
syncTryout();

glueLastWord();
observeReveal();

// i numeri della tesi contano da zero quando entrano in vista
new IntersectionObserver((entries, obs) => {
  if (!entries[0].isIntersecting || reduceMotion) return;
  document.querySelectorAll("#thesis-nums [data-count]").forEach((el) => animateNumber(el, 0, +el.dataset.count, 1200));
  obs.disconnect();
}, { threshold: 0.6 }).observe(document.getElementById("thesis-nums"));
