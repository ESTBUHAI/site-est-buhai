# Site vitrine EST BUHAI

Site statique (HTML, CSS, JavaScript sans framework) pour une entreprise de rénovation complète et d'isolation d'appartements. Aucune installation ni étape de compilation : chaque fichier `.html` est une page du site.

## Sommaire

1. [Organisation des fichiers](#1-organisation-des-fichiers)
2. [Remplacer les informations manquantes](#2-remplacer-les-informations-manquantes)
3. [Modifier les textes](#3-modifier-les-textes)
4. [Ajouter vos photos de chantier](#4-ajouter-vos-photos-de-chantier)
5. [Ajouter vos avis clients](#5-ajouter-vos-avis-clients)
6. [Activer le formulaire de devis (Formspree)](#6-activer-le-formulaire-de-devis-formspree)
7. [Compléter les pages légales](#7-compléter-les-pages-légales)
8. [La qualification RGE](#8-la-qualification-rge)
9. [Publier une modification (GitHub + Vercel)](#9-publier-une-modification-github--vercel)
10. [Brancher un nom de domaine](#10-brancher-un-nom-de-domaine)
11. [Cookies et statistiques](#11-cookies-et-statistiques)
12. [Changer le logo](#12-changer-le-logo)
13. [Changer les couleurs ou les polices](#13-changer-les-couleurs-ou-les-polices)

---

## 1. Organisation des fichiers

```
index.html                      Accueil
prestations.html                Prestations
realisations.html               Réalisations (galerie filtrable)
a-propos.html                   À propos
contact.html                    Contact et formulaire de devis
merci.html                      Confirmation après envoi du formulaire
mentions-legales.html           Mentions légales
politique-confidentialite.html  Politique de confidentialité
404.html                        Page d'erreur
robots.txt, sitemap.xml         Référencement
site.webmanifest                Icône du site sur mobile
vercel.json                     Réglages de cache et de sécurité pour Vercel
assets/css/style.css            Toute la mise en forme
assets/js/main.js               Menu mobile, filtres, avant/après, formulaire, carte
assets/fonts/                   Polices Inter et Manrope (hébergées sur le site)
assets/img/                     Logo EST BUHAI, favicon, image de partage, photos
```

Le **header** (menu) et le **footer** (pied de page) sont recopiés dans chaque page. Ils sont encadrés par les commentaires `<!-- ================= HEADER … -->` et `<!-- ================= FOOTER … -->`. Si vous modifiez l'un d'eux, faites la même modification dans toutes les pages (la fonction « Rechercher et remplacer dans tous les fichiers » de votre éditeur le fait en une fois).

## 2. Remplacer les informations manquantes

Les informations encore inconnues sont écrites entre crochets. Utilisez « Rechercher et remplacer dans tous les fichiers » (dans VS Code : `Ctrl+Maj+H`, ou `Cmd+Maj+H` sur Mac) :

| À rechercher | Remplacer par | Exemple |
|---|---|---|
| `[VILLE / DÉPARTEMENTS]` | La zone d'intervention | `Strasbourg et Bas-Rhin (67)` |
| `[VILLE]` | La ville principale | `Strasbourg` |
| `[NUMÉRO-INTERNATIONAL]` | Le téléphone au format international, **sans espaces** (pour les liens « Appeler ») | `+33612345678` |
| `[NUMÉRO]` | Le téléphone tel qu'il s'affiche | `06 12 34 56 78` |
| `[EMAIL]` | L'adresse email | `contact@mon-entreprise.fr` |
| `[HORAIRES, …]` | Vos horaires (page Contact) | `Du lundi au vendredi, 8 h – 18 h` |
| `[ADRESSE]`, `[CODE POSTAL]` | Adresse du siège (données structurées de l'accueil) | |
| `[X] semaines`, `[XX] m²` | Valeurs des fiches chantier | |

Pensez aussi au fichier `site.webmanifest` (nom de l'entreprise) et aux horaires dans le bloc `application/ld+json` en haut de `index.html`.

## 3. Modifier les textes

Ouvrez la page dans un éditeur de texte (VS Code, ou directement sur GitHub avec le crayon ✏️) et modifiez le texte entre les balises. Règles à respecter pour le référencement :

- Chaque page a **un seul** titre `<h1>`. Gardez-y le métier et la ville.
- Le `<title>` et la `<meta name="description">` en haut de chaque page sont ce qui s'affiche dans Google : un texte unique par page, 60 caractères environ pour le titre, 150 pour la description.

## 4. Ajouter vos photos de chantier

1. Préparez vos photos : format paysage 4/3, **1600 pixels de large maximum**, format `.webp` de préférence (ou `.jpg`). Le site gratuit https://squoosh.app convertit et allège les photos.
2. Déposez-les dans `assets/img/realisations/` avec des noms simples, sans espaces ni accents : `chantier-01-avant.webp`, `chantier-01-apres.webp`.
3. Cherchez les commentaires `<!-- INSÉRER ICI VOS PHOTOS -->` et remplacez le chemin de l'image provisoire :

```html
<img src="assets/img/placeholders/avant.svg" alt="…">
<!-- devient -->
<img src="assets/img/realisations/chantier-01-avant.webp" alt="Salon d'un T3 avant isolation, murs nus">
```

Décrivez toujours la photo dans `alt` : c'est utile pour Google et pour les personnes malvoyantes.

**Page Réalisations :** chaque chantier est un bloc `<article class="card project">`. Pour en ajouter un, copiez un bloc entier et modifiez-le. L'attribut `data-category` indique le filtre : `isolation`, `renovation`, ou `isolation renovation` pour les deux. Le badge DPE se règle avec la classe `dpe__badge--f` (lettres `a` à `g`). Une fois vos vrais chantiers en place, **supprimez** les fiches exemples, les mentions « Fiche exemple » et l'encadré jaune « Fiches exemples » en haut de la page.

Ne publiez que des chiffres réels (surface, durée, classes DPE avant/après issues des diagnostics).

## 5. Ajouter vos avis clients

Sur la page d'accueil, cherchez `<!-- INSÉRER ICI VOS VRAIS AVIS`. Un exemple de bloc à copier y figure. Ne publiez que de vrais avis, avec l'accord des clients (les faux avis sont une pratique commerciale trompeuse, sanctionnée par la loi).

## 6. Activer le formulaire de devis (Formspree)

Vercel ne reçoit pas de formulaires lui-même, le site utilise donc **Formspree** (offre gratuite).

1. Créez un compte gratuit sur https://formspree.io avec l'email qui doit recevoir les demandes.
2. Cliquez sur **+ New Form**, nommez-le « Devis site ». Formspree affiche une adresse du type `https://formspree.io/f/abcdwxyz`.
3. Dans `contact.html`, remplacez `VOTRE_ID_FORMSPREE` par votre identifiant (ici `abcdwxyz`).
4. Publiez, puis envoyez une demande de test depuis le site. La première fois, Formspree vous demande de confirmer votre email.

Tant que l'identifiant n'est pas renseigné, le formulaire affiche un message invitant à appeler ou à écrire.

## 7. Compléter les pages légales

Dans `mentions-legales.html` et `politique-confidentialite.html`, toutes les informations à compléter sont surlignées en jaune et entre crochets : forme juridique, capital, SIRET, RCS ou RM, numéro de TVA, directeur de la publication, assureur décennal et numéro de contrat, médiateur de la consommation, date de mise à jour. Le nom de l'assureur et le numéro de contrat apparaissent aussi sur `a-propos.html`.

Si vous changez d'hébergeur, mettez à jour le bloc « Hébergeur » des mentions légales et la section « Hébergement » de la politique de confidentialité.

## 8. La qualification RGE

L'entreprise n'est pas qualifiée RGE à ce jour, et le site ne revendique **aucune** qualification. Le jour où un dossier est déposé auprès de Qualibat, vous pourrez ajouter « Qualification RGE Qualibat : démarches en cours » ; n'ajoutez le logo officiel qu'une fois la qualification délivrée, en respectant les règles d'usage de Qualibat.

## 9. Publier une modification (GitHub + Vercel)

Le site est relié à Vercel : toute modification qui arrive sur la branche `main` est mise en ligne automatiquement en moins d'une minute.

Circuit des branches :

| Branche | Rôle |
|---|---|
| `main` | Site en ligne. Protégée : on n'y écrit jamais directement. |
| `develop` | Version de travail, avec son lien d'aperçu Vercel. |
| `feature/…` | Une branche par modification (ex. `feature/photos-chantier-01`). |

**Méthode simple depuis le site GitHub :**

1. Placez-vous sur la branche `develop` (menu des branches en haut à gauche).
2. Ouvrez le fichier à modifier, cliquez sur le crayon ✏️, faites la modification.
3. Cliquez sur **Commit changes…**, choisissez **Create a new branch**, nommez-la `feature/ma-modification`, puis **Propose changes**.
4. Créez la pull request vers `develop`. Vercel ajoute un lien d'aperçu dans la pull request : vérifiez le résultat.
5. Fusionnez (**Merge**) dans `develop`, puis ouvrez une pull request `develop` → `main` et fusionnez-la pour mettre en ligne.

Pour ajouter des photos : sur GitHub, ouvrez le dossier `assets/img/realisations`, puis **Add file → Upload files**.

**Héberger ailleurs (OVH, Hostinger…) :** le site étant statique, il suffit d'envoyer tous les fichiers à la racine de l'hébergement (dossier `www` ou `public_html`) par FTP, avec FileZilla par exemple. Le fichier `vercel.json` est alors inutile.

## 10. Brancher un nom de domaine

1. Achetez le domaine chez un registraire (OVH, Gandi, IONOS…).
2. Vercel → votre projet → **Settings → Domains** → ajoutez le domaine et sa version `www.`.
3. Recopiez dans la zone DNS du registraire les enregistrements affichés par Vercel.
4. Dans tous les fichiers, remplacez `https://site-est-buhai.vercel.app` par votre adresse définitive (ex. `https://www.mon-entreprise.fr`). Cette adresse apparaît dans les balises `canonical` et `og:` de chaque page, dans le bloc de données structurées de l'accueil, dans `sitemap.xml` et dans `robots.txt`.
5. Déclarez le site et le sitemap dans Google Search Console (https://search.google.com/search-console), et créez ou complétez votre fiche Google Business Profile : c'est le levier le plus important du référencement local.

## 11. Cookies et statistiques

Le site ne dépose **aucun cookie** publicitaire ou de mesure d'audience. Il est donc exempté de bandeau de consentement, et une mention le précise dans le pied de page. Les polices sont hébergées sur le site (aucune connexion à Google Fonts) et la carte OpenStreetMap ne se charge que sur clic.

Si vous ajoutez un jour un outil de statistiques :
- **Sans bandeau** : choisissez un outil exempté de consentement selon la CNIL, configuré en mode exempté (par exemple Matomo ou Plausible), et ajoutez-le à la politique de confidentialité.
- **Avec Google Analytics ou des pixels publicitaires** : un bandeau de consentement conforme devient obligatoire (refuser doit être aussi simple qu'accepter, aucun traceur avant le choix). Utilisez une solution reconnue comme tarteaucitron.js et mettez à jour la politique de confidentialité ainsi que la mention du pied de page.

## 12. Changer le logo

Le logo est dans `assets/img/` : `logo-est-buhai-original.png` (version détourée en grande taille), et les versions affichées `logo-est-buhai.png`, `logo-est-buhai.webp` et `logo-est-buhai@2x.webp`. Pour le remplacer, gardez les mêmes noms de fichiers avec un fond transparent. Dans le pied de page foncé, il est posé sur un fond blanc arrondi (réglage `.site-footer .logo__img` dans `style.css`).

## 13. Changer les couleurs ou les polices

Toutes les couleurs sont définies une seule fois en haut de `assets/css/style.css`, dans le bloc `:root` :

| Variable | Couleur | Usage |
|---|---|---|
| `--color-primary` | `#13285c` bleu du logo | Titres, liens, sections foncées |
| `--color-accent` | `#b81d2c` rouge du logo | Boutons « Demander un devis » |
| `--color-highlight` | `#f5c518` jaune du logo | Petits accents (filets, sur-titres sur fond foncé) |
| `--color-text` | `#2b2f36` anthracite | Texte courant |
| `--color-bg` | `#f6f5f2` blanc cassé | Fond général |

Modifiez la valeur et toutes les pages suivent. **Important :** les navigateurs gardent `style.css` en mémoire pendant 30 jours. Après chaque modification de `style.css` ou `main.js`, augmentez le numéro `?v=2` (en `?v=3`, etc.) dans la balise correspondante en haut de chaque page HTML, sinon vos visiteurs verront l'ancienne version.

Polices : Manrope (titres) et Inter (texte), sous licence libre SIL Open Font License (fichiers de licence dans `assets/fonts/`).

**Carte de la page Contact :** dans `contact.html`, l'attribut `data-map-src` contient `bbox=ouest,sud,est,nord`. Pour centrer la carte sur votre zone, ouvrez https://www.openstreetmap.org, cadrez votre zone, cliquez sur **Partager → HTML**, et copiez l'adresse `src` proposée dans `data-map-src`.
