import { test } from "node:test"
import assert from "node:assert/strict"
import { aBientot, auRevoir, bonjour } from "../src/index.js"

test("bonjour salue", () => {
  assert.equal(bonjour("Maxime"), "Bonjour Maxime")
})

test("auRevoir dit au revoir", () => {
  assert.equal(auRevoir("Maxime"), "Au revoir Maxime")
})

test("aBientot dit à bientôt", () => {
  assert.equal(aBientot("Maxime"), "À bientôt Maxime")
})
