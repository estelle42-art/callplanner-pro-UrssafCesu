# CallPlanner PRO – URSSAF CESU (v7)

## Démarrage (version ZIP simple)
- Ouvrir `index.html` dans un navigateur (Chrome conseillé).
- Le code manager par défaut est `MGR-2025` (modifiable dans `codes.json`).
- Importer un Excel ou CSV pour visualiser rapidement les lignes et exporter en CSV.

## Modifier / désactiver le code manager
- Éditer `codes.json` et remplacer/retirer les codes sous `managerCodes`.

## Déploiement Render (voir dossier Render)
- La version Render inclut un mini-serveur Node (`server.js`) et `render.yaml`.
- Variables inutiles : tout est statique.


### Déploiement
1) Créez un nouveau service Web sur Render (Node).
2) Connectez le repo GitHub.
3) Laissez `npm install` en build et `npm start` en start.
4) Déployez.
