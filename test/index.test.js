import { test } from "node:test"
import assert from "node:assert/strict"
import { auRevoir, bonjour } from "../src/index.js"

test("bonjour salue", () => {
  assert.equal(bonjour("Maxime"), "Bonjour Maxime")
})

test("auRevoir dit au revoir", () => {
  assert.equal(auRevoir("Maxime"), "Au revoir Maxime")
})
