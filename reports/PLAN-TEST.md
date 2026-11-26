# Plan de test : tramitecalc.com (site n° 20)

Relu le 2026-11-26. Rien de ce plan n'a été lancé (Playwright, captures et `check:navigateur` interdits pendant la relecture).

## Réglages

- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/tramitecalc.com`
- Port : **6520** (`npm run build && npm run preview`, soit `http://127.0.0.1:6520`)
- `--langue=es-US` (valeur de `LOCALE_TAG` dans `src/data/site-config.ts`) ; second passage possible en `--langue=en-US` (pages sous `/en/`)
- `--site=tramitecalc.com`
- Deux langues : `/es/` (langue du site, celle des trois testeurs) et `/en/`. Les trois personas lisent l'espagnol.

## Gestes de capture

- Les id des champs : `inicio-plazos-<champ>` sur l'accueil, `outil-<outil>-<champ>` sur les pages (`outil` = `asilo`, `eadcosto`, `eadfechas`, `tps`, `parole`, `visau`, `dv`, `itin`, `h2a`, `h2b`, `bancarrota`).
- Champ chiffré : `taper=#<id>=<valeur>`.
- Liste (plus de 5 options : pays, État, catégorie du permis, mois, année) : `choisir=#<id>=<valeur>`. Valeur = rang de l'option (pays : ordre de `tps.paises` ; État : ordre de `bancarrota.mediana`, Floride = 10, Texas = 44 ; mois = 1 à 12 ; année = l'année).
- Choix à 5 options au plus : des boutons, aucun réglé d'avance (`[data-boutons] button`). Tant qu'un choix manque, l'outil affiche « Elija para ver el resultado. ». Geste : `cliquer=[data-boutons] button:has-text("Renovación")` (le texte du bouton), ou `cliquer=[data-boutons] button:nth-of-type(N)` quand la page n'a qu'un groupe.
- Une date = trois champs : jour (`…D`, chiffre), mois (`…M`, liste), année (`…A`, liste).
- Replis : la capture « -replis » les ouvre ; `ouvrir=<css>` pour un repli précis (« Detalles », « Fuentes », « Leer la explicación completa »).
- Pages à choix décisif (pas de résultat avant le choix) : `permiso-de-trabajo`, `formulario-i-765`, `tps`, `parole-humanitario`, `loteria-green-card`, `itin` (d'où on l'envoie), `bancarrota` (État).

## Commande

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/tramitecalc.com 6520 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/tramitecalc.com/reports/test-naif-AAAA-MM-JJ \
  --langue=es-US --site=tramitecalc.com \
  /es/ /es/permiso-de-trabajo/ /es/asilo-politico/ /es/tps/ /es/formulario-i-765/ /es/itin/ /es/bancarrota/ \
  --neuf '/es/asilo-politico/|taper=#outil-asilo-llD=20|choisir=#outil-asilo-llM=6|choisir=#outil-asilo-llA=2026' \
  --neuf '/es/permiso-de-trabajo/|choisir=#outil-eadcosto-cat=4|cliquer=[data-boutons] button:has-text("Renovación")|cliquer=[data-boutons] button:has-text("En línea")' \
  --neuf '/es/bancarrota/|choisir=#outil-bancarrota-st=10|taper=#outil-bancarrota-hogar=2|taper=#outil-bancarrota-ing=2900'
```

Avant de lancer les testeurs : relire soi-même les captures des trois cas (une image « Elija para ver el resultado » à la place du résultat = geste manqué).

## Un cas par persona

Chaque résultat attendu est calculé à la main sur `src/data/params-2026.json` : à comparer à la capture.

### 1. Cœur de cible, 45 ans : le délai d'asile

Rosa, 45 ans, salvadorienne, employée de ménage à Los Angeles, à l'aise avec son téléphone, ne connaît pas les règles. Arrivée le 20 juin 2026, n'a pas encore déposé. Sa question : « ¿hasta qué día puedo pedir asilo y cuánto me va a costar? »

- Page : `/es/asilo-politico/`
- Tapé : jour 20, mois Junio, année 2026 ; « Años completos que su asilo lleva pendiente » laissé à 0.
- Attendu : « Último día para presentar el asilo » = **21 de junio de 2027**, avec l'alerte « El aniversario (20 de junio de 2027) no es día hábil: el plazo pasa al siguiente día hábil » (le 20 juin 2027 est un dimanche).
  - Tarifa al presentar el formulario I-589 : **$100**
  - Tarifa anual de asilo ($105 por año pendiente) : **$0**
  - Total pagado hasta hoy : **$100**
- Sous le résultat : le lien « Ver cuándo puede pedir el permiso de trabajo → ».

### 2. Pressé, 24 ans : renouveler son permis DACA

Kevin, 24 ans, arrivé enfant du Mexique, livreur à Houston, bénéficiaire de DACA. Sa question : « ¿cuánto pago por renovar mi permiso de trabajo? » Il ferme s'il ne voit pas un chiffre en quelques secondes.

- Page : `/es/permiso-de-trabajo/`
- Choisi : « Su categoría » = `DACA, código (c)(33)` (4e option) ; cliqué : `Renovación`, puis `En línea`.
- Attendu : « Total a pagar con el formulario I-765 » = **$470**.
  - Tarifa de USCIS : **$470**
  - Tarifa adicional de la ley H.R. 1 : **$0**
  - Hasta el 15 de octubre de 2026 era : **$470**
  - Pas d'alerte H.R. 1 (elle ne s'affiche que pour asile, TPS et parole).
- Sous le résultat : le lien « Ver desde cuándo puede pedirlo → ».
- À dire au testeur : la page ne chiffre pas le formulaire I-821D de DACA (hors du périmètre de l'outil) ; seul le I-765 est compté.

### 3. Senior méfiant, 61 ans : la faillite, premier filtre

Don Ernesto, 61 ans, Cubain installé à Hialeah (Floride), téléphone pour WhatsApp et la météo, lit lentement l'espagnol, se méfie des sites qui demandent des données, ne comprend pas les sigles. Vit avec sa femme ; à eux deux, 2 900 $ par mois ; des dettes de cartes. Sa question : « ¿puedo declararme en bancarrota y cuánto cuesta? »

- Page : `/es/bancarrota/`
- Choisi : « Estado donde vive » = `Florida` (10e option) ; tapé : « Personas en su hogar » = 2 ; « Ingreso mensual promedio… » = 2900.
- Attendu : « Su ingreso frente a la mediana de su estado » = **Por debajo: el capítulo 7 pasa el primer filtro**.
  - Su ingreso anualizado : **$34,800**
  - Mediana de Florida para su hogar : **$87,396**
  - Tarifa para presentar el capítulo 7 : **$338**
  - Tarifa para presentar el capítulo 13 : **$313**
- Sous le résultat : le lien « Ver todos los trámites → ». Le navigateur retient l'État choisi (mention et bouton pour l'oublier) : à montrer au senior, qui se méfie.
- Réserve à connaître : la table du revenu médian affichée vaut pour les dossiers déposés à partir du 1er décembre 2026 ; elle n'a pas pu être relue une troisième fois (justice.gov renvoie 403), la page demande de confirmer le chiffre sur la table officielle.

## Points à regarder en premier sur les captures

- En-tête à 1 024 px (4 rubriques) ; outils à dates (3 champs par date, 6 sur l'accueil) ; double repli « Leer el resto » + « Leer la explicación completa ».
- Page TPS après le 27 novembre 2026 : l'outil doit afficher pour le Liban « Fecha publicada ya pasada: verifique en USCIS » (et non « Vigente ») ; relire uscis.gov et mettre à jour `tps.paises` avant le test.
- Sigles : USCIS, TPS, ITIN, H.R. 1, I-765 sont expliqués dans le chapeau ou le résumé ; le senior dira si cela suffit.
