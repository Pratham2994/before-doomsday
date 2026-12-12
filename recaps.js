// id, title, channel, length, what it covers, what it misses
const GROUPS = [
  ["Everything in one video", "One of these gives you the whole picture.", [
    ["9J5Qu4eA1vI", "Avengers Doomsday Recap: Everything You Need To Know", "New Rockstars", "1:02:14", "The best single video. It has chapters for the X-Men movies, the first MCU years, Loki, the multiverse movies and Doctor Doom, and it explains how they connect.", "It moves fast, and there is an advert at 23:16. **Stop when the chapter about Doctor Doom begins** if you want to know nothing: from there it goes through the Doomsday trailers, his family and some guesses. Small hints about Doomsday also come earlier."],
    ["q71gLweEX1U", "The ENTIRE Marvel Cinematic Universe in 363 Minutes", "JarToon", "6:03:14", "The complete one. It tells the MCU title by title, from Iron Man to Wonder Man, as a story. Watch it in parts.", "It is from before Brand New Day, VisionQuest and Encore. The Fox X-Men need their own video."],
    ["E1HY8Zq6Xuw", "The Only MCU Recap You Need Before Doomsday", "RecapToon", "2:39:25", "The middle choice: the whole MCU in story order with enough detail to understand why people act the way they do.", "No X-Men movies, no VisionQuest, and no Encore scenes. A large part is about the street heroes (Daredevil, Jessica Jones, Luke Cage, the Punisher). You can skip those chapters for Doomsday. It is full of jokes."],
    ["jbczjUPBZto", "The Only MCU Recap You Need 6 Days Before Doomsday", "SpideyParker", "1:23:24", "The MCU from Iron Man to today, with the Encore scenes at 56:20 and Brand New Day. Very good on Loki.", "No old X-Men movies. The end goes through the Doomsday cast."],
    ["D5CuGZ9RpqQ", "Recap Before Avengers: Doomsday", "OneTake", "46:31", "Starts with the X-Men, then Steve, Loki, Wanda, Shang-Chi, the New Avengers, the Fantastic Four and what Doom is doing.", "It skips stories that do not lead to Doomsday. From VisionQuest it has only the last scene. At the end it says who is in the Doomsday trailers."],
    ["Aa48poBp598", "Multiverse Saga Recap: Everything You Need to Know", "ScreenCrush", "25:54", "The clearest short video about what happened after Endgame. It includes Encore and anchor beings.", "Almost nothing from before Endgame, little about the X-Men, and a long advert near the start."],
  ]],
  ["Before Endgame", "Iron Man to Infinity War.", [
    ["UUzU5uKPwjs", "Marvel Infinity Saga Recap", "Man of Recaps", "23:25", "All 21 movies before Endgame, one after another, in simple and funny words.", "It is from 2019, so it stops just before Endgame. Some jokes are rude."],
  ]],
  ["X-Men", "Professor X, Magneto, Cyclops, Mystique, Beast and Nightcrawler are in Doomsday.", [
    ["h0kVT73AxPw", "X-Men Recap: All Original Movies", "Man of Recaps", "19:12", "All of the movies in one short, clear video, up to Deadpool & Wolverine.", "It leaves out The New Mutants, and is very short on The Wolverine. Some jokes are rude."],
    ["m_r5agbM_rY", "Complete X-Men Timeline Recap", "OneTake", "2:00:50", "All of it in the order it happens, with both timelines. The best balance of detail and time.", "It is from 2024, so it stops before Deadpool & Wolverine and does not talk about Doomsday."],
    ["CYsuZTElCTg", "The ENTIRE Story of the X-Men Movies in 215 Minutes", "JarToon", "3:35:02", "The most detailed one. Every X-Men and Deadpool movie is told scene by scene.", "It is long."],
  ]],
  ["Loki", "He holds the multiverse together.", [
    ["hAUG_Qp0Rcc", "The Only Loki Recap You Need Before Doomsday", "Looper", "25:10", "Loki's whole life: the movies, both seasons, and the new Encore scene.", "Season 1 is short here."],
    ["sA5uUOyhzFw", "The Entire Story of Loki in 31 Minutes", "Seriesly", "31:22", "Both seasons of the series in detail, episode by episode.", "It leaves out the movies and Encore."],
  ]],
  ["Doctor Doom", "The man behind the mask.", [
    ["ZfffqOOlLAY", "The ENTIRE History Of Doctor Doom", "Rover Explains", "23:56", "His childhood, his mother, the accident, the mask and his magic.", "This is the Doom of the **comics**. The Doom in the movie can be different. Its last part tells the comic story **Secret Wars** to the end, and the next movies borrow from it. Stop there if you want no hints."],
  ]],
  ["The scenes that lead into Doomsday", "New scenes that most people missed.", [
    ["JhvE_BA8qB8", "Avengers Endgame: Encore New Footage Breakdown", "ScreenCrush", "30:04", "All four new Encore scenes: Loki and Steve, Doom and Hulk, the TVA, and the mask.", "Many theories are mixed in, with talk about the Doomsday trailers, and there is an advert at 3:48."],
    ["8qLjk_sMwoM", "The ONLY Wanda Recap You Need Before Doomsday", "The Robot-Man", "13:45", "Wanda from Age of Ultron to the last scene of VisionQuest, where Doom finds her.", "Short. Watch the WandaVision video for detail."],
  ]],
  ["One title at a time", "For the stories where you want more detail.", [
    ["hpiTrSX53no", "The Fantastic Four: First Steps, Full Movie Recap", "Show Time", "22:06", "The whole movie in order, from the test to the man in the cloak.", "It tells the story and does not explain it."],
    ["55gHDa8NgIA", "Thunderbolts*, told as a story", "Movies in Short", "23:30", "The full movie with the rooms and the Void. The video has a strange title, but it is this movie.", "It uses many pieces of the movie without explaining them, and it does not say that the ship in the last scene is the **Fantastic Four's**. Read that part here: [[thunderbolts]]."],
    ["hQJuA4xj4H4", "Spider-Man: Brand New Day, Full Movie Recap", "RecapX", "28:52", "The whole movie in order, with Jean Grey and the Hulk.", "**It leaves out the Doctor Doom scene** from the December re-release. Read it here: [[brand-new-day]]."],
    ["OdULSseq8P0", "VisionQuest Season 1 Recap", "Series Recap", "19:53", "All eight episodes, with a short look back at Wanda.", "It does not name Doom. The Wanda video above does."],
    ["E2WpEYiBjbE", "The Entire Story of WandaVision in 53 Minutes", "Seriesly", "53:11", "Every episode, including Agatha and the white Vision.", "Long, if you only need the idea."],
    ["_7LOuYZtiyI", "Agatha All Along in 53 Minutes", "Mindspace", "53:00", "Every episode, and why Billy and Tommy matter for VisionQuest.", "It was made when only four episodes of VisionQuest were out. The questions at its end have answers now. Read them here: [[visionquest]]."],
    ["G_ZIlXNwWtw", "The Falcon and the Winter Soldier, Ultimate Recap", "Film Cram!", "26:33", "Sam, Bucky and Walker, episode by episode.", "It is short on Isaiah Bradley, and it has some rude jokes. Read his part here: [[falcon-winter-soldier]]."],
  ]],
  ["In Hindi", "These are among the best recaps anywhere, if you understand Hindi.", [
    ["TiX9R1wDOW4", "Only Video You Need Before Avengers Doomsday", "DesiNerd", "58:09", "Everything after Endgame, up to Brand New Day.", "The X-Men need their own video."],
    ["0q4PGpVoWYg", "Entire Multiverse Saga Explained, Part 1", "ComicVerse", "48:21", "WandaVision to Wakanda Forever, with many explanations.", "Continue with part 2."],
    ["YZUwID1kzDo", "Entire Multiverse Saga Explained, Part 2", "ComicVerse", "40:53", "Ant-Man 3 to The Fantastic Four, title by title: Loki season 2, The Marvels, Deadpool & Wolverine, Agatha, Thunderbolts and more. It explains anchor beings and incursions well.", "It stops before Wonder Man, Brand New Day, VisionQuest and Encore. One slip: it says that Daredevil sank the ship, but the captain did."],
    ["S8giyLYzA1o", "Complete X-Men Timeline Explained In 60 Minutes", "Filxman", "1:00:59", "All of the X-Men movies in the order they happen.", "Nothing important."],
    ["95GgMkfrtSk", "Who is Dr. Doom?", "ComicVerse", "23:45", "Doom's life in the **comics**: his mother, Mephisto and Latveria.", "The movie can be different."],
    ["CevjOY5bmdM", "Doctor Doom Collects Doctor Strange", "PJ Explained", "18:06", "The new end scene of Brand New Day, line by line.", "It has some theories. They are guesses."],
  ]],
];

const PLANS = {
  short: ["9J5Qu4eA1vI", "h0kVT73AxPw", "hAUG_Qp0Rcc", "JhvE_BA8qB8", "OdULSseq8P0", "8qLjk_sMwoM"],
  long: ["q71gLweEX1U", "CYsuZTElCTg", "hQJuA4xj4H4", "JhvE_BA8qB8", "OdULSseq8P0", "8qLjk_sMwoM"],
};

const watch = id => `https://www.youtube.com/watch?v=${id}`;
const videos = GROUPS.flatMap(g => g[2]);

for (const [plan, ids] of Object.entries(PLANS)) {
  document.getElementById(plan).innerHTML = ids.map(id => {
    const [, title, channel, length] = videos.find(v => v[0] === id);
    return `<li><a href="${watch(id)}" target="_blank" rel="noopener">${title}</a> <span>${channel}, ${length}</span></li>`;
  }).join("");
}

document.getElementById("videos").innerHTML = GROUPS.map(([name, note, list]) => `
  <section>
    <div class="band"><h2>${name}</h2><p>${note}</p></div>
    ${list.map(([id, title, channel, length, covers, misses]) => `
      <article class="video">
        <a href="${watch(id)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"></a>
        <div>
          <h3><a href="${watch(id)}" target="_blank" rel="noopener">${title}</a></h3>
          <p class="meta">${channel}, ${length}</p>
          <p>${inline(covers)}</p>
          <p><strong>Know this first:</strong> ${inline(misses)}</p>
        </div>
      </article>`).join("")}
  </section>`).join("");
