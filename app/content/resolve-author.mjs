// Dieselbe Zuordnung wie src/lib/redaktion.ts, für das Redaktionsskript (plain Node, kein TypeScript).
// Leer -> Redakteur der Rubrik. Name oder Slug -> kanonischer Name. Jeder andere Text bleibt.
import { readFileSync } from "node:fs";

export const GENERIC_AUTHOR = "Presseinfo Redaktion";
export const REDAKTEURE = JSON.parse(readFileSync(new URL("../src/lib/redakteure.json", import.meta.url), "utf8"));

const norm = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ");

export function redakteurByAuthor(author) {
  const key = norm(author);
  if (!key) return null;
  return REDAKTEURE.find((r) => r.slug === key || norm(r.name) === key) ?? null;
}

export function redakteurForCategory(category) {
  return REDAKTEURE.find((r) => r.rubrik === category) ?? REDAKTEURE.find((r) => r.rubriken.includes(category)) ?? null;
}

export function resolveAuthor(author, category) {
  const raw = String(author ?? "").trim();
  if (!raw) return redakteurForCategory(category)?.name ?? GENERIC_AUTHOR;
  return redakteurByAuthor(raw)?.name ?? raw;
}
