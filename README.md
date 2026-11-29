# Site Neon

Site vitrine présentant un déroulé de 8 films.

## Modifier le site

Tout est dans `index.html` :

- **Couleurs et polices** : en haut du fichier, dans le bloc `:root` (`--accent`, `--accent-2`, `--fond`…).
- **Les 8 films** : en bas du fichier, dans la liste `const films = [...]` (titre, année, genre, durée, statut, résumé).
- **Images** : place tes images dans un dossier `images/`, puis indique le chemin dans le champ `image` du film (ex. `"images/film1.jpg"`). Sans image, un visuel provisoire s'affiche.
- **Bandes-annonces** : mets l'identifiant YouTube dans le champ `video` (la partie après `v=` dans l'adresse YouTube).

## Mise en ligne

Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
