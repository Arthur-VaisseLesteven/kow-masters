# Classement Masters France Kings of War 

Ce projet est une application web légère (HTML/JS) qui calcule automatiquement les points de chaque joueur en fonction des résultats des tournois, et affiche en temps réel qui est qualifié pour la finale.

Dernière mise à jour : barếme saison 2027


## Comment contribuer ?

Pour ajouter des tournois et des joueurs seulement deux fichiers JavaScript très simples à lire à amender.

### Ajouter un nouveau tournoi (`results.js`)

Pour ajouter un tournoi, il suffit de copier-coller le modèle ci-dessous à la fin du fichier `results.js` et de le remplir.

```javascript
qualifications2027.ajouter(
  EvenementQualificatif.nommé("NOM DU TOURNOI ICI")
    .surUnJour() // pour 3 ou 4 rondes ou .surUnWeekEnd() si 5 rondes ou plus
    // .digital() // Décommenter si c'est un tournoi digital (Universal Battle)
    // .ligue()   // Décommenter si c'est une ligue
    .avecPourClassement()
    .enPremier("Pseudo_1er")
    .puis("Pseudo_2eme")
    .puis("Pseudo_3eme")
    // ... ajouter autant de .puis() que nécessaire ...
    .enDernier("Pseudo_Dernier")
);
```

attention les pseudos doivent être exactement les mêmes que dans `joueur.js`

### Ajouter un joueur ou changer sa région (`Joueur.js`)

Si un nouveau joueur participe à un tournoi, ou si un joueur change de région, il faut éditer le fichier `Joueur.js`.

```javascript
const JoueursEtRegions = {
  // ... les autres joueurs ...
  
  // On ajoute le nouveau joueur à sa place dans l'ordre alphabétique :
  NouveauPseudo: Regions.COULEUR, 
};
```

Les régions qualificatives (selon le règlement officiel) pour 2027 sont :

- `Regions.VERT_FONCE` (Hauts de France, Belgique)
- `Regions.MARRON` (Bretagne, Normandie, Pays de la Loire, Île de France)
- `Regions.BLEUE` (Champagne-Ardenne, Alsace, Lorraine, Yonne)
- `Regions.VIOLETTE` (Côte d'Or, Nièvre, Saône-et-Loire, Franche-Comté, Suisse)
- `Regions.JAUNE` (Centre, Vienne, Auvergne, Limousin)
- `Regions.ORANGE` (Aquitaine)
- `Regions.ROUGE` (Occitanie)
- `Regions.VERT_CLAIR` (Rhône, Provence Alpes Côte d'Azur)
