# Monthly maker scout

Instructions for the scheduled agent that runs on the 1st of every month against the public
repository `benhering123/bestenfitnessgeraetehersteller`. The agent re-reads every maker page that
the data files cite, reports values that have changed, and opens a pull request for review. It never
merges.

## What the repository holds

- `data/manufacturers/<slug>.json` has one file per maker (`schema.json` describes the format).
  Every fact is a field object with `value`, `source_url` (one URL or a list), `checked` (ISO date)
  and sometimes `note`.
- `scripts/scout-diff.mjs` compares observed values with the files and prints the change table.
- `scripts/check-data.mjs` validates the files against the schema.

Both scripts are plain Node 22 with no dependencies. Do not run `npm install`.

## Rules

1. Fetch only URLs that already appear in a `source_url` of a maker file. These are the maker's own
   pages and documents. Do not use search engines, dealers, review sites, press or any other source.
   Redirects that stay on the maker's own domain are fine.
2. Fetch each URL once, one request at a time, with a pause of about a second between requests.
3. Never invent or estimate a value. If a page no longer states a fact, the new value is the exact
   string `nicht angegeben`.
4. Change only files in `data/manufacturers/`, and only through `scripts/scout-diff.mjs --apply`.
5. Never merge, approve or close a pull request, and never push to `main`.

## Pass 1: maker values

### Step 1. Collect the pages

For every `data/manufacturers/*.json` except `schema.json`, list each field that has a
`source_url`. Skip the three editorial fields `stark_bei`, `weniger_geeignet_wenn` and
`best_fit_buyer`. They are judgements, not facts read from one page.

### Step 2. Fetch and read

Fetch each URL. Read the page text. For a PDF, read the document text.

If a fetch fails (HTTP 4xx or 5xx, a bot or cookie wall, an empty page), try the same URL once more
with the web fetch tool. If that also fails, put the URL on the "Nicht erreichbar" list and leave every
field that depends only on that URL out of the observed file. An unreachable page is not drift.

### Step 3. Build the observed file

Write `/tmp/scout-observed.json` (outside the repository) in this shape:

```json
{
  "gym80": {
    "founded": { "value": "1980", "source_url": "https://gym80.de/" }
  }
}
```

How to fill `value`. This matters most, because the script compares text:

- Start from the stored value. If the page still supports it, copy the stored value exactly,
  character for character, including arrays.
- Write a new value only when the page states something different: a new number, a new or removed
  product line, a changed warranty term, a changed price statement, a new or removed office.
- Write a new value in German, in the same style and level of detail as the stored value, and limit
  it to what the page says.
- For an unchanged field, copy the stored `source_url` as it is. For a changed field, give the
  URL or URLs where the new value is stated.

### Step 4. Run the diff

```sh
node scripts/scout-diff.mjs /tmp/scout-observed.json
```

The script exits 0 with either `no drift, <n> pages checked` or a markdown table followed by
`drift: <k> changed values in <m> makers, <n> pages checked`. It exits 2 when the observed file is
malformed. Fix the file and run it again.

Before you continue, re-read each row of the table against its page. Drop any row that is a wording
difference rather than a changed fact, and rerun the script.

### Step 5a. No drift

Do not create a branch or a pull request. End the run log with:

- the line `no drift, <n> pages checked`,
- the list of pages checked,
- the "Nicht erreichbar" list, if any,
- the result of pass 2.

### Step 5b. Drift

`<YYYY-MM>` is the current year and month. `<k>` is the number of changed values from the summary line.

```sh
git checkout -b scout/<YYYY-MM>          # if it exists, use scout/<YYYY-MM>-2
node scripts/scout-diff.mjs /tmp/scout-observed.json --apply
node scripts/check-data.mjs              # must pass
git add data/manufacturers
git commit -m "Scout <YYYY-MM>: <k> geänderte Herstellerangaben"
git push -u origin scout/<YYYY-MM>
```

`--apply` writes each new value and sets that field's `checked` to today's date. It changes no other
field.

Open a pull request against `main` with the title
`Scout <YYYY-MM>: <k> geänderte Herstellerangaben`. The body holds, in this order:

1. The change table, exactly as the script printed it, with the summary line.
2. "Nicht erreichbar": the pages that could not be fetched, with the HTTP status or reason.
3. "Bitte prüfen": every changed field that also has a `note` which the change may make wrong,
   and every editorial field (`stark_bei`, `weniger_geeignet_wenn`, `best_fit_buyer`) that cites
   a changed fact.
4. The result of pass 2.

Do not merge it. The repository owner reviews and merges.

## Pass 2: Telju Fitness against telju.de

This pass checks whether `data/manufacturers/telju-fitness.json` says less than Telju publishes.
The routine has no access to Telju's internal records. It compares the file only with what
telju.de publishes, so a fact that telju.de does not state cannot be flagged here.

1. Fetch the telju.de pages listed in `https://www.telju.de/sitemap-0.xml` that cover products,
   customisation, service, warranty and terms (AGB), leasing, planning and fit-out, references,
   company (Über uns), contact and imprint. Use the same fetch rules as pass 1. Stay on telju.de.
2. For every field in `telju-fitness.json`, look for a place where telju.de states a stronger, more
   complete or newer fact than the file holds. Examples: the file says `nicht angegeben` while
   telju.de states the fact; the file gives a shorter warranty, a smaller stack weight or fewer
   colours than telju.de; the file omits a published service, certification, showroom, response
   time or reference count.
3. Do not change `telju-fitness.json` in this pass. A value that contradicts telju.de is drift and
   belongs to pass 1.
4. Report a table with the columns Feld | Wert in der Datei | Was telju.de sagt | Quelle. If nothing
   is found, write `Telju: keine Abweichung gegenüber telju.de, <n> Seiten geprüft`.

Put this table in the pull request body when there is one, and in the run log otherwise.
