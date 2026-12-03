# Retour d'assurance-immeuble.fr sur OVH 100 Mo (sortie de Netlify)

> **Déposé le 2026-12-03** (dossier `dist-ovh-2026-12-02/`, 59 fichiers). Vérifié en ligne : nouvel
> article à 200, plan de site à 49 adresses, pages de l'autre circuit toujours servies.
> Deux points appris pendant ce dépôt.
> **Le FTP ne passe plus depuis la machine de Fred** : le port 21 et l'identification fonctionnent,
> mais le canal de données passif expire (`ETIMEDOUT` sur les ports hauts de 5.135.42.164). Deux
> essais, zéro fichier envoyé, rien d'abîmé. Le port 22 étant ouvert, l'entrée du site dans
> `outils/depot-ovh/sites.json` est passée en `sftp` vers `ssh.cluster014.hosting.ovh.net`, empreinte
> notée, et le dépôt a réussi. Les autres sites encore en `protocole: "ftp"` risquent le même blocage.
> **Le site reçoit des pages de deux circuits.** Dix adresses servies en ligne n'existent pas dans les
> sources Astro : `/guides-pratiques/` et neuf articles déposés depuis
> `outils/ALLIANZ/pages à publier/assurance-immeuble.fr/`. Le plan de site produit par Astro ne les
> connaît pas. Celui qui a été déposé est donc fusionné à la main : 39 adresses d'Astro plus ces 10.
> Une prochaine construction régénérera un plan de site à 40 adresses et refera la perte. Correctif
> durable : faire entrer ces dix pages dans les sources Astro.

> **Mise à jour du 2026-12-02 : déposer `dist-ovh-2026-12-02/`, pas les dossiers plus anciens.**
> Nouvelle construction faite ce jour depuis les sources à jour : 43 pages (42 pages avec adresse
> plus la page 404), 59 fichiers, 1,9 Mo. Nouveauté : l'article
> `/blog/responsabilite-civile-syndic-benevole-risques-encourus/`, sur le régime de responsabilité
> du syndic bénévole. Deux liens internes cassés qui traînaient dans les pages publiées ont été
> réparés au passage (7 liens repointés dans 6 articles et dans `src/pages/pno.astro`).
> Contrôles sur cette construction : aucune cible interne manquante sur tout le site, aucun lien
> interne ni canonique ni ligne JSON-LD sans barre finale, `.htaccess` présent à la racine du
> dossier, formulaire de devis toujours posté vers le relais
> `https://tarif.solutions-assurance.fr/lead/lead.php`, mentions légales toujours sur OVH SAS.
> `package.json` a reçu `"overrides": { "rollup": "4.69.2" }` : sans cela `npm install` échoue sur
> un paquet `rollup-4.69.3.tgz` absent du registre. Les dossiers du 29/10, du 30/10 et du 01/11
> restent en place, ils ne servent plus.

> **Mise à jour du 2026-10-30 : déposer `dist-ovh-2026-10-30/`, pas `dist-ovh-2026-10-29/`.**
> Le correctif d'indexation prévu pour le 01/11 (commit `40f07a2`, jamais servi par Netlify) était
> incomplet : le menu, le bouton « Devis », le fil d'Ariane, l'adresse de référence (canonique) et le
> fil d'Ariane JSON-LD pointaient encore vers `/pno`, `/blog`, etc., sans barre finale. Sur OVH, chacune
> de ces adresses répond par une redirection vers `/pno/`, et Google les classe « Page avec
> redirection ». Corrigé dans `src/consts.ts`, `src/components/Breadcrumb.astro` et
> `src/layouts/BaseLayout.astro`. Contrôle sur la nouvelle construction : aucun lien interne, aucune
> canonique, aucune ligne JSON-LD sans barre finale (il y en avait plus de 600). 42 pages, 56 fichiers,
> 1,9 Mo. Le dossier du 29/10 reste en place, il ne sert plus.

Décision de Fred du 2026-10-29. Le site redevient statique sur l'hébergement gratuit OVH, le
formulaire de devis passe par le relais `https://tarif.solutions-assurance.fr/lead/lead.php`.

Ce qui a changé dans le code (source `src/` et `public/`) :

- `pages/demande-devis.astro` : `action` vers le relais, champ caché `site`, piège à robots
  `site_web`, attributs Netlify retirés (`data-netlify`, `netlify-honeypot`, `form-name`,
  `bot-field`), message d'erreur affiché si le relais revient avec `?erreur=1` ou `?erreur=2`.
  L'assistant en 5 étapes est inchangé, l'envoi reste un POST HTML classique.
- `pages/mentions-legales.astro` : hébergeur OVH SAS à la place de Netlify.
- `public/.htaccess` créé : HTTPS et non-www forcés, 404 personnalisée, redirection
  `/sitemap.xml` vers `/sitemap-index.xml` (cible absolue), en-tête `X-Robots-Tag: noindex`
  sur `/forms/`, compression, cache, en-têtes de sécurité. La règle Netlify qui renvoyait
  l'adresse provisoire `assurance-immeuble.netlify.app` vers le domaine n'a pas d'équivalent
  sur OVH : elle ne concernait que l'adresse Netlify.
- `netlify.toml` reste dans le projet (ignoré par Apache), à retirer quand Netlify sera fermé.

Site construit hors Dropbox (le cache Vite y échoue), résultat copié dans **`dist-ovh-2026-10-29/`** :
42 pages, 56 fichiers, 2 Mo. C'est le contenu de ce dossier qu'on dépose.

Le relais doit connaître ce site : une entrée `assurance-immeuble.fr` dans la liste `SITES` de
`outils/formulaires-ovh-gratuit/relais/lead.php`, puis redépôt de lead.php sur solutif
(`/tarif/lead/`). Sans cette entrée, le relais répond « Site non autorisé ».

## Étape 1 : l'hébergement OVH 100 Mo existe-t-il pour ce domaine ?

Avant Netlify, le site était servi par un hébergement OVH (cluster014, d'après
`DEPLOIEMENT-OVH.md`). Espace client OVH, Web Cloud, Hébergements : chercher la ligne du
domaine assurance-immeuble.fr.

- S'il existe : noter le serveur FTP (`ftp.clusterXXX.hosting.ovh.net`), l'identifiant, et
  l'adresse IP de l'hébergement (onglet Informations générales). Vérifier que le domaine est
  bien rattaché en multisite (onglet Multisite) avec le dossier `www`.
- S'il n'existe pas : Web Cloud, Noms de domaine, assurance-immeuble.fr, activer l'hébergement
  gratuit 100 Mo (offre Start / 100M incluse). OVH envoie les accès FTP par mail.

## Étape 2 : déposer le site

1. FileZilla, connexion à cet hébergement, dossier `www/`.
2. Menu Serveur, « Forcer l'affichage des fichiers cachés » (sinon `.htaccess` ne part pas).
3. Côté local, ouvrir `Assurance immeuble/site-astro/dist-ovh-2026-10-29/`, sélectionner tout son
   contenu, glisser dans `www/`. Remplacer les fichiers existants (anciens fichiers du site
   d'avant Netlify, s'il en reste).
4. Dire « déposé » : vérification directe sur l'IP OVH avec le nom du domaine, avant les DNS.

## Étape 3 : DNS, remettre le domaine sur OVH

Espace client OVH, Web Cloud, Noms de domaine, assurance-immeuble.fr, onglet Zone DNS.

1. Enregistrement `A` sur `@` : remplacer `75.2.60.5` (Netlify) par l'IP de l'hébergement OVH.
2. `www` : supprimer le `CNAME` vers `assurance-immeuble.netlify.app` et créer un `A` sur `www`
   vers la même IP OVH (un `A` et un `CNAME` sur le même nom sont incompatibles).
3. Ne pas toucher aux `MX` ni au `TXT` de Search Console.
4. Enregistrer. Propagation : quelques minutes à quelques heures. SSL Let's Encrypt : OVH le
   délivre tout seul une fois le domaine rattaché à l'hébergement (quelques minutes à quelques
   heures) ; vérifier l'onglet Certificats SSL.

## Étape 4 : vérifier et prouver

1. `https://assurance-immeuble.fr/` répond 200 servi par Apache, `www` et `http` redirigent en
   301 vers `https://assurance-immeuble.fr`, `/sitemap.xml` redirige vers `/sitemap-index.xml`.
2. `https://assurance-immeuble.fr/demande-devis/` : parcourir les 5 étapes avec un devis test,
   envoyer.
3. Attendu : page `/merci/`, puis mail « Demande assurance-immeuble.fr : … » reçu aux adresses
   de l'entrée SITES, avec tous les champs (type de bien, caractéristiques, équipements, adresse,
   sinistralité, coordonnées).
4. Capture du mail, rangée dans `outils/formulaires-ovh-gratuit/preuves/`.

## Après

- Netlify : laisser le projet « assurance-immeuble » en place quelques jours, puis le supprimer
  (décision de Fred, action de Fred). Le dépôt GitHub `piralene/assurance-immeuble` déclenchait
  les constructions Netlify : les pousser ne sert plus à déployer, la mise en ligne se fait par
  FTP depuis `dist-ovh-*`.
- Google Search Console : rien à faire, mêmes URL, même sitemap.
