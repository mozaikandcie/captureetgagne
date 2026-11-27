# Test réel · Capture et Gagne · du samedi 28 novembre au samedi 5 décembre 2026

**Objectif** : vérifier, avec 20 vraies personnes (limite de l'app : 20 participants par événement) sur leurs vrais téléphones, que le parcours complet tient (inscription par SMS, envoi de photos et vidéos, modération, notation, classement, remise des prix), et repérer ce qui doit être corrigé avant le gel du code (30 novembre).

**Événement utilisé** : « TEST · Le Grand Chanté Nwèl » (fin des envois le samedi 5 décembre à 20 h 00). Le vrai événement du 19 décembre n'est pas touché.
Adresse du QR code : `https://captureetgagne.vercel.app/e/22222222-2222-2222-2222-222222222222`

## 1. Calendrier proposé (à confirmer par le bureau)

| Jour | Quoi |
| --- | --- |
| Vendredi 27 nov. | Vérifications techniques (§2). Invitation des jurés. Affiche ajoutée. Impression de l'affichette QR. |
| **Samedi 28 nov.** | **Lancement** : les testeurs reçoivent le lien (ou scannent le QR) et la fiche (§5). |
| Dimanche 29 nov. au vendredi 4 déc. | Envois libres. Les jurés modèrent et notent au fil de l'eau. |
| **Samedi 5 déc.** | **Séance collective** (1 h 30 à 2 h) avec le bureau : défis en direct, modération, notation, mur photo. Fin des envois à 20 h, notation terminée, remise des prix simulée en soirée (avec SMS aux gagnants, §4). |
| Dimanche 6 déc. | Bilan avec le bureau, correctifs bloquants seulement. Nettoyage de l'événement de test. |
| Lundi 7 déc. | **Gel du code.** |

## 2. Avant le test (vendredi 27 novembre)

- [ ] Crédits Brevo : **au moins 100 SMS, soit 450 crédits** : 20 inscriptions, reconnexions, renvois, 5 à 8 SMS aux gagnants (4,5 crédits par SMS). Vérifier dans l'espace organisation, onglet Outils, bloc « SMS de connexion ».
- [ ] Limite d'envois par heure à **300** (Supabase → Authentication → Rate Limits).
- [ ] Restriction d'adresses IP désactivée dans Brevo.
- [ ] Un SMS réel reçu en moins de 30 secondes sur votre propre téléphone.
- [ ] Événement de test : statut « ouvert », 6 défis, heure de fin le 5 déc. 20 h 00 (l'ancienne fin du 22 nov. bloque tout envoi).
- [ ] Jurés invités par leur numéro (espace organisation, onglet Jury) : **3 jurés**, nombre attendu validé à 3.
- [ ] L'affiche GCNA 2026 ajoutée, affichée en entier sur la carte de l'événement.
- [ ] Le QR code imprimé ouvre bien l'application (adresse `captureetgagne.vercel.app/e/…`), pas une autre page.
- [ ] Le site s'ouvre sur un iPhone ET un Android réels, en 4G, avec le QR code de l'affichette.
- [ ] `PLAN-B.md` relu avec le bureau, canal de secours décidé.

## 3. Rôles

| Rôle | Nombre | Ce qu'il fait |
| --- | --- | --- |
| Testeurs | 20 au maximum | Parcours participant (§5). Au moins 8 sur iPhone et 8 sur Android, dont 5 en 4G faible ou sans wifi. |
| Jurés | 3 | Modèrent et notent (§6). |
| Organisateur | 1 à 2 | Surveille, projette le mur, lance la remise des prix (§7). |
| Observateur | 1 | Note les problèmes et les remarques (pas de test lui-même). |

## 4. Ce qui doit être exercé

**Participant**
1. Scanner le QR code, voir la page de l'événement et le règlement.
2. S'inscrire : numéro (06 ou 07), code SMS, prénom, consentements. Avec et sans photo de profil.
3. Envoyer une **photo** et une **vidéo** (moins de 30 s), dans des défis différents.
4. Essayer d'envoyer une **vidéo de plus de 30 s** : le refus doit être clair.
5. Couper le réseau (mode avion) pendant un envoi, puis le remettre : l'envoi doit reprendre seul et le bandeau l'indiquer.
6. **Se déconnecter puis se reconnecter** avec le même numéro : on retrouve son espace.
7. Retirer un de ses contenus.
8. Voter pour le Prix du public (3 votes, jamais pour soi).
9. Lire les notifications : défi réussi, refus avec motif, commentaire du jury, rang.
10. Installer l'application sur l'écran d'accueil.
11. Une fois les 20 places prises : un 21e numéro voit « Le concours est complet », un inscrit peut toujours se reconnecter.

**Jury** : file « à la chaîne » et grille, validation et refus (avec motif), coups de cœur (3 par type), notes et commentaires, voir les notes manquantes.

**Organisation** : mur photo en direct sur un écran, classement provisoire puis définitif, remise des prix, **SMS aux gagnants** (prévisualiser puis envoyer, 5 à 8 gagnants), export ZIP et CSV, vérification du solde de SMS.

## 5. Fiche pour les testeurs (à envoyer avec le lien)

> **Bonjour et merci !** Tu testes l'application du concours photo d'Ambyans Twopikal. Rien n'est « pour de vrai » : les photos seront effacées après le test.
> 1. Ouvre le lien reçu (ou scanne le QR code) sur ton téléphone.
> 2. Inscris-toi avec ton numéro de mobile : tu reçois un code par SMS.
> 3. Envoie au moins **3 contenus** (1 vidéo courte, 2 photos) dans 3 défis différents.
> Pour les vidéos, règle l'appareil photo en **1080p** (pas en 4K) : au-delà de 50 Mo, la vidéo est refusée.
> 4. Reviens plus tard, regarde tes notifications et ton classement.
> 5. Dis-nous ce qui t'a gêné ou surpris, même un détail.
>
> **À nous répondre** : ton téléphone (modèle), ton réseau (wifi / 4G), le temps d'arrivée du SMS, ce qui t'a bloqué, ce que tu as aimé, une note de 1 à 5 pour la facilité.

## 6. Ce qu'on mesure

| Mesure | Seuil de réussite |
| --- | --- |
| Inscriptions terminées sans aide | au moins 90 % |
| Délai d'arrivée du SMS | moins de 30 s pour au moins 90 % |
| Envois photo réussis du premier coup | au moins 95 % |
| Vidéos reprises après coupure réseau | 100 % (aucun échec silencieux) |
| Erreurs visibles dans la console ou plantages | aucun |
| Délai entre un envoi et sa validation visible par le participant | moins de 10 s |
| Note moyenne de facilité (testeurs) | 4 sur 5 ou plus |
| Crédits SMS consommés | noter le chiffre, pour calibrer le 19 décembre |

## 7. Critères pour dire « go » (dimanche 6 décembre)

- Aucun bloquant : inscription, envoi et notation fonctionnent pour tout le monde.
- Les problèmes de gravité moyenne ont un correctif prévu avant le gel du 7 décembre.
- Le bureau valide : durées de conservation, règle pour les mineurs visibles sur les photos, départage du Prix du public, canal de secours du plan B.

## 8. Après le test (dimanche 6 décembre)

1. Recueillir les fiches, classer les retours : bloquant, important, confort.
2. Exporter le ZIP et le CSV de l'événement de test (à conserver pour le bilan).
3. Nettoyer l'événement de test : supprimer les participants (SQL Editor) et les fichiers `media` (Storage), comme au nettoyage précédent.
4. Corriger seulement les bloquants avant le gel du code du lundi 7 décembre ; le reste est noté pour après l'événement.
