// Smart Classroom demo: a person enters -> lights and fan turn on
const demo = document.getElementById("demo");
const demoBtn = document.getElementById("demo-btn");
const demoStatus = document.getElementById("demo-status");

demoBtn.addEventListener("click", () => {
  const isOn = demo.dataset.state === "on";
  demo.dataset.state = isOn ? "off" : "on";
  demoBtn.setAttribute("aria-pressed", String(!isOn));

  if (isOn) {
    demoStatus.textContent = "Room is empty. Lights and fan are off.";
    demoBtn.textContent = "Someone enters the room";
  } else {
    demoStatus.textContent = "PIR sensor detected someone. Lights and fan are on.";
    demoBtn.textContent = "Everyone leaves the room";
  }
});


// ---------- Interactive skills ----------
const CATS = {
  programming: { label: "Programming", color: "#2f6fed" },
  web:         { label: "Web",         color: "#f2781f" },
  tools:       { label: "Tools",       color: "#8a4fe0" },
  backend:     { label: "Backend",     color: "#d99a00" },
  hardware:    { label: "Hardware & IoT", color: "#12a37f" },
  soft:        { label: "Soft skills", color: "#e4457a" }
};

const SKILLS = [
  { name: "C Programming", cat: "programming", level: "Studying in Semester I",
    what: "A fast, low-level language that teaches how memory, pointers and control flow really work.",
    use: "My core first-semester subject. It builds the logic I need for any other language and is close to the code used on microcontrollers." },
  { name: "Python", cat: "programming", level: "Basics",
    what: "A readable, general-purpose language and the main language of data science and machine learning.",
    use: "I am learning it as the base for my goal of becoming a Data Scientist." },

  { name: "HTML", cat: "web", level: "Used in this portfolio",
    what: "The language that gives a web page its structure: headings, text, images and links.",
    use: "Every page I build starts here, including this portfolio." },
  { name: "CSS", cat: "web", level: "Used in this portfolio",
    what: "Controls how a page looks: colours, layout, spacing and how it adapts to a phone screen.",
    use: "I use it to style my web projects and this portfolio." },
  { name: "JavaScript", cat: "web", level: "Basics",
    what: "Makes a web page interactive, from buttons and menus to live updates.",
    use: "It powers the skill pop-ups and the classroom demo on this page." },

  { name: "Git", cat: "tools", level: "Working knowledge",
    what: "Version control that records every change to my code so I can go back or work with a team.",
    use: "I use it to keep my projects organised." },
  { name: "GitHub", cat: "tools", level: "Working knowledge",
    what: "A website to store Git projects online, share them and collaborate.",
    use: "This is where I publish my project code." },
  { name: "VS Code", cat: "tools", level: "Daily use",
    what: "A code editor with extensions for almost every language.",
    use: "I write and test all my code here." },

  { name: "Firebase", cat: "backend", level: "Basics",
    what: "Google’s ready-made backend for sign-in, databases and hosting, without running a server.",
    use: "Planned for sign-in and data storage in ExamPrep Hub." },

  { name: "ESP32", cat: "hardware", level: "Used in projects",
    what: "A low-cost microcontroller with built-in Wi-Fi and Bluetooth, popular for IoT.",
    use: "The brain of Smart Classroom Power Saver and Smart Agro Motor." },
  { name: "IR Sensors", cat: "hardware", level: "Used in projects",
    what: "Sensors that detect an object or a person passing by using infrared light.",
    use: "Used in Smart Classroom Power Saver to detect people." },
  { name: "PIR Sensors", cat: "hardware", level: "Used in projects",
    what: "Passive infrared sensors that detect body heat and movement in a room.",
    use: "Used in Smart Classroom Power Saver to decide if the room is occupied." },
  { name: "Relay Modules", cat: "hardware", level: "Used in projects",
    what: "Electrically controlled switches that let a small board turn mains devices on and off.",
    use: "Switch the classroom lights and fans, and protect the motor in Smart Agro Motor." },

  { name: "Teamwork", cat: "soft", level: "Strength",
    what: "Working with others towards a shared goal.",
    use: "Practised in NCC Navy Wing activities and college project teams." },
  { name: "Leadership", cat: "soft", level: "Growing",
    what: "Guiding a group and taking responsibility for the result.",
    use: "NCC training builds discipline and leadership." },
  { name: "Communication", cat: "soft", level: "Strength",
    what: "Explaining ideas clearly in Tamil and English.",
    use: "Used in project presentations like the Smart Campus presentation." },
  { name: "Problem Solving", cat: "soft", level: "Strength",
    what: "Breaking a problem into small steps and testing each one.",
    use: "At the centre of every project and hackathon idea I work on." },
  { name: "Adaptability", cat: "soft", level: "Strength",
    what: "Adjusting quickly when plans or tools change.",
    use: "Useful while learning new technologies every semester." },
  { name: "Quick Learning", cat: "soft", level: "Strength",
    what: "Picking up a new tool or topic fast.",
    use: "How I moved from HTML to IoT and AI agents in my first year." },
  { name: "Time Management", cat: "soft", level: "Strength",
    what: "Balancing classes, projects and NCC without missing deadlines.",
    use: "Needed every week of college life." }
];

const grid = document.getElementById("skill-grid");
const filters = document.getElementById("filters");
const dlg = document.getElementById("skill-dialog");
const $ = (id) => document.getElementById(id);

SKILLS.forEach((s) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "skill";
  b.textContent = s.name;
  b.dataset.cat = s.cat;
  b.style.setProperty("--c", CATS[s.cat].color);
  b.addEventListener("click", () => openSkill(s));
  grid.appendChild(b);
});

function addFilter(key, label, color) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.dataset.key = key;
  b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
  if (color) b.style.setProperty("--c", color);
  b.addEventListener("click", () => {
    filters.querySelectorAll("button").forEach((x) =>
      x.setAttribute("aria-pressed", String(x === b))
    );
    grid.querySelectorAll(".skill").forEach((sk) => {
      sk.hidden = key !== "all" && sk.dataset.cat !== key;
    });
  });
  filters.appendChild(b);
}
addFilter("all", "All");
Object.entries(CATS).forEach(([key, c]) => addFilter(key, c.label, c.color));

function openSkill(s) {
  const c = CATS[s.cat];
  dlg.style.setProperty("--c", c.color);
  $("sd-cat").textContent = c.label;
  $("sd-title").textContent = s.name;
  $("sd-level").textContent = s.level;
  $("sd-what").textContent = s.what;
  $("sd-use").textContent = s.use;
  dlg.showModal();
}

$("sd-close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });



// ---------- Pages (hash routing) ----------
const ROUTES = ["home", "about", "certificates", "projects"];
const mark = (r) => document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.r === r));

function route() {
  const h = (location.hash || "#home").slice(1);
  if (h === "contact") { mark("contact"); document.getElementById("contact").scrollIntoView(); return; }
  const r = ROUTES.includes(h) ? h : "home";
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + r));
  mark(r);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();

// ---------- Certificates ----------
const CC = {
  course: ["Courses and credentials", "#1565c0"],
  event: ["Hackathons and events", "#e4572e"],
  work: ["Workshops and webinars", "#8a4fe0"],
  comm: ["Community", "#12a37f"]
};
// [file, title, issuer, date, category, verify link]
const CERTS = [
  ["ibm-data-fundamentals", "Data Fundamentals", "IBM SkillsBuild", "Nov 2026", "course", "https://www.credly.com/badges/57071b2e-369e-4416-abb0-d23e9d2d7261"],
  ["aws-cloud-practitioner", "AWS Cloud Practitioner Essentials", "AWS Training and Certification", "Nov 2026", "course"],
  ["google-ads-search", "Google Ads Search Certification", "Google", "Nov 2026", "course"],
  ["hubspot-digital-marketing", "Digital Marketing Certified", "HubSpot Academy", "Nov 2026", "course"],
  ["pmi-predictive-pm", "Fundamentals of Predictive Project Management", "Project Management Institute", "Nov 2026", "course"],
  ["microsoft-ai-everyone", "Unlocking AI for Everyone (Beginner)", "Microsoft, recognised by NCVET", "Nov 2026", "course"],
  ["skillup-intro-ai", "Introduction to Artificial Intelligence", "Simplilearn SkillUp", "Nov 2026", "course"],
  ["matlab-onramp", "MATLAB Onramp", "MathWorks Training Services", "Nov 2026", "course"],
  ["sih-internal-hackathon", "Smart India Hackathon 2026, Internal Hackathon", "KPR Institute of Engineering and Technology", "Sep 2026", "event"],
  ["fusion-hardware-hackathon", "FUSION 2026, 24-Hour Hardware Hackathon", "KPRIET, Department of First Year Engineering", "Dec 2026", "event"],
  ["srishti-symposium", "SRISHTI 2K26 Technical Symposium", "PSG College of Technology, IEEE Students Chapter", "Oct 2026", "event"],
  ["vijay-diwas-quiz", "Vijay Diwas 2026, Defence Knowledge Quiz", "HackerRank Campus Crew, KPRIET", "Dec 2026", "event"],
  ["srishti-uiux-workshop", "UI/UX Design with Figma and AI Workshop", "Vipras Tech Solution at SRISHTI 2K26", "Oct 2026", "work"],
  ["eclearnix-prehack", "Pre-Hackathon Workshop: From Problem Statement to AI Solution", "ECLearnix EdTech and KIT Coimbatore", "Nov 2026", "work"],
  ["wscube-lead-ai", "How to Lead with AI at Your Office or College", "WsCube Tech Masterclass", "Oct 2026", "work"],
  ["wscube-bug-bounty", "Bug Bounty Ethical Hacking Masterclass for Beginners", "WsCube Tech Masterclass", "2026", "work"],
  ["wscube-sql", "Learn SQL for Data Analysis in 90 Minutes", "WsCube Tech Masterclass", "2026", "work"],
  ["wscube-ai-employee", "Build Your Own AI Employee", "WsCube Tech Masterclass", "2026", "work"],
  ["agentic-ai-webinar", "Agentic AI Webinar", "Brand Monk Academy", "Nov 2026", "work"],
  ["digital-marketing-webinar", "Digital Marketing Webinar", "Brand Monk Academy", "Nov 2026", "work"],
  ["video-editing-webinar", "Video Editing Webinar", "Brand Monk Academy", "Nov 2026", "work"],
  ["educare-semiconductor", "Semiconductor Optics and AI-Powered Sensing Webinar", "EduCare Taiwan", "Nov 2026", "work"],
  ["nss-rural-outreach", "Rural Outreach and Community Empowerment", "NSS Cell, KPRIET", "Aug to Sep 2026", "comm"],
  ["cpr-hands-only", "Hands-Only CPR Participation", "American Heart Association", "2026", "comm"]
];

const imgSrc = (f) => (window.IMG && IMG[f]) || "certs/" + f + ".jpg";
const cgrid = document.getElementById("cert-grid");
const cd = document.getElementById("cert-dialog");
document.getElementById("cert-count").textContent = CERTS.length;

function toBlob(uri) {
  const [head, b64] = uri.split(",");
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: head.match(/:(.*?);/)[1] });
}
async function saveFile(name, uri) {
  try {
    const dl = await window.claude.use("downloads");
    if (dl) await dl.save({ filename: name, data: toBlob(uri) });
  } catch (e) { /* viewer declined or saving is unavailable */ }
}

CERTS.forEach((c) => {
  const [f, t, by, d, cat] = c;
  const card = document.createElement("button");
  card.type = "button";
  card.className = "cc";
  card.dataset.cat = cat;
  card.style.setProperty("--c", CC[cat][1]);
  const im = new Image();
  im.src = imgSrc(f); im.alt = "Certificate: " + t; im.loading = "lazy";
  const box = document.createElement("div");
  const b = document.createElement("b"); b.textContent = t;
  const s = document.createElement("small"); s.textContent = by + ", " + d;
  box.append(b, s);
  card.append(im, box);
  card.addEventListener("click", () => openCert(c));
  cgrid.appendChild(card);
});

function chips(host, cats, onPick) {
  [["all", "All", null], ...Object.entries(cats).map(([k, [l, c]]) => [k, l, c])].forEach(([k, l, c]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l;
    b.setAttribute("aria-pressed", String(k === "all"));
    if (c) b.style.setProperty("--c", c);
    b.addEventListener("click", () => {
      host.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      onPick(k);
    });
    host.appendChild(b);
  });
}
chips(document.getElementById("cert-filters"), CC, (k) =>
  cgrid.querySelectorAll(".cc").forEach((e) => { e.hidden = k !== "all" && e.dataset.cat !== k; })
);

function openCert([f, t, by, d, cat, verify]) {
  cd.style.setProperty("--c", CC[cat][1]);
  $("cd-img").src = imgSrc(f);
  $("cd-img").alt = "Certificate: " + t;
  $("cd-title").textContent = t;
  $("cd-meta").textContent = by + ", " + d;
  const dl = $("cd-dl");
  if (window.IMG) {
    dl.textContent = "Download image";
    dl.removeAttribute("href");
    dl.onclick = (e) => { e.preventDefault(); saveFile(f + ".jpg", IMG[f]); };
  } else {
    dl.textContent = "Download PDF";
    dl.href = "certs/" + f + ".pdf";
    dl.onclick = null;
  }
  const v = $("cd-verify");
  v.hidden = !verify;
  if (verify) v.href = verify;
  cd.showModal();
}
$("cd-close").addEventListener("click", () => cd.close());
cd.addEventListener("click", (e) => { if (e.target === cd) cd.close(); });

// ---------- Resume download ----------
// On the local copy the link downloads the PDF directly. On the hosted copy the PDF is saved by script.
document.querySelectorAll("[data-resume]").forEach((a) =>
  a.addEventListener("click", (e) => {
    if (window.RESUME) { e.preventDefault(); saveFile("Dharaneedharan_A_Resume.pdf", window.RESUME); }
  })
);

// ---------- Footer, WhatsApp share ----------
document.getElementById("year").textContent = new Date().getFullYear();
const SHARE_URL = "https://claude.ai/artifact/NfTTqsjhAQz45E3edqnHMc";
document.getElementById("wa-share").href =
  "https://wa.me/?text=" + encodeURIComponent("Have a look at my portfolio: " + (SHARE_URL || location.href));
