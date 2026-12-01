// ===== HOME PAGE =====

function showCaption(html) {
  document.getElementById("caption").innerHTML = html;
}

const pins = [
  ...PEOPLE.map(p => ({
    type: "person", city: p.city, html: faceSVG(p), label: `${p.name}, ${p.role} in ${p.city}`,
    onClick: () => showCaption(`<div class="avatar">${faceSVG(p)}</div><div><strong>${p.name}</strong><br>${p.role} in ${p.city}</div>`)
  })),
  // Only show companies in cities that don't already have a person
  ...JOBS.filter(j => !PEOPLE.some(p => p.city === j.city)).map(j => ({
    type: "company", city: j.city, html: j.company[0], color: j.color, label: `${j.company} in ${j.city}`,
    onClick: () => showCaption(`${companyLogo(j)}<div><strong>${j.company}</strong> is hiring<br>${j.role} in ${j.city}</div>`)
  }))
];

// Lines that connect people to companies: [from, to, color]
document.getElementById("pair-faces").innerHTML = `<span class="avatar">${faceSVG(PEOPLE[0])}</span>${companyLogo(JOBS[0])}`;

drawMap(document.getElementById("world-map"), pins, [
  ["Cairo", "Berlin", "#d9a520"], ["São Paulo", "Toronto", "#e67aa5"],
  ["Nairobi", "Dubai", "#46b98c"], ["Tokyo", "Singapore", "#8a73dc"], ["New York", "Toronto", "#d9a520"]
]);

document.getElementById("featured").innerHTML = JOBS.slice(0, 3).map(job => `
  <article class="card job-card">
    <div class="row">${companyLogo(job)}<div><h3>${job.role}</h3><span class="small">${job.company}, ${job.city}</span></div></div>
    <p>${job.about}</p>
    <div class="chips">${job.skills.map(s => `<span class="chip">${s}</span>`).join("")}</div>
    <a href="discover.html">View open jobs</a>
  </article>`).join("");
