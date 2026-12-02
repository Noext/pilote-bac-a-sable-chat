import { test } from "node:test"
import assert from "node:assert/strict"
import { aBientot, aPlus, auRevoir, bonjour } from "../src/index.js"

test("bonjour salue", () => {
  assert.equal(bonjour("Maxime"), "Bonjour Maxime !")
})

test("auRevoir dit au revoir", () => {
  assert.equal(auRevoir("Maxime"), "Au revoir Maxime")
})

test("aBientot prend congé", () => {
  assert.equal(aBientot("Maxime"), "À bientôt Maxime")
})

test("aPlus prend congé en disant à plus", () => {
  assert.equal(aPlus("Maxime"), "À plus Maxime")
})
