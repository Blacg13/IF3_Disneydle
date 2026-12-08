# Disneydle ✨

Un jeu « du jour » façon [Pokédle](https://pokedle.net/), mais avec l'univers Disney. Chaque jour, à minuit, de nouvelles énigmes :

- **Personnages** : propose un personnage, et chaque essai affiche un tableau d'indices (film, rôle, genre, espèce, tenue, cheveux, année, continent). Une case verte est juste, une case orange l'est en partie, et une flèche dit si le film est plus récent ou plus ancien.
- **Citations** : retrouve quel personnage a prononcé la réplique du jour.
- **Chansons** : en pause. Pour faire deviner une chanson sans dévoiler son titre, il faudrait flouter ou masquer la vidéo YouTube, ce que les conditions d'utilisation de YouTube interdisent. Les 15 chansons (titres français et originaux) restent prêtes dans `src/data/songs.json`.

Ta partie du jour est gardée dans le navigateur : si tu recharges la page, tu retrouves tes essais.

👉 **Jouer en ligne : https://blacg13.github.io/IF3_Disneydle/**

![Menu de Disneydle](docs/menu.webp)

| Personnages | Citations | Sur mobile |
| --- | --- | --- |
| ![Tableau d'indices du quiz Personnages](docs/personnages.webp) | ![Quiz Citations](docs/citations.webp) | ![Disneydle sur mobile](docs/mobile.webp) |

Projet réalisé avec Jenny ([Dj3ni](https://github.com/Dj3ni)), camarade de classe et super développeuse web, dans le cadre de la formation IF3. Pour sa partie backend, voir [Dj3ni/Disneydle](https://github.com/Dj3ni/Disneydle/).

## Technologies

- [React 18](https://react.dev/) et TypeScript, compilés avec [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) (routeur « hash », compatible GitHub Pages)
- [Downshift](https://www.downshift-js.com/) pour le champ de réponse avec suggestions
- Les données (personnages, citations, chansons) sont dans `src/data/`

## Lancer le projet sur ton ordinateur

```bash
npm install
npm run dev      # serveur de développement sur http://localhost:5173
npm run build    # version de production dans dist/
npm run lint     # vérification du code
```

## Ajouter du contenu

- **Un personnage** : ajoute un objet dans `src/data/characters.json` avec les mêmes champs que les autres (`clothingColors` et `hairColors` sont des listes).
- **Une citation** : ajoute `{ "content": "…", "character": "…" }` dans `src/data/quotes.json`.
- **Une chanson** : ajoute `{ "title": "titre français", "originalTitle": "titre anglais", "movie": "…", "youtubeId": "…" }` dans `src/data/songs.json`.

## Déploiement

Chaque modification de la branche `main` est publiée automatiquement sur GitHub Pages par le workflow `.github/workflows/deploy.yml`. Dans **Settings → Pages**, la source doit être **GitHub Actions**.

## Remerciements

Merci à Misti's Fonts pour la police « Random Wednesday », à Justin Callaghan pour la police « Waltograph », et à Pimeko pour l'idée originale de Pokédle.

Disney n'approuve ni ne sponsorise ce projet. Les personnages, citations et chansons appartiennent à leurs ayants droit.
