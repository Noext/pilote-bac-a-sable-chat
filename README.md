# bac-chat

Bac à sable PRIVÉ de pilote : sert à essayer le chat de l orchestrateur de bout en bout (tâche lancée, PR, CI, fusion). Aucune valeur.

## Utilisation

Le projet est un module ES (`"type": "module"` dans `package.json`) : la fonction `bonjour(nom)` s'importe depuis `src/index.js` avec un `import`.

```js
import { bonjour } from "./src/index.js"

console.log(bonjour("Maxime"))
// Affiche : Bonjour Maxime !
```

La fonction prend un nom et renvoie la chaîne `"Bonjour " + nom + " !"` : le nom est recopié tel quel, et la salutation se termine par un point d exclamation.

Pour essayer sans créer de fichier, depuis la racine du projet :

```sh
node --input-type=module -e 'import { bonjour } from "./src/index.js"; console.log(bonjour("Maxime"))'
# Affiche : Bonjour Maxime !
```
