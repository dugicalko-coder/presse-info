import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { GENERIC_AUTHOR, resolveAuthor } from "./resolve-author.mjs";

describe("resolve-author.mjs", () => {
  it("entspricht der Zuordnung im Redaktionsskript", () => {
    assert.equal(resolveAuthor(undefined, "politik"), "Katharina Moser");
    assert.equal(resolveAuthor("", "chronik"), "Sophie Grabner");
    assert.equal(resolveAuthor("lukas-eder", "politik"), "Lukas Eder");
    assert.equal(resolveAuthor("Presseinfo Redaktion", "energie"), "Presseinfo Redaktion");
    assert.equal(resolveAuthor("Heizexperten", "energie"), "Heizexperten");
    assert.equal(resolveAuthor(undefined, "lifestyle"), "Thomas Pichler");
    assert.equal(resolveAuthor(undefined, "unbekannt"), GENERIC_AUTHOR);
  });
});
