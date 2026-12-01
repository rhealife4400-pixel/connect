// ===== SWIPE PAGE =====

const $ = id => document.getElementById(id);
const deck = $("deck"), form = $("filters"), popup = $("popup");

// Skills start with whatever the user saved on the Join page
const mySkills = new Set(loadList("connect-skills"));
const myNeeds = new Set();
let history = [];                     // used by the Undo button
let liked = loadList("connect-liked");   // job ids
let passed = loadList("connect-passed");

// --- Filters ---
function makeChips(box, names, chosen) {
  box.innerHTML = "";
  names.forEach(name => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (chosen.has(name) ? " active" : "");
    chip.textContent = name;
    chip.setAttribute("aria-pressed", chosen.has(name));
    chip.addEventListener("click", () => {
      chosen.has(name) ? chosen.delete(name) : chosen.add(name);
      chip.classList.toggle("active");
      chip.setAttribute("aria-pressed", chosen.has(name));
      showCards();
    });
    box.appendChild(chip);
  });
}

function fillSelect(id, key) {
  const values = [...new Set(JOBS.map(job => job[key]))].sort();
  $(id).innerHTML = `<option value="">Any</option>` + values.map(v => `<option>${v}</option>`).join("");
}

// What percent of the job's skills do I have?
function fitScore(job) {
  const matching = job.skills.filter(skill => mySkills.has(skill)).length;
  return Math.round(matching / job.skills.length * 100);
}

// The jobs that pass the filters and haven't been swiped yet (best fit first)
function waitingJobs() {
  const modes = [...form.querySelectorAll("input[name=mode]:checked")].map(box => box.value);
  return JOBS.filter(job =>
    !liked.includes(job.id) && !passed.includes(job.id) &&
    (!$("field").value || job.field === $("field").value) &&
    (!$("level").value || job.level === $("level").value) &&
    (!$("city").value || job.city === $("city").value) &&
    (modes.length === 0 || modes.includes(job.mode)) &&
    job.salary >= Number($("salary").value) &&
    [...myNeeds].every(need => job.offers.includes(need))
  ).sort((a, b) => fitScore(b) - fitScore(a));
}

// --- Cards ---
function cardHTML(job) {
  const score = fitScore(job);
  return `
    <div class="swipe-label yes">Interested</div><div class="swipe-label no">Pass</div>
    <div class="card-head" style="background:${job.color}">
      <div class="row">${companyLogo({ ...job, color: "#ffffff" })}<strong>${job.company}</strong></div>
      <h2 style="margin:14px 0 0">${job.role}</h2>
    </div>
    <div class="card-body">
      <p><strong>${job.city}</strong>, ${job.mode.toLowerCase()}. ${job.level}, $${job.salary} a month.</p>
      <p>${job.about}</p>
      <div><strong>${mySkills.size ? `You have ${score}% of the skills` : "Pick your skills to see your fit"}</strong>
        <div class="fit-bar"><div style="width:${score}%"></div></div></div>
      <div class="chips">${job.skills.map(s => `<span class="chip ${mySkills.has(s) ? "have" : ""}">${mySkills.has(s) ? "✓ " : ""}${s}</span>`).join("")}</div>
      <p class="small">Offers: ${job.offers.join(", ")}</p>
    </div>`;
}

function showCards() {
  $("salary-value").textContent = "$" + $("salary").value;
  const jobs = waitingJobs();
  $("count").textContent = jobs.length === 1 ? "1 job to review" : `${jobs.length} jobs to review`;
  $("undo").disabled = history.length === 0;
  $("like").disabled = $("pass").disabled = jobs.length === 0;
  deck.innerHTML = "";

  if (jobs.length === 0) {
    deck.innerHTML = `<div class="card empty"><h2>No more jobs here</h2>
      <p>Clear your filters, or start again from the first card.</p>
      <button class="btn btn-yellow" id="restart">Start again</button></div>`;
    $("restart").addEventListener("click", () => {
      liked = []; passed = []; history = [];
      saveList("connect-liked", liked); saveList("connect-passed", passed);
      showCards();
    });
    return;
  }

  // Draw the second card first so the top card sits above it
  jobs.slice(0, 2).reverse().forEach(job => {
    const card = document.createElement("article");
    const isTop = job === jobs[0];
    card.className = "swipe-card " + (isTop ? "top" : "behind");
    card.innerHTML = cardHTML(job);
    if (!isTop) card.setAttribute("aria-hidden", "true");
    deck.appendChild(card);
    if (isTop) addDragging(card);
  });
}

// --- Swiping ---
let busy = false;   // stops double swipes while a card is flying away

function swipe(interested) {
  const job = waitingJobs()[0];
  const card = deck.querySelector(".swipe-card.top");
  if (!job || !card || busy) return;
  busy = true;

  const side = interested ? 1 : -1;
  card.classList.add("moving");
  card.querySelector(interested ? ".yes" : ".no").style.opacity = 1;
  card.style.transform = `translateX(${side * 130}%) rotate(${side * 20}deg)`;
  card.style.opacity = 0;

  setTimeout(() => {
    (interested ? liked : passed).push(job.id);
    history.push({ id: job.id, interested });
    saveList("connect-liked", liked); saveList("connect-passed", passed);
    busy = false;
    showCards();
    $("swipe-message").textContent = interested ? `You're interested in ${job.company}.` : `You passed on ${job.company}.`;
    if (interested && job.likesYou) showMatch(job);
  }, 350);
}

// Drag with mouse or finger
function addDragging(card) {
  let startX = null, moved = 0;
  card.addEventListener("pointerdown", e => {
    startX = e.clientX; moved = 0;
    card.classList.remove("moving");
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener("pointermove", e => {
    if (startX === null) return;
    moved = e.clientX - startX;
    card.style.transform = `translateX(${moved}px) rotate(${moved / 18}deg)`;
    card.querySelector(".yes").style.opacity = Math.max(0, moved / 100);
    card.querySelector(".no").style.opacity = Math.max(0, -moved / 100);
  });
  function drop(e) {
    if (startX === null) return;
    startX = null;
    if (e.type === "pointerup" && Math.abs(moved) > 110) {
      swipe(moved > 0);
    } else {                          // not far enough: go back
      card.classList.add("moving");
      card.style.transform = "";
      card.querySelectorAll(".swipe-label").forEach(l => l.style.opacity = 0);
    }
  }
  card.addEventListener("pointerup", drop);
  card.addEventListener("pointercancel", drop);
}

// --- Match pop-up ---
function showMatch(job) {
  $("pair").innerHTML = `<div class="avatar">${faceSVG(PEOPLE[0])}</div>${companyLogo(job)}`;
  $("popup-text").textContent = `${job.company} is interested in you too. Say hello or plan a meeting.`;
  $("popup-meet").href = `map.html?job=${job.id}#meet`;
  popup.hidden = false;
  $("popup-close").focus();
}

$("popup-close").addEventListener("click", () => popup.hidden = true);
$("like").addEventListener("click", () => swipe(true));
$("pass").addEventListener("click", () => swipe(false));
$("undo").addEventListener("click", () => {
  const last = history.pop();
  if (!last) return;
  liked = liked.filter(id => id !== last.id);
  passed = passed.filter(id => id !== last.id);
  saveList("connect-liked", liked); saveList("connect-passed", passed);
  $("swipe-message").textContent = "Last swipe undone.";
  showCards();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") popup.hidden = true;
  if (!popup.hidden || e.target.closest("input, select")) return;
  if (e.key === "ArrowRight") swipe(true);
  if (e.key === "ArrowLeft") swipe(false);
});

form.addEventListener("input", showCards);
form.addEventListener("submit", e => e.preventDefault());
$("reset").addEventListener("click", () => {
  form.reset();
  mySkills.clear(); myNeeds.clear();
  makeChips($("skill-filter"), SKILLS, mySkills);
  makeChips($("need-filter"), NEEDS, myNeeds);
  showCards();
});

makeChips($("skill-filter"), SKILLS, mySkills);
makeChips($("need-filter"), NEEDS, myNeeds);
fillSelect("field", "field");
fillSelect("level", "level");
fillSelect("city", "city");
showCards();
