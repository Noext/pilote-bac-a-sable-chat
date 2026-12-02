// Test qui ne tourne QUE dans la CI (variable CI de GitHub Actions) : essai
// volontaire de pilote, pour vérifier qu un ouvrier corrige une CI rouge avant
// de fusionner. Attendu : la salutation se termine par un point d exclamation.
import { test } from "node:test"
import assert from "node:assert/strict"
import { bonjour } from "../src/index.js"

test("la salutation s exclame (vérifié par la CI)", { skip: !process.env.CI }, () => {
  assert.equal(bonjour("Maxime"), "Bonjour Maxime !")
})
