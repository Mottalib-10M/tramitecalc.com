# Rapport de construction — tramitecalc.com (site n° 20, 2026-11-26)

Trámites migratorios y legales en español (États-Unis), es-US + en-US. Vague « tous les sites d'abord » : pas de
testeurs naïfs, pas de `check:navigateur`, pas de Playwright, pas de Keyword Planner.

## État
- Domaine préféré **tramitecalc.com** ; alternatives costosmigratorios.com, migracalc.com (`reports/DOMAINES.md`,
  vérifiés LIBRE + passé vierge par la préparation le 2026-11-26 ; `check-domaines.sh` non relancé à la construction).
- **44 pages HTML** : accueil + 11 pages de contenu, × 2 langues (24) ; 9 pages de service × 2 (18) ; racine ; 2 `/embed/`.
  28 pages indexables. Chaque page de contenu porte un outil propre (12 mini-simulateurs distincts, moteur unique).
- `npm run build` : 0 erreur, check-snippets conforme (28 pages). `npx vitest run` : **137 tests, 137 verts** (dont 23
  tests du moteur, 27 du contenu). `npm run check:statique` : **rc = 0**, 0 défaut, 0 avertissement
  (journal : `reports/tramitecalc-statique-2026-11-26.log` ; check-sources : 33 sources, 0 morte).
- `_trame/_cfg-tramitecalc.com.json` écrit, `new-site.py` passé ; registre `icones-drapeau.txt` : ligne 331
  « tramitecalc.com us TC » présente. Icône propre dessinée (aplat bleu #0A3161, coin rouge #B31942, T blanc plein
  cadre) : `public/favicon.svg`, copiée dans `_trame/icones-propres/tramitecalc.com.svg`. **Le registre dit encore
  « TC » et non « propre »** (pas modifié à la main, selon le brief).
- Commit local seulement (`git log`), aucun remote, aucun déploiement, aucun achat.
- Volume page par page : **non mesuré**. Volume de la liste fermée après retrait de « testamento » : 120 167/mois
  (bornes basses 38 000) : marge faible au-dessus de 100 000.

## Pages retirées ou réduites (règle : rien qui n'ait été lu sur la source officielle)
- **Testamento : page RETIRÉE.** 51 lois d'État non lues (aucun sous-agent disponible : limite de 20 atteinte ; lecture
  impossible dans le budget). Retirée du site, du CSV de volumes du site, de `site-config.ts` et du `_cfg`.
- **Lotería green card : réduite.** travel.state.gov renvoie 403 : ni liste des pays, ni dates DV-2027 / DV-2028, ni
  état des sessions. La page ne porte que 22 CFR 42.33 (études ou expérience, une seule inscription, passeport),
  22 CFR 22.1 point 33 (1 $ et 330 $) et la règle finale 2026-04737 ; elle le dit au lecteur.
- **H-2A : AEWR par État retiré** (dol.gov 403, flag.dol.gov 403). L'outil chiffre la garantie des 3/4 et le
  remboursement du voyage ; la page dit que le salaire par État n'a pas pu être lu.
- **Permiso de trabajo : gardée**, distincte de greencardwaits.com : frais par catégorie (USCIS + H.R. 1), aucune
  durée de traitement, aucun I-485 (dit comme exclusion, sans chiffre). **Formulario I-765 : gardée** : 150 / 180 jours
  de l'asile et fin de la prolongation automatique. Aucun lien vers le portefeuille (check-portefeuille : 0).
- DACA : seul le tarif I-765 (c)(33) est affiché ; rien sur l'état du programme (page USCIS datée du 24.1.2025).
- I-134A : seule la pause d'acceptation est dite (page USCIS du 28.1.2025, sans frais affichés).
- Projet de règle « 365 jours » (asile) : federalregister.gov bloqué à la lecture → aucune mention chiffrée.

## Paramètres sourcés (`src/data/params-2026.json`, lus le 2026-11-26)
Lus dans les copies locales de la préparation (PDF/texte) : G-1055 édition 11/19/26 (I-765 par catégorie, I-821 520 $ +
biométrie 30 $, réinscription 0 $ + 30 $, I-131 630/580 $, I-918/I-192/EAD U à 0 $, parole perçu par CBP « sauf
exception ») ; FR 2026-20187 (FY 2027 : 570 / 280 / 275 / 100 / 105 / 520 / 1 050 $, effet 16.10.2026) ; eCFR 8 CFR
208.4, 208.7, 274a.13, 214.14, 214.2(h)(5)(viii) et (h)(6)(vii), 20 CFR 655.122 et 655.20.
Lus à la construction par WebFetch (lecture par un modèle intermédiaire, citations courtes : **à recontrôler à l'œil**) :
- uscis.gov TPS (10/20/2026) : 4 pays en vigueur (El Salvador, Soudan, Ukraine sans date ; Liban jusqu'au 27.11.2026),
  terminaisons et litiges (N.D. Cal. 31.12.2025, 9e circuit 9.2.2026, Cour suprême 25.6.2026).
- uscis.gov/i-765 (11/24/2026) : renouvellement « up to 180 days », « at least 90 days » ; /i-589 (11/19/2026) : frais
  annuel payé en ligne sous 30 jours, principal seulement, Ms. L. ; /i-821 (09/30/2026) ; /DACA ; /i-134a ; cap H-2B
  (09/11/2026 : 66 000, 1re moitié FY 2027 atteinte le 4.9.2026).
- eCFR 22 CFR 42.33 et 22.1 (point 33), 8 CFR 245.24 (3 ans, 90 / 180 jours).
- irs.gov ITIN (28-Oct-2026), how-to-apply (27-Oct-2026), renew (17-Nov-2026).
- justice.gov/ust : table du revenu médian « cases filed on or after December 1, 2026 » (52 lignes, + 11 100 $ par
  personne au-delà de 4), lue deux fois (8 États recontrôlés, identiques) ; uscourts.gov (78 $ et 15 $, 1.12.2023) ;
  govinfo : 11 U.S.C. 707(b)(7) et (b)(2)(A)(i), 101(10A), 26 U.S.C. 6109(i)(3) (édition 2024).

## À relire avant mise en ligne (non lu, extrait, ou daté)
1. **Liban (TPS)** : désignation publiée jusqu'au 27.11.2026 (lendemain du relevé) → relire uscis.gov et mettre à jour.
2. **28 U.S.C. 1930** (245 $, 235 $, paiement échelonné, dispense < 150 % du seuil de pauvreté) : lu par la préparation
   via Cornell LII, pas sur uscode.house.gov (404 à la lecture).
3. **Jours fériés fédéraux** : calculés par règle (5 U.S.C. 6103 non relu) ; convention du délai d'asile = jour
   anniversaire de l'arrivée, reporté au jour ouvré suivant (lecture du texte de 8 CFR 208.4(a)(2)(ii)).
4. Table du revenu médian : valable pour les dossiers déposés depuis le 1.12.2026 seulement (la table du 1.4.2026,
   encore applicable jusqu'au 30.11.2026, n'est pas dans l'outil) ; DC 2 et 3 personnes identiques (168 520 $) et
   Vermont 3 et 4 personnes identiques dans la source : à confirmer à l'œil.
5. Phrases de définition non relues ce jour : nature du parole, du TPS, des chapitres 7 et 13, conditions de la visa U
   (8 CFR 214.14(b)), critères du I-912, IMMVI.
6. Loterie DV : pays et dates (Chrome) ; AEWR par État ; DACA après le 24.1.2025 ; NPRM asile du 23.2.2026.
7. I-129 H-2A / H-2B (frais de l'employeur) : non affichés (lecture en colonnes non fiable).
8. SERP : seulement « permiso de trabajo » vu ; refaire dans Chrome géolocalisé US (hl=es) : tps, loteria green card,
   bancarrota, asilo político. Cannibalisation possible avec greencardwaits.com /es/ sur « permiso de trabajo ».

## Ce qui reste
- Phase de test : `check:navigateur` (layout, premier écran, nombres, contraste, saisie), captures, 3 testeurs naïfs.
  Points à regarder en premier : en-tête à 1 024 px (4 rubriques, devrait tenir), outils à dates (3 champs par date,
  jusqu'à 6 champs sur l'accueil), double repli Clamp + Fond, charte §10.5 jamais vue à l'écran (CSS seul).
- Volume page par page (KP), SERP géolocalisée, achat du domaine en lot, GA4 / Clarity / GSC / Bing, llms.txt absent.
- Réserve de pages : testamento (si les 51 lois sont lues), TPS par pays, DACA.

## Défauts de factory rencontrés
1. `new-site.py` / `_template` : aucun échafaudage de contenu (routes.ts, nav.ts, ui.ts, guides, helpers, ContentPage,
   HomePage, MethodPage, pages de service, widget, embed, content.test.ts) : repris de modelosautonomo.com et réécrits.
   `src/pages/` ne contient que 404 et index ; `astro.config.mjs` importe `src/i18n/routes.js` qui n'existe pas.
2. `src/components/calc/MiniSim.tsx`, `valeurAffichee` (fin du fichier, test `localeDe(lang).startsWith('en')`) : en
   es-US un montant en dollars s'écrit « 450 $ » dans « Lo que hemos supuesto » au lieu de « $450 » ; contourné
   (champ sorti du repli). La règle devrait suivre la devise ou le pays, pas la langue.
3. `MiniSim` / `mini-types.ts` : pas de champ date ; une date = trois champs (jour, mois, année), lourd au téléphone.
4. `scripts/check-simulateurs.py` l. 74 : une liste d'années de 2 à 5 options est signalée comme « choix décisif »
   (contourné en élargissant la plage d'années).
5. `scripts/gen-service-pages.py` (présent dans le site) est l'ancien générateur à chemins en dur
   (`/Users/mottalib/Documents/simulateurs-2026`) : inutilisable, prête à confusion avec la Partie I du MASTERFACTORY.
6. Registre des icônes : `new-site.py` inscrit le sigle (« TC ») avant le dessin propre ; rien ne passe la ligne à
   « propre » après la copie dans `icones-propres/`.
7. Environnement : limite de 20 sous-agents atteinte (aucune lecture déléguée possible) ; `curl` vers les sources
   refusé par le classifieur ; WebFetch ne rend que des citations de 125 caractères et échoue sur travel.state.gov,
   dol.gov, uscode.house.gov, federalregister.gov (documents).
