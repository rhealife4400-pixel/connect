// ===== SHARED CODE (used on every page) =====

// [file, name on computers, short name on phones, icon drawing]
const PAGES = [
  ["index.html", "Home", "Home", "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"],
  ["map.html", "Map and meetups", "Map", "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c-6 6-6 12 0 18 6-6 6-12 0-18"],
  ["discover.html", "Find jobs", "Jobs", "M4 8h16v12H4zM9 8V4h6v4M4 13h16"],
  ["matches.html", "Matches", "Matches", "M12 20C-3 11 5-1 12 7c7-8 15 4 0 13z"],
  ["companies.html", "For companies", "Hiring", "M5 21V4h10v17M15 10h4v11M3 21h18M8 8h4M8 12h4M8 16h4"]
];

// Build the menu and footer once, so we don't copy them into 7 files
function buildLayout() {
  const current = document.body.dataset.page;
  const links = PAGES.map(([file, label, short, icon]) =>
    `<li><a href="${file}" aria-label="${label}" ${file === current ? 'class="current" aria-current="page"' : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg>
      <span class="long">${label}</span><span class="short">${short}</span></a></li>`
  ).join("");
  const logo = `<a class="logo" href="index.html"><span class="logo-mark"></span>Connect</a>`;

  document.getElementById("nav").innerHTML = `
    <nav class="nav"><div class="container nav-inner">
      ${logo}
      <ul class="nav-links">${links}</ul>
      <a class="btn btn-pink join" href="verify.html" ${current === "verify.html" ? 'aria-current="page"' : ""}>Join Connect</a>
    </div></nav>`;

  document.getElementById("footer").innerHTML = `
    <footer class="footer"><div class="container">
      ${logo}
      <p>Where good people and good teams find each other.<br><span>Preview version: all names, jobs and places are examples.</span></p>
    </div></footer>`;
}

// A simple cartoon face made with SVG (no photos needed)
function faceSVG(p) {
  return `<svg viewBox="0 0 60 60" aria-hidden="true">
    <rect width="60" height="60" fill="${p.bg}"/>
    <circle cx="30" cy="27" r="17" fill="${p.hair}"/>
    <path d="M10 62c0-14 9-20 20-20s20 6 20 20z" fill="#8f7fd1"/>
    <circle cx="30" cy="30" r="13" fill="${p.skin}"/>
    <path d="M17 27c3-13 23-13 26 0-8 0-15-3-18-6-2 3-5 5-8 6z" fill="${p.hair}"/>
    <circle cx="25" cy="31" r="1.7" fill="#3d3666"/><circle cx="35" cy="31" r="1.7" fill="#3d3666"/>
    <path d="M25 36q5 4 10 0" fill="none" stroke="#3d3666" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`;
}

function companyLogo(job) {
  return `<div class="company-logo" style="background:${job.color}" aria-hidden="true">${job.company[0]}</div>`;
}

// Save and load small things in the browser (like the list of matches)
function loadList(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch (error) { return []; }
}
function saveList(key, list) {
  try { localStorage.setItem(key, JSON.stringify(list)); }
  catch (error) { /* storage is blocked: the page still works */ }
}

buildLayout();
