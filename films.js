/* =========================================================
   LES 8 FILMS : toutes les infos du site sont ici.
   Ce fichier sert à la page d'accueil ET aux pages de chaque film.

   slug       : nom court utilisé dans l'adresse de la page (film.html?id=...)
   logo       : image du titre du film
   anneau     : anneau coloré affiché après le logo dans le bandeau défilant
   image      : grande image du film, ex. "images/films/anora.webp" (vide = dégradé de couleurs)
   cadrage    : partie de l'image à garder visible quand elle est recadrée, ex. "center", "center 30%", "60% 42%"
   galerie    : liste d'images pour la page du film, ex. ["images/films/anora-1.jpg", ...]
   video      : identifiant YouTube de la bande-annonce (la partie après v= dans l'adresse)
   couleurs   : les deux couleurs du film (dégradé), en code hexadécimal
   ========================================================= */
const FILMS = [
  {
    slug: "perfect-days",
    titre: "Perfect Days",
    realisation: "Wim Wenders",
    annee: "2023",
    pays: "Japon, Allemagne",
    genre: "Drame",
    duree: "2h04",
    casting: ["Kōji Yakusho", "Tokio Emoto", "Arisa Nakano", "Aoi Yamada"],
    recompense: "Prix d'interprétation masculine, Festival de Cannes 2023",
    resume: "À Tokyo, un agent d'entretien trouve la beauté dans la répétition de ses journées.",
    synopsis: "Hirayama nettoie les toilettes publiques de Tokyo. Entre ses cassettes, ses livres de poche et les photos d'arbres qu'il prend chaque jour, il mène une vie simple et minutieusement réglée. Quelques rencontres inattendues viennent peu à peu éclairer son passé.",
    logo: "images/logos/01-perfect-days.webp",
    anneau: "images/anneaux/anneau-01.webp",
    image: "images/films/perfect-days.webp", cadrage: "center 15%", galerie: [], video: "",
    couleurs: ["#1631E8", "#F1E565"]
  },
  {
    slug: "portrait-of-a-lady-on-fire",
    titre: "Portrait of a Lady on Fire",
    realisation: "Céline Sciamma",
    annee: "2019",
    pays: "France",
    genre: "Drame romantique",
    duree: "2h02",
    casting: ["Noémie Merlant", "Adèle Haenel", "Luàna Bajrami", "Valeria Golino"],
    recompense: "Prix du scénario, Festival de Cannes 2019",
    resume: "En 1770, une peintre doit faire en secret le portrait d'une jeune femme qui refuse de poser.",
    synopsis: "Bretagne, 1770. Marianne est chargée de peindre le portrait de mariage d'Héloïse, qui refuse de poser. Se faisant passer pour une dame de compagnie, elle l'observe le jour pour la peindre la nuit. Entre les deux femmes naît un lien intense, alors que le temps leur est compté.",
    logo: "images/logos/02-portrait-of-a-lady-on-fire.webp",
    anneau: "images/anneaux/anneau-02.webp",
    image: "images/films/portrait-of-a-lady-on-fire.webp", cadrage: "center 20%", galerie: [], video: "",
    couleurs: ["#F9ED50", "#C191E8"]
  },
  {
    slug: "anora",
    titre: "Anora",
    realisation: "Sean Baker",
    annee: "2024",
    pays: "États-Unis",
    genre: "Comédie dramatique",
    duree: "2h19",
    casting: ["Mikey Madison", "Mark Eydelshteyn", "Yura Borisov", "Karren Karagulian"],
    recompense: "Palme d'or, Festival de Cannes 2024",
    resume: "Une danseuse de Brooklyn épouse sur un coup de tête le fils d'un oligarque russe.",
    synopsis: "Ani, danseuse à Brooklyn, rencontre Vanya, le fils insouciant d'un oligarque russe. Après une semaine de fête, ils se marient à Las Vegas. Mais quand la nouvelle arrive en Russie, la famille du jeune homme envoie ses hommes pour faire annuler le mariage.",
    logo: "images/logos/03-anora.webp",
    anneau: "images/anneaux/anneau-03.webp",
    image: "images/films/anora.webp", cadrage: "center", galerie: [], video: "",
    couleurs: ["#A242ED", "#B8F198"]
  },
  {
    slug: "parasite",
    titre: "Parasite",
    realisation: "Bong Joon-ho",
    annee: "2019",
    pays: "Corée du Sud",
    genre: "Thriller",
    duree: "2h12",
    casting: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik", "Park So-dam"],
    recompense: "Palme d'or, Festival de Cannes 2019",
    resume: "Une famille pauvre s'infiltre, un à un, au service d'une famille très riche.",
    synopsis: "Les Kim vivent entassés dans un sous-sol de Séoul. Quand le fils décroche un poste de professeur particulier chez les Park, une famille aisée, il met en place un plan pour faire embaucher tous les siens. Jusqu'au jour où un secret enfoui dans la maison vient tout faire basculer.",
    logo: "images/logos/04-parasite.webp",
    anneau: "images/anneaux/anneau-04.webp",
    image: "images/films/parasite.webp", cadrage: "65% 28%", galerie: [], video: "",
    couleurs: ["#BBF5A0", "#E980AE"]
  },
  {
    slug: "hope",
    titre: "Hope",
    realisation: "Na Hong-jin",
    annee: "2026",
    pays: "Corée du Sud",
    genre: "Science-fiction",
    duree: "2h40",
    casting: ["Hwang Jung-min", "Zo In-sung", "Jung Ho-yeon", "Michael Fassbender", "Alicia Vikander", "Taylor Russell"],
    recompense: "Compétition officielle, Festival de Cannes 2026",
    resume: "Près de la frontière, une menace inconnue s'abat sur une petite ville de montagne.",
    synopsis: "Près de la zone démilitarisée, la petite ville de Hope découvre des carcasses de bétail mutilées. Le chef de la police et une jeune officière tentent de comprendre ce qui rôde dans les collines, avant que la menace ne s'abatte sur les habitants.",
    logo: "images/logos/05-hope.webp",
    anneau: "images/anneaux/anneau-05.webp",
    image: "images/films/hope.webp", cadrage: "center", galerie: [], video: "",
    couleurs: ["#E58F5F", "#60D0F3"]
  },
  {
    slug: "anatomie-d-une-chute",
    titre: "Anatomie d'une chute",
    realisation: "Justine Triet",
    annee: "2023",
    pays: "France",
    genre: "Drame judiciaire",
    duree: "2h31",
    casting: ["Sandra Hüller", "Swann Arlaud", "Milo Machado-Graner", "Antoine Reinartz"],
    recompense: "Palme d'or, Festival de Cannes 2023",
    resume: "Une romancière est accusée de la mort de son mari, retrouvé au pied de leur chalet.",
    synopsis: "Samuel est retrouvé mort au pied du chalet isolé où il vivait avec sa femme Sandra et leur fils malvoyant, Daniel. Chute accidentelle, suicide ou meurtre ? Au fil du procès, c'est toute l'intimité du couple qui est disséquée, et Daniel se retrouve au cœur du dilemme.",
    logo: "images/logos/06-anatomie-d-une-chute.webp",
    anneau: "images/anneaux/anneau-06.webp",
    image: "images/films/anatomie-d-une-chute.webp", cadrage: "center", galerie: [], video: "",
    couleurs: ["#92D8D6", "#E23331"]
  },
  {
    slug: "triangle-of-sadness",
    titre: "Triangle of Sadness",
    realisation: "Ruben Östlund",
    annee: "2022",
    pays: "Suède",
    genre: "Satire",
    duree: "2h27",
    casting: ["Harris Dickinson", "Charlbi Dean", "Woody Harrelson", "Dolly de Leon", "Zlatko Burić"],
    recompense: "Palme d'or, Festival de Cannes 2022",
    resume: "Un couple de mannequins embarque sur une croisière de luxe qui tourne au naufrage.",
    synopsis: "Carl et Yaya, couple de mannequins et d'influenceurs, sont invités sur une croisière de luxe aux côtés de passagers fortunés. Une tempête et un capitaine imprévisible transforment le voyage en chaos, jusqu'à ce que les naufragés échouent sur une île où la hiérarchie s'inverse.",
    logo: "images/logos/07-triangle-of-sadness.webp",
    anneau: "images/anneaux/anneau-07.webp",
    image: "images/films/triangle-of-sadness.webp", cadrage: "center", galerie: [], video: "",
    couleurs: ["#70F1F6", "#E38B98"]
  },
  {
    slug: "the-worst-person-in-the-world",
    titre: "The Worst Person in the World",
    realisation: "Joachim Trier",
    annee: "2021",
    pays: "Norvège",
    genre: "Comédie dramatique",
    duree: "2h08",
    casting: ["Renate Reinsve", "Anders Danielsen Lie", "Herbert Nordrum"],
    recompense: "Prix d'interprétation féminine, Festival de Cannes 2021",
    resume: "À l'approche de la trentaine, Julie cherche encore sa place, en amour comme dans la vie.",
    synopsis: "Julie change d'études, de projets et d'envies sans parvenir à se fixer. Entre Aksel, un auteur de bande dessinée plus âgé qui pense à fonder une famille, et Eivind, rencontré lors d'une soirée, elle tente de découvrir qui elle est. Une chronique en douze chapitres, un prologue et un épilogue.",
    logo: "images/logos/08-the-worst-person-in-the-world.webp",
    anneau: "images/anneaux/anneau-08.webp",
    image: "images/films/the-worst-person-in-the-world.webp", cadrage: "center", galerie: [], video: "",
    couleurs: ["#E18FC0", "#69E345"]
  }
];
