# Messagerie leboncoin
 
Lire ses conversations, envoyer des messages et démarrer de nouvelles conversations, sur ordinateur et mobile.
 
## Lancer le projet
 
```sh
npm ci
npm run start-server   # API sur le port 3005
npm run dev            # http://localhost:3000
npm test
```
## Organisation du code
 
- `src/pages` : accueil, conversation et nouvelle conversation
- `src/components` : l'interface
- `src/hooks` : le chargement des données
- `src/api` : tous les appels à l'API
- `src/utils` : les dates et le contact d'une conversation
 
## Mes choix
 
- **Design** : sur ordinateur, la liste et la conversation sont côte à côte. Sur mobile, ce sont deux écrans, comme dans les sketches.
- **Données** : un petit hook `useFetch` charge les données, gère les erreurs et actualise régulièrement. Il y a peu de requêtes, donc je n'ai pas ajouté de librairie.
- **Styles** : les CSS Modules, déjà présents dans le projet.
- **Langue** : l'interface est en français, comme les données.
 
## Protections
 
- Si un message n'est pas envoyé, une erreur s'affiche et le texte reste dans le champ.
- Le formulaire est bloqué pendant l'envoi, pour éviter d'envoyer deux fois.
- Les messages vides sont refusés, et la longueur est limitée à 1000 caractères.
- Les requêtes s'arrêtent après 5 secondes, avec une erreur et un bouton pour réessayer.
- Un utilisateur ne peut pas ouvrir une conversation entre d'autres personnes.
- Si une conversation existe déjà avec quelqu'un, elle s'ouvre au lieu d'en créer une deuxième.
 
## Quand le serveur plante
 
- Un message explique que le problème vient des serveurs, avec un bouton pour réessayer.
- Ce qui est déjà chargé reste à l'écran.
- L'application réessaie automatiquement et revient à la normale quand le serveur répond.
 
## Sécurité
 
- J'ai mis à jour Next.js de la version 15.2.2 à la 15.5.31, car la version de départ avait des failles critiques. Je suis resté sur la version 15 pour éviter les changements majeurs.
- `overrides` dans `package.json` impose une version corrigée de PostCSS, car Next.js 15 en installe une ancienne.
- J'ai lancé `npm audit fix` pour mettre à jour les autres paquets sans changement majeur (surtout les outils de lint).
- `npm audit --omit=dev` ne trouve aucune faille dans ce qui est mis en ligne. Celles qui restent viennent d'outils de développement, comme `jest-environment-jsdom`. Je n'ai pas utilisé `npm audit fix --force`, car il installe des versions majeures qui peuvent casser le projet.
 
## Performance
 
- Les conversations sont chargées une seule fois et partagées entre toutes les pages avec un contexte React. Avant, chaque page les rechargeait.
- Les données ne sont plus actualisées quand l'utilisateur est sur un autre onglet.
- Aucune librairie ajoutée dans l'application : environ 118 ko de JavaScript au premier chargement, surtout React et Next.js.
 
## Tests
 
- Pages : liste, messages, envoi, erreurs, nouvelle conversation.
- `useFetch` : panne du serveur, onglet caché, départ de la page.
- La CI vérifie les failles, puis lance le lint, les tests et le build à chaque push.
 
## Changements dans le faux serveur
 
- Le middleware ne lisait `db.json` qu'une seule fois, donc les nouvelles conversations n'apparaissaient jamais. Il lit maintenant le fichier à chaque requête.
- J'ai ajouté deux utilisatres (Nicolas et Nathalie), car Thibaut avait déjà une conversation avec tout le monde.
- json-server enregistre seulement ce qu'il reçoit, donc j'envoie plus de champs que dans le swagger.
- Le serveur ne met pas à jour `lastMessageTimestamp`, donc la date dans la liste ne change pas après un nouveau message.
 
## Améliorations possibles
 
- Une vraie authentification : `GET /messages/:id` répond à n'importe qui, et `GET /users` renvoie les tokens. Cela doit être corrigé dans l'API.
- La pagination : l'API renvoie tout en une fois.
- Des WebSockets au lieu d'une actualisation toutes les 5 secondes.
- Des tests de bout en bout dans un vrai navigateur, avec Playwright ou Cypress.
- Attendre de plus en plus longtemps entre deux essais quand les serveurs sont en panne, pour les aider à redémarrer.