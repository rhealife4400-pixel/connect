// ===== SAMPLE DATA =====
// All companies, people and places here are made up.
// Later, this information will come from a database.

// City positions: [longitude, latitude]
const CITIES = {
  "Cairo": [31.2, 30.0], "Alexandria": [29.9, 31.2], "Dubai": [55.3, 25.2],
  "London": [-0.1, 51.5], "Berlin": [13.4, 52.5], "Toronto": [-79.4, 43.7],
  "New York": [-74.0, 40.7], "São Paulo": [-46.6, -23.5], "Nairobi": [36.8, -1.3],
  "Singapore": [103.8, 1.35], "Tokyo": [139.7, 35.7], "Sydney": [151.2, -33.9]
};

// have = skills the job asks for, offers = what the company gives you
const JOBS = [
  { id: 1, company: "Nile Pixel", color: "#fff0b5", role: "Junior Web Developer", city: "Cairo", field: "Tech", level: "Junior", mode: "Hybrid", salary: 900,
    skills: ["HTML", "CSS", "JavaScript"], offers: ["Training", "Flexible hours"], likesYou: true,
    about: "Build your first real websites with a small, friendly studio that works with local shops and startups." },
  { id: 2, company: "Brightcart", color: "#ffcfe1", role: "Marketing Intern", city: "Dubai", field: "Marketing", level: "Internship", mode: "On-site", salary: 700,
    skills: ["Social media", "Writing", "Canva"], offers: ["Visa support", "Training"], likesYou: false,
    about: "Help an online store plan campaigns, write posts and see what customers respond to." },
  { id: 3, company: "Orbit Labs", color: "#d9ceff", role: "UI Designer", city: "Berlin", field: "Design", level: "Junior", mode: "Remote", salary: 2400,
    skills: ["Figma", "CSS", "Research"], offers: ["Flexible hours"], likesYou: true,
    about: "Design screens for an app that helps people choose greener ways to travel." },
  { id: 4, company: "GreenGrid", color: "#c9f2df", role: "Data Analyst Intern", city: "Nairobi", field: "Tech", level: "Internship", mode: "Remote", salary: 600,
    skills: ["Excel", "Python", "Research"], offers: ["Training", "Flexible hours"], likesYou: true,
    about: "Study solar energy data and help homes find ways to lower their bills." },
  { id: 5, company: "Harbor & Co", color: "#cfe6ff", role: "Finance Assistant", city: "London", field: "Finance", level: "Junior", mode: "Hybrid", salary: 2600,
    skills: ["Excel", "Writing"], offers: ["Visa support", "Training"], likesYou: false,
    about: "Support an accounting team that keeps small businesses' books in order." },
  { id: 6, company: "Lumen Health", color: "#e6d4ff", role: "Frontend Developer", city: "Toronto", field: "Tech", level: "Mid-level", mode: "Remote", salary: 4200,
    skills: ["JavaScript", "React", "CSS"], offers: ["Flexible hours", "Visa support"], likesYou: false,
    about: "Improve the pages patients use to book a doctor, so booking feels simple." },
  { id: 7, company: "Mango Motion", color: "#ffdcc2", role: "Content Creator", city: "Alexandria", field: "Marketing", level: "Internship", mode: "Hybrid", salary: 400,
    skills: ["Social media", "Canva"], offers: ["Training", "Flexible hours"], likesYou: true,
    about: "Plan, film and edit short videos for brands with a young creative team." },
  { id: 8, company: "Sakura Systems", color: "#ffd6de", role: "QA Tester", city: "Tokyo", field: "Tech", level: "Junior", mode: "On-site", salary: 2200,
    skills: ["Research", "Writing", "HTML"], offers: ["Visa support", "Training"], likesYou: false,
    about: "Test games and apps, then report problems before players find them." },
  { id: 9, company: "Studio Vento", color: "#dcf3c4", role: "Graphic Designer", city: "São Paulo", field: "Design", level: "Mid-level", mode: "Hybrid", salary: 1800,
    skills: ["Figma", "Canva", "Social media"], offers: ["Flexible hours"], likesYou: true,
    about: "Create logos, packaging and posts for food and fashion brands." }
];

const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Python", "Excel", "Figma", "Canva", "Writing", "Research", "Social media"];
const NEEDS = ["Visa support", "Training", "Flexible hours"];

// Sample job seekers shown on the map
const PEOPLE = [
  { name: "Mariam", role: "Web developer", city: "Cairo", skin: "#d99a6c", hair: "#2b1b17", bg: "#ffcfe1" },
  { name: "Diego", role: "Designer", city: "São Paulo", skin: "#c68642", hair: "#1f1410", bg: "#dcf3c4" },
  { name: "Amara", role: "Data analyst", city: "Nairobi", skin: "#8d5524", hair: "#140d0a", bg: "#fff0b5" },
  { name: "Kenji", role: "QA tester", city: "Tokyo", skin: "#f1c27d", hair: "#181818", bg: "#cfe6ff" },
  { name: "Sophie", role: "Accountant", city: "London", skin: "#ffdbac", hair: "#a45a2a", bg: "#e6d4ff" },
  { name: "Noah", role: "Marketer", city: "New York", skin: "#e0ac69", hair: "#4a2c17", bg: "#c9f2df" }
];

// Meeting points per city.
// x, y = position on the small city drawing. you / them = travel minutes (sample numbers).
const SPOT_TEMPLATES = [
  { name: "The Round Table Café", type: "Café", x: 190, y: 150, you: 18, them: 20 },
  { name: "Common Desk Coworking", type: "Coworking", x: 270, y: 110, you: 28, them: 12 },
  { name: "City Library Meeting Room", type: "Library", x: 150, y: 220, you: 14, them: 31 },
  { name: "Station Square Lounge", type: "Café", x: 235, y: 190, you: 22, them: 17 },
  { name: "Video call", type: "Online", x: 210, y: 40, you: 0, them: 0 }
];
