# GestionGuide

Application front-end Angular pour gérer des fiches fictives de guides touristiques du Sénégal. Le projet est réalisé avec des composants standalone.

## Prérequis

- Node.js et npm
- Git (pour cloner le dépôt)

## Installation et lancement

```bash
git clone <url-du-depot>
cd gestion_guide
npm install
npm start
```

L’application de développement est disponible à l’adresse `http://localhost:4200/`.

Pour créer le build de production :

```bash
npm run build
```

## Vérification manuelle

Après `npm start`, ouvrir `http://localhost:4200/guides/new`, essayer d’envoyer le formulaire vide puis le remplir avec des données valides. Une fiche de démonstration peut être modifiée à l’adresse `http://localhost:4200/guides/1/edit`. Les données étant en mémoire, les changements sont réinitialisés au rechargement de la page.

## Fonctionnalités

- Six fiches de démonstration fictives, stockées en mémoire.
- Service de gestion avec lecture, ajout, modification et suppression des guides.
- Formulaire réactif d’ajout et de modification, avec validations des champs, de l’adresse e-mail et du téléphone.
- Saisie des langues séparées par des virgules ; elles sont enregistrées sous forme de tableau.
- Interface du formulaire responsive, stylée avec Tailwind CSS.

La route de la liste existe, mais son affichage, sa recherche et ses filtres restent à compléter dans le composant correspondant.

## Routes de l’application

| URL | Comportement |
| --- | --- |
| `/` | Redirige vers `/guides`. |
| `/guides` | Affiche le point d’entrée de la liste des guides ; son contenu est encore provisoire. |
| `/guides/new` | Affiche le formulaire pour ajouter un guide. |
| `/guides/:id/edit` | Affiche le formulaire prérempli pour modifier le guide dont l’identifiant est indiqué dans l’URL, par exemple `/guides/1/edit`. |
| Toute autre URL | Affiche la page « Page introuvable ». |

## Organisation du code

- `src/main.ts` démarre l’application Angular et lui transmet sa configuration.
- `src/app/app.ts` est le composant racine.
- `src/app/app.routes.ts` déclare les routes de l’application.
- `src/app/models/guide-touristique.ts` définit la structure d’une fiche de guide.
- `src/app/guide-touristique-service.ts` contient les données de démonstration et les opérations CRUD en mémoire.
- `src/app/guide-form-component/` contient le formulaire d’ajout et de modification.
- `angular.json` configure les commandes et la compilation Angular.
- `package.json` déclare les dépendances et les commandes npm du projet.

## Bibliothèques utilisées

- Angular et Angular Router pour l’application et la navigation.
- Angular Reactive Forms pour le formulaire et ses validations.
- RxJS pour exposer les données du service sous forme d’`Observable`.
- Tailwind CSS pour les styles de l’interface.

## Limites et évolutions possibles

- Les fiches sont conservées uniquement en mémoire : elles sont réinitialisées au rechargement de la page.
- L’application n’a pas encore de serveur, de base de données ni d’authentification.
- Les données sont fictives et le service ne traite pas encore les erreurs réseau.

Une évolution possible consiste à créer une API REST avec une base de données. Le service Angular pourrait alors utiliser `HttpClient` pour charger, créer, modifier et supprimer les fiches à distance. Cela permettrait de conserver les données entre les sessions et de partager les mêmes fiches entre plusieurs utilisateurs.

## Données de démonstration et confidentialité

Les noms, coordonnées et adresses électroniques du jeu de démonstration sont fictifs. Aucune donnée personnelle réelle ni aucun secret ne doit être ajouté au dépôt.
