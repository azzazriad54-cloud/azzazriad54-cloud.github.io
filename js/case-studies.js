/* =========================================================
   ÉTUDES DE CAS
   ---------------------------------------------------------
   Pour ajouter une étude de cas : copier l'objet "world-dates"
   ci-dessous, changer l'id, puis remplir chaque champ.
   Chaque texte existe en deux langues : { fr: "...", en: "..." }.

   status : "simulation" | "real" | "upcoming"
   featured : true = grande carte en pleine largeur (une seule à la fois)
   sections : les onglets de la fenêtre de détail (HTML libre).

   Composants HTML disponibles dans les sections (styles dans css/style.css) :
   .kpi-grid > .kpi > strong[data-count] + span   chiffres clés animés
   .pipeline > .stage[data-pct]                    entonnoir CRM
   .incoterm > .inc-step(.seller)                  schéma Incoterm
   .nego-grid > .nego                              cartes de négociation
   .table-wrap > table.cd-table                    tableaux
   .gallery > figure > button[data-full] > img     captures (zoom au clic)
   .deliverables > a.deliverable                   liens / téléchargements
   ul.cd-list                                      liste à puces
   ========================================================= */

window.CASE_STUDIES = [
  {
    id: "world-dates",
    status: "simulation",
    featured: true,
    year: "2026",
    title: { fr: "World Dates", en: "World Dates" },
    route: {
      fr: "Dattes Deglet Nour · Algérie → France · B2B export",
      en: "Deglet Nour dates · Algeria → France · B2B export"
    },
    summary: {
      fr: "Simulation complète d'une démarche d'export : cibler des acheteurs français, gérer le pipeline dans Salesforce, fixer l'Incoterm, négocier les prix et suivre les ventes dans un tableur.",
      en: "A complete export simulation: targeting French buyers, managing the pipeline in Salesforce, setting the Incoterm, negotiating prices and tracking sales in a spreadsheet."
    },
    tags: ["Salesforce CRM", "Incoterms · FOB", { fr: "Négociation FR/EN", en: "FR/EN negotiation" }, "Excel · XLOOKUP", { fr: "Prospection B2B", en: "B2B prospecting" }],
    cardKpis: [
      { value: "8 300 €", label: { fr: "de ventes simulées conclues", en: "in simulated closed sales" } },
      { value: "2", label: { fr: "comptes signés sur 3 opportunités", en: "accounts won out of 3 opportunities" } },
      { value: "6", label: { fr: "acheteurs B2B français ciblés", en: "French B2B buyers targeted" } },
      { value: "FOB", label: { fr: "Alger, transport maritime", en: "Algiers, sea freight" } }
    ],
    disclaimer: {
      fr: "Étude de cas simulée, réalisée en autonomie pour m'entraîner. Les entreprises citées sont de vraies cibles identifiées pendant mes recherches, mais les échanges, prix et commandes sont fictifs. Le pipeline a réellement été construit dans Salesforce.",
      en: "Simulated case study, carried out on my own as practice. The companies listed are real targets identified during my research, but the exchanges, prices and orders are fictional. The pipeline was genuinely built in Salesforce."
    },
    sections: [
      {
        id: "overview",
        tab: { fr: "Aperçu", en: "Overview" },
        html: {
          fr: `
<h3>Vendre des dattes algériennes à des acheteurs français</h3>
<p><strong>World Dates</strong> est un exportateur fictif de dattes <strong>Deglet Nour</strong>, la variété phare d'Algérie. J'ai simulé tout son développement commercial en France, des premières recherches jusqu'aux commandes signées.</p>
<h4>Objectif</h4>
<p>Relier la théorie du commerce international (Incoterms, logistique maritime) à la pratique d'un commercial export : prospection bilingue, pipeline CRM, négociation et reporting des ventes.</p>
<h4>Résultats en bref</h4>
<div class="kpi-grid">
  <div class="kpi"><strong data-count="8300" data-suffix=" €">8 300 €</strong><span>de commandes simulées conclues</span></div>
  <div class="kpi"><strong data-count="2">2</strong><span>comptes signés : Carrefour et SAISOF</span></div>
  <div class="kpi"><strong data-count="5000" data-suffix=" €">5 000 €</strong><span>encore en qualification (Groupe Brousse)</span></div>
  <div class="kpi"><strong data-count="6">6</strong><span>acheteurs français identifiés et ciblés</span></div>
</div>
<h4>Mon rôle</h4>
<ul class="cd-list">
  <li>Étude du marché français et sélection des acheteurs cibles</li>
  <li>Rédaction des e-mails de prospection en français et en anglais</li>
  <li>Création et suivi des opportunités dans Salesforce</li>
  <li>Choix de l'Incoterm et de la logistique</li>
  <li>Négociation des prix et des volumes, puis reporting dans Google Sheets</li>
</ul>`,
          en: `
<h3>Selling Algerian dates to French buyers</h3>
<p><strong>World Dates</strong> is a fictional exporter of <strong>Deglet Nour</strong> dates, Algeria's flagship variety. I simulated its entire business development in France, from initial research to signed orders.</p>
<h4>Objective</h4>
<p>Connect international trade theory (Incoterms, sea freight) with the day-to-day practice of an export sales assistant: bilingual prospecting, CRM pipeline, negotiation and sales reporting.</p>
<h4>Results at a glance</h4>
<div class="kpi-grid">
  <div class="kpi"><strong data-count="8300" data-suffix=" €">€8,300</strong><span>in simulated orders closed</span></div>
  <div class="kpi"><strong data-count="2">2</strong><span>accounts won: Carrefour and SAISOF</span></div>
  <div class="kpi"><strong data-count="5000" data-suffix=" €">€5,000</strong><span>still being qualified (Groupe Brousse)</span></div>
  <div class="kpi"><strong data-count="6">6</strong><span>French buyers identified and targeted</span></div>
</div>
<h4>My role</h4>
<ul class="cd-list">
  <li>French market research and selection of target buyers</li>
  <li>Writing prospecting emails in French and English</li>
  <li>Creating and tracking opportunities in Salesforce</li>
  <li>Choosing the Incoterm and the logistics set-up</li>
  <li>Negotiating prices and volumes, then reporting in Google Sheets</li>
</ul>`
        }
      },
      {
        id: "market",
        tab: { fr: "Marché & prospection", en: "Market & prospecting" },
        html: {
          fr: `
<h3>Cibler les bons acheteurs</h3>
<p>La France est l'un des premiers débouchés historiques des dattes algériennes, avec une forte demande autour du Ramadan et des fêtes de fin d'année. J'ai cartographié <strong>6 acheteurs B2B</strong> : importateurs, grossistes et grande distribution.</p>
<h4>Acheteurs ciblés</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Acheteur</th><th>Étape atteinte</th><th class="num">Montant</th></tr></thead>
  <tbody>
    <tr><td>SAISOF</td><td><span class="status status-won">Gagné</span></td><td class="num">4 500 €</td></tr>
    <tr><td>Carrefour</td><td><span class="status status-won">Gagné</span></td><td class="num">3 800 €</td></tr>
    <tr><td>Groupe Brousse</td><td><span class="status status-open">Qualification</span></td><td class="num">5 000 €</td></tr>
    <tr><td>BA International</td><td><span class="status status-target">Ciblé</span></td><td class="num">–</td></tr>
    <tr><td>Palimex</td><td><span class="status status-target">Ciblé</span></td><td class="num">–</td></tr>
    <tr><td>Fetaya &amp; fils</td><td><span class="status status-target">Ciblé</span></td><td class="num">–</td></tr>
  </tbody>
</table>
</div>
<h4>Une prospection bilingue</h4>
<p>Pour chaque acheteur, un e-mail personnalisé en <strong>français et en anglais</strong>, construit autour de trois arguments :</p>
<ul class="cd-list">
  <li><strong>L'origine</strong> : la Deglet Nour, une variété reconnue et recherchée</li>
  <li><strong>Le format</strong> : boîtes de 500 g prêtes pour la vente au détail</li>
  <li><strong>La fiabilité</strong> : une capacité d'approvisionnement régulière</li>
</ul>`,
          en: `
<h3>Targeting the right buyers</h3>
<p>France is one of the main historical markets for Algerian dates, with strong demand around Ramadan and the year-end holidays. I mapped <strong>6 B2B buyers</strong>: importers, wholesalers and retail chains.</p>
<h4>Target buyers</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Buyer</th><th>Stage reached</th><th class="num">Amount</th></tr></thead>
  <tbody>
    <tr><td>SAISOF</td><td><span class="status status-won">Won</span></td><td class="num">€4,500</td></tr>
    <tr><td>Carrefour</td><td><span class="status status-won">Won</span></td><td class="num">€3,800</td></tr>
    <tr><td>Groupe Brousse</td><td><span class="status status-open">Qualifying</span></td><td class="num">€5,000</td></tr>
    <tr><td>BA International</td><td><span class="status status-target">Targeted</span></td><td class="num">–</td></tr>
    <tr><td>Palimex</td><td><span class="status status-target">Targeted</span></td><td class="num">–</td></tr>
    <tr><td>Fetaya &amp; fils</td><td><span class="status status-target">Targeted</span></td><td class="num">–</td></tr>
  </tbody>
</table>
</div>
<h4>Bilingual outreach</h4>
<p>Each buyer received a tailored email in <strong>French and English</strong>, built around three selling points:</p>
<ul class="cd-list">
  <li><strong>Origin</strong>: Deglet Nour, a recognised and sought-after variety</li>
  <li><strong>Format</strong>: 500 g boxes, ready for retail</li>
  <li><strong>Reliability</strong>: a steady supply capacity</li>
</ul>`
        }
      },
      {
        id: "crm",
        tab: { fr: "Pipeline CRM", en: "CRM pipeline" },
        html: {
          fr: `
<h3>Un pipeline structuré dans Salesforce</h3>
<p>Chaque acheteur avance dans un pipeline en six étapes. L'objectif : savoir à tout moment où en est chaque affaire et quelle est la prochaine action.</p>
<div class="pipeline">
  <div class="stage" data-pct="100"><span class="fill"></span><p class="stage-count">6</p><p class="stage-name">Nouveau lead</p></div>
  <div class="stage" data-pct="100"><span class="fill"></span><p class="stage-count">6</p><p class="stage-name">Contacté</p></div>
  <div class="stage" data-pct="50"><span class="fill"></span><p class="stage-count">3</p><p class="stage-name">Qualifié</p></div>
  <div class="stage" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Rendez-vous</p></div>
  <div class="stage" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Devis envoyé</p></div>
  <div class="stage won" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Gagné</p></div>
</div>
<p class="pipeline-note">Nombre d'acheteurs ayant atteint chaque étape.</p>
<h4>Priorisation des leads</h4>
<p>Avec un temps limité, tous les prospects ne se valent pas. J'ai noté chaque lead selon trois critères pour concentrer les relances sur les comptes les plus prometteurs :</p>
<ul class="cd-list">
  <li><strong>L'engagement</strong> de l'acheteur (réponses, questions posées)</li>
  <li><strong>Les volumes</strong> évoqués</li>
  <li><strong>La réactivité</strong> dans les échanges</li>
</ul>
<h4>Dans Salesforce</h4>
<div class="gallery">
  <figure>
    <button type="button" data-full="assets/case-studies/world-dates/salesforce-pipeline.jpg"><img src="assets/case-studies/world-dates/salesforce-pipeline.jpg" alt="Vue Kanban des opportunités dans Salesforce" loading="lazy"></button>
    <figcaption>Vue Kanban : 8 300 € gagnés, 5 000 € en qualification</figcaption>
  </figure>
  <figure>
    <button type="button" data-full="assets/case-studies/world-dates/salesforce-opportunite-saisof.jpg"><img src="assets/case-studies/world-dates/salesforce-opportunite-saisof.jpg" alt="Fiche opportunité SAISOF dans Salesforce, étape Closed Won" loading="lazy"></button>
    <figcaption>Opportunité SAISOF : 5 palettes par mois, Closed Won</figcaption>
  </figure>
</div>`,
          en: `
<h3>A structured pipeline in Salesforce</h3>
<p>Each buyer moves through a six-stage pipeline. The goal: know at any moment where each deal stands and what the next action is.</p>
<div class="pipeline">
  <div class="stage" data-pct="100"><span class="fill"></span><p class="stage-count">6</p><p class="stage-name">New lead</p></div>
  <div class="stage" data-pct="100"><span class="fill"></span><p class="stage-count">6</p><p class="stage-name">Contacted</p></div>
  <div class="stage" data-pct="50"><span class="fill"></span><p class="stage-count">3</p><p class="stage-name">Qualified</p></div>
  <div class="stage" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Meeting</p></div>
  <div class="stage" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Quote sent</p></div>
  <div class="stage won" data-pct="33"><span class="fill"></span><p class="stage-count">2</p><p class="stage-name">Won</p></div>
</div>
<p class="pipeline-note">Number of buyers who reached each stage.</p>
<h4>Lead prioritisation</h4>
<p>With limited time, not every prospect is equal. I scored each lead on three criteria to focus follow-ups on the most promising accounts:</p>
<ul class="cd-list">
  <li>Buyer <strong>engagement</strong> (replies, questions asked)</li>
  <li><strong>Volumes</strong> mentioned</li>
  <li><strong>Responsiveness</strong> in the exchanges</li>
</ul>
<h4>In Salesforce</h4>
<div class="gallery">
  <figure>
    <button type="button" data-full="assets/case-studies/world-dates/salesforce-pipeline.jpg"><img src="assets/case-studies/world-dates/salesforce-pipeline.jpg" alt="Kanban view of opportunities in Salesforce" loading="lazy"></button>
    <figcaption>Kanban view: €8,300 won, €5,000 being qualified</figcaption>
  </figure>
  <figure>
    <button type="button" data-full="assets/case-studies/world-dates/salesforce-opportunite-saisof.jpg"><img src="assets/case-studies/world-dates/salesforce-opportunite-saisof.jpg" alt="SAISOF opportunity record in Salesforce, Closed Won stage" loading="lazy"></button>
    <figcaption>SAISOF opportunity: 5 pallets per month, Closed Won</figcaption>
  </figure>
</div>`
        }
      },
      {
        id: "logistics",
        tab: { fr: "Logistique & Incoterms", en: "Logistics & Incoterms" },
        html: {
          fr: `
<h3>FOB Alger : qui paie quoi, qui porte le risque</h3>
<p>J'ai retenu l'Incoterm <strong>FOB (Free On Board) port d'Alger</strong>, adapté au transport maritime. L'exportateur gère tout jusqu'au chargement à bord du navire. À partir de là, le fret, l'assurance et les risques passent à l'acheteur.</p>
<div class="incoterm">
  <div class="inc-step seller"><p class="who">World Dates</p><p class="what">Conditionnement en boîtes de 500 g et palettisation</p></div>
  <div class="inc-step seller"><p class="who">World Dates</p><p class="what">Dédouanement export et chargement à bord, port d'Alger</p></div>
  <div class="inc-step"><p class="who">Acheteur</p><p class="what">Fret maritime et assurance jusqu'en France</p></div>
  <div class="inc-step"><p class="who">Acheteur</p><p class="what">Dédouanement import et livraison à l'entrepôt</p></div>
</div>
<p class="inc-legend">Transfert des risques : <b>une fois la marchandise à bord du navire</b>, à Alger.</p>
<h4>Pourquoi FOB ?</h4>
<ul class="cd-list">
  <li>Pour l'exportateur, des coûts maîtrisés : il ne prend pas en charge le fret international.</li>
  <li>Les importateurs et la grande distribution ont souvent leurs propres transitaires et préfèrent choisir le transporteur.</li>
  <li>C'est un Incoterm courant et bien compris pour le transport maritime de marchandises conventionnelles.</li>
</ul>
<h4>Pour aller plus loin</h4>
<p>Dans une version réelle, je vérifierais aussi les documents d'origine (certificat EUR.1 dans le cadre de l'accord d'association UE-Algérie), le certificat phytosanitaire, et je proposerais un CIF aux petits acheteurs qui n'ont pas de transitaire.</p>`,
          en: `
<h3>FOB Algiers: who pays for what, who carries the risk</h3>
<p>I chose the <strong>FOB (Free On Board) port of Algiers</strong> Incoterm, suited to sea freight. The exporter handles everything until the goods are loaded on board. From that point, freight, insurance and risk pass to the buyer.</p>
<div class="incoterm">
  <div class="inc-step seller"><p class="who">World Dates</p><p class="what">Packing in 500 g boxes and palletising</p></div>
  <div class="inc-step seller"><p class="who">World Dates</p><p class="what">Export customs clearance and loading on board, port of Algiers</p></div>
  <div class="inc-step"><p class="who">Buyer</p><p class="what">Sea freight and insurance to France</p></div>
  <div class="inc-step"><p class="who">Buyer</p><p class="what">Import customs clearance and delivery to warehouse</p></div>
</div>
<p class="inc-legend">Risk transfer: <b>once the goods are on board the vessel</b>, in Algiers.</p>
<h4>Why FOB?</h4>
<ul class="cd-list">
  <li>For the exporter, controlled costs: no international freight to handle.</li>
  <li>Importers and retail chains often have their own freight forwarders and prefer to choose the carrier.</li>
  <li>It is a common, well-understood Incoterm for conventional sea cargo.</li>
</ul>
<h4>Going further</h4>
<p>In a real version, I would also check the origin documents (EUR.1 certificate under the EU-Algeria Association Agreement) and the phytosanitary certificate, and offer CIF terms to smaller buyers without a freight forwarder.</p>`
        }
      },
      {
        id: "negotiation",
        tab: { fr: "Négociation", en: "Negotiation" },
        html: {
          fr: `
<h3>Deux négociations, deux logiques</h3>
<p>Ma règle : <strong>une concession de prix doit toujours obtenir quelque chose en retour.</strong></p>
<div class="nego-grid">
  <div class="nego">
    <div class="nego-head"><h5>Carrefour</h5><span class="status status-won">Commande initiale</span></div>
    <div class="nego-price"><del>4 000 €</del><strong>3 800 €</strong><span class="delta">−5 %</span></div>
    <p>Demande de remise sur le volume pour une première commande.</p>
    <p class="trade">Contrepartie : un volume plus important dès la première commande, auprès d'une grande enseigne.</p>
  </div>
  <div class="nego">
    <div class="nego-head"><h5>SAISOF</h5><span class="status status-won">Contrat récurrent</span></div>
    <div class="nego-price"><del>1 000 €</del><strong>900 €</strong><span class="delta">−10 % / palette</span></div>
    <p>Besoin récurrent de 5 palettes par mois, soit <strong>4 500 € de chiffre d'affaires mensuel</strong>.</p>
    <p class="trade">Contrepartie : un engagement d'approvisionnement à long terme, donc un revenu régulier et prévisible.</p>
  </div>
</div>
<h4>Récapitulatif</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Compte</th><th class="num">Prix initial</th><th class="num">Concession</th><th class="num">Montant conclu</th></tr></thead>
  <tbody>
    <tr><td>Carrefour</td><td class="num">4 000 €</td><td class="num">5 %</td><td class="num">3 800 €</td></tr>
    <tr><td>SAISOF</td><td class="num">5 000 € / mois</td><td class="num">10 %</td><td class="num">4 500 € / mois</td></tr>
  </tbody>
  <tfoot><tr><td>Total</td><td class="num">9 000 €</td><td class="num">≈ 7,8 %</td><td class="num">8 300 €</td></tr></tfoot>
</table>
</div>`,
          en: `
<h3>Two negotiations, two logics</h3>
<p>My rule: <strong>a price concession must always get something in return.</strong></p>
<div class="nego-grid">
  <div class="nego">
    <div class="nego-head"><h5>Carrefour</h5><span class="status status-won">Initial order</span></div>
    <div class="nego-price"><del>€4,000</del><strong>€3,800</strong><span class="delta">−5%</span></div>
    <p>Request for a volume discount on a first order.</p>
    <p class="trade">In return: a larger volume from the very first order, with a major retailer.</p>
  </div>
  <div class="nego">
    <div class="nego-head"><h5>SAISOF</h5><span class="status status-won">Recurring contract</span></div>
    <div class="nego-price"><del>€1,000</del><strong>€900</strong><span class="delta">−10% / pallet</span></div>
    <p>Recurring need of 5 pallets per month, i.e. <strong>€4,500 in monthly revenue</strong>.</p>
    <p class="trade">In return: a long-term supply commitment, so steady and predictable revenue.</p>
  </div>
</div>
<h4>Summary</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Account</th><th class="num">Initial price</th><th class="num">Concession</th><th class="num">Amount closed</th></tr></thead>
  <tbody>
    <tr><td>Carrefour</td><td class="num">€4,000</td><td class="num">5%</td><td class="num">€3,800</td></tr>
    <tr><td>SAISOF</td><td class="num">€5,000 / month</td><td class="num">10%</td><td class="num">€4,500 / month</td></tr>
  </tbody>
  <tfoot><tr><td>Total</td><td class="num">€9,000</td><td class="num">≈ 7.8%</td><td class="num">€8,300</td></tr></tfoot>
</table>
</div>`
        }
      },
      {
        id: "deliverables",
        tab: { fr: "Livrables", en: "Deliverables" },
        html: {
          fr: `
<h3>Les outils derrière les chiffres</h3>
<p>Toutes les données de la simulation sont suivies dans un tableur, que vous pouvez consulter.</p>
<div class="deliverables">
  <a class="deliverable" href="https://docs.google.com/spreadsheets/d/10_gRUpG7zn3GV6fwz2_o297vkxZOM_XyZ8c1E-Wr7gY/edit" target="_blank" rel="noopener">
    <span class="d-type">SHEETS</span>
    <span><span class="d-title">Suivi commercial & logistique World Dates</span><br><span class="d-desc">Export CRM, fusion logistique par RECHERCHEX, synthèse du chiffre d'affaires</span></span>
    <span class="d-arrow">↗</span>
  </a>
</div>
<h4>Compétences mobilisées</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Compétence</th><th>Mise en pratique</th></tr></thead>
  <tbody>
    <tr><td>Gestion de pipeline CRM</td><td>Salesforce : comptes, opportunités, étapes de vente</td></tr>
    <tr><td>Fusion de données</td><td>RECHERCHEX (XLOOKUP) pour relier ventes et logistique</td></tr>
    <tr><td>Reporting</td><td>Tableaux croisés dynamiques et SOMME.SI</td></tr>
    <tr><td>Commerce international</td><td>Choix et justification de l'Incoterm FOB</td></tr>
    <tr><td>Négociation B2B bilingue</td><td>E-mails et arguments en français et en anglais</td></tr>
  </tbody>
</table>
</div>`,
          en: `
<h3>The tools behind the numbers</h3>
<p>All the simulation data is tracked in a spreadsheet you can open.</p>
<div class="deliverables">
  <a class="deliverable" href="https://docs.google.com/spreadsheets/d/10_gRUpG7zn3GV6fwz2_o297vkxZOM_XyZ8c1E-Wr7gY/edit" target="_blank" rel="noopener">
    <span class="d-type">SHEETS</span>
    <span><span class="d-title">World Dates sales & logistics tracker</span><br><span class="d-desc">CRM export, XLOOKUP logistics merge, revenue summary</span></span>
    <span class="d-arrow">↗</span>
  </a>
</div>
<h4>Skills applied</h4>
<div class="table-wrap">
<table class="cd-table">
  <thead><tr><th>Skill</th><th>In practice</th></tr></thead>
  <tbody>
    <tr><td>CRM pipeline management</td><td>Salesforce: accounts, opportunities, sales stages</td></tr>
    <tr><td>Data merging</td><td>XLOOKUP to link sales and logistics data</td></tr>
    <tr><td>Reporting</td><td>Pivot tables and SUMIF</td></tr>
    <tr><td>International trade</td><td>Choosing and justifying the FOB Incoterm</td></tr>
    <tr><td>Bilingual B2B negotiation</td><td>Emails and pitches in French and English</td></tr>
  </tbody>
</table>
</div>`
        }
      },
      {
        id: "learnings",
        tab: { fr: "Enseignements", en: "Takeaways" },
        html: {
          fr: `
<h3>Ce que j'en retiens</h3>
<ul class="cd-list">
  <li><strong>Le CRM n'est pas une formalité.</strong> Remplir chaque étape m'a obligé à définir clairement la prochaine action pour chaque acheteur.</li>
  <li><strong>On ne donne jamais une remise gratuitement.</strong> La concession à SAISOF n'a de sens que parce qu'elle est échangée contre un volume récurrent.</li>
  <li><strong>L'Incoterm est un argument commercial.</strong> Il change le prix réel pour l'acheteur, et doit donc être choisi en fonction de son organisation.</li>
  <li><strong>La langue ouvre la porte.</strong> Écrire dans la langue de l'acheteur, avec ses codes, change le ton de l'échange.</li>
</ul>
<h4>Prochaine étape</h4>
<p>Mener de <strong>vraies études de cas</strong> d'export et d'entrée sur un marché, avec des PME de la région bordelaise. Elles seront ajoutées ici au fur et à mesure.</p>`,
          en: `
<h3>What I take away</h3>
<ul class="cd-list">
  <li><strong>A CRM is not a formality.</strong> Filling in every stage forced me to define the next action for each buyer.</li>
  <li><strong>Never give a discount for free.</strong> The SAISOF concession only makes sense because it is traded for recurring volume.</li>
  <li><strong>The Incoterm is a sales argument.</strong> It changes the buyer's real cost, so it must fit how the buyer is organised.</li>
  <li><strong>Language opens the door.</strong> Writing in the buyer's language, with their codes, changes the tone of the exchange.</li>
</ul>
<h4>Next step</h4>
<p>Carry out <strong>real case studies</strong> on export and market entry with SMEs around Bordeaux. They will be added here one by one.</p>`
        }
      },
      {
        id: "autocritique",
        tab: { fr: "Autocritique", en: "Self-assessment" },
        html: {
          fr: `
<h3>Mon regard critique sur ce projet</h3>
<h4>Ce qui a été difficile</h4>
<p>Au début, j'étais perdu : Salesforce, les étapes d'un pipeline, le vocabulaire de l'export, tout était nouveau. J'ai avancé étape par étape, avec les modules Trailhead et beaucoup d'essais, jusqu'à construire un pipeline cohérent de bout en bout.</p>
<h4>Ce que je ferais autrement</h4>
<ul class="cd-list">
  <li><strong>Partir des coûts.</strong> J'ai fixé les prix sans calculer de coût de revient complet (achat, emballage, transport jusqu'au port). Je commencerais par là.</li>
  <li><strong>Vérifier les prix sur le marché.</strong> Mes prix sont hypothétiques. Je les comparerais aux prix réellement pratiqués par les importateurs.</li>
  <li><strong>Mesurer la prospection.</strong> Suivre le taux de réponse de chaque e-mail pour savoir quel argument fonctionne le mieux.</li>
</ul>
<h4>Les limites</h4>
<p>C'est une simulation : les échanges avec les acheteurs n'ont pas eu lieu. La vraie négociation, avec ses imprévus, c'est ce que je veux apprendre sur le terrain, en alternance.</p>
<h4>Retours reçus</h4>
<p>Aucun retour extérieur pour l'instant. Vous avez un avis sur ce travail ? <a href="#contact" class="inline-link">Écrivez-moi</a>, je l'ajouterai ici.</p>`,
          en: `
<h3>A critical look at my own work</h3>
<h4>What was hard</h4>
<p>At first, I was lost: Salesforce, pipeline stages, export vocabulary, everything was new. I moved forward step by step, with Trailhead modules and a lot of trial and error, until I had built a coherent pipeline from start to finish.</p>
<h4>What I would do differently</h4>
<ul class="cd-list">
  <li><strong>Start from costs.</strong> I set prices without a full cost calculation (purchase, packaging, transport to the port). I would start there.</li>
  <li><strong>Check prices against the market.</strong> My prices are hypothetical. I would compare them with what importers actually pay.</li>
  <li><strong>Measure prospecting.</strong> Track the reply rate of each email to learn which selling point works best.</li>
</ul>
<h4>Limits</h4>
<p>This is a simulation: the exchanges with buyers did not actually happen. Real negotiation, with its surprises, is what I want to learn on the job, through a work-study contract.</p>
<h4>Feedback received</h4>
<p>No outside feedback yet. Have an opinion on this work? <a href="#contact" class="inline-link">Write to me</a> and I will add it here.</p>`
        }
      }
    ]
  },

  {
    id: "next-sme",
    status: "upcoming",
    title: { fr: "Prochaine étude : PME bordelaise", en: "Next study: a Bordeaux SME" },
    route: { fr: "Export ou entrée sur un marché · étude réelle", en: "Export or market entry · real study" },
    summary: {
      fr: "Une vraie mission menée avec une entreprise locale de la région bordelaise. En préparation.",
      en: "A real project carried out with a local company around Bordeaux. In preparation."
    }
  }
];
