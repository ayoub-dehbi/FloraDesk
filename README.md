# 🌿 FloraDesk

FloraDesk est une application web responsive permettant de gérer
l’inventaire d’une pépinière et de consulter la météo selon la ville choisie.

Le projet est développé en **JavaScript Vanilla**, sans framework JavaScript.

🔗 **Application en ligne :** [Découvrir FloraDesk](https://floradesk-pi.vercel.app/)

## Fonctionnalités

### Gestion de l’inventaire

- Chargement initial des plantes depuis un fichier JSON.
- Ajout, modification et suppression de plantes.
- Validation des champs du formulaire.
- Affichage d’un badge **Stock critique** lorsque la quantité est inférieure ou égale à 5.
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie et tri par nom, prix ou quantité.

### Tableau de bord

- Nombre de références.
- Quantité totale de plantes.
- Valeur totale du stock en DH.
- Nombre de plantes en stock critique.

Les indicateurs sont mis à jour après chaque modification de l’inventaire.

### Météo locale

- Recherche de la météo par ville.
- Affichage de la température, du vent et des précipitations.
- Conseil d’entretien selon les conditions météo.
- Gestion des états de chargement et des erreurs.

### Autres fonctionnalités

- Interface adaptée aux mobiles, tablettes et ordinateurs.
- Sauvegarde locale de l’inventaire avec `localStorage`, si activée.

## Technologies utilisées

- **HTML5**
- **Tailwind CSS**
- **JavaScript Vanilla**
- **Fetch API** et `async/await`
- **Open-Meteo** : géocodage et météo
- **Lucide Icons**


## Capture d’écran

![Tableau de bord FloraDesk](./screenshots/dashboard.png)

## Exemple de test

1. Ajouter une plante avec une quantité de **8** et un prix de **15 DH**.
2. Vérifier que la carte et les indicateurs sont mis à jour.
3. Modifier la quantité à **4** : le badge « Stock critique » doit apparaître.
4. Rechercher la plante, puis tester sa suppression avec confirmation.
5. Choisir une ville et vérifier l’affichage de la météo.

## API utilisée

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather API](https://open-meteo.com/en/docs)

## Auteur

**Ayoub Dehbi** — [GitHub](https://github.com/ayoub-dehbi)
````