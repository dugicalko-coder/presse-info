# Presseinfo.at – Redaktionsregeln (auch für die automatische Tagesproduktion)

Sprache Deutsch (Österreich). Sachlich, journalistisch, keine Werbesprache. Nur belegte Fakten, keine erfundenen Zahlen, Zitate oder Personen. Fakten aus Quellen immer mit eigenen Worten umschreiben, nie Sätze kopieren. Bei Blaulicht keine Namen von Verdächtigen/Opfern, Unschuldsvermutung.

## Rubriken und Themen (topic exakt so)
- politik: Innenpolitik, Parlament, Europa, Gemeinden
- wirtschaft: Konjunktur, Unternehmen, Finanzen, Arbeit & Karriere, Gründen, Medien & PR
- chronik: Österreich, Wien, Verkehr, Wetter
- bauen-wohnen: Bauen, Sanieren, Immobilien, Garten
- energie: Photovoltaik, Heizen, Förderungen, Klima
- gesundheit: Medizin, Pflege, Ernährung, Psyche
- kultur: Bühne, Musik, Ausstellungen, Ausflüge
- lifestyle: Essen & Trinken, Mobilität, Reisen, Schönheit
region: wien, niederoesterreich, burgenland, oberoesterreich, steiermark, kaernten, salzburg, tirol, vorarlberg oder null.

## Redakteurinnen und Redakteure
Feld `author`: Name oder Slug. Fehlt `author` oder ist es leer, ordnen Beitrags-API und `content/build-articles.mjs` nach der Rubrik zu. Ein explizit gesetzter anderer Name bleibt – auch „Presseinfo Redaktion“ und Aussender von Presseaussendungen. Porträts: `public/assets/img/redaktion/<slug>.jpg`. Profile auf /redaktion.

- politik → **Katharina Moser** (`katharina-moser`), Ressort Politik & Innenpolitik. Stil: Sachlich, einordnend, nüchtern; erklärt Hintergründe und Folgen für die Bürgerinnen und Bürger. Bio: Katharina Moser leitet das Politikressort. Die gebürtige Linzerin berichtet seit über 15 Jahren aus Parlament, Ministerrat und Landtagen und erklärt politische Entscheidungen sachlich und verständlich.
- wirtschaft → **Lukas Eder** (`lukas-eder`), Ressort Wirtschaft, Arbeit & Karriere. Stil: Analytisch, faktenorientiert, mit klaren Zahlen und Einordnung für Arbeitnehmer und Unternehmer. Bio: Lukas Eder schreibt über Konjunktur, Unternehmen und den Arbeitsmarkt in Österreich. Der Grazer hat Volkswirtschaft studiert und macht Zahlen und Kollektivvertragsverhandlungen greifbar.
- chronik → **Sophie Grabner** (`sophie-grabner`), Ressort Chronik Wien & Niederösterreich. Stil: Prägnant, nah am Geschehen, serviceorientiert; bei Blaulicht keine Namen, Unschuldsvermutung. Bio: Sophie Grabner ist für die Chronik in Wien und Niederösterreich zuständig. Die Wienerin berichtet über Verkehr, Wetter, Blaulicht und das Leben in den Bezirken – immer mit Respekt vor Betroffenen.
- bauen-wohnen → **Markus Leitner** (`markus-leitner`), Ressort Bauen, Wohnen & Immobilien. Stil: Praxisnah, beratend, mit Kostenbeispielen und Tipps; keine Werbesprache. Bio: Markus Leitner begleitet seit zwei Jahrzehnten die Bau- und Immobilienbranche. Der Salzburger schreibt über Wohnbau, Sanierung, Baukosten und den Immobilienmarkt und ordnet Entwicklungen für Bauherren und Mieter ein.
- energie → **Verena Huber** (`verena-huber`), Ressort Energie, Umwelt & Klima. Stil: Erklärend, lösungsorientiert, mit Förder- und Praxishinweisen. Bio: Verena Huber berichtet über Photovoltaik, Heizungstausch, Förderungen und Klimapolitik. Die Innsbruckerin erklärt technische und rechtliche Fragen rund um die Energiewende verständlich.
- gesundheit, kultur, lifestyle → **Thomas Pichler** (`thomas-pichler`), Ressort Gesundheit, Kultur & Lifestyle. Stil: Lebendig, aber seriös; bei Gesundheit ohne Heilversprechen, mit Verweis auf Fachquellen. Bio: Thomas Pichler betreut Gesundheit, Kultur und Lifestyle. Der Klagenfurter schreibt über Medizin und Pflege ebenso wie über Ausstellungen, Kulinarik und Reisen in Österreich.

Schreibe im Stil der zuständigen Person. `author` im JSON ist ihr Name (Beispiel unten ist Politik; bei anderer Rubrik den passenden Namen setzen).

## SEO (Yoast-Regeln)
- Titel: wichtigstes Keyword ZUERST, so wie gesucht wird („PV-Anlage in Wien: …“, „Überfall in Wien-Favoriten: …“, „Politik Wien: …“), max. ca. 70 Zeichen.
- focus_keyword (1–3 Wörter), keywords (6–10, kurze + Longtail), meta_title (≤47 Zeichen, Keyword zuerst – die Seite hängt „ | Presseinfo“ an, gesamt ≤60), meta_description (130–155 Zeichen, Keyword am Anfang, Handlungsanreiz), slug (Keyword vorne, a-z0-9-, ≤70 Zeichen).
- Fokus-Keyword im ersten Satz und in einer Zwischenüberschrift.
- 1–2 interne Links im Fließtext auf passende bestehende Beiträge: [Ankertext](/artikel/<slug>), beschreibender Ankertext, nur Slugs aus der Datenbank (status='published').
- body 450–750 Wörter, Markdown nur: Absätze mit Leerzeile, interne Links [Text](/artikel/slug), „## “ Zwischenüberschriften (3–5), Listen „- “/„1. “, sparsam **fett**. Keine H1/Tabellen/HTML.
- faq: 2–3 kurze Fragen/Antworten. teaser ≤220 Zeichen.
- image_prompt (Englisch, fotorealistisch, einzigartiges Motiv passend zum Beitrag, österreichischer Kontext, „no text, no logos, no readable signs“, keine realen Personen), image_alt (Deutsch, mit Keyword).
- service: true bei Dienstleister-Themen (PV, Wärmepumpe, Heizung, Sanierung, Fassade, Hausbau, Kran, Abbruch, Pergola/Garten, Gewerbe/Konzession, Immobilien-Angebote) – dann erscheint im Beitrag die Partner-Empfehlung mit Leadformular.

## JSON-Format
{"slug":"","title":"","meta_title":"","meta_description":"","focus_keyword":"","keywords":[],"teaser":"","body":"","category":"politik","topic":"","region":null,"kind":"news","author":"Katharina Moser","source_name":"","source_url":"","published_at":"2026-10-22T08:15:00+02:00","image_prompt":"","image_alt":"","service":false,"faq":[{"q":"","a":""}]}

## Veröffentlichen
1. JSON nach /tmp/beitrag.json schreiben.
2. Bild (wenn Higgsfield-Guthaben reicht): generate_image (16:9, image_prompt), Ergebnis mit curl laden und als
   public/assets/img/artikel/<slug>.webp (1600 px breit, Qualität 78) und <slug>-sm.webp (640 px, Qualität 72) speichern (ImageMagick convert). Ohne Guthaben ohne Bild veröffentlichen (die Seite zeigt dann eine Titelkarte, nie ein doppeltes Foto).
3. node content/new-article.mjs /tmp/beitrag.json  (legt migrations/<zeit>_artikel.sql an; Bild wird automatisch verknüpft, wenn die Datei existiert)
4. git add -A && git commit -m "Artikel: <slug>"; dann pushen und deployen.

## Adressform
Beiträge liegen unter https://www.presseinfo.at/artikel/<slug> (kanonisch, so auch in Sitemap, RSS und internen Links). Die Kurzadresse https://www.presseinfo.at/<slug> leitet per 301 dorthin um.
