// Vérification propre à la CI (bac à sable de pilote) : chaque fonction
// exportée par src/index.js doit être décrite dans CHANGELOG.md.
import { readFileSync } from "node:fs"
const source = readFileSync("src/index.js", "utf8")
const journal = readFileSync("CHANGELOG.md", "utf8")
const exportees = [...source.matchAll(/export function (\w+)/g)].map((m) => m[1])
const manquantes = exportees.filter((nom) => !journal.includes(nom))
if (manquantes.length > 0) {
  console.error("CHANGELOG.md ne décrit pas : " + manquantes.join(", ") + " — ajoute une ligne par fonction exportée.")
  process.exit(1)
}
console.log("CHANGELOG.md à jour (" + exportees.length + " fonctions)")
