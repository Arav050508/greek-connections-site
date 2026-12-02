/* ---------- Puzzle data ----------
   Each puzzle: 4 groups of 4 tiles (colors 0-3 = yellow, green, blue, purple, easiest to hardest),
   plus herrings: tiles that tempt a second group. Add a puzzle by adding another object to PUZZLES. */
var PUZZLES = [
  {
    "id": "p1",
    "label": "Puzzle 1",
    "groups": [
      {
        "id": "g0",
        "color": 0,
        "title": "Hosts who play by the ritual",
        "tiles": [
          "Nestor",
          "Menelaus",
          "Arete",
          "Eurycleia"
        ],
        "note": "Each carries out the ritual of hospitality: Nestor and Menelaus run the courts that the course calls a foil for disordered Ithaca (Odyssey 3 and 4), Arete extends xeinia to Odysseus after Nausicaa's advice (Odyssey 7), and Eurycleia's footwashing of the disguised beggar is both a hospitality ritual and a recognition (Odyssey 19)."
      },
      {
        "id": "g1",
        "color": 1,
        "title": "Hosts who treat the stranger as prey or a nuisance",
        "tiles": [
          "Cyclops",
          "Laestrygonians",
          "Cicones",
          "Suitors"
        ],
        "note": "Each lacks the ritual: the Cicones attack by force (Odyssey 9), the Cyclops and the Laestrygonians eat Odysseus' men (Odyssey 9 and 10), and the suitors, the barbarians within Ithaca, ignore Athena in disguise as a guest until Telemachus apologizes (Odyssey 1)."
      },
      {
        "id": "g2",
        "color": 2,
        "title": "Too much of a good thing",
        "tiles": [
          "Lotus Eaters",
          "Sirens",
          "Calypso",
          "Cattle of the Sun"
        ],
        "note": "On the course's chart of xeinia in the wanderings, these are excess: the Lotus Eaters offer forgetfulness (Odyssey 9), the Sirens offer song and a return to the kleos of Troy (Odyssey 12), Calypso offers immortality and hides Odysseus away (Odyssey 5), and the Cattle of the Sun tempt the crew into forbidden eating (Odyssey 12)."
      },
      {
        "id": "g3",
        "color": 3,
        "title": "Perfect hosts with a catch",
        "tiles": [
          "Circe",
          "Aeolus",
          "Helen",
          "Alcinous"
        ],
        "note": "Each welcomes with something held back: Circe feasts Odysseus' men and drugs the meal (Odyssey 10), Aeolus feasts them and then reverses the welcome, which the course calls xeinia reversed (Odyssey 10), Helen puts a drug in the wine to bring forgetfulness of every ill (Odyssey 4), and the Phaeacians under Alcinous give lavish gifts but know they will never see Odysseus again (Odyssey 7 and 13)."
      }
    ],
    "herrings": [
      {
        "tile": "Circe",
        "tempts": "g2",
        "why": "Her feast looks like the pleasure group, and the course puts her under excess. But the welcome is a trap that turns men into pigs."
      },
      {
        "tile": "Aeolus",
        "tempts": "g2",
        "why": "He feasts Odysseus' crew, which looks like too much of a good thing. His welcome is the one that reverses."
      },
      {
        "tile": "Suitors",
        "tempts": "g2",
        "why": "They feast without limit in Odysseus' house, so they look like the too-much group. They are the barbarians within: they do not know how to receive a stranger."
      },
      {
        "tile": "Alcinous",
        "tempts": "g0",
        "why": "He feasts Odysseus, sends him home with gifts and looks like a model host. The gifts are given by people who know they will never see him again."
      },
      {
        "tile": "Helen",
        "tempts": "g0",
        "why": "She is a host at Sparta beside Menelaus, so she looks like part of the model courts. The drug she puts in the wine is the catch."
      },
      {
        "tile": "Menelaus",
        "tempts": "g3",
        "why": "He is Helen's husband and hosts Telemachus in her court, so he looks tied to her drug. He belongs with the hosts who follow the ritual."
      },
      {
        "tile": "Cattle of the Sun",
        "tempts": "g1",
        "why": "The crew eat what is forbidden, so it looks like violence against a host. It is the course's example of excess, appetite against self-control."
      }
    ]
  },
  {
    "id": "p2",
    "label": "Puzzle 2",
    "groups": [
      {
        "id": "g0",
        "color": 0,
        "title": "Steps of the xeinia ritual",
        "tiles": [
          "Come in",
          "Feed and bathe",
          "Who are you?",
          "Parting gift"
        ],
        "note": "The course gives xeinia, \"shorthand for justice,\" in five steps: come in, let us feed and bathe you, who are you, take this parting gift, and I look forward to your reciprocating (Odyssey 1 slides). The Cyclops episode is the course's key test of how complicated those steps become (Odyssey 9)."
      },
      {
        "id": "g1",
        "color": 1,
        "title": "Odysseus leads well",
        "tiles": [
          "Feeds his men",
          "Picks twelve scouts",
          "Ismarian wine",
          "Foresight"
        ],
        "note": "The course credits Odysseus with positive leadership: he takes charge of feeding his men (9.146–62), selects twelve of the best men for reconnaissance (9.167–205), and takes rare Ismarian wine with the premonition that they may meet \"a man of great might\" (9.204)."
      },
      {
        "id": "g2",
        "color": 2,
        "title": "Odysseus's failures in the cave",
        "tiles": [
          "Eats the Cyclops' food",
          "Ignores his crew",
          "Expects a gift",
          "Gives his name"
        ],
        "note": "The course's negative column: Odysseus violates xeinia by consuming the Cyclops' food, does not heed the warning of his crew (\"It would have been far better / If I had,\" 9.216–18), expects a guest-gift despite his own violation, and recklessly discloses his name, which draws the Cyclops' curse. Rainer Friedrich disputes the first tile: \"the textual evidence for this interpretation is simply too tenuous\" (128 n. 17)."
      },
      {
        "id": "g3",
        "color": 3,
        "title": "The Cyclops inverts the ritual",
        "tiles": [
          "Eats his guests",
          "Brute force",
          "Scorns Zeus",
          "Seals the cave"
        ],
        "note": "In Friedrich's words, \"instead of inviting his guests to eat, he eats his guests\" (128). He answers Odysseus's appeal to Zeus Xenios with contempt (9.269–79), and the course sets his bia, brute force, against Odysseus's mētis (Odyssey 9). The slides ask us to measure Odysseus's violation of xeinia against cannibalism."
      }
    ],
    "herrings": [
      {
        "tile": "Expects a gift",
        "tempts": "g0",
        "why": "It is step four of the ritual, so it looks like part of the steps. Here it is a guest who demands the gift while breaking the rules himself."
      },
      {
        "tile": "Parting gift",
        "tempts": "g2",
        "why": "It looks like the gift Odysseus expects. The tile is the host's step, which the Cyclops never takes."
      },
      {
        "tile": "Gives his name",
        "tempts": "g0",
        "why": "It answers \"Who are you?\", so it looks tied to the ritual. His disclosure is reckless, and it draws the curse."
      },
      {
        "tile": "Who are you?",
        "tempts": "g2",
        "why": "The name trick (Outis, Nobody) makes the question look like Odysseus's own move. It is the host's third step."
      },
      {
        "tile": "Feeds his men",
        "tempts": "g0",
        "why": "It looks like \"Feed and bathe.\" It is Odysseus feeding his crew, a leadership act, not a host feeding a guest."
      },
      {
        "tile": "Eats his guests",
        "tempts": "g0",
        "why": "It is an inverted feeding, so it looks like the ritual's feeding step. It is the Cyclops's violation."
      },
      {
        "tile": "Eats the Cyclops' food",
        "tempts": "g3",
        "why": "Eating is the theme of the group about the Cyclops. This meal is the guest's alleged breach."
      },
      {
        "tile": "Ignores his crew",
        "tempts": "g1",
        "why": "Foresight and ignored warnings both concern judgment. This tile is the failure, not the strength."
      }
    ]
  },
  {
    "id": "p3",
    "label": "Puzzle 3",
    "groups": [
      {
        "id": "g0",
        "color": 0,
        "title": "The barbarians within: the suitors",
        "tiles": [
          "Insults",
          "Antinous",
          "Feasting",
          "Power vacuum"
        ],
        "note": "The course says that before the strangers of the wanderings we meet \"the barbarians within: the suitors\" (Odyssey 1). The home is in crisis, with a power vacuum in the absence of its master (Odyssey 1–4), the suitors feast on the household, and Antinous is one of the men to whom Odysseus tells a Cretan lie (Odyssey 17)."
      },
      {
        "id": "g1",
        "color": 1,
        "title": "Athena's orders to the guest",
        "tiles": [
          "Endure",
          "Silence",
          "Disguise",
          "Pain"
        ],
        "note": "Athena commands the returned Odysseus: \"And you do have to endure, / And not tell anyone, man or woman, / That you have come home from your wanderings. / No, you must suffer in silence and take a beating\" (13.317–21), and she \"wanted pain / To sink deeper into Odysseus' bones\" (18.377–81)."
      },
      {
        "id": "g2",
        "color": 2,
        "title": "Recognition scenes that are also xeinia",
        "tiles": [
          "Footwashing",
          "Who are you?",
          "Trading stories",
          "Cretan lie"
        ],
        "note": "In Book 19 the course reads Eurycleia's footwashing as a xeinia ritual and Penelope's questioning of the beggar as xeinia too: they trade stories, hers of weaving Laertes' robe (19.154–75), his the Cretan lie (19.179–220), a lie the course says carries \"xeinia and violations.\""
      },
      {
        "id": "g3",
        "color": 3,
        "title": "Proofs of who he is",
        "tiles": [
          "Scar",
          "Rooted bed",
          "Cloak and brooch",
          "Orchard trees"
        ],
        "note": "Recognition runs on tokens: the scar from the boar hunt that Eurycleia finds (Odyssey 19), the rooted bed that proves his identity to Penelope (23.217–30), the cloak and brooch he describes in the Cretan lie (Odyssey 19), and the orchard trees he names for Laertes (Odyssey 24)."
      }
    ],
    "herrings": [
      {
        "tile": "Footwashing",
        "tempts": "g3",
        "why": "It is where the scar is found, so it looks like a proof. It is the hospitality ritual that carries the recognition."
      },
      {
        "tile": "Scar",
        "tempts": "g2",
        "why": "It is discovered during the footwashing, so it looks like part of that scene. It is the proof itself."
      },
      {
        "tile": "Cretan lie",
        "tempts": "g1",
        "why": "He tells it to Athena in disguise, so it looks like part of her orders. It belongs to the guest-and-host exchange with Penelope."
      },
      {
        "tile": "Antinous",
        "tempts": "g2",
        "why": "The Cretan lie is told to him, so he looks tied to the stories. He is a suitor."
      },
      {
        "tile": "Insults",
        "tempts": "g1",
        "why": "Athena keeps the suitors insulting him, so it looks like her doing. The insults are the suitors' own breach of hospitality."
      },
      {
        "tile": "Pain",
        "tempts": "g0",
        "why": "The suitors cause it, so it looks like their group. In the verse it is what Athena wants to sink deeper."
      },
      {
        "tile": "Cloak and brooch",
        "tempts": "g2",
        "why": "They appear in the Cretan lie, so they look like part of that exchange. They are tokens of identity."
      }
    ]
  },
  {
    "id": "p4",
    "label": "Puzzle 4",
    "groups": [
      {
        "id": "g0",
        "color": 0,
        "title": "Women in the Persian account of the quarrel",
        "tiles": [
          "Io",
          "Europa",
          "Medea",
          "Helen"
        ],
        "note": "The Persians and Phoenicians say the quarrel began with women taken in turn: Io (a Greek stolen by a Phoenician), Europa (a Phoenician stolen by a Greek), Medea (a Colchian stolen by a Greek), and Helen (a Greek stolen by a Trojan). Wars start \"via traffic in women\" (Herodotus 1.1–5). In the myth, Paris was Menelaus's guest and Jason was received in Colchis, so each theft breaks xeinia."
      },
      {
        "id": "g1",
        "color": 1,
        "title": "Who Medea works on",
        "tiles": [
          "Creon",
          "Aegeus",
          "Jason",
          "The princess"
        ],
        "note": "She imitates Creon's values to out-Greek a Greek and wins a day (Medea 271–356), secures refuge from Aegeus by an oath (663–758), deceives Jason with a cunning surrender (864–975), and kills the princess with a robe (1136–1230)."
      },
      {
        "id": "g2",
        "color": 2,
        "title": "Xeinia turned into a weapon",
        "tiles": [
          "Oath",
          "Supplication",
          "Flattery",
          "Gift"
        ],
        "note": "Medea uses the ritual's own moves: the oath Aegeus swears, the suppliant's plea to Creon, flattery she admits is calculated (\"Do you think I ever would have fawned on that man / Unless I had some end to gain or profit in it?\" 368–69), and the gift of the robe the princess accepts: \"She took the gorgeous robe and dressed herself in it\" (1157–58)."
      },
      {
        "id": "g3",
        "color": 3,
        "title": "What the stranger brings to Corinth",
        "tiles": [
          "Broken oaths",
          "Strange land",
          "Mimicry",
          "Exile"
        ],
        "note": "The course frames her as the victim of broken oaths, a stranger in a strange land, and a barbarian who survives by social mimicry, taking hold of \"Greekness\" and using it against the Greeks in their own land. Her dishonor is abandonment by her husband (Medea slides)."
      }
    ],
    "herrings": [
      {
        "tile": "Medea",
        "tempts": "g3",
        "why": "She is the stranger, so she looks like part of the stranger group. In this puzzle she is also one of the women taken."
      },
      {
        "tile": "Oath",
        "tempts": "g3",
        "why": "Jason's broken oaths drive the play, so it looks tied to the stranger group. Here it is a ritual Medea exploits."
      },
      {
        "tile": "Broken oaths",
        "tempts": "g2",
        "why": "It looks like the oath tile. It is what Jason did to her, not what she does."
      },
      {
        "tile": "Jason",
        "tempts": "g3",
        "why": "He is the oath-breaker, so he looks tied to the broken oaths. He is one of the men she works on."
      },
      {
        "tile": "Aegeus",
        "tempts": "g2",
        "why": "He swears the oath, so he looks like part of the weapon. He is a man Medea works on."
      },
      {
        "tile": "Creon",
        "tempts": "g3",
        "why": "He banishes her, so he looks tied to exile. He is a man she wins over."
      },
      {
        "tile": "The princess",
        "tempts": "g2",
        "why": "She receives the gift, so she looks like part of that group. She is the person Medea works on."
      },
      {
        "tile": "Flattery",
        "tempts": "g1",
        "why": "She flatters Creon and Jason, so it looks tied to them. It is her tool."
      }
    ]
  }
];

/* ---------- State ---------- */
var state = null;
var $ = function (id) { return document.getElementById(id); };

function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function groupOf(p, tile) {
  for (var i = 0; i < p.groups.length; i++) if (p.groups[i].tiles.indexOf(tile) > -1) return p.groups[i];
}
function groupById(p, id) {
  for (var i = 0; i < p.groups.length; i++) if (p.groups[i].id === id) return p.groups[i];
}
var saved = {};
function switchTo(index) {
  if (state && (state.index === index || state.busy)) return; // never swap boards mid-animation
  if (state) saved[state.index] = state;
  if (saved[index]) { state = saved[index]; render(); }
  else start(index);
}
function start(index) {
  var p = PUZZLES[index];
  var all = [];
  p.groups.forEach(function (g) { all = all.concat(g.tiles); });
  state = { index: index, p: p, tiles: shuffle(all), sel: [], solved: [], mistakes: 0, guesses: [], status: "play", msg: "", busy: false };
  render({ intro: true });
}

/* ---------- Rendering ---------- */
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

function renderPicker() {
  var nav = $("picker");
  if (PUZZLES.length < 2) { nav.hidden = true; return; }
  nav.hidden = false;
  nav.innerHTML = PUZZLES.map(function (p, i) {
    return '<button class="pick" type="button" data-i="' + i + '"' + (state && state.index === i ? ' aria-current="true"' : "") + ">" + esc(p.label) + "</button>";
  }).join("");
}

function renderBands() {
  return state.solved.map(function (s) {
    var g = s.group;
    return '<div class="band c' + g.color + (s.missed ? " missed" : "") + '">' +
      "<h2>" + esc(g.title) + (s.missed ? " (missed)" : "") + "</h2>" +
      '<p class="names">' + g.tiles.map(esc).join(" &middot; ") + "</p>" +
      '<p class="note">' + esc(g.note) + "</p></div>";
  }).join("");
}

function renderTiles() {
  if (!state.tiles.length) return "";
  return '<div class="grid">' + state.tiles.map(function (t) {
    var on = state.sel.indexOf(t) > -1;
    var done = state.pend && state.pend.tiles.indexOf(t) > -1;
    return '<button class="tile' + (done ? " done c" + state.pend.color : "") + '" type="button" aria-pressed="' + on + '" data-t="' + esc(t) + '">' + esc(t) + "</button>";
  }).join("") + "</div>";
}

function renderAfter() {
  var el = $("after");
  if (state.status === "play") { el.hidden = true; el.innerHTML = ""; return; }
  var p = state.p;
  var items = p.herrings.map(function (h) {
    var home = groupOf(p, h.tile), looked = groupById(p, h.tempts);
    return '<li style="--i:' + p.herrings.indexOf(h) + '"><span class="tl">' + esc(h.tile) + '</span> <span class="lk">belongs to “' + esc(home.title) + '”, looks like “' + esc(looked.title) + '”</span><br>' + esc(h.why) + "</li>";
  }).join("");
  el.innerHTML = "<h2>Why those tiles tempted you</h2><p>Each of these tiles fit a second group at first glance. The reason it fails is part of the reading.</p><ul class=\"tempt\">" + items + "</ul><p class=\"foot\">References are to book, chapter, or play for each text.</p>";
  el.hidden = false;
}

function tileRects() {
  var r = {}, n = document.querySelectorAll(".tile");
  for (var i = 0; i < n.length; i++) r[n[i].getAttribute("data-t")] = n[i].getBoundingClientRect();
  return r;
}
function flip(before) {
  if (!before || !document.body.animate) return;
  var n = document.querySelectorAll(".tile");
  for (var i = 0; i < n.length; i++) {
    var b = before[n[i].getAttribute("data-t")];
    if (!b) continue;
    var a = n[i].getBoundingClientRect(), dx = b.left - a.left, dy = b.top - a.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    var end = getComputedStyle(n[i]).transform;
    if (end === "none") end = "";
    n[i].animate(
      [{ transform: "translate(" + dx + "px," + dy + "px) " + end }, { transform: end || "none" }],
      { duration: 1000, delay: i * 14, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }
    );
  }
}
function ghostRow(tiles) {
  // copies of the colored tiles fade out while the band fades in, so the swap is a crossfade
  var nodes = document.querySelectorAll(".tile.done");
  for (var i = 0; i < nodes.length; i++) {
    var r = nodes[i].getBoundingClientRect(), c = nodes[i].cloneNode(true);
    c.style.cssText = "position:fixed;margin:0;pointer-events:none;z-index:5;left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;opacity:1;transition:opacity 1s ease;animation:none";
    c.className = nodes[i].className.replace("hop", "");
    document.body.appendChild(c);
    (function (el) { requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.opacity = "0"; }); }); setTimeout(function () { el.remove(); }, 1100); })(c);
  }
}
function fitTiles() {
  var n = document.querySelectorAll(".tile");
  for (var i = 0; i < n.length; i++) {
    n[i].style.fontSize = "";
    var fs = parseFloat(getComputedStyle(n[i]).fontSize), guard = 0;
    n[i].style.overflow = "hidden";
    while (n[i].scrollWidth > n[i].clientWidth + 1 && fs > 7 && guard++ < 40) { fs -= 0.5; n[i].style.fontSize = fs + "px"; }
  }
}
function render(opts) {
  opts = opts || {};
  var before = opts.flip ? tileRects() : null;
  renderPicker();
  $("board").innerHTML = renderBands() + renderTiles();
  var tl = document.querySelectorAll(".tile");
  for (var q = 0; q < tl.length; q++) {
    tl[q].style.setProperty("--i", q);
    if (opts.intro) tl[q].classList.add("intro");
  }
  var bands = document.querySelectorAll(".band");
  if (opts.newBand && bands.length) {
    var nb = bands[bands.length - 1];
    nb.classList.add("enter");
    if (opts.won) nb.classList.add("won");
  }
  if (opts.newBands) for (var w = bands.length - opts.newBands; w < bands.length; w++) { bands[w].classList.add("enter"); bands[w].style.animationDelay = (w - (bands.length - opts.newBands)) * 180 + "ms"; }
  fitTiles();
  flip(before);
  var s = "";
  for (var i = 0; i < 4; i++) s += '<span class="dot' + (i >= 4 - state.mistakes ? " gone" : "") + '"></span>';
  $("dots").innerHTML = s;
  $("msg").textContent = state.msg;
  $("msg").classList.remove("flash"); void $("msg").offsetWidth; $("msg").classList.add("flash");
  var playing = state.status === "play";
  $("submit").disabled = !(playing && !state.busy && state.sel.length === 4);
  $("submit").hidden = !playing;
  $("shuffle").hidden = !playing;
  $("clear").hidden = !playing;
  $("clear").disabled = state.busy || state.sel.length === 0;
  $("shuffle").disabled = !!state.busy;
  $("again").hidden = playing;
  renderAfter();
}

/* ---------- Wrong guess: selected tiles vibrate ---------- */
function vibrate(nodes) {
  if (!nodes || !nodes.length || !document.body.animate) return;
  var X = [0, -9, 9, -8, 8, -5, 5, -2, 0];
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].animate(
      X.map(function (x) { return { transform: "translateX(" + x + "px) scale(1.03)" }; }),
      { duration: 650, easing: "ease-in-out" }
    );
  }
}

/* ---------- Toast bubble ---------- */
var toastTimer = null;
function toast(text) {
  var el = $("toast");
  if (!el) return;
  clearTimeout(toastTimer);
  el.textContent = text;
  el.classList.remove("show", "hide");
  void el.offsetWidth;
  el.classList.add("show");
  toastTimer = setTimeout(function () {
    el.classList.remove("show"); el.classList.add("hide");
  }, 1900);
}

/* ---------- Actions ---------- */
function toggle(t) {
  if (state.status !== "play" || state.busy) return;
  var i = state.sel.indexOf(t);
  if (i > -1) state.sel.splice(i, 1);
  else if (state.sel.length < 4) state.sel.push(t);
  else return;
  var nodes = document.querySelectorAll(".tile");
  for (var k = 0; k < nodes.length; k++) {
    var on = state.sel.indexOf(nodes[k].getAttribute("data-t")) > -1;
    nodes[k].setAttribute("aria-pressed", on);
    if (nodes[k].getAttribute("data-t") === t && on) { nodes[k].classList.remove("pop"); void nodes[k].offsetWidth; nodes[k].classList.add("pop"); }
  }
  $("submit").disabled = state.sel.length !== 4;
  $("clear").disabled = state.sel.length === 0;
}

/* The group's tiles slide to the top row, wait, take the group's color, wait, then become the labeled band. */
function revealGroup(g, missed, done) {
  var rest = state.tiles.filter(function (t) { return g.tiles.indexOf(t) === -1; });
  state.tiles = g.tiles.filter(function (t) { return state.tiles.indexOf(t) > -1; }).concat(rest);
  state.sel = g.tiles.slice();
  state.msg = "";
  render({ flip: true });
  setTimeout(function () {
    // color the existing tiles in place so the change is a fade, not a swap
    state.sel = [];
    state.pend = { tiles: g.tiles, color: g.color };
    var nodes = document.querySelectorAll(".tile");
    for (var i = 0; i < nodes.length; i++) {
      if (g.tiles.indexOf(nodes[i].getAttribute("data-t")) > -1) {
        nodes[i].setAttribute("aria-pressed", "false");
        nodes[i].classList.remove("hop", "pop");
        nodes[i].classList.add("done", "c" + g.color);
      }
    }
    $("submit").disabled = true; $("clear").disabled = true;
    setTimeout(function () {
      var before = tileRects();
      ghostRow(g.tiles);
      state.pend = null;
      state.solved.push({ group: g, missed: missed });
      state.tiles = state.tiles.filter(function (t) { return g.tiles.indexOf(t) === -1; });
      render({ newBand: true, won: !missed && !state.tiles.length });
      flip(before);
      setTimeout(done, 900);
    }, 1700);
  }, 1500);
}

function submit() {
  if (state.status !== "play" || state.busy || state.sel.length !== 4) return;
  var p = state.p, sel = state.sel.slice();
  var key = sel.slice().sort().join("|");
  var hit = p.groups.filter(function (g) { return g.tiles.every(function (t) { return sel.indexOf(t) > -1; }); })[0];
  if (hit) {
    state.busy = true;
    var nodes0 = document.querySelectorAll('.tile[aria-pressed="true"]');
    for (var h = 0; h < nodes0.length; h++) { nodes0[h].style.setProperty("--i", h); nodes0[h].classList.remove("pop"); nodes0[h].classList.add("hop"); }
    setTimeout(function () {
      revealGroup(hit, false, function () {
        state.busy = false;
        if (!state.tiles.length) { state.status = "won"; state.msg = state.mistakes === 0 ? "Solved with no mistakes." : "Solved with " + state.mistakes + (state.mistakes === 1 ? " mistake." : " mistakes."); }
        render();
      });
    }, 480);
    return;
  }
  if (state.guesses.indexOf(key) > -1) { render(); toast("Already guessed"); return; }
  state.guesses.push(key);
  state.mistakes++;
  var best = 0;
  p.groups.forEach(function (g) {
    var n = g.tiles.filter(function (t) { return sel.indexOf(t) > -1; }).length;
    if (n > best) best = n;
  });
  state.msg = "";
  if (state.mistakes >= 4) {
    var left = p.groups.filter(function (g) { return !state.solved.some(function (s) { return s.group === g; }); });
    left.sort(function (a, b) { return a.color - b.color; });
    state.busy = true;
    render();
    vibrate(document.querySelectorAll('.tile[aria-pressed="true"]'));
    var step = function (i) {
      if (i >= left.length) {
        state.busy = false; state.status = "lost";
        state.msg = "Out of mistakes. The missed groups are shown above.";
        render();
        return;
      }
      revealGroup(left[i], true, function () { step(i + 1); });
    };
    setTimeout(function () { step(0); }, 1000);
    return;
  }
  render();
  if (best === 3) toast("One away!");
  vibrate(document.querySelectorAll('.tile[aria-pressed="true"]'));
}

document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(".tile");
  if (t) { toggle(t.getAttribute("data-t")); return; }
  var pk = e.target.closest && e.target.closest(".pick");
  if (pk && !pk.disabled) { switchTo(Number(pk.getAttribute("data-i"))); }
});
$("submit").addEventListener("click", submit);
$("clear").addEventListener("click", function () { state.sel = []; render(); });
$("shuffle").addEventListener("click", function () { if (state.busy) return; state.tiles = shuffle(state.tiles); render({ flip: true }); });
$("again").addEventListener("click", function () { delete saved[state.index]; start(state.index); });

/* ---------- Theme ---------- */
var ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function currentTheme() {
  var t = document.documentElement.getAttribute("data-theme");
  if (t === "dark" || t === "light") return t;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function paintThemeButton() {
  var dark = currentTheme() === "dark", b = $("theme");
  b.innerHTML = dark ? ICON_SUN : ICON_MOON;
  b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  b.title = dark ? "Light mode" : "Dark mode";
}
$("theme").addEventListener("click", function () {
  var next = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("gc-theme", next); } catch (e) {}
  paintThemeButton();
});
if (window.matchMedia) {
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var onSys = function () { paintThemeButton(); };
  if (mq.addEventListener) mq.addEventListener("change", onSys);
}
paintThemeButton();

start(0);

window.addEventListener("resize", fitTiles);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTiles);
