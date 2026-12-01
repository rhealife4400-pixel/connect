// ===== MATCHES PAGE =====

const $ = id => document.getElementById(id);
const likedJobs = JOBS.filter(job => loadList("connect-liked").includes(job.id));
const matches = likedJobs.filter(job => job.likesYou);
const waiting = likedJobs.filter(job => !job.likesYou);
const chats = {};        // messages are kept only while the page is open
let current = null;

function addBubble(text, mine) {
  const bubble = document.createElement("p");
  bubble.className = "bubble" + (mine ? " me" : "");
  bubble.textContent = text;   // textContent is safe for typed text
  $("messages").appendChild(bubble);
}

function openChat(job, button) {
  current = job;
  chats[job.id] ??= [{ text: `Hi! We liked your profile for our ${job.role} role. When are you free to talk?`, mine: false }];
  document.querySelectorAll("#match-list .spot").forEach(b => b.classList.toggle("selected", b === button));
  $("chat-head").innerHTML = `${companyLogo(job)}<div style="flex:1"><h3>${job.company}</h3><span class="small">${job.role}</span></div>
    <a class="btn btn-yellow" href="map.html?job=${job.id}#meet">Plan a meeting</a>`;
  $("chat-head").style.flexWrap = "wrap";
  $("messages").innerHTML = "";
  chats[job.id].forEach(m => addBubble(m.text, m.mine));
}

matches.forEach(job => {
  const button = document.createElement("button");
  button.className = "spot";
  button.innerHTML = `<span class="row">${companyLogo(job)}<span><strong>${job.company}</strong><br><span class="small">${job.role}</span></span></span>`;
  button.addEventListener("click", () => openChat(job, button));
  $("match-list").appendChild(button);
});

if (matches.length) openChat(matches[0], $("match-list").firstElementChild);
else { $("chat").hidden = true; $("no-matches").hidden = false; }

$("waiting").innerHTML = waiting.length
  ? waiting.map(job => `<span class="chip">${job.company}: ${job.role}</span>`).join("")
  : "<p>Nothing is waiting right now.</p>";

$("chat-form").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("chat-input").value.trim();
  if (!text) return;
  chats[current.id].push({ text, mine: true });
  addBubble(text, true);
  $("chat-input").value = "";
});
