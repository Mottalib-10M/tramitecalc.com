# SERP — Trámites migratorios y legales en español (États-Unis) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation : relevé par recherche web (moteur de l'outil, **non géolocalisé aux États-Unis, sans hl=es**),
3 requêtes de l'agent d'étude le 2026-11-25 (« permiso de trabajo costo 2026 I-765 », « cuánto cuesta el ajuste de estatus I-485 2026 »,
RAPPORT/IDEES fiche 2) + 1 requête le 2026-11-26 (« permiso de trabajo costo 2026 I-765 categoría asilo TPS parole »).
Les 3 autres requêtes prévues (tarifa anual de asilo, TPS por país, bancarrota capítulo 7 o 13 costo) **n'ont pas pu être lancées** :
quota de recherche web de la session épuisé. Pas de capture : **à refaire dans Chrome, géolocalisé aux États-Unis (hl=es), avant la mise en ligne** (§2.1),
en priorité sur « tps », « loteria green card », « bancarrota », « testamento » (non vus).

**Volume (§2.0).** ≈ 123 000 recherches par mois (123 329, `check-volumes.py`, bornes basses 39 000), 12 requêtes-cibles,
KP objetech 2026-11-25 (zone États-Unis, Spanish), liste fermée `us-es-tramites-volumes-2026-11-25.csv`.
3 têtes à 10 k – 100 k (permiso de trabajo, lotería green card, TPS), 9 pages à 1 k – 10 k.
Enchère haute : 19,76 € (bancarrota), 10,30 € (status tps), 8,47 € (parole), 7,83 € (H-2B), 5,43 € (permiso de trabajo) ; médiane ≈ 4,71 €.
Revenu estimé : 123 329 × 5 % × RPM 24,0 € ≈ **148 € / mois** (contre 175 € à l'étude, avant retrait des doublons).

**Marge faible.** Les retraits de doublons (voir plus bas) ramènent le total de 142 k à 123 k : un seul « 10 k – 100 k » qui serait en réalité bas
(TPS, lié à l'actualité) ferait passer sous 100 k. Mesure page par page (§2.0.2) indispensable avant construction.

## Top 10 consolidé (requêtes vues)

| # | Site | Classe | Ce qu'on y voit |
|---|---|---|---|
| 1 | uscis.gov/es, federalregister.gov, govinfo.gov | BLOQUÉ | Officiels : barème G-1055 (59 p. PDF), avis du Federal Register ; pas de calcul par cas, langue juridique. |
| 2 | telemundo51.com, unotv.com, lanacion.com.ar, laprensani.com | BLOQUÉ médias | Listes de tarifs en texte, datées à l'article (laprensani 2026-10-01). |
| 3 | boundless.com/es-mx, immigrationdirect.com, tryalma.com, lighthousehq.com | DÉFENDU | Vendeurs de dossiers : chiffres en texte ; lighthousehq donne encore l'EAD TPS initial à 550 $ (montant FY 2025). |
| 4 | visaverge.com/es | CLONE | Guides de frais et EAD (codes, renouvellement), marqués « AI-summarized » ; pas de calcul par catégorie. |
| 5 | ilabacalaw.com, lehighvalleyimmigrationlawyers.com | DÉFENDU, leads | Cabinets : consultation. |
| 6 | directoriocubano.info, libero.pe, livinginguatemala.com, documentedny.com | PRENABLE | Articles : directoriocubano (2025-11-20) donne 560 $ sans la hausse à 570 $ du 2026-10-16. |
| 7 | asaptogether.org, welcome.rescue.org, cliniclegal.org, usahello.org | DÉFENDU (ONG) | Fiches PDF en anglais, figées à leur date (rescue.org : août 2025). |
| 8 | bal.com, immpolicytracking.org | DÉFENDU | Veille juridique en anglais. |

**Décompte.**
- CLONE : 1 (visaverge.com/es). Aucun site vu ne calcule le total d'un permis de travail par catégorie (frais USCIS + frais H.R. 1, papier ou en ligne,
  initial ou renouvellement), la date limite de l'asile (1 an) et de l'EAD (150 / 180 jours), ni l'état TPS par pays au jour près.
- Des indépendants à chiffres périmés (directoriocubano, lighthousehq) et la presse sont classés : le SERP **n'est pas imprenable**.

**Décision (§2.1) : GO sous réserve.** Volume > 100 000 de peu, ≤ 3 CLONE, plusieurs PRENABLE ; SERP de 4 têtes sur 12 non vu.

**Réserves dites franchement.**
- **Doublon portefeuille trouvé (non signalé par l'étude)** : greencardwaits.com est en ligne avec une version `/es/` qui vise déjà
  « costo de la residencia americana », « costo de la ciudadanía americana (N-400) », « tarifa del I-485 », « calculadora de tarifas USCIS »,
  « I-765 permiso de trabajo : tiempo de proceso », « I-90 renovación ». Ces 6 requêtes sont retirées ici. La page « permiso de trabajo »
  reste, avec une autre question (coût par catégorie asilo / TPS / parole / DACA, que greencardwaits ne traite pas) : à surveiller (cannibalisation).
- YMYL immigration : matière qui change chaque mois (TPS, parole, DV, EAD) ; chaque chiffre doit porter sa date de lecture et sa source.
- AI Overview probable sur « tps » et « permiso de trabajo ».
