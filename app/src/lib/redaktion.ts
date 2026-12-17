import roster from "./redakteure.json";

/** Generischer Autorenname bestehender Beiträge. Kein Personenprofil. */
export const GENERIC_AUTHOR = "Presseinfo Redaktion";

export type Redakteur = {
  name: string;
  slug: string;
  ressort: string;
  /** Stammrubrik. */
  rubrik: string;
  /** Rubriken, denen dieser Redakteur zugeordnet wird, wenn kein Autor gesetzt ist. */
  rubriken: string[];
  foto: string;
  bio: string;
  stil: string;
};

export const REDAKTEURE = roster as Redakteur[];

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

/** Profil zu einem gespeicherten Autorennamen oder Slug. „Presseinfo Redaktion“ und Aussender bleiben ohne Profil. */
export function redakteurByAuthor(author: string | null | undefined): Redakteur | null {
  const key = norm(author ?? "");
  if (!key) return null;
  return REDAKTEURE.find((r) => r.slug === key || norm(r.name) === key) ?? null;
}

/** Zuständiger Redakteur einer Rubrik. Kultur und Lifestyle liegen bei Thomas Pichler. */
export function redakteurForCategory(category: string): Redakteur | null {
  return (
    REDAKTEURE.find((r) => r.rubrik === category) ??
    REDAKTEURE.find((r) => r.rubriken.includes(category)) ??
    null
  );
}

/** Slug oder Name wird zum kanonischen Namen. Andere Texte bleiben unverändert. */
export function canonicalAuthor(author: string): string {
  return redakteurByAuthor(author)?.name ?? author.trim();
}

/**
 * Autor für neue Beiträge.
 * Gesetzter Name oder Slug gilt. Ein leeres Feld wird nach der Rubrik besetzt.
 * Explizite andere Namen (etwa „Presseinfo Redaktion“ oder ein Aussender) bleiben.
 */
export function resolveAuthor(author: string | null | undefined, category: string): string {
  const raw = (author ?? "").trim();
  if (!raw) return redakteurForCategory(category)?.name ?? GENERIC_AUTHOR;
  return redakteurByAuthor(raw)?.name ?? raw;
}
