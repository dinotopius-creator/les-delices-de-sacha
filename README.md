# Les délices de Sacha — boutique de pâtisseries (maquette)

Site statique : HTML, CSS et JavaScript simples, sans build ni dépendance.

## Lancer

Ouvrir `index.html` dans un navigateur, ou `python3 -m http.server` puis http://localhost:8000.
Les polices (Bagel Fat One, DM Sans) viennent de Google Fonts.

## Fichiers

- `index.html` : structure des sections (accueil, boutique, atelier, commander, contact), animation d'intro, panier.
  Les illustrations des gâteaux sont un sprite SVG en haut du fichier (`<symbol id="s-cookie">`, `s-brookie`, `s-macaron`, `s-donut`, `s-cupcake`, `s-roll`, `s-eclair`, `s-tarte`, `s-star`). On les affiche avec `<use href="#s-cookie"/>`.
- `styles.css` : couleurs (variables `:root`), animations (flottement, intro, marquee), styles du panier.
- `app.js` : liste des produits, filtres par catégorie, panier, formulaire de commande, relance de l'intro.

## Ce qui est fait

- Animation d'accueil : un cookie roule, rebondit et explose en miettes, puis l'écran se ferme en cercle (bouton « Passer l'intro »).
- Pâtisseries qui flottent dans toutes les sections, bandeau défilant, vagues entre sections.
- Boutique de 9 produits avec filtres, panier (quantités, total), prénom, créneau de retrait, écran de confirmation.
- Responsive, `prefers-reduced-motion` respecté.

## À faire (suggestions)

- Remplacer les illustrations SVG par de vraies photos : dans `app.js`, le rendu de `.product-tile` utilise `<svg><use>` ; mettre une `<img>` à la place et ajouter un champ `photo` à chaque produit de `PRODUCTS`.
- Remplir les placeholders : histoire de Sacha (section « L'atelier »), adresse, horaires, e-mail, téléphone (footer). Ils sont écrits entre crochets, par exemple `[VOTRE ADRESSE]`.
- Vrai prix, vrais produits, vrais créneaux : tableaux `PRODUCTS` et `SLOTS` dans `app.js`.
- Paiement et envoi de commande : aujourd'hui la confirmation est factice (aucun appel réseau). Brancher un backend ou un service de paiement (Stripe, etc.) dans le gestionnaire du bouton `confirm`.
- Sauvegarder le panier (`localStorage`), pages produit, SEO (meta description, Open Graph).

## Design

Couleurs : chocolat `#2B1218`, framboise `#D42A52`, rose `#FFE0E6`, beurre `#FFD36E`, pistache `#BFE3A5`, sucre `#FFF8F6`.
Titres : Bagel Fat One. Texte : DM Sans.
