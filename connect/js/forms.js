// ===== FORMS (join / CV check page and company page) =====
// Interface only: nothing is uploaded or sent anywhere.

const $ = id => document.getElementById(id);

function toggleChips(box, names, chosen = []) {
  box.innerHTML = names.map(n =>
    `<button type="button" class="chip ${chosen.includes(n) ? "active" : ""}" aria-pressed="${chosen.includes(n)}">${n}</button>`).join("");
  box.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    chip.setAttribute("aria-pressed", chip.classList.toggle("active"));
  }));
}
const picked = box => [...box.querySelectorAll(".chip.active")].map(c => c.textContent);
const cityOptions = () => Object.keys(CITIES).map(c => `<option>${c}</option>`).join("");

// Stops typed text from being treated as HTML
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// --- Join and CV check page ---
if ($("cv-form")) {
  $("my-city").innerHTML = cityOptions();
  toggleChips($("my-skills"), SKILLS, loadList("connect-skills"));
  $("cv-form").addEventListener("submit", e => {
    e.preventDefault();
    const file = $("cv-file").files[0];
    const goodType = /\.(pdf|docx?)$/i.test(file.name);
    const goodSize = file.size <= 5 * 1024 * 1024;
    const message = $("cv-message");
    message.hidden = false;
    if (!goodType || !goodSize) {
      message.textContent = goodType ? "That file is over 5 MB. Choose a smaller one." : "Choose a PDF or Word file.";
      return;
    }
    saveList("connect-skills", picked($("my-skills")));   // only skills are saved
    message.textContent = `"${file.name}" looks good. This is a preview, so nothing was uploaded. On the finished site, our team would check it next.`;
    const steps = $("cv-status").children;
    steps[0].className = "done"; steps[0].textContent = "CV chosen";
    steps[1].className = "done";
    steps[2].className = "now";
  });
}

// --- Company page ---
if ($("job-form")) {
  $("job-city").innerHTML = cityOptions();
  toggleChips($("job-skills"), SKILLS);
  toggleChips($("job-offers"), NEEDS);
  $("job-form").addEventListener("submit", e => {
    e.preventDefault();
    const company = $("job-company").value.trim() || "Company";
    const tags = list => list.map(x => `<span class="chip">${x}</span>`).join("") || "<span class='small'>None picked</span>";
    $("job-preview").innerHTML = `
      <div class="row"><div class="company-logo" style="background:#ffc93c">${safe(company[0].toUpperCase())}</div>
        <div><h3>${safe($("job-role").value)}</h3><span class="small">${safe(company)}, ${$("job-city").value}, ${$("job-mode").value}</span></div></div>
      <strong>Skills needed</strong><div class="chips">${tags(picked($("job-skills")))}</div>
      <strong>What we offer</strong><div class="chips">${tags(picked($("job-offers")))}</div>
      <p class="notice">Preview only. Posting will work once the site has a server.</p>`;
  });
}
