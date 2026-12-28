# Samah Boudallaa · Portfolio

Le site est prêt à être consulté. Ouvrir **index.html** pour le français ou **index-en.html** pour l’anglais. Les douze pages sont déjà générées et les polices, captures et CV sont locaux. La navigation, les études et les téléchargements fonctionnent sans serveur. Un accès Internet est nécessaire pour envoyer le formulaire ou consulter les liens externes.

## Publier sur GitHub Pages

1. Conserver une copie de la version en ligne. Créer une branche pour la révision.
2. Placer le contenu de ce dossier à la racine publiée de **Samah-boudallaa/samah-boudallaa.github.io**, au même niveau que le fichier `index.html`. Garder `assets/`, les douze pages HTML, `.nojekyll`, `robots.txt` et `sitemap.xml` ensemble. Ne pas ajouter les fichiers de travail, les CV originaux ou les données de stage.
3. Conserver `_source/` dans le dépôt pour les modifications ultérieures. Aucun paquet à installer, aucune clé à fournir et aucune commande de compilation à configurer pour la publication des fichiers déjà générés.
4. Si le domaine ou le chemin change, mettre à jour `person.origin` dans `_source/profile.mjs` avec la barre oblique finale. Régénérer les pages avant de publier. Vérifier les aperçus de partage et les liens vers les deux PDF sur le domaine définitif.
5. Contrôler le résultat du formulaire et la réception effective dans la boîte indiquée. L’envoi direct dépend de FormSubmit et peut demander une activation par e-mail. Le bouton de messagerie permet d’ouvrir un brouillon prérempli. Le visiteur doit encore envoyer ce brouillon dans son application.

## Mettre le contenu à jour

Les sources sont en UTF-8. Les champs bilingues utilisent `["français", "English"]`. Un nom propre identique dans les deux langues peut rester une chaîne simple. Les textes sont rédigés et vérifiés manuellement. Ne pas injecter de contenu externe non vérifié dans les gabarits.

| Fichier | Utilisation |
| --- | --- |
| `_source/profile.mjs` | Présentation, liens, stages, diplômes, langues, compétences, certifications et engagement. Ajouter les distinctions, publications ou concours dans `activities` avec titre, organisme et date. |
| `_source/projects.mjs` | Études de cas dans `cases`, travaux complémentaires dans `more`. Dupliquer une entrée, modifier son identifiant et vérifier les liens. |
| `_source/build.mjs` | Gabarits, navigation, sections, métadonnées, plan du site et textes communs. |
| `_source/icons.mjs` et `_source/draw.mjs` | Icônes et illustration isométrique. Adapter le dessin avant de mettre un nouveau projet sans capture à la une. |
| `_source/figures.mjs` et `_source/sample.mjs` | Graphique de températures et exemple d’agrégation. Indiquer la source et les transformations de tout nouvel extrait. |
| `assets/style.css` | Typographie, couleurs des deux thèmes, dispositions adaptatives et impression. |
| `assets/main.js` et `assets/flow.js` | Menu, clavier, filtres, formulaire et illustration de flux. |
| `assets/images/` | Captures WebP. Chaque entrée `images` associe un nom sans extension à une description bilingue. |
| `assets/Samah-Boudallaa-FR.pdf` et `assets/Samah-Boudallaa-EN.pdf` | Remplacer les deux PDF publics lorsqu’une information change. Les CV ne sont pas générés par le script du site. |
| `assets/cover-fr.png` et `assets/cover-en.png` | Images de partage de 1 200 × 630 pixels, à remplacer en cas de changement d’identité. |

Pour un projet, choisir `engineering`, `ml`, `apps` ou `lab`. Utiliser `featured:true` pour une étude mise en avant. Garder les identifiants existants pour préserver les liens entrants. Le résumé décrit le problème, le champ `role` précise la contribution et `flow` présente quatre étapes. Indiquer les conditions de chaque résultat. Distinguer une simulation, un essai local et un déploiement.

Après toute modification dans `_source/`, lancer cette commande depuis la racine avec Node.js 18 ou ultérieur.

```sh
node _source/build.mjs
```

Vérifier ensuite les deux langues, les deux thèmes, le menu mobile, les téléchargements et les liens du projet. Tester le clavier avec Tab, Entrée, Échap et Ctrl/⌘ K. Publier les pages régénérées avec leurs sources. Les modifications directement apportées aux pages HTML seraient écrasées.

## English quick guide

Open `index-en.html` for the English site. Publish the contents of this folder at the GitHub Pages root. No server framework or package installation is required. Edit the paired French and English fields in `_source/profile.mjs` and `_source/projects.mjs`, run `node _source/build.mjs`, then include the regenerated HTML and metadata in the same change. Replace the two PDFs separately. If the public URL changes, update `person.origin` before rebuilding.

The form sends directly through FormSubmit. Only a positive service response clears the unchanged draft. An unconfirmed submission preserves the text and provides Gmail and email-app options. Confirm inbox delivery on the final domain before relying on it. The site has no tracking scripts or embedded secrets.

## Crédits

Les polices Newsreader, DM Sans et IBM Plex Mono sont hébergées localement. Leurs licences sont dans `assets/fonts/`. GraphGen est un travail commun de Chaymae El Bahloul et Samah Boudallaa. Les captures ont été réalisées avec le jeu de démonstration du projet. NexaDecide est présenté en mode démo. Les visuels Diabetes Dashboard viennent du dépôt de Samah. Les données du graphique IoT sont issues d’une simulation de l’équipe du projet de fin de DUT.

