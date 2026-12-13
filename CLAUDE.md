# Before Doomsday

A plain HTML, CSS and JS site that tells every Marvel story in full, sorted by how much it matters for Avengers: Doomsday.

## Commands

- Run: open `index.html` in a browser. There is nothing to install or build. Clips play inside the page only on the live site. YouTube refuses pages opened from a file (error 153), so there a clip opens on YouTube.
- Publish: `git push`. GitHub Pages serves the `main` branch at https://pratham2994.github.io/before-doomsday/.
- Check stories: `node scripts/check.mjs` (missing files, missing sections, broken links between titles). It also rebuilds `names.js`, so run it after every story change.

## Where things live

- `titles.js`: every title, its need level, tags, order, and the guide list. Array order is the need order.
- `story/<id>.js`: the text of one title or guide.
- `names.js`: the character names that the search on the home page uses. Generated.
- `home.js`, `read.js`, `common.js`: the list, the reading page, shared helpers.
- `people.js` and `people.html`: Who's who. `recaps.html`: the checked videos.

## Story format

Each file is one call: ``story(`...`)``. No backticks or `${` inside the text.

- `# Section`, `## Part`, `- list item`, `**bold**`, `[[title-id]]` or `[[title-id|shown words]]`.
- A clip: `> youtube-id | what it shows`, on its own line under the matching paragraph. Only official channels (Marvel Entertainment, Sony Pictures, 20th Century Studios), and no Doomsday trailers.
- A title needs these sections: `# Why it matters`, `# The full story`, `# End credits`, `# Characters`, `# Remember this`.
- A character: `@ Name | role, actor`, then lines such as `powers:`, `limits:`, `quirks:`, `ties:`, `ends:`.

## Project rules

- Write every plot in our own words. Never paste wiki text.
- No Doomsday leaks or plot spoilers. Cast names come only from the official cast.
- The line under a title on the main page (`line` in `titles.js`) never spoils that title or an older one: no deaths, twists, endings or surprise guests. Story pages may tell everything.
- Say **Comics** in bold when a fact comes from the comics and not from a movie or series.
- Simple words, short sentences. The reader may not know who anyone is.

Read `CONTEXT.md` for where things stand, and `docs/PLAN.md` for the product, architecture and decisions.
