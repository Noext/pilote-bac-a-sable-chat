import { test } from "node:test"
import assert from "node:assert/strict"
import { bonjour, auRevoir } from "../src/index.js"

test("bonjour salue", () => {
  assert.equal(bonjour("Maxime"), "Bonjour Maxime")
})

test("auRevoir salue", () => {
  assert.equal(auRevoir("Maxime"), "Au revoir Maxime")
})
