// ===== MAP AND MEETING POINTS =====

const $ = id => document.getElementById(id);
let chosenSpot = null;

// --- World map ---
const show = html => $("caption").innerHTML = html;
const usedCities = new Set();
const pins = [];
JOBS.forEach(job => {
  usedCities.add(job.city);
  pins.push({ type: "company", city: job.city, html: job.company[0], color: job.color, label: `${job.company} in ${job.city}`,
    onClick: () => {
      show(`${companyLogo(job)}<div><strong>${job.company}</strong>, ${job.city}<br>Hiring: ${job.role}</div>
            <a class="btn btn-mint" href="#meet">Plan a meeting</a>`);
      $("meet-company").value = job.id;
      showSpots();
    } });
});
PEOPLE.filter(p => !usedCities.has(p.city)).forEach(p => pins.push({
  type: "person", city: p.city, html: faceSVG(p), label: `${p.name} in ${p.city}`,
  onClick: () => show(`<div class="avatar">${faceSVG(p)}</div><div><strong>${p.name}</strong><br>${p.role} in ${p.city}</div>`)
}));
drawMap($("world-map"), pins);

// --- Meeting point finder ---
$("meet-company").innerHTML = JOBS.map(j => `<option value="${j.id}">${j.company} (${j.city})</option>`).join("");
$("meet-type").innerHTML = `<option value="">Any</option>` +
  [...new Set(SPOT_TEMPLATES.map(s => s.type))].map(t => `<option>${t}</option>`).join("");

// If we came from a match (map.html?job=3), select that company
const wanted = new URLSearchParams(location.search).get("job");
if (JOBS.some(j => String(j.id) === wanted)) $("meet-company").value = wanted;

// "Fastest" = the spot where the person with the longer trip arrives soonest
const longestTrip = spot => Math.max(spot.you, spot.them);

function showSpots() {
  const type = $("meet-type").value;
  const spots = SPOT_TEMPLATES.filter(s => !type || s.type === type)
    .sort((a, b) => (a.type === "Online") - (b.type === "Online") ||   // video call goes last
      longestTrip(a) - longestTrip(b) || (a.you + a.them) - (b.you + b.them));
  $("spots").innerHTML = "";
  spots.forEach(spot => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "spot";
    const detail = spot.type === "Online" ? "No travel needed" : `You: ${spot.you} min. Company: ${spot.them} min.`;
    button.innerHTML = `<span><strong>${spot.name}</strong><br><span class="small">${spot.type}. ${detail}</span></span>
      <span class="minutes">${longestTrip(spot)} min</span>`;
    button.addEventListener("click", () => selectSpot(spot, button));
    $("spots").appendChild(button);
  });
  selectSpot(spots[0], $("spots").firstElementChild);
}

function selectSpot(spot, button) {
  chosenSpot = spot;
  $("spots").querySelectorAll(".spot").forEach(s => {
    s.classList.toggle("selected", s === button);
    s.setAttribute("aria-pressed", s === button);
  });
  $("meet-result").hidden = true;
  drawRoute(spot);
}

// A simple drawing: you (circle), the company (square) and the meeting spot (star)
function drawRoute(spot) {
  const job = JOBS.find(j => j.id === Number($("meet-company").value));
  const streets = [60, 130, 200, 260].map(y => `<path d="M0 ${y} L420 ${y - 25}"/>`).join("") +
    [80, 180, 290, 370].map(x => `<path d="M${x} 0 L${x - 30} 300"/>`).join("");
  const online = spot.type === "Online";
  const x = online ? 210 : spot.x, y = online ? 100 : spot.y;
  $("route-map").innerHTML = `
    <g stroke="#fff" stroke-width="9">${streets}</g>
    <path class="arc" stroke="#e67aa5" style="stroke-width:5" d="M60 250 Q60 ${y} ${x} ${y}"/>
    <path class="arc" stroke="#8a73dc" style="stroke-width:5" d="M355 60 Q355 ${y} ${x} ${y}"/>
    <circle cx="60" cy="250" r="18" fill="#e67aa5" stroke="#3d3666" stroke-width="3"/>
    <rect x="338" y="42" width="36" height="36" rx="9" fill="#8a73dc" stroke="#3d3666" stroke-width="3"/>
    <text x="${x}" y="${y + 15}" text-anchor="middle" font-size="46" fill="#d9a520" stroke="#3d3666" stroke-width="2">★</text>
    <g font-size="14" font-weight="700" fill="#3d3666" text-anchor="middle">
      <text x="60" y="287">You</text><text x="345" y="100">${job.company}</text>
      <text x="${x}" y="${y + 38}">${online ? "Video call" : "Meet here"}</text>
      <text x="12" y="22" text-anchor="start">${job.city} (sample drawing)</text>
    </g>`;
}

$("meet-company").addEventListener("change", showSpots);
$("meet-type").addEventListener("change", showSpots);

// People can't pick a day in the past
const today = new Date();
$("meet-date").min = new Date(today - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

$("meet-form").addEventListener("submit", e => {
  e.preventDefault();
  const job = JOBS.find(j => j.id === Number($("meet-company").value));
  $("meet-result").textContent = `Meeting drafted: ${chosenSpot.name} with ${job.company} on ${$("meet-date").value} at ${$("meet-time").value}. This is a demo, so nothing was sent.`;
  $("meet-result").hidden = false;
});

showSpots();
