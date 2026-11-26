# Plan de pages et paramètres — Trámites migratorios y legales en español, États-Unis (site n° 20) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langues : `es` (principale, es-US) + `en` (en-US), mêmes pages, mêmes outils. Une page = une requête-cible
mesurée = **une question et un outil qu'aucune autre page ne porte** (règle §9.3). Chiffres : jamais dans le texte, toujours
`params-2026.json` / `params-2027.json` + moteur testé. Le site **chiffre et oriente** ; il ne donne aucun conseil juridique individuel
(mention sur chaque outil : « no somos abogados ; para su caso, un abogado o un representante acreditado por el DOJ (EOIR) »).

**Exercice fédéral.** Les frais H.R. 1 (Pub. L. 119-21) changent au 1er octobre de chaque exercice fédéral, applicables 15 jours après l'avis
au Federal Register (FY 2027 : en vigueur le **16 octobre 2026**). Le site affiche donc « FY 2026 » (jusqu'au 15.10.2026) et « FY 2027 »
(depuis le 16.10.2026) ; le FY 2028 se publiera vers le 1.10.2027 (campagne de mise à jour).

## Compte de pages

| Bloc | ES | EN | Total |
|---|---|---|---|
| Accueil + 12 pages de contenu | 13 | 13 | 26 |
| Service (método y fuentes, sobre nosotros, política editorial, contacto, aviso legal, privacidad, cookies, widget, preguntas) | 9 | 9 | 18 |
| Racine de redirection, `/embed/` (1 outil) | — | — | 2 |
| **Total** | | | **≈ 46 / 100** |

Réserve (≈ 50 pages) : **aucune page sans requête mesurée** (§2.0.2). Pistes à mesurer au KP : « renovación daca », « tps honduras / el salvador /
haiti », « perdón migratorio », « cambio de dirección uscis » — toutes < 1 k au lot14 sauf TPS par pays (non mesuré seul).

Personnage d'exemple unique (`params.exemple`, §9.3) : María, 34 ans, Houston (Texas), entrée aux États-Unis le 2026-01-12,
demande d'asile (I-589) reçue le 2026-03-02, deux enfants, dépôt en ligne quand c'est possible.

## Frontières (§6.5 : pas de doublon, pas de lien vers le portefeuille)

- **greencardwaits.com** (en ligne, `/es/`) tient : costo de la residencia americana, costo de la ciudadanía / N-400, tarifa del I-485,
  residencia por matrimonio, calculadora de tarifas USCIS (familia), tiempos de proceso I-765 / I-90 / I-130 / N-400, Visa Bulletin, CSPA.
  → **retirés ici** : residencia permanente, ciudadanía americana, ajuste de estatus, formulario I-485, renovar residencia (I-90), formularios I-130.
  Le site n° 20 ne traite **aucun** dossier fondé sur une pétition familiale ou d'emploi, ni la naturalisation.
- **poabystate.com** tient le power of attorney (carta poder) et le living will (testamento vital) → « carta poder » retirée ;
  la page « testamento » ne traite que le testament de dernières volontés (last will), jamais le living will ni la procuration.
- **restrainingorderbystate.com** tient les ordonnances de protection par État → la page « visa U » ne traite ni l'obtention ni la durée d'une
  orden de protección ; elle chiffre seulement la visa U (plafond, délais, frais).
- **statepermittest.com** (`/es/`, permis de conduire), **us-family-law** (divorcio) : rien ici.

## Les pages (ES ; EN = même slug traduit sous `/en/`)

| # | Slug ES | Requête-cible (tranche, enchère) | La question de la page | L'outil (unique) | Sources |
|---|---|---|---|---|---|
| 0 | `/` | — (hub) | ¿Qué plazos corren hoy en mi caso? | Situation (asile pendant, TPS, parole, DACA, visa U, H-2) + dates clés → liste des échéances datées (1 an asile, 150 j EAD, fin TPS, fin EAD) avec lien vers la page | 8 CFR 208.4, 208.7, 274a.13 ; page TPS USCIS |
| 1 | `permiso-de-trabajo` | permiso de trabajo / uscis permiso de trabajo (10-100 k, 5,43 €) | ¿Cuánto pago por mi permiso de trabajo según mi categoría? | Catégorie (c)(8) asile, (a)(12)/(c)(19) TPS, (c)(11) parole, (c)(33) DACA, (a)(19)/(c)(14) visa U, général) × initial/renouvellement × papier/en ligne × date de dépôt (avant/après 16.10.2026) → frais USCIS + frais H.R. 1 = total, et exemptions | G-1055 (11/19/26) Annexe C ; FR 2026-20187 |
| 2 | `formulario-i-765` | formulario i 765 uscis (1-10 k, 1,91 €) | ¿Desde cuándo puedo pedirlo y sigue valiendo mi permiso mientras renuevo? | Date de réception de l'I-589 → 1er jour de dépôt (150 j) et 1er jour de délivrance (180 j) ; date de fin d'EAD + date de dépôt du renouvellement → prolongation automatique oui/non (dépôt avant/après 30.10.2025 ; exception TPS par avis FR) | 8 CFR 208.7(a)(1) ; 8 CFR 274a.13(d), (e) ; FR 2026-20955 |
| 3 | `loteria-green-card` | loteria green card / dv green card / dv visas (10-100 k, 4,03 €) | ¿Puedo participar en la lotería de visas y qué necesito? | Pays de naissance (et du conjoint, chargeability) + études/expérience + passeport valide → éligible oui/non + pièces exigées ; état de la session (dates officielles ou « no abierta ») | 22 CFR 42.33 (passeport : FR 2026-04737) ; travel.state.gov (**non lu**) |
| 4 | `tps` | tps / status tps / tps para venezolanos (10-100 k, 1,82-10,30 €) | ¿Sigue vigente el TPS de mi país y hasta cuándo? | Pays → statut (désigné / terminé / en litige), date de fin, sort de l'EAD, frais d'inscription initiale ou de réinscription | uscis.gov/tps (10/20/2026) ; G-1055 ; FR 2026-20187 |
| 5 | `asilo-politico` | asilo político / asilo humanitario (1-10 k, 5,27-5,53 €) | ¿Hasta cuándo puedo pedir asilo y cuánto cuesta? | Date de dernière arrivée → dernier jour du délai d'un an (report samedi/dimanche/férié) ; frais à l'I-589 + frais annuel ; exemption Ms. L. | 8 CFR 208.4(a)(2) ; G-1055 ; FR 2026-20187 |
| 6 | `parole-humanitario` | parole humanitario / humanitaria (1-10 k, 8,47 €) | ¿Cuánto cuesta en total un parole humanitario? | Demande depuis l'étranger / sur place, papier / en ligne, + permis de travail → I-131 + frais de parole H.R. 1 (payé à l'entrée) + EAD (c)(11) initial = total | G-1055 p. 42-45, Annexe C ; FR 2026-20185, 2026-20187 |
| 7 | `visa-u` | visa u / visa u que es (1-10 k, 4,66-5,15 €) | ¿Cuánto cuesta y cuánto dura la visa U? | Date de dépôt I-918 → durée maximale (4 ans), frais (0 $ par formulaire), plafond annuel et liste d'attente ; durée affichée = règle, jamais une prévision | 8 CFR 214.14 ; G-1055 (I-918, I-192, I-765) |
| 8 | `itin` | como sacar el itin number (1-10 k, 1,56 €) | ¿Cuándo me llega el ITIN? | Date d'envoi du W-7 → fenêtre de réponse (7 semaines ; 9-11 en saison fiscale 15.1-30.4 ou depuis l'étranger) | irs.gov/itin (28-Oct-2026) |
| 9 | `visa-h-2a` | visa h 2a (1-10 k, 4,27 €) | ¿Qué me debe pagar el patrón con visa H-2A? | Durée du contrat, heures offertes, coût du voyage → garantie des 3/4 (heures dues), remboursement du transport à mi-contrat ; AEWR par État (si lu) | 20 CFR 655.122(h), (i) ; AEWR flag.dol.gov (**non lu**) |
| 10 | `visa-h-2b` | visa h 2b (1-10 k, 7,83 €) | ¿Cuánto tiempo puedo quedarme con H-2B y cuándo puedo volver? | Périodes passées en H-2A/H-2B → cumul vs 3 ans, date à partir de laquelle 60 jours hors des États-Unis sont exigés ; semestre du plafond (oct-mars / avr-sept) | 8 CFR 214.2(h)(5)(viii)(C) et (h)(13) ; uscis.gov cap H-2B (09/11/2026) |
| 11 | `testamento` | testamento (1-10 k, 2,91 €) | ¿Qué necesita mi testamento para valer en mi estado? | État → nombre de témoins, testament olographe admis oui/non, affidavit auto-probant, âge minimum | 51 lois d'État (**non lues**) ; UPC § 2-502 (**non lu**) |
| 12 | `bancarrota` | bancarrota (1-10 k, 19,76 €) | ¿Capítulo 7 o 13, y cuánto cuesta presentarlo? | État + taille du foyer + revenu des 6 derniers mois → sous/au-dessus du revenu médian (means test, 1re étape) + frais de dépôt ch. 7 / ch. 13 + dispense possible | 28 U.S.C. 1930 ; uscourts.gov ; justice.gov/ust (table du 1.12.2026 **non lue**) |

## Paramètres sourcés (lus sur la source le 2026-11-26 sauf mention)

Copies locales : `sources/` (G-1055 PDF + texte, avis FR, extraits eCFR au 2026-11-24).

| Paramètre | Valeur | Source (URL) | État |
|---|---|---|---|
| Barème USCIS en vigueur | Form G-1055, **édition 11/19/26** (59 p.) | https://www.uscis.gov/g-1055 ; PDF https://www.uscis.gov/sites/default/files/document/forms/g-1055.pdf | lu |
| I-765 général (initial, remplacement, renouvellement) | papier **520 $**, en ligne **470 $** | G-1055 Annexe C p. 51 | lu |
| I-765 avec I-485 pendant déposé depuis le 1.4.2024 | **260 $** (papier = en ligne) ; I-485 déposé 30.7.2007-31.3.2024 avec frais : **0 $** | G-1055 p. 51 | lu (frontière greencardwaits : chiffre affiché seulement comme exclusion) |
| I-765 (c)(33) DACA | papier 520 $, en ligne 470 $ | G-1055 p. 51 | lu |
| I-765 initial (a)(12) TPS, (c)(19), (c)(11) parole, (c)(8) ABC | 520 $ / 470 $ **+ frais H.R. 1 570 $** | G-1055 p. 51 | lu |
| I-765 initial (c)(8) asile (hors ABC), (a)(4) | **0 $ + 570 $** (H.R. 1) | G-1055 p. 52 | lu |
| I-765 renouvellement TPS / (c)(11) parole / (c)(19) | 520 $ / 470 $ **+ 280 $** | G-1055 p. 52 ; FR 2026-20187 | lu |
| I-765 renouvellement (c)(8) asile | 520 $ / 470 $ **+ 275 $** (non indexé : 8 U.S.C. 1810) | G-1055 p. 52 ; FR 2026-20187 note 3 | lu |
| Frais H.R. 1 FY 2026 → FY 2027 | EAD initial asile/parole/TPS **560 → 570 $** ; renouv. parole/TPS 280 → 280 ; renouv. asile 275 ; I-589 initial 100 → 100 ; **frais annuel d'asile 102 → 105 $** ; I-821 TPS **510 → 520 $** ; parole **1 020 → 1 050 $** ; I-94 24 $ ; SIJ 250 $ | https://www.federalregister.gov/d/2026-20187 (publié 2026-10-01, 91 FR 62540), CPI-U +3,36 % | lu |
| Date d'effet FY 2027 | 15 jours après publication = **16.10.2026** ; FY 2026 en vigueur depuis le **1.1.2026** (90 FR 52693, 21.11.2025) | FR 2026-20187 ; https://www.govinfo.gov/content/pkg/FR-2025-11-21/html/2025-20622.htm | lu (date 16.10 confirmée aussi par uscis.gov/i-821, 09/30/2026) |
| Exemption Ms. L. | depuis le **5.2.2026**, frais H.R. 1 d'asile, de parole et EAD (c)(11) non perçus pour les membres de la classe Ms. L. v. ICE et leurs QAFM | G-1055 p. 1, 18, 53 | lu |
| Arrondi H.R. 1 | au multiple de 10 $ inférieur ; frais annuel d'asile au dollar inférieur | FR 2026-20187 § II ; 8 U.S.C. 1802(c), 1808(b)(2)(B) | lu (U.S.C. non lu directement) |
| Frais H.R. 1 non dispensables | pas d'I-912 sur les frais H.R. 1 ; dispense possible du seul frais USCIS | G-1055 p. 1 | lu |
| I-589 | 0 $ + **100 $** au dépôt (demandeur principal) + frais annuel **105 $** (« Online: $105 », à l'avis de USCIS) | G-1055 p. 18 | lu ; montant papier du frais annuel non affiché dans le PDF → à confirmer |
| Délai d'un an (asile) | 1 an depuis la dernière arrivée (ou 1.4.1997) ; samedi/dimanche/férié → jour ouvré suivant ; envoi postal = date de dépôt | eCFR 8 CFR 208.4(a)(2) (au 2026-11-24) | lu |
| EAD asile : délais | dépôt de l'I-765 **≥ 150 jours** après réception d'un I-589 complet ; USCIS décide en **30 jours** ; aucune délivrance avant **180 jours** ; retards du demandeur non comptés | eCFR 8 CFR 208.7(a)(1)-(2) (au 2026-11-24) | lu |
| Projet 365 jours (asile) | NPRM du 23.2.2026 (EAD à 365 jours, décision en 180 jours) : **non en vigueur** au 2026-11-24 (eCFR inchangé) | https://www.federalregister.gov/documents/2026/02/23/2026-03595/employment-authorization-reform-for-asylum-applicants | extrait (NPRM non lu) |
| Prolongation automatique EAD | renouvellement déposé **avant le 30.10.2025** : jusqu'à 540 jours ; **depuis le 30.10.2025 : aucune** (sauf loi, ou avis FR pour le TPS) | eCFR 8 CFR 274a.13(d), (e) ; IFR 90 FR 48799 (30.10.2025) ; règle finale https://www.federalregister.gov/d/2026-20955 (publiée 2026-10-14, effet le jour même) | lu |
| Délai conseillé de renouvellement EAD | « jusqu'à 180 jours avant l'expiration » | page I-765 USCIS | **non lu** |
| I-821 TPS | inscription initiale **520 $ « plus additional fee »** ; réinscription **0 $ « plus additional fee »** ; biométrie **30 $** | G-1055 p. 24-25 | lu ; nature de l'« additional fee » ambiguë dans le PDF (biométrie ?) → à confirmer sur uscis.gov/i-821 instructions |
| TPS : pays désignés | El Salvador, Liban (prolongé auto. 28.5.2026-27.11.2026), Soudan, Ukraine | https://www.uscis.gov/humanitarian/temporary-protected-status (Last Reviewed 10/20/2026) | lu (résumé de la page) ; **Liban : date du 27.11.2026 = lendemain de ce relevé, à relire** |
| TPS : terminés | Venezuela (2023 : 3.10.2025 ; 2021 : 7.11.2025), Honduras et Nicaragua (8.9.2025), Népal (5.8.2025), Yémen (20.7.2026), Syrie et Haïti (27.7.2026), Somalie (14.8.2026), Soudan du Sud et Birmanie (7.8.2026), Éthiopie (18.8.2026) ; anciens : Afghanistan, Cameroun, Guinée, Liberia, Sierra Leone | idem | lu (résumé) ; Honduras/Népal/Nicaragua en litige (vacatur 31.12.2025, suspendu par le 9e circuit le 9.2.2026) |
| DACA | I-821D **85 $** + I-765 (c)(33) 520/470 $ ; initiales acceptées mais **non traitées**, renouvellements traités ; dépôt conseillé 120-150 jours avant l'échéance | G-1055 p. 25 ; https://www.uscis.gov/DACA | lu ; **page DACA datée du 24.1.2025** : vérifier les décisions postérieures (5e circuit / S.D. Tex.) |
| Parole : I-131 | parole initiale depuis l'étranger hors programme : papier **630 $**, en ligne **580 $** ; parole sur place / re-parole : 630 $ (580 $ en ligne pour certains programmes) ; IMMVI service member 0 $ | G-1055 p. 42-45 | lu |
| Parole : frais H.R. 1 | **1 050 $** (FY 2027) à chaque entrée en parole, perçu par CBP au point d'entrée sauf exception | FR 2026-20185 (CBP) et 2026-20187 ; G-1055 p. 42-44 | lu |
| Re-parole : EAD | option EAD de l'I-131 supprimée (édition 11/19/26) : I-765 à part après approbation | page https://www.uscis.gov/g-1055 | lu |
| I-134 / I-134A | I-134 : 0 $ | G-1055 p. 9 | lu ; **I-134A non trouvé** dans l'extraction → à confirmer |
| Visa U : plafond | **10 000** U-1 par exercice ; liste d'attente par date de dépôt, deferred action ou parole pendant l'attente | eCFR 8 CFR 214.14(d) | lu |
| Visa U : durée | 4 ans au plus au total (prolongation via I-539) | eCFR 8 CFR 214.14(g) | lu |
| Visa U : frais | I-918, suppl. A et B **0 $** ; I-192 pour U **0 $** (général 1 100 $) ; EAD initial (a)(19), (a)(20), (c)(14) U **0 $** | G-1055 p. 11, 31, 54 | lu |
| Visa U → résidence (245(m)) | 3 ans de présence | 8 CFR 245.24 | **non lu** |
| ITIN | Form W-7 ; réponse en **7 semaines**, **9-11 semaines** en saison fiscale (15.1-30.4) ou depuis l'étranger ; par courrier ou en personne | https://www.irs.gov/individuals/individual-taxpayer-identification-number (28-Oct-2026) | lu |
| ITIN : expiration | non utilisé sur une déclaration 3 années de suite → expire le 31.12 de la 3e année | 26 U.S.C. 6109(i)(3) | **non lu** |
| ITIN : gratuité | la page n'indique pas de frais | idem | lu (absence de mention ; instructions W-7 non lues) |
| H-2A / H-2B : durée | après **3 ans** cumulés en H-2A ou H-2B : **60 jours** ininterrompus hors des États-Unis avant un nouveau statut | eCFR 8 CFR 214.2(h)(5)(viii)(C) | lu (H-2A) ; (h)(13)(iv) pour H-2B **non lu** (même règle attendue) |
| H-2A : transport | remboursé au travailleur s'il accomplit **50 %** du contrat | eCFR 20 CFR 655.122(h)(1) | lu |
| H-2A : garantie | heures offertes ≥ **3/4** des jours de travail de la période | eCFR 20 CFR 655.122(i) | lu |
| H-2B : transport | même règle des 50 % ; frais de visa à la charge de l'employeur | eCFR 20 CFR 655.20(j) | lu (transport) ; frais de visa : extrait |
| H-2A : AEWR | méthode IFR 90 FR 47914 (2.10.2025), 2 niveaux OEWS ; mise à jour du 3.8.2026 (17.8.2026 pour les États du litige Kansas) ; moyenne 15,96 $/h ; litige en cours (remplacement exigé avant le 30.12.2026 selon CRS) | https://www.govinfo.gov/content/pkg/FR-2026-08-03/html/2026-15673.htm | lu (avis) ; **tableau par État non lu** (flag.dol.gov 403) |
| H-2B : plafond | **66 000** par exercice : 33 000 (début 1.10-31.3) + 33 000 (1.4-30.9) ; 1re moitié FY 2027 atteinte le **4.9.2026** | https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-2b-non-agricultural-workers/cap-count-for-h-2b-nonimmigrants (09/11/2026) | lu |
| H-2A / H-2B : I-129 (employeur) | H-2A nommés papier 1 090 $ / en ligne 1 040 $ ; H-2B nommés 1 080 $ / 1 030 $ (+ frais asile et tarifs réduits petits employeurs) | G-1055 p. 36-37 | extrait (lecture du PDF en colonnes, à relire) |
| DV : passeport | passeport valide + scan obligatoires à l'inscription (exemptions limitées) | https://federalregister.gov/d/2026-04737 (règle finale, publiée 11.3.2026, effet 30 jours après) | lu |
| DV : sessions | DV-2027 : inscription jamais ouverte (avis du 5.11.2025) ; DV-2028 : dates non annoncées au 13.10.2026 | travel.state.gov (bloqué par Cloudflare) | **non lu** (seulement résumés tiers) |
| DV : frais d'inscription 1 $, pays exclus | — | travel.state.gov | **non lu** |
| Faillite : frais | ch. 7 : 245 $ (28 U.S.C. 1930(a)(1)(A)) + 78 $ admin + 15 $ trustee = **338 $** ; ch. 13 : 235 $ + 78 $ = **313 $** ; barème du 1.12.2023 | https://www.law.cornell.edu/uscode/text/28/1930 ; https://www.uscourts.gov/court-programs/fees/bankruptcy-court-miscellaneous-fee-schedule | lu (U.S.C. via Cornell LII) |
| Faillite : dispense ch. 7 | revenu < 150 % du seuil de pauvreté et incapacité de payer en plusieurs fois | 28 U.S.C. 1930(f)(1) | lu |
| Faillite : revenu médian | nouvelle table pour les dossiers déposés **depuis le 1.12.2026** (mise à jour du 17.11.2026) ; précédente depuis le 1.4.2026 | https://www.justice.gov/ust/means-testing | lu (dates) ; **valeurs par État non lues** |
| Testament par État | témoins, olographe, auto-probant, âge | 51 codes d'État | **non lu** |

## Ce qui n'est PAS encore lu sur la source (à faire avant d'écrire la page concernée)

- **DV** (page 3) : travel.state.gov bloqué (Cloudflare) ; lire les instructions DV en vigueur, la liste des pays exclus et l'état des sessions
  dans Chrome (onglet à soi) ou par l'avis FR annuel. Sans cela, la page ne peut afficher que la règle du passeport.
- **TPS** (page 4) : lire chaque page pays sur uscis.gov (dates de fin, validité des EAD, avis FR de chaque désignation) ; Liban à relire après le 27.11.2026.
- **DACA** : décisions postérieures au 24.1.2025.
- **I-821** : nature exacte de l'« additional fee » ; **I-134A** ; frais annuel d'asile en papier.
- **H-2A AEWR par État** (flag.dol.gov, 403) et issue du litige avant le 30.12.2026 ; 8 CFR 214.2(h)(13)(iv) pour H-2B.
- **ITIN** : 26 U.S.C. 6109(i)(3) et instructions W-7 (gratuité, agents certifiés).
- **Bancarrota** : table du revenu médian par État et taille de foyer (justice.gov/ust, 1.12.2026).
- **Testamento** : 51 lois d'État (gros travail : prévoir une table `states.json` sourcée État par État, comme poabystate.com).
- **I-765** : délai conseillé de renouvellement (page USCIS).
- SERP : refaire « tps », « loteria green card », « bancarrota », « testamento », « asilo político » dans Chrome géolocalisé US (hl=es).

## Garde-fous YMYL (rédaction)

- Chaque outil affiche la date de lecture du barème (G-1055 11/19/26, FY 2027) et un lien vers la source officielle.
- Pas de prédiction de délai de traitement (frontière greencardwaits et risque YMYL) ; seulement les délais fixés par règlement.
- Pas de « vous avez droit à… » : formule « según la regla publicada, su caso parece… ; confírmelo con un abogado o un representante acreditado ».
- Aucune page sur l'avenir d'un statut en litige sans date de décision citée.
