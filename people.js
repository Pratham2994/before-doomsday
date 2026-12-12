// name, who, powers, limits, quirks, now
const TEAMS = [
  ["The enemy", [
    ["Victor von Doom (Doctor Doom)", "Robert Downey Jr. Ruler of Latveria on Earth-828", "Genius, magic, armor that he makes himself, and travel between universes.", "Nobody has shown one yet.", "Takes off his mask for a child. Speaks coldly. He does not kill the people he wants, he collects them.", "He started the incursions and has taken Bruce Banner. Strange says that he has taken Captain Marvel too. He found Wanda. Read [[guide-doom]]."],
  ]],
  ["The first Avengers", [
    ["Steve Rogers", "Chris Evans. The first Captain America", "The best body a human can have: strong, fast, quick to heal. Worthy of Mjolnir.", "He can be hurt like a man, and he retired.", "Cannot walk past a bully. Keeps getting up.", "He lived in the 1940s with Peggy. Loki knocked on their door in [[endgame|Encore]]."],
    ["Thor", "Chris Hemsworth. God of thunder", "Lightning from his own body, flight, huge strength, Mjolnir.", "Grief. He has lost almost everybody.", "Talks to his weapons. Loud, warm and a little sad.", "Travels with his adopted daughter Love. See [[love-and-thunder]]."],
    ["Loki", "Tom Hiddleston. God of mischief, now keeper of time", "Illusions, shape changing, moving through time, holding all timelines.", "If he lets go of the timelines, they die. How he can leave is not explained.", "Big speeches. He fears being alone.", "At the end of time, and then at Steve's door. See [[loki-2]]."],
    ["Scott Lang (Ant-Man)", "Paul Rudd. Former thief", "Shrinks, grows into a giant, talks to ants.", "He cannot stay a giant for long.", "Talks too much and knows every movie.", "Lives in San Francisco. See [[quantumania]]."],
    ["Peggy Carter", "Hayley Atwell. Founder of S.H.I.E.L.D.", "None. A great spy and shot.", "She is a normal human.", "Red lipstick, no patience for fools.", "With Steve in the past. See [[first-avenger]] and [[agent-carter]]."],
  ]],
  ["Sam's Avengers and their friends", [
    ["Sam Wilson (Captain America)", "Anthony Mackie", "None in his body. Vibranium wings, small drones, the shield.", "He can die from one bullet.", "Talks first, fights second.", "Building his own Avengers. He is in a legal fight with the New Avengers over the name. See [[brave-new-world]]."],
    ["Joaquin Torres (Falcon)", "Danny Ramirez", "None. Wings and computers.", "Takes too many risks.", "Cheerful, talks a lot.", "Healed from a fall into the sea, on Sam's team."],
    ["Shang-Chi", "Simu Liu. Master of martial arts", "The Ten Rings: blasts, shields, long jumps.", "Human without the rings.", "Karaoke, jokes, avoids hard talks.", "An Avenger. His rings send a signal to someone. See [[shang-chi]]."],
    ["Cassie Lang", "Kathryn Newton. Scott's daughter", "A suit like her father's.", "Little experience.", "Gets arrested for good causes.", "A hero since [[quantumania]]."],
    ["Kate Bishop (Hawkeye)", "Hailee Steinfeld", "None. A great archer.", "Young and careless.", "Never stops talking.", "Kamala Khan asked her to join a young team. See [[hawkeye]]."],
  ]],
  ["The New Avengers", [
    ["Yelena Belova (Black Widow)", "Florence Pugh. Leader", "None. A perfect killer by training.", "Deep sadness and guilt.", "Dry jokes, macaroni, animals.", "Runs the team from the old Avengers Tower. See [[thunderbolts]]."],
    ["Bucky Barnes (Winter Soldier)", "Sebastian Stan", "Super soldier, metal arm.", "Carries what Hydra made him do.", "Stares and says little.", "The most experienced member. He and Sam have fallen out over the team's name."],
    ["Alexei Shostakov (Red Guardian)", "David Harbour", "Russian super soldier.", "Age and his mouth.", "Wants to be loved by everyone.", "Proud member and fan of his own team."],
    ["John Walker (U.S. Agent)", "Wyatt Russell", "Super soldier, shield.", "Anger and pride.", "Pretends that all is well at home.", "On the team. He once killed a man in public, see [[falcon-winter-soldier]]."],
    ["Ava Starr (Ghost)", "Hannah John-Kamen", "Walks through walls, turns invisible.", "Only for a short time.", "Always half out of the door.", "On the team. See [[ant-man-wasp]]."],
    ["Bob Reynolds (Sentry, the Void)", "Lewis Pullman", "Flight, endless strength, moves things by thought. The Void turns people into shadows.", "His dark half comes with the power.", "Soft voice, likes to clean and read.", "Does not use his power. He may be stronger than all of the Avengers together."],
  ]],
  ["The Fantastic Four, from Earth-828", [
    ["Reed Richards (Mister Fantastic)", "Pedro Pascal", "Stretches. Perhaps the smartest man anywhere.", "Thinks about every bad possibility.", "Equations on every wall.", "His ship has come to Earth-616. See [[first-steps]]."],
    ["Sue Storm (Invisible Woman)", "Vanessa Kirby", "Turns invisible, makes force fields. The strongest of the four.", "Large fields can kill her.", "The calm one whom leaders listen to.", "Mother of Franklin. Doom visited her home."],
    ["Ben Grimm (The Thing)", "Ebon Moss-Bachrach", "Stone body, huge strength.", "He cannot change back.", "Cooks, good with children.", "Reed's oldest friend."],
    ["Johnny Storm (Human Torch)", "Joseph Quinn", "Fire and flight.", "Needs air.", "Likes attention, very clever.", "Sue's brother."],
  ]],
  ["The X-Men, from Earth-10005", [
    ["Charles Xavier (Professor X)", "Patrick Stewart", "Reads and controls minds. With Cerebro he can reach everyone on Earth.", "Cannot walk. Certain helmets block him.", "Believes in people. Hides hard truths.", "He has died and come back more than once. See [[guide-x-men]]."],
    ["Erik Lehnsherr (Magneto)", "Ian McKellen", "Controls all metal.", "Old. Plastic and wood stop him.", "Elegant, plays chess, trusts no government.", "The official cast text calls him a member of the X-Men now."],
    ["Scott Summers (Cyclops)", "James Marsden", "Beams of force from his eyes.", "He cannot turn them off without his visor.", "Serious, born to lead.", "Died in [[last-stand]], alive again since [[days-of-future-past]]."],
    ["Hank McCoy (Beast)", "Kelsey Grammer", "Strong and quick like an ape, great scientist.", "He wishes he looked normal.", "Quotes books while he fights.", "Last seen next to Monica Rambeau in [[the-marvels]]."],
    ["Kurt Wagner (Nightcrawler)", "Alan Cumming", "Disappears in smoke and appears elsewhere.", "He must know where he is going.", "Prays, was in a circus, very gentle.", "Not seen since [[x2]]."],
    ["Raven Darkholme (Mystique)", "Rebecca Romijn", "Copies any person.", "She copies looks, and not powers.", "Almost never speaks.", "The official cast text calls her a member of the X-Men now."],
    ["Remy LeBeau (Gambit)", "Channing Tatum", "Charges cards so they explode.", "He must touch the object.", "Nobody understands his accent.", "Was stuck in the Void. Now with the X-Men. See [[deadpool-wolverine]]."],
  ]],
  ["Wakanda and Talokan", [
    ["Shuri (Black Panther)", "Letitia Wright", "Strength and speed from the herb, vibranium suit, genius.", "Grief turns into anger.", "Trusts science.", "Protects Wakanda. See [[wakanda-forever]]."],
    ["M'Baku", "Winston Duke. King of Wakanda", "None. Very strong.", "Human.", "Loud jokes, wise advice, vegetarian.", "Took the throne while Shuri was away."],
    ["Namor", "Tenoch Huerta Mejia. King of Talokan", "Great strength in water, flight, long life. A mutant.", "Dry heat makes him weak.", "Polite and proud.", "At peace with Wakanda for now."],
    ["Namora", "Mabel Cadena", "Strong, breathes under water.", "Needs water on land.", "Does not like the peace.", "Namor's right hand."],
    ["Attuma", "Alex Livinalli", "Very strong warrior.", "Needs water on land.", "Loves a good fight.", "Fights for Namor."],
  ]],
  ["Important, but not in the official cast list", [
    ["Wanda Maximoff (Scarlet Witch)", "Elizabeth Olsen", "Changes reality, enters minds.", "Grief.", "Soft voice.", "**Alive.** Doom found her under a mountain in [[visionquest]]."],
    ["Bruce Banner (Hulk)", "Mark Ruffalo", "Endless strength when angry.", "He does not control this angrier Hulk.", "Shy and polite as Bruce.", "**Taken by Doom** in [[endgame|Encore]]."],
    ["Carol Danvers (Captain Marvel)", "Brie Larson", "Flies through space, takes in energy.", "Does everything alone.", "Dry humor.", "**Taken by Doom,** says Strange in [[brand-new-day]]. No scene shows it."],
    ["Stephen Strange", "Benedict Cumberbatch", "Master of magic.", "The Darkhold gave him a third eye.", "Always wants to hold the knife.", "**Attacked by Doom** in [[brand-new-day]]."],
    ["Wong", "Benedict Wong. Sorcerer Supreme", "Great magic.", "Human.", "Serious, loves pop songs.", "**Attacked by Doom** together with Strange."],
    ["Franklin Richards", "Son of Reed and Sue", "The Power Cosmic. He brought his mother back from death.", "He is a small child.", "Trusts strangers.", "Doom was with him in [[first-steps]]."],
    ["Love", "India Rose Hemsworth. Thor's adopted daughter", "The power of Eternity: beams, strength.", "A child.", "Stubborn.", "With Thor. The actress returns in Doomsday."],
    ["Peter Parker (Spider-Man)", "Tom Holland", "Strength, webs, sense for danger.", "Nobody remembers him.", "Jokes when he is nervous.", "Last seen somewhere in space, in [[brand-new-day]]."],
    ["Jean Grey of Earth-616", "Sadie Sink", "Controls minds, moves between bodies.", "Anger.", "Mocks people through other people.", "Left New York. She is not the Jean of the old X-Men movies."],
    ["Jean Grey of Earth-10005", "Famke Janssen", "Mind powers, and the Phoenix.", "The Phoenix takes over.", "Kind, until she is not.", "Alive at the end of [[days-of-future-past]]."],
    ["Vision", "Paul Bettany", "Flies, walks through walls, talks to machines.", "Adamantium bullets.", "Very polite and literal.", "Back with his sons in [[visionquest]]."],
    ["Billy Maximoff (Wiccan)", "Joe Locke", "Magic.", "Young.", "Writes lists of movies and songs.", "Alive, see [[agatha]]."],
    ["Tommy Maximoff", "Ruaridh Mollica", "Super speed.", "Afraid of water.", "Steals.", "With Vision."],
    ["Monica Rambeau", "Teyonah Parris", "Sees and takes in energy.", "Alone.", "Scientific and calm.", "Stuck in a universe with Beast, see [[the-marvels]]."],
    ["Kamala Khan (Ms. Marvel)", "Iman Vellani", "Makes shapes from hard light. A mutant.", "Young.", "The biggest fan of everybody.", "Collecting young heroes."],
    ["Wade Wilson (Deadpool)", "Ryan Reynolds", "Heals from anything.", "Nobody takes him seriously.", "Talks to you.", "Alive on Earth-10005."],
    ["Logan (Wolverine), a variant", "Hugh Jackman", "Heals, claws.", "Guilt.", "Bad temper, good heart.", "Lives in Deadpool's world."],
    ["Ultron", "James Spader", "A machine mind with a new body.", "In love with Jocasta.", "Witty and proud.", "Free since [[visionquest]]."],
    ["Mobius and Ouroboros", "Owen Wilson and Ke Huy Quan. TVA", "None.", "They can only watch.", "Pie, and a handbook.", "They saw three thousand universes in danger."],
    ["Valentina Allegra de Fontaine", "Julia Louis-Dreyfus", "None. Power and secrets.", "Her own team owns her.", "Jokes while she hurts people.", "Runs the New Avengers on paper."],
  ]],
  ["Dead, so do not wait for them", [
    ["Tony Stark (Iron Man)", "Robert Downey Jr.", "His suit.", "He was human.", "Jokes and nicknames.", "Died in [[endgame]]. **Doom has his face and is a different man.**"],
    ["Natasha Romanoff (Black Widow)", "Scarlett Johansson", "None.", "", "Dry and loyal.", "Died on Vormir in [[endgame]]."],
    ["T'Challa (Black Panther)", "Chadwick Boseman", "The herb.", "", "Calm and kind.", "Died of an illness before [[wakanda-forever]]."],
    ["Thanos", "Josh Brolin", "The Infinity Stones.", "", "Polite.", "Died twice."],
    ["Logan (Wolverine) of Earth-10005", "Hugh Jackman", "Healing, claws.", "", "", "Died in [[logan]]."],
    ["The main Loki", "Tom Hiddleston", "", "", "", "Died in [[infinity-war]]. The living Loki is from 2012."],
  ]],
];

const FIELDS = ["Powers", "Limits", "Quirks", "Now"];
const people = document.getElementById("people");
const names = document.getElementById("names");
const find = document.getElementById("find");

if (history.state) find.value = history.state.text;

function render() {
  history.replaceState({ text: find.value }, "");
  const words = plain(find.value).trim();
  const shown = TEAMS
    .map(([team, list]) => [team, list.filter(p => plain([team, ...p].join(" ")).includes(words))])
    .filter(([, list]) => list.length);
  const anchor = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  names.innerHTML = shown.map(([team, list]) => `
    <li><a href="#${anchor(team)}"><strong>${team}</strong></a></li>
    ${list.map(([name]) => `<li class="sub"><a href="#${anchor(name)}">${escapeHtml(name)}</a></li>`).join("")}`).join("");
  people.innerHTML = shown.map(([team, list]) => `
    <h2 id="${anchor(team)}">${team}</h2>
    ${list.map(([name, who, ...facts]) => `
      <section class="person-card">
        <h3 id="${anchor(name)}">${escapeHtml(name)}</h3>
        <p class="role">${escapeHtml(who)}</p>
        <dl>${facts.map((f, i) => f && `<dt>${FIELDS[i]}</dt><dd>${inline(f)}</dd>`).join("")}</dl>
      </section>`).join("")}`).join("") || `<p>Nobody found. Try another name.</p>`;
  markPlace();
}

find.addEventListener("input", render);
for (const type of ["scroll", "hashchange"]) addEventListener(type, markPlace);
render();
