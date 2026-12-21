# Cyber-attaque en direct

**Les vraies cyberattaques de la semaine, en une page.** Rançongiciels, failles activement exploitées, attaques confirmées publiquement, IP malveillantes : tout vient de sources publiques et gratuites, et le site se met à jour **tout seul**, sans serveur.

👉 Site : https://safaa60.github.io/attaques-en-direct/

![Aperçu](og-image.png)

## Ce que montre le tableau de bord

| Bloc | Source | Ce que ça veut dire |
|---|---|---|
| Victimes de rançongiciels | [ransomware.live](https://www.ransomware.live) | Organisations que les groupes criminels disent avoir piratées (sur leurs sites de fuite). Totaux par pays, groupe, secteur, jour. |
| Failles activement exploitées | [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Failles que l'agence américaine CISA sait **déjà utilisées** par des attaquants. |
| Attaques confirmées | ransomware.live (presse) | Attaques reconnues publiquement : presse, communiqués, autorités. |
| IP malveillantes | [IPsum](https://github.com/stamparm/ipsum) | IP signalées par au moins 3 listes noires publiques, par pays d'hébergement. |
| Serveurs de botnets | [abuse.ch Feodo Tracker](https://feodotracker.abuse.ch) | Serveurs qui pilotent des machines infectées. |
| (option) Indicateurs de malware | [abuse.ch ThreatFox](https://threatfox.abuse.ch) | Demande une clé gratuite, voir plus bas. |

Plus : **l'histoire de la semaine** (écrite automatiquement à partir des chiffres, ou par toi), une carte du monde, un focus France, et l'historique des semaines précédentes.

**Éthique.** Aucune donnée n'est achetée ni téléchargée depuis un site illégal. Les revendications des groupes criminels ne sont pas vérifiées : le site n'affiche donc **aucun nom de victime revendiquée**, seulement des totaux. Seules les attaques confirmées publiquement sont nommées.

---

## Mettre le site en ligne (15 minutes, une seule fois)

### Étape 1 : créer le dépôt
1. Va sur https://github.com/new
2. Nom du dépôt : `attaques-en-direct`
3. Coche **Public**, puis clique **Create repository**.

### Étape 2 : envoyer les fichiers
1. Dans le dépôt vide, clique sur le lien **uploading an existing file**.
2. Dézippe `attaques-en-direct.zip` sur ton ordinateur, ouvre le dossier, sélectionne **tout son contenu** (y compris le dossier `.github`) et glisse-le dans la page.
   - Sur Mac, le dossier `.github` est caché : dans le Finder, appuie sur `Cmd + Maj + .` pour l'afficher.
3. En bas, clique **Commit changes**.
4. Vérifie que tu vois bien le dossier `.github` dans la liste des fichiers. S'il manque, la mise à jour automatique ne marchera pas : recommence le glisser-déposer avec juste ce dossier.

### Étape 3 : activer le site
1. Dans le dépôt : **Settings** → **Pages** (menu de gauche).
2. Source : **Deploy from a branch**. Branche : **main**, dossier **/ (root)**. Clique **Save**.
3. Attends 1 à 2 minutes : ton site est sur `https://safaa60.github.io/attaques-en-direct/`

### Étape 4 : vérifier la mise à jour automatique
1. Onglet **Actions** du dépôt. Si GitHub demande d'activer les workflows, clique sur le bouton vert.
2. Clique sur **Mise à jour des données** à gauche, puis **Run workflow** → **Run workflow**.
3. Au bout d'une minute, une coche verte ✅ apparaît et un commit « Données : mise à jour du … » est ajouté.

C'est fini. Chaque jour à 6 h, GitHub récupère les nouvelles données et le site affiche la **dernière semaine complète** (lundi → dimanche). Rien à payer, rien à surveiller.

> Si l'action échoue avec une erreur « Permission denied » au moment du `git push` : **Settings** → **Actions** → **General** → en bas, **Workflow permissions** → coche **Read and write permissions** → **Save**, puis relance.

---

## Raconter l'histoire de la semaine (facultatif, 5 minutes le lundi)

Le site écrit tout seul un résumé. Pour publier ta propre version (pour LinkedIn par exemple) :
1. Ouvre le fichier `histoire.js` dans GitHub, clique sur le crayon ✏️.
2. Copie le bloc `"2026-W51": { … }`, colle-le en dessous, change le numéro de semaine (affiché en haut du site, ex. `2026-W52`), le titre et les paragraphes.
3. **Commit changes**. Le site est à jour en 1 minute.

## Faire les visuels LinkedIn de la semaine

Ouvre ces adresses, puis fais une capture d'écran (ou utilise `Ctrl + Maj + P` → « Capture full size screenshot » dans Chrome, avec la fenêtre en 1080 × 1350 via l'outil mobile `Ctrl + Maj + M`) :

- `…/attaques-en-direct/?carte=1` à `?carte=6` : les 6 visuels 1080 × 1350 de la semaine
- `…/attaques-en-direct/?film` : les 6 visuels animés à la suite, à filmer pour une vidéo (OBS, ou l'enregistreur d'écran de Windows `Win + Alt + R`)

## Option : ajouter ThreatFox (abuse.ch)

Depuis octobre 2026, les exports abuse.ch demandent une clé gratuite.
1. Crée un compte sur https://auth.abuse.ch/ et copie ta clé (Auth-Key).
2. Dans le dépôt : **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
3. Nom : `ABUSECH_AUTH_KEY`, valeur : ta clé. **Add secret**.

Au prochain lancement, le bloc « Serveurs de botnets » affiche aussi les familles de malware de la semaine.

## Lancer sur ton ordinateur (pour les curieux)

Il faut juste Python 3.9 ou plus, sans rien installer d'autre :

```bash
python3 scripts/collecter.py               # dernière semaine complète
python3 scripts/collecter.py --fin 2026-12-13   # une semaine passée précise
```

Puis double-clique sur `index.html` : le site marche aussi hors ligne.

## Comment c'est fait

- `scripts/collecter.py` : télécharge les sources, calcule les chiffres de la semaine, écrit `data/semaine.json` (+ `.js`) et une copie dans `data/archives/`. Le cache `data/cache-presse.json` garde les attaques confirmées d'un jour à l'autre (l'API n'en donne que 100 à la fois).
- `.github/workflows/mise-a-jour.yml` : lance le script chaque jour sur les serveurs gratuits de GitHub et enregistre les données.
- `index.html` + `assets/` : le site, 100 % statique, aucune requête vers un site tiers.
- `config.js` : adresse du site, pays mis en avant, liens.
- Carte : Natural Earth (domaine public). Pays des IP : base IPtoASN via ip-location-db (domaine public).

## Limites à connaître

- Une revendication de rançongiciel n'est pas une preuve : certains groupes gonflent leurs chiffres ou republient d'anciennes fuites.
- Le pays d'une IP est celui de l'hébergeur : beaucoup d'IP « américaines » sont des serveurs cloud loués par des attaquants de partout.
- Le compteur « attaques confirmées » affiche « ≥ » quand la semaine n'est pas complète dans le cache (les premiers jours après l'installation).

Licence MIT.
