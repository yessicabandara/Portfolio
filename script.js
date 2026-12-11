/* Roadmap data: one source for the desktop swimlanes and the mobile timeline.
   year: column the item sits in (2022–2027).
   bar: { start: [year, month], end: [year, month] } for items with a real duration. */
const START_YEAR = 2022;
const YEARS = [2022, 2023, 2024, 2025, 2026, 2027];
const TODAY = { year: 2026, month: 12 };

const LANES = [
  { id: "edu", name: "Education" },
  { id: "work", name: "Work" },
  { id: "proj", name: "Projects" },
  { id: "lead", name: "Leadership" },
  { id: "cert", name: "Certifications" },
];

const ITEMS = [
  // Education
  { lane: "edu", year: 2022, title: "GCE Ordinary Level", when: "2022", body: "Completed at St. Lawrence's Convent, Colombo." },
  { lane: "edu", year: 2023, title: "GCE Advanced Level", when: "2023", body: "Self taught. Information Technology, Business Studies and Accounting." },
  { lane: "edu", year: 2026, title: "BIT, Curtin University", when: "2024 – 2026", bar: { start: [2024, 2], end: [2026, 11] }, body: "Bachelor of Information Technology with a CWA of 77.09." },
  { lane: "edu", year: 2026, title: "Dean's List twice", when: "Semester 1 and 2, 2026", body: "Named to Curtin University's Dean's List in both semesters of the final year." },

  // Work
  { lane: "work", year: 2026, title: "Fintrex intern", when: "Nov 2025 – May 2026", bar: { start: [2025, 11], end: [2026, 5] }, body: "Software Development Intern at Fintrex Finance PLC. API testing and validation for the new Core Banking System, plus internal tools for testing, innovation tracking and staff events." },
  { lane: "work", year: 2027, title: "Next: IT project coordination role", when: "2027", planned: true, body: "The next milestone: joining a team where I can help plan, coordinate and deliver technology projects. Let's talk." },

  // Projects
  { lane: "proj", year: 2025, title: "AWS cloud web service", when: "2025, scored 95/100", body: "Designed and deployed a cloud web service on AWS using EC2, RDS, IAM, VPC, Auto Scaling and Load Balancing, and led the secure infrastructure build." },
  { lane: "proj", year: 2025, title: "Restaurant menu chatbot", when: "2025, IIT", body: "A RAG chatbot built with Python, LlamaIndex, Groq and Gradio that recommends dishes and answers menu questions." },
  { lane: "proj", year: 2026, title: "IoT telemetry capstone", when: "2026, Curtin University", body: "Team-built full-stack platform for monitoring IoT devices. Contributed to user management, role-based access control, device administration, integration and testing." },
  { lane: "proj", year: 2026, title: "API UAT testing app", when: "2026, Fintrex Finance", body: "A web application supporting API testing and UAT for the new Core Banking System." },
  { lane: "proj", year: 2026, title: "Innovation Pipeline", when: "2026, Fintrex Finance", body: "An application for capturing and tracking ideas across the organisation." },

  // Leadership
  { lane: "lead", year: 2025, title: "Global 500 delegate", when: "2025", body: "One of five Curtin Colombo delegates selected for a cultural and social entrepreneurship exchange with Curtin Australia." },
  { lane: "lead", year: 2025, title: "Car wash organiser", when: "2025", body: "Organised Curtin University's Side-of-the-Road Car Wash." },
  { lane: "lead", year: 2025, title: "Sports Meet committee", when: "2025", body: "Organising committee member for Curtin Colombo's inaugural Sports Meet." },
  { lane: "lead", year: 2026, title: "Food Club President", when: "2026", body: "Leading club activities, coordinating events, managing team responsibilities and partnering with other student organisations." },
  { lane: "lead", year: 2026, title: "Athletics Captain", when: "2026", body: "Leading and coordinating Curtin Colombo's athletics team." },

  // Certifications
  { lane: "cert", year: 2024, title: "Cambridge C2 Proficiency", when: "2024", body: "C2 Advanced (CAE), University of Cambridge." },
  { lane: "cert", year: 2024, title: "Red Hat RH124 & RH134", when: "2024", body: "Red Hat System Administration I and II." },
  { lane: "cert", year: 2024, title: "CCNA: Intro to Networks", when: "2024", body: "Cisco CCNA: Introduction to Networks." },
  { lane: "cert", year: 2025, title: "AWS Cloud Foundations", when: "2025", body: "AWS Academy Cloud Foundations." },
  { lane: "cert", year: 2025, title: "Certificate in AI", when: "2025", body: "Professional Certificate in Artificial Intelligence, Informatics Institute of Technology." },
  { lane: "cert", year: 2027, title: "IBM IT Project Manager", when: "In progress, expected March 2027", planned: true, body: "IBM IT Project Manager Professional Certificate, building formal project management practice on top of hands-on coordination experience." },
];

const laneName = (id) => LANES.find((l) => l.id === id).name;
const monthsFromStart = ([y, m]) => (y - START_YEAR) * 12 + (m - 1);

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "style") Object.assign(node.style, v);
    else if (k === "text") node.textContent = v;
    else if (v !== false && v != null) node.setAttribute(k, v);
  }
  [].concat(children).forEach((c) => c && node.append(c));
  return node;
}

function buildDesktop(root, detail) {
  const wrap = el("div", { class: "rm-desktop" });
  const head = el("div", { class: "rm-years", "aria-hidden": "true" }, [
    el("div", { class: "rm-label" }),
    el("div", { class: "rm-yeargrid" }, YEARS.map((y) => el("span", { text: String(y) }))),
  ]);
  wrap.append(head);

  const body = el("div", { class: "rm-body", style: { position: "relative" } });
  let i = 0;
  const buttons = [];

  LANES.forEach((lane) => {
    const track = el("div", { class: "rm-track" });
    ITEMS.filter((it) => it.lane === lane.id).forEach((it) => {
      const btn = el("button", {
        type: "button",
        class: ["rm-item", it.bar ? "bar" : "", it.planned ? "planned" : ""].join(" ").trim(),
        "data-lane": it.lane,
        "aria-pressed": "false",
        "aria-label": `${it.title}, ${it.when}, ${lane.name}`,
      }, [el("span", { class: "gem", "aria-hidden": "true" }), el("span", { class: "txt", text: it.title })]);

      if (it.bar) {
        const s = monthsFromStart(it.bar.start);
        const e = monthsFromStart(it.bar.end) + 1;
        const colStart = Math.floor(s / 12);
        const colEnd = Math.ceil(e / 12);
        const spanMonths = (colEnd - colStart) * 12;
        btn.style.setProperty("--col", colStart + 1);
        btn.style.setProperty("--span", colEnd - colStart);
        btn.style.setProperty("--from", (s - colStart * 12) / spanMonths);
        btn.style.setProperty("--len", (e - s) / spanMonths);
      } else {
        btn.style.setProperty("--col", it.year - START_YEAR + 1);
      }
      btn.style.setProperty("--i", i++);
      btn.addEventListener("click", () => select(it, btn));
      buttons.push(btn);
      track.append(btn);
    });

    body.append(el("div", { class: "rm-lane", "data-lane": lane.id }, [
      el("div", { class: "rm-label", text: lane.name }),
      track,
    ]));
  });

  const p = (monthsFromStart([TODAY.year, TODAY.month]) + 0.5) / (YEARS.length * 12);
  body.append(el("div", {
    class: "rm-today", "aria-hidden": "true",
    style: { left: `calc(var(--label-w) + (100% - var(--label-w)) * ${p.toFixed(4)})` },
  }, el("span", { text: "Today" })));

  wrap.append(body);
  root.append(wrap);

  function select(it, btn) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    detail.setAttribute("data-lane", it.lane);
    detail.replaceChildren(
      el("h3", { text: it.title }),
      el("p", { class: "detail-when", text: `${laneName(it.lane)}, ${it.when}` }),
      el("p", { class: "detail-body", text: it.body }),
    );
  }

  // Open with the current job selected so the panel is never empty on first view
  const first = ITEMS.findIndex((it) => it.lane === "work");
  select(ITEMS[first], buttons.find((b) => b.getAttribute("aria-label").startsWith(ITEMS[first].title)));
}

function buildMobile(root) {
  const wrap = el("div", { class: "rm-mobile" });
  [...YEARS].reverse().forEach((y) => {
    const items = ITEMS.filter((it) => it.year === y);
    if (!items.length) return;
    const isNow = y === TODAY.year;
    const h = el("h3", {}, [String(y)]);
    if (isNow) h.append(el("span", { class: "now-tag", text: "Now" }));
    if (y > TODAY.year) h.append(el("span", { class: "now-tag", style: { background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1.5px var(--ink)" }, text: "Next" }));
    const list = el("ul");
    items.forEach((it) => {
      const btn = el("button", {
        type: "button", class: "rm-m" + (it.planned ? " planned" : ""), "data-lane": it.lane, "aria-expanded": "false",
      }, [
        el("span", { class: "gem", "aria-hidden": "true" }),
        el("strong", { text: it.title }),
        el("small", { text: `${laneName(it.lane)}, ${it.when}` }),
        el("span", { class: "more", text: it.body }),
      ]);
      btn.addEventListener("click", () => btn.setAttribute("aria-expanded", String(btn.getAttribute("aria-expanded") !== "true")));
      list.append(el("li", {}, btn));
    });
    wrap.append(el("div", { class: "rm-year" + (isNow ? " now" : "") }, [h, list]));
  });
  root.append(wrap);
}

function initRoadmap() {
  const root = document.getElementById("roadmap-chart");
  const detail = document.getElementById("roadmap-detail");
  if (!root) return;
  buildDesktop(root, detail);
  buildMobile(root);

  // One orchestrated moment: the roadmap draws in the first time it's seen
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("animate");
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        root.classList.add("in");
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(root);
  }
}

function initNav() {
  const header = document.querySelector(".site-header");
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("site-nav");

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.classList.contains("open")) btn.click();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { btn.click(); btn.focus(); }
  });

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Highlight the section in view
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }
}

function initCopy() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Email address copied";
      } catch {
        btn.textContent = btn.dataset.copy;
      }
      setTimeout(() => (btn.textContent = label), 2200);
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
initRoadmap();
initNav();
initCopy();
