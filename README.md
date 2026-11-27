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

Après `npm start`, ouvrir `http://localhost:4200/guides/new`, essayer d’envoyer le formulaire vide puis le remplir avec des données valides : l’application revient alors à la liste et affiche un message de confirmation. Une fiche de démonstration peut être modifiée à l’adresse `http://localhost:4200/guides/1/edit`. La liste permet aussi de rechercher, filtrer et supprimer des guides. Les données étant en mémoire, les changements sont réinitialisés au rechargement de la page.

## Fonctionnalités

- Six fiches de démonstration fictives, stockées en mémoire.
- Liste des guides sous forme de cartes avec photo (ou initiales en repli), région, spécialités, langues, note et badge de statut.
- Recherche par prénom, nom ou spécialité, et filtres par région et par statut.
- Suppression d’une fiche avec demande de confirmation.
- Service de gestion avec lecture, ajout, modification et suppression des guides.
- Formulaire réactif d’ajout et de modification, avec validations des champs, de l’adresse e-mail et du téléphone.
- Saisie des langues séparées par des virgules ; elles sont enregistrées sous forme de tableau.
- Après un ajout ou une modification, retour automatique à la liste et message de confirmation.
- Messages de succès et d’erreur affichés sous forme de notifications temporaires.
- Interface responsive, stylée avec Tailwind CSS.

## Interface et thème

- Thème sombre monochrome, avec arrière-plan dégradé et effets de transparence.
- Photos des guides affichées dans la liste, avec repli sur les initiales lorsqu’une image est absente.
- En-tête de navigation fixe et pied de page (« footer ») commun à toutes les pages.
- Accessibilité : focus visible au clavier, libellés ARIA, zones tactiles d’au moins 44 px et respect de la préférence « réduire les animations ».

## Routes de l’application

| URL | Comportement |
| --- | --- |
| `/` | Redirige vers `/guides`. |
| `/guides` | Affiche la liste des guides avec recherche et filtres par région et par statut. |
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
- `src/app/guide-list/` affiche la liste des guides avec recherche, filtres et suppression.
- `src/app/messages/` gère les notifications de succès et d’erreur.
- `src/app/not-found/` affiche la page « Page introuvable ».
- `src/styles.css` définit les styles globaux (thème sombre, accessibilité, responsive).
- `public/` contient les photos des guides et les images de l’interface.
- `angular.json` configure les commandes et la compilation Angular.
- `package.json` déclare les dépendances et les commandes npm du projet.

## Bibliothèques utilisées

- Angular et Angular Router pour l’application et la navigation.
- Angular Reactive Forms pour le formulaire et ses validations.
- RxJS pour exposer les données du service sous forme d’`Observable`.
- Tailwind CSS v4 pour les styles de l’interface et le thème sombre.
- Vitest pour les tests unitaires.

## Limites et évolutions possibles

- Les fiches sont conservées uniquement en mémoire : elles sont réinitialisées au rechargement de la page.
- L’application n’a pas encore de serveur, de base de données ni d’authentification.
- Les données sont fictives et le service ne traite pas encore les erreurs réseau.

Une évolution possible consiste à créer une API REST avec une base de données. Le service Angular pourrait alors utiliser `HttpClient` pour charger, créer, modifier et supprimer les fiches à distance. Cela permettrait de conserver les données entre les sessions et de partager les mêmes fiches entre plusieurs utilisateurs.

## Données de démonstration et confidentialité

Les noms, coordonnées et adresses électroniques du jeu de démonstration sont fictifs. Aucune donnée personnelle réelle ni aucun secret ne doit être ajouté au dépôt.

 ![Aperçu de l'application](docs/accueil.png)

  ![Aperçu de l'application](docs/ajout.png)