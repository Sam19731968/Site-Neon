# Site Neon – The Last Frame

Site vitrine présentant une sélection de 8 films, avec une page dédiée pour chaque film.

## Les fichiers

- `index.html` : la page d'accueil (déroulé des films, bandeau, carrousel « Make your choice »).
- `film.html` : le modèle des pages de film. Une seule page sert aux 8 films : `film.html?id=anora`, `film.html?id=parasite`…
- `films.js` : **toutes les infos des films** (titre, réalisation, année, durée, pays, distribution, récompense, résumé, synopsis, logo, couleurs, image, bande-annonce).
- `commun.css` : **les couleurs et polices du site**, ainsi que les styles partagés par toutes les pages.
- `commun.js` : petits outils partagés (bande-annonce, en-tête…).
- `images/` : logos des films, anneaux colorés et futures images.

## Modifier le site

- **Un texte ou une info de film** : dans `films.js`.
- **Une image de film** : place-la dans `images/films/`, puis indique son chemin dans le champ `image` du film (ex. `"images/films/anora.jpg"`). Pour une galerie sur la page du film, liste les images dans `galerie`.
- **Une bande-annonce** : mets l'identifiant YouTube dans le champ `video` (la partie après `v=` dans l'adresse YouTube).
- **Les couleurs générales** : en haut de `commun.css`.

## Mise en ligne

Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
