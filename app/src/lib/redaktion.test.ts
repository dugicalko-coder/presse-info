import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { ArticleInput } from "./article-input.ts";
import {
  GENERIC_AUTHOR,
  REDAKTEURE,
  redakteurByAuthor,
  redakteurForCategory,
  resolveAuthor,
} from "./redaktion.ts";

const base = {
  title: "Politik Wien: Testbeitrag der Redaktion",
  teaser: "Ein Teaser mit genug Zeichen für die Prüfung.",
  body: "Wort ".repeat(80),
  category: "politik" as const,
};

describe("Redaktion", () => {
  it("hält sechs Profile mit Porträt fest", () => {
    assert.equal(REDAKTEURE.length, 6);
    for (const r of REDAKTEURE) {
      assert.match(r.foto, /^\/assets\/img\/redaktion\/[a-z-]+\.jpg$/);
      assert.equal(
        existsSync(fileURLToPath(new URL(`../../public${r.foto}`, import.meta.url))),
        true,
        r.foto,
      );
      assert.ok(r.bio.length > 40);
      assert.ok(r.stil.length > 10);
      assert.ok(r.rubriken.includes(r.rubrik));
    }
  });

  it("ordnet einen leeren Autor nach der Rubrik zu", () => {
    assert.equal(resolveAuthor(undefined, "politik"), "Katharina Moser");
    assert.equal(resolveAuthor("", "wirtschaft"), "Lukas Eder");
    assert.equal(resolveAuthor(null, "chronik"), "Sophie Grabner");
    assert.equal(resolveAuthor("  ", "bauen-wohnen"), "Markus Leitner");
    assert.equal(resolveAuthor(undefined, "energie"), "Verena Huber");
    assert.equal(resolveAuthor(undefined, "gesundheit"), "Thomas Pichler");
    assert.equal(resolveAuthor(undefined, "kultur"), "Thomas Pichler");
    assert.equal(resolveAuthor(undefined, "lifestyle"), "Thomas Pichler");
    assert.equal(redakteurForCategory("unbekannt"), null);
    assert.equal(resolveAuthor(undefined, "unbekannt"), GENERIC_AUTHOR);
  });

  it("behält explizite Namen und erkennt Slug oder Schreibweise", () => {
    assert.equal(resolveAuthor("Presseinfo Redaktion", "politik"), "Presseinfo Redaktion");
    assert.equal(resolveAuthor("Solar Wien", "energie"), "Solar Wien");
    assert.equal(resolveAuthor("katharina-moser", "wirtschaft"), "Katharina Moser");
    assert.equal(resolveAuthor("  verena huber ", "politik"), "Verena Huber");
    assert.equal(redakteurByAuthor("Presseinfo Redaktion"), null);
    assert.equal(redakteurByAuthor("Digital Denker e.U.")?.name, undefined);
  });

  it("lässt die Beitrags-API ohne Autor durch und leert nur blanke Autoren", () => {
    const ohne = ArticleInput.parse(base);
    assert.equal(ohne.author, undefined);
    assert.equal(ArticleInput.parse({ ...base, author: "  " }).author, undefined);
    assert.equal(ArticleInput.parse({ ...base, author: null }).author, undefined);
    assert.equal(
      ArticleInput.parse({ ...base, author: "Presseinfo Redaktion" }).author,
      "Presseinfo Redaktion",
    );
    assert.equal(
      ArticleInput.parse({ ...base, author: "katharina-moser" }).author,
      "katharina-moser",
    );
  });
});
