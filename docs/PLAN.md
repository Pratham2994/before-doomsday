# Plan

## Product

A dark website that gets someone ready for Avengers: Doomsday (US release December 18, 2026) when they have seen little Marvel. It must work two ways: reading only, or watching only.

- **Titles:** every Marvel movie and series, most needed first. Each has the full story from the first scene to the last, its end credit scenes, and its characters with powers, limits, quirks and where they end up.
- **Video recaps:** only YouTube recaps that were checked through their transcript.
- **Clips:** official clips from the Marvel and studio YouTube channels, placed under the scene that they show.
- **Who's who** and **Guides:** people, Doctor Doom, word list, X-Men timeline, objects, loose ends, whole story on one page.

Done means: every id in `titles.js` has a story file that passes `node scripts/check.mjs`, the recaps page is enough on its own, and all pages work at phone and laptop widths.

Not included: Doomsday leaks or plot spoilers, copied plot text, posters or copied movie stills, accounts, a build step.

## Architecture

```mermaid
flowchart LR
  titles[titles.js: titles, tags, order] --> home[index.html + home.js]
  titles --> read[read.html + read.js]
  stories[story/id.js: one per title or guide] --> read
  videos[recaps.html + recaps.js] --> yt([YouTube])
  read -- picture first, player after a tap --> yt
  people[people.js] --> who[people.html]
  stories --> names[names.js: characters for search] --> home
  done[(localStorage: finished ids)] <--> home
  done <--> read
```

There is no build and no server. `read.html?id=endgame` adds a script tag for `story/endgame.js`, so a page loads only the story it shows and still opens with a double click.

## Parts

| Part | What it does | Status |
|---|---|---|
| Site shell | Home list, filters, search, story order, reading page | done |
| Stories | 128 titles in six need levels | done |
| Recaps page | 28 checked videos, grouped, with two watch plans | done |
| Who's who and guides | 59 people and 6 guides | done |
| Clips | 87 official clips in 39 titles | done |
| Online version | GitHub Pages, https://pratham2994.github.io/before-doomsday/ | done |

## Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-12-12 | Plain HTML, CSS and JS with one script file per story | The owner asked for plain files. One giant page is slow on a phone, and 100+ hand-made pages are hard to fix. |
| 2026-12-12 | Every Marvel title gets a full story, sorted by need with six tags | The owner wants everything, and the tags tell each reader what to skip. |
| 2026-12-12 | Stories are written fresh from detailed sources | Copied wiki text is not ours to publish, and the wikis assume the reader knows everyone. |
| 2026-12-12 | Brand New Day and VisionQuest moved up to Must know | Their last scenes show Doctor Doom at work, which decides where Doomsday starts. |
| 2026-12-12 | Cartoons made before 2019 share a few pages | They have hundreds of episodes and no link to Doomsday. |
| 2026-12-12 | Tag color is the only strong color, on a dark green-black page | The tag must be seen first. Green is Doom's color. |
| 2026-12-12 | Atkinson Hyperlegible Next for text, Big Shoulders for headings | The pages are long reads, and Atkinson was made to be easy to read. |
| 2026-12-13 | GitHub Pages from the `main` branch | It is free, and a push publishes the site. |
| 2026-12-13 | Official YouTube clips instead of scene pictures | Movie stills are not ours to copy. A clip shows more, and the studios allow the embed. |
| 2026-12-13 | A clip shows only its picture until a tap | The page stays fast, and YouTube's player loads only for readers who want it. |
| 2026-12-13 | The topic "marvel's official list" marks 17 titles | Marvel published a list of its own. Yahoo and Deseret News agree on 15 of its entries (Loki is one of them, two seasons here), and Deseret also has VisionQuest. |
