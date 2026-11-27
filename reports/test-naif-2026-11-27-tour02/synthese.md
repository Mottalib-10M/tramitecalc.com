# Synthèse du tour 02 (2026-11-27), tramitecalc.com

Version testée : `version.txt` (7a69a78, correctif D de la factory porté). Captures du passage-04 (`check-puis-captures.sh`, sortie 0, check:navigateur vert, 0 erreur JS). Un seul tour, sans correction après (brief de portage D).

## Notes

| Testeur | Cas | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1, Rosa, 45 ans | asile, arrivée le 20 juin 2026 | 8 | 8 | 7 |
| 2, Kevin, 24 ans | DACA, renouvellement en ligne | 7 | 8 | 8 |
| 3, Don Ernesto, 61 ans | faillite, Floride, 2 personnes, 2 900 $ | 7 | 8 | 7 |
| Moyenne | | 7,3 | 8,0 | 7,3 |

Tour 01 : 7,3 / 7,7 / 6,3, avec un 5 en Utilité. Seuil tenu : aucune note sous 6, toutes les moyennes à 7 ou plus. **Tour validé.**

Les trois testeurs trouvent leur réponse seuls : 21 juin 2027 et 100 $ ; 555 $ (470 + 85) ; « Sí: por su ingreso puede pedir el capítulo 7 ». Ils ne relèvent aucune erreur de calcul.

« Non retenu pour ce tour » : le reproche est fondé, mais il n'y a pas de correction après le tour (consigne). C'est à traiter au prochain portage. « Non retenu » seul : le reproche est écarté sur le fond.

## Décisions

| Difficulté | Testeurs | Décision |
|---|---|---|
| DACA : « Antes del 16 de octubre de 2026 era $470 (no cambió) » sous un total de 555 $, lu comme une hausse de 85 $ | 2 | non retenu pour ce tour ; à corriger (comparer le total : « Antes del 16 de octubre de 2026: $555 en total (no cambió) », si le I-821D était à 85 $ avant cette date, à vérifier sur le G-1055 précédent) |
| DACA : rien ne dit que la tarifa H.R. 1 ne s'applique pas à DACA | 2 | non retenu pour ce tour ; à corriger (ligne « DACA no paga la tarifa adicional de la ley H.R. 1 », G-1055 annexe C déjà lu) |
| Permis : le texte sous l'outil reste écrit pour l'asile (570 $ / 745 $) ; aucune FAQ DACA | 2 | non retenu pour ce tour ; à corriger |
| « Para su caso: un abogado… » sans verbe, lu comme une obligation ; « Pague las dos tarifas » : un ou deux paiements ? | 2 | non retenu pour ce tour ; à corriger (« Si tiene dudas sobre su caso, consulte a… ») ; deux paiements : à vérifier sur la page DACA avant de l'écrire |
| Accueil et menu : DACA absent, l'accueil commence par l'asile ; la faillite est rangée sous « Impuestos y deudas », le site paraît réservé aux immigrés | 2, 3 | non retenu pour ce tour ; à corriger (liste des trámites avant l'outil d'asile, DACA dans le menu) |
| TPS : boutons rapides Venezuela, Honduras, Haití (terminés) à côté de « seuls 4 pays en vigueur » ; « Vigente » pour El Salvador sans condition d'éligibilité visible | 1, 2 | non retenu pour ce tour ; à corriger (rapides = pays en vigueur ; l'étape suivante le dit déjà mais sous le résultat) |
| Asile : la ligne « Tarifa anual de asilo $0 » fait croire que seul 100 $ sera payé ; le permis de travail (570 $) n'est pas annoncé | 1 | non retenu pour ce tour ; à corriger (« Después: $105 por cada año que su caso siga sin respuesta » ; « Más adelante, permiso de trabajo: $570 ») |
| Asile : l'alerte « fin de semana o feriado federal » ne nomme pas le jour (dimanche) | 1 | non retenu pour ce tour ; à corriger (jour de la semaine calculé) |
| Asile : le temps qui reste n'est pas affiché | 1 | non retenu pour ce tour ; à corriger (« Le quedan N meses ») |
| Asile : la phrase sur la preuve d'envoi par courrier, dans l'étape suivante, est juridique | 1 | non retenu pour ce tour ; à simplifier sans perdre la règle (8 CFR 208.4) |
| Accueil : l'outil suppose une demande déjà déposée (date de réception d'exemple) et affiche 105 $ quand la page asile affiche 0 $ | 1 | non retenu pour ce tour ; à corriger (question « ¿Ya presentó su asilo? ») |
| « clase Ms. L. » non expliqué ; « C08 » puis « (c)(8) » | 1 | non retenu pour ce tour ; à corriger |
| « ¿Cuántos años… esperando respuesta? » paraît hors sujet avant de lire l'aide | 1 | non retenu pour ce tour ; à corriger (champ visible seulement après « Sí, ya presenté ») |
| Faillite : coût total introuvable (asesoría, curso, abogado non chiffrés) | 3 | non retenu : aucun montant officiel n'a été lu pour ces frais, rien n'est chiffré sans source ; l'alerte dit ce que la tarifa ne couvre pas |
| Faillite : exonération (150 % du seuil de pauvreté) cachée dans « Detalles » et non calculée | 3 | non retenu pour ce tour ; à corriger seulement avec le barème officiel lu (HHS) |
| Faillite : le chapitre 13 a l'air moins cher ; rien ne dit qu'on paie les créanciers pendant des années | 3 | non retenu pour ce tour ; à corriger après lecture de 11 U.S.C. 1322(d) (durée du plan) |
| Faillite : « síndico vende los bienes » fait peur ; rien sur la maison ni sur les cartes de crédit | 3 | non retenu pour ce tour ; exemptions de Floride et dettes effaçables seulement après lecture de la loi |
| Faillite : jargon (« ingreso anualizado », « U.S. Trustee », « prueba de medios », « 11 U.S.C. ») | 3 | non retenu pour ce tour ; à corriger hors des sources |
| Faillite : l'étape suivante cite une agence de asesoría agréée mais ne donne pas de lien vers la liste | 3 | non retenu pour ce tour ; à corriger (lien vers la liste officielle du U.S. Trustee, à lire avant) |
| Faillite : « Mediana… desde el 1 de diciembre de 2026 » alors qu'on est le 27 novembre | 3 | non retenu pour ce tour ; c'est la table officielle en vigueur dès le 1.12 (la table du 1.4.2026 n'est pas dans l'outil, déjà noté au rapport) ; à dire en clair |
| Gros titre du résultat coupé « ca- / pítulo » | 3 | non retenu pour ce tour ; défaut de factory (`tailleTitre` + `hyphens-auto`) à signaler |
