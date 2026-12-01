// ===== CARTOON EARTH (a globe you can spin) =====
// 1. Each piece of land is a list of "longitude,latitude" points.
// 2. We turn those points into x,y on a round globe.
// 3. When you drag, we change the viewing angle and draw again.

function shape(text) {
  return text.trim().split(/\s+/).map(pair => pair.split(",").map(Number));
}

const LAND = [
  // North America
  shape(`-168,66 -162,70 -156,71 -141,70 -128,70 -115,68 -105,69 -95,68 -94,72 -88,68 -82,69 -81,63 -87,64 -94,61 -93,58 -87,56 -82,55 -80,51 -78,55 -77,58 -78,62 -72,61 -69,59 -65,60 -62,57 -57,54 -56,51 -60,50 -66,50 -71,47 -65,49 -64,46 -60,46 -66,44 -70,43 -70,41.5 -74,40.5 -76,37 -75.5,35 -79,33 -81,31 -80,27 -80.5,25 -82,26.5 -83,29 -86,30.5 -89,29 -94,29.5 -97,27 -97.5,22 -95,19 -91,18.5 -90,21 -87,21.5 -88,18 -88,16 -83.5,15 -83.5,11 -82,9 -79.5,9.5 -77.5,8.5 -78,7.5 -80,7.5 -83,8.5 -86,11 -88,13 -92,14.5 -95,16 -101,17.5 -105,20 -106,23 -110,27 -113,31 -115,31.5 -112,28 -110,23 -112,25 -115,29 -117,32.5 -121,35 -124,40 -124,46 -124.5,48.5 -128,51 -132,55 -137,59 -146,61 -152,59 -158,56 -164,55 -158,58 -162,59 -166,62 -164,64`),
  // Greenland
  shape(`-45,60 -50,62 -54,67 -52,70 -55,72 -58,75 -68,76 -73,78 -66,80 -50,82 -33,83.5 -20,82 -19,77 -22,73 -22,70 -32,68 -40,65`),
  // Arctic islands, Newfoundland, Caribbean, Iceland
  shape(`-80,73 -68,70 -61,67 -65,63 -72,64 -78,65 -73,68 -85,70 -89,74`),
  shape(`-90,77 -80,76 -63,82 -75,83 -92,81`),
  shape(`-125,72 -115,74 -105,73 -101,69 -112,70 -118,69`),
  shape(`-59,47.5 -53,47 -53,49 -56,51.5`),
  shape(`-85,22 -82,23 -77,22 -74,20 -78,20 -81,22`),
  shape(`-74,19.5 -69,19.5 -68,18.5 -72,18 -74,18.5`),
  shape(`-24,65.5 -22,66.5 -15,66.3 -13.5,65 -18,63.5 -22,64`),
  // South America
  shape(`-77.5,8.5 -75,11 -71.5,12 -68,10.5 -62,10.5 -60,8.5 -57,6 -52,5 -50,1 -48,-1 -44,-2.5 -39,-3.5 -35,-5.5 -35,-9 -37.5,-12 -39,-15 -40,-20 -42,-23 -45,-23.5 -48,-26 -49,-29 -53,-34 -57,-35 -57,-37 -62,-39 -62,-41 -65,-41 -64,-43 -66,-45 -67.5,-46 -66,-48 -69,-51 -68.5,-53 -65,-55 -70,-55 -74,-52 -75.5,-47 -73.5,-42 -73.5,-37 -71.5,-33 -70.5,-23 -70.5,-18 -76,-14 -79,-8 -81,-5.5 -80,-3 -80,0 -78,2 -77.5,5 -78,7.5`),
  // Africa
  shape(`-6,36 -1,35.5 3,37 10,37.5 11,34 15,32.5 19,30.5 20,32 25,31.5 29,31 32.5,31.3 32.5,30 34,27 36,23 37.5,19 39.5,15.5 43,12.5 44,10.5 51,12 50,8 46,3 42,-1 39,-5 40.5,-10.5 40,-15 35,-20 35.5,-24 33,-26 31,-30 26,-34 20,-35 18,-33 16,-29 14.5,-22 12,-17 13.5,-12 12,-6 9,-1 9.5,4 6,4.5 4,6.5 -2,5 -8,4.5 -13,8 -17,13 -17.5,15 -16,19 -17,21 -14.5,26 -10,29 -9.5,32 -6,34`),
  // Madagascar
  shape(`49,-12 50.5,-16 47.5,-25 45,-25.5 43.5,-22 44,-17 46.5,-15.5`),
  // Europe and Asia
  shape(`-9.5,37 -6,36.5 -2,36.8 0,39 3,42 6,43 10,44 12,42 16,38 17,39 16,40 18.5,40 14,42.5 12.5,45.5 15,44.5 19,42 21,38 23,36.5 24,38 23,40.5 26,40.8 29,41 26.5,39 27.5,37 31,36.5 36,36.5 35.5,34 34.5,31.5 32.5,30 35,28 39,21 43,13 48,14 52,16 57,19 59.5,22.5 56.5,26 54,24 51,24.5 48,30 50,30 54,26.5 57,27 62,25 67,25 70,21 73,19 74.5,13 77.5,8 80,11 80,15 85,19.5 89,22 92,21.5 94,17 97.5,16 98.5,10 100.5,5 103,1.3 104,2 103,5.5 100,9 100,13 103,11 105,9 109,11.5 109,15 106,19 108,21.5 113,22 118,24.5 122,30 121,32 119,35 122.5,37 118,38 121,39 124,40 126,37.5 126.5,34.5 129,35.5 128,39 131,43 135,43.5 140,48 141,52 137,54 141,59 149,59.5 156,61 157,58 156,51 160,54 163,58 170,60 179,63 190,66 180,69 170,70 160,70 140,73 128,73 113,74 105,77 95,76 87,74 80,73 72,72.5 68,69 60,70 54,68.5 44,68 40,66 34,66 32,69.5 25,71 18,69.5 14,67 12,65 5,62 5,59 8,58 11,59 12,56 10,57 8,57 8.5,54 4,52 2,51 -1,49.5 -5,48.5 -1.5,46.5 -1.5,43.5 -8,43.7 -9.5,43`),
  // British Isles
  shape(`-5.5,50 1.2,51.2 1.7,52.8 -1.5,55 -2,57.5 -3.5,58.6 -5.5,58 -6,56.5 -3.5,54.8 -3,53.4 -5,52 -3.5,51.4`),
  shape(`-10,51.8 -6.2,52.2 -6,54 -7.5,55.3 -10,54.2`),
  // Japan, Sri Lanka and Southeast Asia
  shape(`130,31 131.5,33.5 136,34 140.5,35 142,39 141.5,41.3 140,40.5 137,37 133,35.5 130,33.5`),
  shape(`140,42 143,42 145.5,43.5 142,45.5`),
  shape(`80,9.5 82,7.5 81,6 80,6.5`),
  shape(`95,5.5 100,2 106,-3 106,-6 102,-5 98,0`),
  shape(`109,1.5 113,3 117,7 119,5 118,1 116,-4 110,-3 109,-1`),
  shape(`105.5,-6 114,-7 114.5,-8.5 106,-7.5`),
  shape(`120,18.5 122.5,18 124,13 126,7 122,7 120,14`),
  shape(`131,-1 135,-3 141,-2.5 147,-6 150.5,-10.5 143,-9 138,-8 133,-4`),
  // Australia and New Zealand
  shape(`113,-22 114,-26 115,-34 119,-35 124,-33 129,-31.5 132,-32 136,-35 138,-33 140,-38 146,-39 150,-37.5 153,-32 153.5,-27 149,-21 146,-19 145,-15 142,-11 141,-17 136,-15 137,-12 131,-12 129,-15 124,-16 122,-18`),
  shape(`172.7,-34.5 178.5,-37.7 176,-41.5 174.7,-39 173,-37`),
  shape(`172.5,-40.5 174.3,-41.5 171,-45.5 167,-46.5 168,-44`)
];

// Water that sits inside the land
const LAKES = [
  shape(`28,43 31,46.5 37,45.5 41.5,42 36,41 31,41.2`),                         // Black Sea
  shape(`47,45 50,46.5 53,45 52,41 54,37.5 50,37 49,40`),                       // Caspian Sea
  shape(`-92,47 -88,48.5 -84.5,46.5 -87,42 -87.5,45`),                          // Great Lakes
  shape(`-84,46 -80,46 -79,43.5 -83,42.5 -82,44`)
];

const R = 300, MIDDLE = 320;   // globe size inside a 640 x 640 drawing
const RAD = Math.PI / 180;

// Cities that are close together get moved apart a little (in % of the globe)
const PIN_NUDGE = { "Alexandria": [-4, -2], "Toronto": [-2.5, -3], "Berlin": [2.5, -2.5] };

// Add extra points along each edge so coastlines bend with the globe
function addPoints(points) {
  const result = [];
  points.forEach(([x1, y1], i) => {
    const [x2, y2] = points[(i + 1) % points.length];
    const steps = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) / 2) || 1;
    for (let s = 0; s < steps; s++) result.push([x1 + (x2 - x1) * s / steps, y1 + (y2 - y1) * s / steps]);
  });
  return result;
}

// Longitude/latitude -> position on the globe. "front" is above 0 on the side we can see.
function project([lon, lat], view, height = 1) {
  const a = lat * RAD, b = (lon - view.lon) * RAD, t = view.lat * RAD;
  const x = Math.cos(a) * Math.sin(b);
  const y = Math.cos(t) * Math.sin(a) - Math.sin(t) * Math.cos(a) * Math.cos(b);
  const front = Math.sin(t) * Math.sin(a) + Math.cos(t) * Math.cos(a) * Math.cos(b);
  return { x: x * height, y: y * height, front };
}

// Build the SVG path for one piece of land
function landPath(points, view) {
  let anyVisible = false;
  const parts = points.map(point => {
    let { x, y, front } = project(point, view);
    if (front >= 0) anyVisible = true;
    else {                                   // behind the globe: keep it on the edge
      const length = Math.hypot(x, y) || 1;
      x /= length; y /= length;
    }
    return `${(MIDDLE + x * R).toFixed(1)} ${(MIDDLE - y * R).toFixed(1)}`;
  });
  return anyVisible ? "M" + parts.join("L") + "Z" : "";
}

// A flying line between two cities
function arcPath(cityA, cityB, view) {
  const toXYZ = ([lon, lat]) => [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
  const a = toXYZ(CITIES[cityA]), b = toXYZ(CITIES[cityB]);
  let path = "", drawing = false;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const p = a.map((value, k) => value * (1 - t) + b[k] * t);
    const length = Math.hypot(...p);
    const point = [Math.atan2(p[1], p[0]) / RAD, Math.asin(p[2] / length) / RAD];
    const q = project(point, view, 1 + Math.sin(Math.PI * t) * 0.08);
    if (q.front < 0) { drawing = false; continue; }
    path += `${drawing ? "L" : "M"}${(MIDDLE + q.x * R).toFixed(1)} ${(MIDDLE - q.y * R).toFixed(1)}`;
    drawing = true;
  }
  return path;
}

// Draw the globe inside an element. pins = [{type, city, html, color, label, onClick}]
function drawMap(element, pins, arcs = []) {
  const view = { lon: -18, lat: 18 };       // start looking at the Atlantic
  const land = LAND.map(addPoints), lakes = LAKES.map(addPoints);

  element.innerHTML = `
    <div class="globe" tabindex="0" aria-label="Globe of people and companies. Use the arrow keys to spin it.">
      <svg viewBox="0 0 640 640" aria-hidden="true">
        <defs>
          <clipPath id="disc"><circle cx="320" cy="320" r="300"/></clipPath>
          <radialGradient id="shade" cx="38%" cy="32%" r="72%">
            <stop offset="0" stop-color="#fff" stop-opacity=".22"/>
            <stop offset=".65" stop-color="#fff" stop-opacity="0"/>
            <stop offset="1" stop-color="#1f3f66" stop-opacity=".32"/>
          </radialGradient>
        </defs>
        <circle cx="320" cy="320" r="300" fill="#5f93b5"/>
        <g clip-path="url(#disc)">
          <path class="coast-wide"/><path class="land"/><path class="lakes"/>
        </g>
        <circle cx="320" cy="320" r="300" fill="url(#shade)" stroke="#2f3352" stroke-width="4"/>
        ${arcs.map(arc => `<path class="arc" stroke="${arc[2]}"/>`).join("")}
      </svg>
    </div>
    <div class="globe-controls">
      <button type="button" class="btn" data-turn="-45">&#8592; Spin left</button>
      <button type="button" class="btn" data-spin aria-pressed="false">Pause</button>
      <button type="button" class="btn" data-turn="45">Spin right &#8594;</button>
    </div>`;

  const globe = element.querySelector(".globe");
  const arcLines = element.querySelectorAll(".arc");

  const buttons = pins.map(pin => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-pin " + pin.type;
    if (pin.color) button.style.background = pin.color;
    button.innerHTML = pin.html;
    button.title = pin.label;
    button.setAttribute("aria-label", pin.label);
    button.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("selected"));
      button.classList.add("selected");
      setSpinning(false);
      pin.onClick();
    });
    globe.appendChild(button);
    return button;
  });

  function draw() {
    const coast = land.map(points => landPath(points, view)).join("");
    element.querySelector(".coast-wide").setAttribute("d", coast);
    element.querySelector(".land").setAttribute("d", coast);
    element.querySelector(".lakes").setAttribute("d", lakes.map(points => landPath(points, view)).join(""));
    arcs.forEach(([from, to], i) => arcLines[i].setAttribute("d", arcPath(from, to, view)));
    pins.forEach((pin, i) => {
      const p = project(CITIES[pin.city], view);
      const [moveX, moveY] = PIN_NUDGE[pin.city] || [0, 0];
      buttons[i].hidden = p.front < 0.15;     // hide pins on the far side
      buttons[i].style.left = ((MIDDLE + p.x * R) / 6.4 + moveX) + "%";
      buttons[i].style.top = ((MIDDLE - p.y * R) / 6.4 + moveY) + "%";
    });
  }

  function turn(lon, lat = 0) {
    view.lon = ((view.lon + lon + 540) % 360) - 180;
    view.lat = Math.max(0, Math.min(45, view.lat + lat));
    draw();
  }

  // --- Slow automatic spin (stops when you touch the globe) ---
  const spinButton = element.querySelector("[data-spin]");
  let spinning, hovering = false;
  function setSpinning(on) {
    spinning = on;
    spinButton.textContent = on ? "Pause" : "Auto spin";
    spinButton.setAttribute("aria-pressed", !on);
  }
  setSpinning(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  setInterval(() => { if (spinning && !hovering && !document.hidden) turn(0.25); }, 50);
  globe.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hovering = true; });
  globe.addEventListener("pointerleave", () => hovering = false);

  spinButton.addEventListener("click", () => setSpinning(!spinning));
  element.querySelectorAll("[data-turn]").forEach(button => button.addEventListener("click", () => {
    setSpinning(false);
    turn(Number(button.dataset.turn));
  }));

  // --- Drag to spin ---
  let last = null;
  globe.addEventListener("pointerdown", e => {
    if (e.target.closest(".map-pin")) return;   // let pins be clicked
    last = [e.clientX, e.clientY];
    setSpinning(false);
    globe.setPointerCapture(e.pointerId);
  });
  globe.addEventListener("pointermove", e => {
    if (!last) return;
    turn(-(e.clientX - last[0]) * 0.35, (e.clientY - last[1]) * 0.25);
    last = [e.clientX, e.clientY];
  });
  ["pointerup", "pointercancel"].forEach(type => globe.addEventListener(type, () => last = null));
  globe.addEventListener("keydown", e => {
    const moves = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] };
    if (!moves[e.key]) return;
    e.preventDefault();
    setSpinning(false);
    turn(...moves[e.key]);
  });

  draw();
}
