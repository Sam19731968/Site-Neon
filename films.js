/* =========================================================
   LES 8 FILMS : toutes les infos du site sont ici.
   Ce fichier sert à la page d'accueil ET aux pages de chaque film.

   slug       : nom court utilisé dans l'adresse de la page (film.html?id=...)
   logo       : image du titre du film
   anneau     : anneau coloré affiché après le logo dans le bandeau défilant
   image      : grande image du film, ex. "images/films/anora.webp" (vide = dégradé de couleurs)
   cadrage    : partie de l'image à garder visible quand elle est recadrée, ex. "center", "center 30%", "60% 42%"
   galerie    : liste d'images pour la page du film, ex. ["images/films/anora-1.jpg", ...]
   video      : bande-annonce : fichier vidéo du site (ex. "videos/anora.mp4") ou identifiant YouTube (la partie après v= dans l'adresse)
   couleurs   : les deux couleurs du film (dégradé), en code hexadécimal
   ========================================================= */
const FILMS = [
  {
    slug: "perfect-days",
    titre: "Perfect Days",
    realisation: "Wim Wenders",
    annee: "2023",
    pays: "Japan, Germany",
    genre: "Drama",
    duree: "2h 04m",
    casting: ["Kōji Yakusho", "Tokio Emoto", "Arisa Nakano", "Aoi Yamada"],
    recompense: "Best Actor, Cannes Film Festival 2023",
    resume: "In Tokyo, a toilet cleaner finds beauty in the quiet routine of his days.",
    synopsis: "Hirayama cleans public toilets in Tokyo. Between his cassette tapes, his paperbacks and the photos of trees he takes every day, he lives a simple, carefully ordered life. A few unexpected encounters slowly shed light on his past.",
    logo: "images/logos/01-perfect-days.webp",
    anneau: "images/anneaux/anneau-01.webp",
    image: "images/films/perfect-days.webp", cadrage: "center 15%", galerie: [], video: "videos/perfect-days.mp4",
    couleurs: ["#1631E8", "#F1E565"]
  },
  {
    slug: "portrait-of-a-lady-on-fire",
    titre: "Portrait of a Lady on Fire",
    realisation: "Céline Sciamma",
    annee: "2019",
    pays: "France",
    genre: "Romantic drama",
    duree: "2h 02m",
    casting: ["Noémie Merlant", "Adèle Haenel", "Luàna Bajrami", "Valeria Golino"],
    recompense: "Best Screenplay, Cannes Film Festival 2019",
    resume: "In 1770, a painter must secretly paint the portrait of a young woman who refuses to sit for it.",
    synopsis: "Brittany, 1770. Marianne is commissioned to paint the wedding portrait of Héloïse, who refuses to pose. Passing herself off as a companion, she watches her by day to paint her by night. An intense bond grows between the two women, while their time together runs out.",
    logo: "images/logos/02-portrait-of-a-lady-on-fire.webp",
    anneau: "images/anneaux/anneau-02.webp",
    image: "images/films/portrait-of-a-lady-on-fire.webp", cadrage: "center 20%", galerie: [], video: "videos/portrait-of-a-lady-on-fire.mp4",
    couleurs: ["#F9ED50", "#C191E8"]
  },
  {
    slug: "anora",
    titre: "Anora",
    realisation: "Sean Baker",
    annee: "2024",
    pays: "United States",
    genre: "Comedy drama",
    duree: "2h 19m",
    casting: ["Mikey Madison", "Mark Eydelshteyn", "Yura Borisov", "Karren Karagulian"],
    recompense: "Palme d'Or, Cannes Film Festival 2024",
    resume: "A Brooklyn dancer impulsively marries the son of a Russian oligarch.",
    synopsis: "Ani, a dancer in Brooklyn, meets Vanya, the carefree son of a Russian oligarch. After a week of partying, they get married in Las Vegas. But when the news reaches Russia, his family sends its men to have the marriage annulled.",
    logo: "images/logos/03-anora.webp",
    anneau: "images/anneaux/anneau-03.webp",
    image: "images/films/anora.webp", cadrage: "center", galerie: [], video: "videos/anora.mp4",
    couleurs: ["#A242ED", "#B8F198"]
  },
  {
    slug: "parasite",
    titre: "Parasite",
    realisation: "Bong Joon-ho",
    annee: "2019",
    pays: "South Korea",
    genre: "Thriller",
    duree: "2h 12m",
    casting: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik", "Park So-dam"],
    recompense: "Palme d'Or, Cannes Film Festival 2019",
    resume: "A poor family infiltrates, one by one, the household of a very wealthy family.",
    synopsis: "The Kims live crammed into a semi-basement in Seoul. When the son lands a job as a private tutor for the Parks, a wealthy family, he hatches a plan to get his whole family hired. Until the day a secret buried in the house turns everything upside down.",
    logo: "images/logos/04-parasite.webp",
    anneau: "images/anneaux/anneau-04.webp",
    image: "images/films/parasite.webp", cadrage: "65% 28%", galerie: [], video: "videos/parasite.mp4",
    couleurs: ["#BBF5A0", "#E980AE"]
  },
  {
    slug: "hope",
    titre: "Hope",
    realisation: "Na Hong-jin",
    annee: "2026",
    pays: "South Korea",
    genre: "Science fiction",
    duree: "2h 40m",
    casting: ["Hwang Jung-min", "Zo In-sung", "Jung Ho-yeon", "Michael Fassbender", "Alicia Vikander", "Taylor Russell"],
    recompense: "Official Competition, Cannes Film Festival 2026",
    resume: "Near the border, an unknown threat descends on a small mountain town.",
    synopsis: "Near the demilitarized zone, the small town of Hope discovers mutilated cattle carcasses. The police chief and a young officer try to understand what is lurking in the hills, before the threat descends on the townspeople.",
    logo: "images/logos/05-hope.webp",
    anneau: "images/anneaux/anneau-05.webp",
    image: "images/films/hope.webp", cadrage: "center", galerie: [], video: "videos/hope.mp4",
    couleurs: ["#E58F5F", "#60D0F3"]
  },
  {
    slug: "anatomie-d-une-chute",
    titre: "Anatomy of a Fall",
    realisation: "Justine Triet",
    annee: "2023",
    pays: "France",
    genre: "Courtroom drama",
    duree: "2h 31m",
    casting: ["Sandra Hüller", "Swann Arlaud", "Milo Machado-Graner", "Antoine Reinartz"],
    recompense: "Palme d'Or, Cannes Film Festival 2023",
    resume: "A novelist is accused of the death of her husband, found at the foot of their chalet.",
    synopsis: "Samuel is found dead outside the isolated chalet where he lived with his wife Sandra and their visually impaired son, Daniel. Accident, suicide or murder? As the trial unfolds, the couple's whole private life is dissected, and Daniel finds himself at the heart of the dilemma.",
    logo: "images/logos/06-anatomie-d-une-chute.webp",
    anneau: "images/anneaux/anneau-06.webp",
    image: "images/films/anatomie-d-une-chute.webp", cadrage: "center", galerie: [], video: "videos/anatomie-d-une-chute.mp4",
    couleurs: ["#92D8D6", "#E23331"]
  },
  {
    slug: "triangle-of-sadness",
    titre: "Triangle of Sadness",
    realisation: "Ruben Östlund",
    annee: "2022",
    pays: "Sweden",
    genre: "Satire",
    duree: "2h 27m",
    casting: ["Harris Dickinson", "Charlbi Dean", "Woody Harrelson", "Dolly de Leon", "Zlatko Burić"],
    recompense: "Palme d'Or, Cannes Film Festival 2022",
    resume: "A model couple boards a luxury cruise that ends in shipwreck.",
    synopsis: "Carl and Yaya, a model and influencer couple, are invited on a luxury cruise alongside wealthy passengers. A storm and an unpredictable captain turn the voyage into chaos, until the castaways wash up on an island where the hierarchy is turned upside down.",
    logo: "images/logos/07-triangle-of-sadness.webp",
    anneau: "images/anneaux/anneau-07.webp",
    image: "images/films/triangle-of-sadness.webp", cadrage: "center", galerie: [], video: "videos/triangle-of-sadness.mp4",
    couleurs: ["#70F1F6", "#E38B98"]
  },
  {
    slug: "the-worst-person-in-the-world",
    titre: "The Worst Person in the World",
    realisation: "Joachim Trier",
    annee: "2021",
    pays: "Norway",
    genre: "Comedy drama",
    duree: "2h 08m",
    casting: ["Renate Reinsve", "Anders Danielsen Lie", "Herbert Nordrum"],
    recompense: "Best Actress, Cannes Film Festival 2021",
    resume: "Approaching thirty, Julie is still looking for her place, in love as in life.",
    synopsis: "Julie keeps switching studies, plans and desires without ever settling. Between Aksel, an older comic book artist who wants to start a family, and Eivind, whom she meets at a party, she tries to figure out who she is. A story told in twelve chapters, a prologue and an epilogue.",
    logo: "images/logos/08-the-worst-person-in-the-world.webp",
    anneau: "images/anneaux/anneau-08.webp",
    image: "images/films/the-worst-person-in-the-world.webp", cadrage: "center", galerie: [], video: "videos/the-worst-person-in-the-world.mp4",
    couleurs: ["#E18FC0", "#69E345"]
  }
];
