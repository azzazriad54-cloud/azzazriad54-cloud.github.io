/* =========================================================
   CARTE DU MONDE · données
   ---------------------------------------------------------
   places  : les points sur le globe (coords = [longitude, latitude]).
             country = code ISO numérique du pays (ex. "250" = France).
             minor: true = nom affiché seulement quand on a zoomé.
   markets : les marchés (pays surlignés en or quand on les choisit).
             focus = centre de la vue, zoom = niveau de zoom (1 = monde).
   countryNames : noms FR/EN des pays cités (sinon nom anglais par défaut).

   Pour ajouter un marché ou un lieu : copier une ligne et l'adapter.
   Codes pays : https://fr.wikipedia.org/wiki/ISO_3166-1_num%C3%A9rique
   ========================================================= */

window.MAP_DATA = {
  places: [
    {
      id: "bordeaux",
      name: { fr: "Bordeaux", en: "Bordeaux" },
      country: "250",
      coords: [-0.5792, 44.8378],
      tag: { fr: "Où je vis", en: "Where I live" },
      text: {
        fr: "J'y étudie à l'Université Bordeaux Montaigne, et c'est ici que je cherche mon alternance pour septembre 2027.",
        en: "I study at Bordeaux Montaigne University, and this is where I am looking for my work-study contract for September 2027."
      }
    },
    {
      id: "alger",
      name: { fr: "Alger", en: "Algiers" },
      country: "012",
      coords: [3.0588, 36.7538],
      tag: { fr: "Port d'export", en: "Export port" },
      text: {
        fr: "Port de départ des dattes de mon étude de cas World Dates, vendues en FOB Alger vers la France.",
        en: "Departure port for the dates in my World Dates case study, sold FOB Algiers to France."
      }
    },
    {
      id: "tizi-ouzou",
      name: { fr: "Tizi-Ouzou", en: "Tizi Ouzou" },
      country: "012",
      coords: [4.0497, 36.7118],
      minor: true,
      tag: { fr: "D'où je viens", en: "Where I come from" },
      text: {
        fr: "Ma région d'origine, en Kabylie. J'y ai obtenu ma licence de traduction arabe, français, anglais.",
        en: "My home region, in Kabylie. I earned my Arabic, French and English translation degree there."
      }
    }
  ],

  markets: [
    {
      id: "europe",
      name: { fr: "France & Europe", en: "France & Europe" },
      countries: ["250", "724", "380", "276", "056", "528", "620", "756", "040", "442"],
      focus: [6, 46],
      zoom: 3.2,
      text: {
        fr: "Mon marché de départ : je vis en France et je connais ses codes commerciaux.",
        en: "My starting market: I live in France and know its business codes."
      }
    },
    {
      id: "mena",
      name: { fr: "Maghreb & Moyen-Orient", en: "Maghreb & Middle East" },
      countries: ["012", "504", "788", "434", "818", "682", "784", "634", "414", "512", "400", "422", "368", "887", "760"],
      focus: [20, 28],
      zoom: 2,
      text: {
        fr: "Ma langue maternelle est l'arabe : un vrai atout pour négocier avec les acheteurs de la région.",
        en: "Arabic is my native language: a real asset when negotiating with buyers in the region."
      }
    },
    {
      id: "africa",
      name: { fr: "Afrique", en: "Africa" },
      countries: ["686", "384", "566", "288", "120", "404", "710", "231", "466", "854", "562", "148", "024", "180", "834", "800", "646", "478", "324", "204", "768", "266", "178", "716", "508", "894", "450", "072", "516", "729", "706"],
      focus: [17, 2],
      zoom: 1.7,
      text: {
        fr: "Un continent en forte croissance, avec de nombreux marchés francophones et arabophones.",
        en: "A fast-growing continent, with many French- and Arabic-speaking markets."
      }
    },
    {
      id: "anglo",
      name: { fr: "Monde anglophone", en: "English-speaking world" },
      countries: ["826", "372", "840", "124", "036", "554"],
      focus: [-40, 45],
      zoom: 1.2,
      text: {
        fr: "Avec un anglais de niveau C1 (IELTS 7.0), je peux travailler directement avec ces marchés.",
        en: "With C1 English (IELTS 7.0), I can work directly with these markets."
      }
    },
    {
      id: "china",
      name: { fr: "Chine", en: "China" },
      countries: ["156"],
      focus: [104, 35],
      zoom: 2.4,
      text: {
        fr: "Premier exportateur mondial et partenaire incontournable : un marché que je veux apprendre à connaître.",
        en: "The world's largest exporter and a key partner: a market I want to learn about."
      }
    }
  ],

  countryNames: {
    "250": { fr: "France", en: "France" },
    "012": { fr: "Algérie", en: "Algeria" },
    "156": { fr: "Chine", en: "China" },
    "826": { fr: "Royaume-Uni", en: "United Kingdom" },
    "840": { fr: "États-Unis", en: "United States" },
    "504": { fr: "Maroc", en: "Morocco" },
    "788": { fr: "Tunisie", en: "Tunisia" },
    "724": { fr: "Espagne", en: "Spain" },
    "380": { fr: "Italie", en: "Italy" },
    "276": { fr: "Allemagne", en: "Germany" }
  }
};
