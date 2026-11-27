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

---

# Relecture avant la phase de test (2026-11-26, soir)

Selon `BRIEF-RELECTURE.md`. Build 0 erreur (44 pages, check-snippets conforme) ; vitest **138 / 138** ; `check:statique`
**rc = 0** (journal `reports/tramitecalc-statique-2026-11-26-relecture.log`, check-sources : 35 sources, 0 morte).
Plan de test : `reports/PLAN-TEST.md`. Rien lancé dans un navigateur.

## Confirmé sur la source officielle (relu le 2026-11-26)
- **TPS** — uscis.gov/humanitarian/temporary-protected-status (« 10/20/2026 ») : El Salvador, Soudan, Ukraine sans date
  (« will be made at the appropriate time », « retain protection ») ; Liban « automatically extended for 6 months, from
  May 28, 2026, through Nov. 27, 2026 » ; terminaisons (Éthiopie 18.8.2026, Somalie 14.8, Soudan du Sud et Birmanie 7.8,
  Yémen 20.7, Syrie et Haïti 27.7.2026, Honduras et Nicaragua 8.9.2025, Népal 5.8.2025, Venezuela 3.10 et 7.11.2025) ;
  N.D. Cal. 31.12.2025, 9e circuit 9.2.2026 ; Cour suprême 25.6.2026 (« Mullin v. Doe ») ; définition du TPS.
- **Liban** — page pays USCIS (« 05/29/2026 », « TPS Designated Through: Nov. 27, 2026 », 89 FR 93641 et 91 FR 32069) ;
  Federal Register, API : document 2026-10704, 91 FR 32069, publié le 29.5.2026, prolongation automatique faute de
  décision 60 jours avant l'échéance ; recherche API « Lebanon + Temporary Protected Status » : aucun avis postérieur ;
  liste d'inspection publique vide (indisponible la nuit). **Aucune prolongation ni terminaison publiée au 26.11.2026.**
- **28 U.S.C. 1930** — govinfo.gov/link/uscode/28/1930 (édition 2024 ; uscode.house.gov : 404) : (a)(1)(A) 245 $,
  (a)(1)(B) 235 $, « may pay such fee in installments », (f)(1) « less than 150 percent of the income official poverty
  line » et « unable to pay that fee in installments ». La mention « lu via Cornell LII » est levée.
- **5 U.S.C. 6103(a)** — govinfo (édition 2025) : les 11 jours fériés correspondent à `feriadosFederales()`.
- **8 CFR 208.4(a)(2)(ii), 208.7(a)** (copies locales eCFR) : dernière arrivée, report au jour ouvré, date de réception,
  preuve d'envoi, 150 / 180 / 30 jours, retards du demandeur, demande de pièces.
- **8 CFR 274a.13(d), (e)** (copie locale) : 540 jours, coupure au 30.10.2025 ; FR 2026-20955 (91 FR 65306, règle
  finale, effet 14.10.2026) ; FR 2026-20187 (91 FR 62540, effet 16.10.2026) ; FR 2026-20185 (91 FR 62534, parole).
- **uscis.gov/i-589** (« 11/19/2026 ») : frais annuel pour le « principal alien only », avis, « within 30 days »,
  paiement en ligne (A-Number, Receipt Number), « USCIS cannot approve », pas de dispense, Ms. L. au 5.2.2026 (papier,
  mention en première page, « does not concur »). **uscis.gov/i-765** (« 11/24/2026 ») : « up to 180 days », « at least
  90 days » (recommandation). **i-821** (« 09/30/2026 »), **DACA** (« 01/24/2025 », 120 à 150 jours), **i-134a**
  (« 01/28/2025 », pause sans date de fin), **cap H-2B** (« 09/11/2026 » : 66 000, 33 000 + 33 000, 4.9.2026, report
  dans l'année seulement), **humanitarian_parole** (« 10/05/2026 » : « urgent humanitarian reasons or significant
  public benefit », cas par cas).
- **G-1055 édition 11/19/26** (copie locale) : I-765 par catégorie, I-821, I-131, I-918 / I-192 à 0 $, I-192 1 100 $,
  frais de parole « each time you seek parole at a port of entry », notes Ms. L., IMMVI.
- **22 CFR 42.33** et **22.1 point 33** (API eCFR au 20.11.2026), **8 CFR 245.24** (API eCFR), **8 CFR 214.14**,
  **214.2(h)(5)(viii)**, **20 CFR 655.122**, **655.20** (copies locales) : tout ce que les pages affirment.
- **IRS** : itin (28-Oct-2026), how-to-apply (27-Oct-2026 : 7 semaines, 9 à 11, 15 janvier au 30 avril), renew
  (17-Nov-2026). **uscourts.gov**, barème du 1.12.2023 : 78 $ (chapitres 7, 12, 13) et 15 $ (chapitre 7).
  **11 U.S.C. 707(b)(7), (b)(2)(A)(i)** et **101(10A)** (govinfo, édition 2024).

## Corrigé selon la source
1. **Liban** : page, accueil et outil datés (avis du 29.5.2026, relevé du 26.11.2026, « ne pas tenir pour en vigueur ni
   pour terminé après le 27.11 sans lire l'avis ») ; l'outil n'affiche plus « Vigente » une fois la date passée
   (`tpsFechaPasada`, testé) ; sources `frLb` et `tpsLb` ajoutées.
2. **Ms. L. et permis de travail** : l'exemption ne vise que le permis (c)(11) des parolees et les frais d'asile et de
   parole, pas le permis (c)(8) de l'asile (FAQ du permis de travail et repli de l'outil corrigés).
3. **ITIN** : expiration « le 31 décembre qui suit la troisième année fiscale sans usage » (et non « de la troisième
   année »), page, FAQ et outil.
4. **Visa U** : « substantial physical or mental abuse » ; sur la liste d'attente, USCIS « may authorize employment »
   (discrétionnaire), et non un droit au permis.
5. **Faillite** : le revenu du conjoint compte pour le premier filtre sauf séparation (707(b)(7)), les prestations du
   Social Security Act sont exclues (101(10A)) ; description du chapitre 7 (liquidation par un trustee).
6. **I-765** : USCIS « recommande » 90 jours (et non « demande »). **TPS** : motifs de désignation complets.

## Retiré
- Parole : « l'édition en vigueur du G-1055 ne permet plus de demander le permis dans l'I-131 d'un re-parole » : phrase
  introuvable dans la copie du G-1055 → retirée (reste : le permis se demande par un I-765 séparé, catégorie (c)(11)).

## Non relu : marqué à l'écran
- **Table du revenu médian** (justice.gov/ust, 52 lignes) : 403 à trois essais à la relecture. Chiffres gardés (lus
  deux fois à la construction), la page et l'outil demandent de confirmer le chiffre sur la table officielle (lien).
  DC 2 = 3 personnes et Vermont 3 = 4 personnes sont cohérents avec 707(b)(7) (« highest median… same number or fewer »).
  **À relire à l'œil par un humain** ; le supplément de 11 100 $ aussi.

## Défauts trouvés à la lecture du HTML et corrigés
- Aviso legal : « artículo 10 de la Ley 34/2002 (LSSI-CE) » et « la Administración » (droit espagnol) sur un site
  américain → remplacés. Méthode : chemin `src/data/params-2026.json` montré au lecteur → « archivo de datos ».
- Accueil : « la tarjeta de la derecha » (faux au téléphone) ; USCIS expliqué dans le chapeau (accueil, TPS, permis) ;
  H.R. 1 et « mediana » expliqués ; aide sous « Su categoría » (où lire le code) et sous le revenu (conjoint).
- Dates et nombres en dur remplacés par les paramètres (16 octobre 2026, 27 octobre 2026, « cuatro países », 60 jours).
- « 450 $ » en es-US : aucune occurrence dans le HTML produit (contournement en place) ; le défaut reste dans
  `valeurAffichee` (trame).

## Reste à relire par un humain
- Liban le 28.11.2026 (uscis.gov + Federal Register) ; table du revenu médian ; loterie DV (pays, dates : travel.state.gov
  403) ; AEWR par État ; frais I-129 ; convention « dernier jour = jour anniversaire » du délai d'asile (texte : « within
  1 year of the date of arrival ») ; SERP et cannibalisation « permiso de trabajo » avec greencardwaits.com /es/
  (aucun lien, check-portefeuille 0).

## Défauts de factory nouveaux
8. `scripts/gen-legal-pages.py` : la page légale `es` cite la LSSI-CE espagnole quel que soit le pays du site ; une
   relance du script écrasera la correction faite à la main dans `src/pages/es/aviso-legal.astro`.
9. `uscode.house.gov` (404), `ecfr.gov/current/…` (redirection « unblock ») et `justice.gov/ust/eo/…` (403) refusent
   WebFetch ; l'API `ecfr.gov/api/versioner/v1/full/<date>/title-N.xml?part=&section=`, `govinfo.gov/link/uscode/…` et
   `federalregister.gov/api/v1/documents/<n°>.json` passent : à écrire dans le brief de construction.

## Phase de test (tour 01, repris le 2026-11-27 après coupure) : NON VALIDÉ
- Reprise : rien à refaire. Correctif C porté et commité (c57022b, 33fb92a), arbre propre ; passage-02 du
  `check-puis-captures.sh` sorti à 0 le 27/11 à 00:35 sur 33fb92a, avec `captures.mjs` corrigé (a9fa674, 23:24) ;
  97 captures relues (écrans « -1 » et résultats des 3 cas conformes au PLAN-TEST). `decoupe.py` relancé (sans effet),
  3 testeurs neufs (opus), `version.txt` = 33fb92a.
- Notes (Clarté / Facilité / Utilité) : Rosa 8/8/8 ; Kevin 8/8/5 ; Don Ernesto 6/7/6. Moyennes 7,3 / 7,7 / 6,3.
  `check-test-naif.py` : 2 défauts (Utilité 5 de Kevin, moyenne Utilité 6,3). Aucune correction après le tour (consigne).
- Reproches principaux : (1) DACA : « Total… I-765 $470 » pris pour le prix complet, l'I-821D n'est pas signalé ;
  (2) faillite : « pasa el primer filtro » ne répond pas à « ¿puedo? », et 338 $ pris pour le coût total ;
  (3) texte d'exemple (María, Texas) laissé sous le résultat du lecteur, et « Total pagado hasta hoy » alors que rien
  n'est payé. Détail : `reports/test-naif-2026-11-26-tour01/synthese.md`.
- Défaut de factory vu : le texte de la page garde l'exemple figé sous le résultat calculé (trame, toutes les pages à
  outil) ; la phrase de mémoire locale (« Olvidarla ») arrive sous le résultat, après la saisie.

## Portage du correctif D (2026-11-27) et tour 02
- Fusion trois voies des 24 fichiers de trame (base banc-D 6bc88c2, trame `_trame` 386eb58) : 0 conflit ; 4 nouveaux
  (Exemple.astro, onglet-neuf.mjs, check-charte.py, check-reste-autre-site.py) ; `check:statique` complété (charte,
  reste-autre-site, relever-statique). Commits ea39928 (portage + contenu) et suivant (PLAN-TEST).
- Specs : `ensuite` sur les 12 outils (spec + réponse), `reponse` pour faillite, DV, TPS, renouvellement I-765.
  `dateExemple` NON posé : les dates d'exemple (personnage unique María, params.exemple) sont reprises telles quelles
  par les textes `<Exemple>` des pages ; une date mobile dans l'outil contredirait l'exemple écrit. Aucune ne donne une
  réponse principale déjà passée (asile : 12.1.2027).
- Reproches du tour 01 : DACA = I-765 + I-821D 85 $ (G-1055 éd. 11/19/26, « General filing $85 », copie locale) ;
  « Antes del 16 de octubre de 2026 era … (no cambió) » ; puce DACA ; aide C08 / C33. Faillite : réponse « Sí: por su
  ingreso puede pedir el capítulo 7 » (707(b)(7)), alerte : tarifas du tribunal seulement, sans asesoría de crédito
  (11 U.S.C. 109(h)(1), 180 jours, lu sur govinfo le 27/11), curso de finanzas (727(a)(11)), abogado — rien chiffré ;
  « no somos un tribunal » sur la page faillite. Asile : « Lo que paga al presentar el asilo » quand 0 année ; alerte
  du report en clair. Exemples chiffrés sortis des résumés vers `<Exemple>` (9 pages + accueil).
- Liban (TPS) relu le 27/11 : page pays USCIS (05/29/2026, « Designated Through: Nov. 27, 2026 »), page TPS
  (10/20/2026), API Federal Register (dernier avis 2026-10704 du 29.5.2026 ; 0 document USCIS « Lebanon » depuis le
  1.9.2026 ; liste d'inspection publique du jour : rien). `lbRevisado` = 2026-11-27 ; dès le 28.11 l'outil affiche
  « Fecha publicada ya pasada: verifique en USCIS ».
- gen-legal-pages.py (trame) : la LSSI-CE n'est plus écrite en es-US (vérifié sur une copie), MAIS le script récrit
  encore l'aviso legal corrigé à la main (l. 551 « compromiso de la Administración », l. 1272 chapeau) : ne pas le
  relancer sur ce site.
- Passage navigateur + captures : passage-03 en échec sur un geste (« choisir année 2026 » = valeur déjà affichée → écran
  inchangé → ANOMALIE ; `captures.mjs` l. 150-156 ne tolère la valeur déjà affichée que pour `taper`, pas `choisir`) ;
  passage-04 (geste retiré) : rc 0, check:navigateur vert, 0 erreur JS. Écrans relus : Rosa 21 juin 2027 + alerte du
  report + « Lo que paga al presentar el asilo $100 » + étape suivante, exemple María replié ; Kevin DACA $555 (470 + 85,
  « $470 (no cambió) »), boutons enfoncés ; Don Ernesto « Sí: por su ingreso puede pedir el capítulo 7 », alerte des
  frais non couverts, étape suivante, « Borrar mi elección ».
- Tour 02 : `reports/test-naif-2026-11-27-tour02`, version 7a69a78, 3 testeurs opus lancés.
- **Tour 02 VALIDÉ** : Rosa 8/8/7, Kevin 7/8/8, Don Ernesto 7/8/7 ; moyennes 7,3 / 8,0 / 7,3 (tour 01 : 7,3 / 7,7 / 6,3).
  `check-test-naif.py` : 0 défaut. Reproches restants : asile (coût suivant et 105 $/an pas annoncés), faillite (coût
  total et exonération non chiffrés : aucune source lue pour les cours / l'avocat ; chapitre 13 « moins cher »), DACA
  (« antes … $470 » comparé au total de 555 $). Arrêt : aucune correction après le tour.
- Défauts de factory : captures.mjs (choisir la valeur déjà affichée = anomalie), gen-legal-pages.py (récrit l'aviso
  legal corrigé à la main, « la Administración »), `tailleTitre` coupe « ca-pítulo » dans le gros titre du résultat.
