(() => {
  // src/data/i18n.js
  var I18N = {
    en: {
      metaTitle: "Ahmed Shetaya \xB7 Full-Stack Developer | React, Next.js & TypeScript | Node.js | PostgreSQL",
      navLabel: "Portfolio Episodes",
      nav: {
        ep1: "01 \xB7 Mindset",
        ep2: "02 \xB7 Toolbox",
        ep3: "03 \xB7 Journey",
        ep4: "04 \xB7 Projects",
        ep5: "05 \xB7 Numbers",
        systems: "06 \xB7 Credentials",
        gallery: "07 \xB7 Stack",
        ep6: "08 \xB7 Contact"
      },
      controls: {
        langBtn: "EN",
        langAria: "Language",
        soundLabel: "Ambient Audio",
        sfxLabel: "UI SFX",
        sfxOn: "SFX ON",
        sfxOff: "SFX OFF"
      },
      hero: {
        metaLeft: "DEVELOPER PORTFOLIO",
        metaCenter: "REACT \xB7 NEXT.JS \xB7 NODE.JS \xB7 POSTGRESQL",
        metaRight: "INTERACTIVE SHOWCASE",
        concept: "ONE MIND. FULL STACK POWER.",
        fullNameFirst: "AHMED",
        fullNameLast: "SHETAYA",
        jobTitle: "FULL-STACK DEVELOPER",
        slogan: "FROM CODE TO PRODUCT.",
        rolePrefix: "DEV MATRIX:",
        roles: [
          "Full-Stack Developer",
          "React Developer",
          "Next.js Developer",
          "TypeScript Developer",
          "Node.js Developer",
          "Express.js Developer",
          "PostgreSQL Developer",
          "REST API Designer"
        ],
        stickers: {
          a: "CODE MODE",
          b: "CLEAN CODE",
          c: "SHIP IT",
          d: "FULL-STACK"
        },
        sfxTag: "COMMIT!",
        cta: "EXPLORE MY CODE",
        scrollCue: "SCROLL TO ENTER THE DEV UNIVERSE",
        ticker: "FROM CODE TO PRODUCT \u2726 FULL-STACK DEVELOPER \u2726 REACT.JS \u2726 NEXT.JS \u2726 TYPESCRIPT \u2726 NODE.JS \u2726 EXPRESS.JS \u2726 POSTGRESQL \u2726 RESTFUL APIS \u2726 CLEAN CODE \u2726 "
      },
      fly: {
        ep1: { tag: "EPISODE 01", title: "MINDSET", sub: "The Developer Mind" },
        ep2: { tag: "EPISODE 02", title: "TOOLBOX", sub: "The Dev Toolbox" },
        ep3: { tag: "EPISODE 03", title: "JOURNEY", sub: "The Learning Journey" },
        ep4: { tag: "EPISODE 04", title: "PROJECTS", sub: "The Build Room" },
        ep5: { tag: "EPISODE 05", title: "NUMBERS", sub: "Behind The Numbers" },
        systems: { tag: "EPISODE 06", title: "CERTS", sub: "The Credentials Lab" },
        gallery: { tag: "EPISODE 07", title: "STACK", sub: "The Tech Stack" },
        ep6: { tag: "FINALE \xB7 08", title: "CONTACT", sub: "Let's Build Something" }
      },
      ep1: {
        num: "01",
        enTitle: "THE DEVELOPER MIND",
        title: "The Developer Mind",
        bubbleTag: "DEV PHILOSOPHY",
        summary: "Full-Stack Developer trained in Front-End through the Digital Egypt Pioneers Initiative (DEPI) at iLearn, building full-stack applications with React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL and RESTful APIs. 195 hours of project-based training.",
        philosophy: "I build responsive interfaces, connect them to reliable backend services, and write clean, maintainable code. Model the data, design the API, then make the interface feel effortless.",
        keywords: [
          { word: "THINK", note: "Problem solving, data structures & algorithms" },
          { word: "BUILD", note: "HTML, CSS, JavaScript, TypeScript, React & Next.js" },
          { word: "CONNECT", note: "Node.js, Express.js & RESTful APIs" },
          { word: "STORE", note: "PostgreSQL & MongoDB" },
          { word: "SHIP", note: "Git, GitHub, Docker & deployed websites" }
        ],
        diagramCaption: "SCROLL-LINKED DEV SYSTEM \xB7 THINK \u2192 BUILD \u2192 CONNECT \u2192 STORE \u2192 SHIP"
      },
      ep2: {
        num: "02",
        enTitle: "THE DEV TOOLBOX",
        title: "The Dev Toolbox",
        hint: "Hover any card to see the languages, frameworks and tools in each group."
      },
      ep3: {
        num: "03",
        enTitle: "THE LEARNING JOURNEY",
        title: "The Learning Journey",
        hint: "Training tracks, programs and university: the path so far.",
        what: "WHAT I DID",
        highlight: "HIGHLIGHT"
      },
      ep4: {
        num: "04",
        enTitle: "THE BUILD ROOM",
        title: "The Build Room",
        hint: "Websites and apps built from scratch."
      },
      ep5: {
        num: "05",
        enTitle: "BEHIND THE NUMBERS",
        title: "Behind The Numbers",
        hint: "Hours, technologies and projects, straight from the CV."
      },
      systems: {
        num: "06",
        enTitle: "THE CREDENTIALS LAB",
        title: "The Credentials Lab",
        hint: "ProgrammingAdvices tracks and courses (2026), the full-stack stack, education and languages. Pick a step.",
        code: "COMPLETED"
      },
      gallery: {
        num: "07",
        enTitle: "THE TECH STACK",
        title: "The Tech Stack",
        hint: "The tools I build with. Drag or hover the rails.",
        railTitle: "TECH I BUILD WITH",
        railDesc: "Languages, frameworks, databases and tools from my toolbox.",
        pill: "21 TECHS",
        codeTitle: "ahmed.profile.ts"
      },
      ep6: {
        num: "08",
        enTitle: "LET'S BUILD SOMETHING",
        title: "LET'S BUILD SOMETHING.",
        subtitle: "Looking for a junior full-stack developer or a teammate for a real project? Say hi, and let us ship something that works."
      },
      narrator: {
        label: "DEV GUIDE",
        toggleAria: "Toggle Dev Guide",
        closeAria: "Minimize narrator message",
        lines: {
          hero: "Hi, I'm Ahmed. Scroll down to see how code becomes a product.",
          ep1: "Every good app starts with clean fundamentals.",
          ep2: "Languages, frameworks, databases: the toolbox.",
          ep3: "Every project taught me something new.",
          ep4: "Built from scratch, tested on every screen size.",
          ep5: "Hours of practice, one number at a time.",
          systems: "Five algorithm levels, four web courses, and still learning.",
          gallery: "These are the tools I reach for every day.",
          ep6: "Got an idea? Let's build it together."
        }
      }
    }
  };

  // src/animations/hero-parallax.js
  var currentRoles = I18N.en.hero.roles;
  var roleIdx = 0;
  function updateHeroRoles(lang) {
    currentRoles = (I18N[lang] || I18N.en).hero.roles;
    const el = document.getElementById("swap");
    if (el) {
      roleIdx = roleIdx % currentRoles.length;
      el.textContent = currentRoles[roleIdx];
    }
  }
  function initHeroParallax() {
    const el = document.getElementById("swap");
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (el) {
      el.textContent = currentRoles[0];
      if (!calm) {
        setInterval(() => {
          el.classList.add("flip");
          setTimeout(() => {
            roleIdx = (roleIdx + 1) % currentRoles.length;
            el.textContent = currentRoles[roleIdx];
            el.style.background = roleIdx % 2 ? "var(--purple)" : "var(--black)";
            el.style.color = roleIdx % 2 ? "#fff" : "var(--lime)";
            el.classList.remove("flip");
          }, 230);
        }, 2100);
      }
    }
    const st = document.getElementById("stage");
    if (!st) return;
    const box = st.parentNode;
    box.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      st.classList.add("manual");
      st.style.setProperty("--ty", `${(x * 26).toFixed(2)}deg`);
      st.style.setProperty("--tx", `${(-y * 20).toFixed(2)}deg`);
    });
    box.addEventListener("pointerleave", () => {
      st.classList.remove("manual");
    });
  }

  // src/data/personal-info.js
  var PERSONAL_INFO = {
    id: "ahmed-shetaya",
    fullName: "AHMED SHETAYA",
    firstName: { en: "AHMED" },
    lastName: { en: "SHETAYA" },
    jobTitle: {
      en: "Full-Stack Developer | React, Next.js & TypeScript | Node.js | PostgreSQL | RESTful APIs"
    },
    concept: {
      en: "ONE MIND. FULL STACK POWER."
    },
    slogan: {
      en: "FROM CODE TO PRODUCT."
    },
    portraitSrc: "assets/personal/ahmed.png",
    contactPortraitSrc: "assets/personal/ahmed-avatar.png",
    narratorAvatarSrc: "assets/personal/ahmed-avatar.png",
    cvPath: "assets/cv/Ahmed-Shetaya-CV.pdf"
  };

  // src/data/config.js
  var THEME = {
    electricLime: "#D6FF35",
    deepBlack: "#10121B",
    warmOffWhite: "#F4F1E8",
    electricPurple: "#7047EB",
    paper: "#FFFFFF"
  };
  var AUDIO_CONFIG = {
    ambientSrc: "assets/audio/ambient.wav",
    ambientVolume: 0.24,
    sfxEnabledByDefault: true
  };

  // src/media/audio-manager.js
  function initAudioManager() {
    const sndBtn = document.getElementById("snd");
    const sfxBtn = document.getElementById("sfx-toggle");
    if (!sndBtn) return;
    const bg = new Audio(AUDIO_CONFIG.ambientSrc);
    bg.loop = true;
    bg.volume = AUDIO_CONFIG.ambientVolume;
    let wantAmbient = false;
    let heldByMedia = false;
    let sfxEnabled = AUDIO_CONFIG.sfxEnabledByDefault;
    let userActivatedSfx = false;
    let actx = null;
    function ensureAudioCtx() {
      if (!actx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        actx = new Ctor();
      }
      if (actx && actx.state === "suspended") {
        actx.resume().catch(() => {
        });
      }
      return actx;
    }
    function syncAmbient() {
      const active = wantAmbient && !heldByMedia;
      sndBtn.classList.toggle("on", active);
      sndBtn.setAttribute("aria-pressed", String(active));
      if (active) {
        const p = bg.play();
        p && p.catch(() => {
        });
      } else {
        bg.pause();
      }
    }
    sndBtn.addEventListener("click", () => {
      userActivatedSfx = true;
      wantAmbient = !wantAmbient;
      syncAmbient();
      window.__sfx && window.__sfx("click");
    });
    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        userActivatedSfx = true;
        sfxEnabled = !sfxEnabled;
        sfxBtn.setAttribute("aria-pressed", String(sfxEnabled));
        updateSfxLabel(document.documentElement.lang || "en");
        if (sfxEnabled) window.__sfx("click");
      });
    }
    const unlockSfx = () => {
      userActivatedSfx = true;
      document.removeEventListener("pointerdown", unlockSfx, true);
      document.removeEventListener("keydown", unlockSfx, true);
    };
    document.addEventListener("pointerdown", unlockSfx, true);
    document.addEventListener("keydown", unlockSfx, true);
    window.__sfx = function(type) {
      if (!sfxEnabled || !userActivatedSfx) return;
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        if (type === "chapter") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(290, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.14);
          gain.gain.setValueAtTime(0.025, now);
          gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.19);
        } else if (type === "transition") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(360, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.1);
          osc.start(now);
          osc.stop(now + 0.11);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(540, now);
          osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
          gain.gain.setValueAtTime(0.035, now);
          gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.06);
          osc.start(now);
          osc.stop(now + 0.07);
        }
      } catch {
      }
    };
    function anyMediaPlaying() {
      return [].some.call(document.querySelectorAll("video,audio"), (m) => m !== bg && !m.paused);
    }
    window.__pause = function(flag) {
      heldByMedia = Boolean(flag) || anyMediaPlaying();
      syncAmbient();
    };
    document.addEventListener(
      "play",
      (e) => {
        const t = e.target;
        if (t && (t.tagName === "VIDEO" || t.tagName === "AUDIO") && t !== bg) {
          heldByMedia = true;
          syncAmbient();
        }
      },
      true
    );
    document.addEventListener(
      "pause",
      (e) => {
        const t = e.target;
        if (t && (t.tagName === "VIDEO" || t.tagName === "AUDIO") && t !== bg) {
          window.__pause(false);
        }
      },
      true
    );
    exportSfxUpdater(sfxBtn, () => sfxEnabled);
    updateSfxLabel(document.documentElement.lang || "en");
  }
  var _sfxUpdater = null;
  function exportSfxUpdater(btn, getEnabled) {
    _sfxUpdater = (lang) => {
      if (!btn) return;
      const dict = (I18N[lang] || I18N.en).controls;
      btn.textContent = getEnabled() ? dict.sfxOn : dict.sfxOff;
    };
  }
  function updateSfxLabel(lang) {
    if (_sfxUpdater) _sfxUpdater(lang);
  }

  // src/animations/scroll-effects.js
  function updateFlyTitles(gaps) {
    const vh = window.innerHeight;
    gaps.forEach((el) => {
      const r = el.getBoundingClientRect();
      const t = el.firstElementChild;
      if (!t) return;
      if (r.bottom < -50 || r.top > vh + 50) {
        t.style.opacity = 0;
        return;
      }
      const g = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      const o = g < 0.28 ? g / 0.28 : g > 0.74 ? (1 - g) / 0.26 : 1;
      t.style.opacity = o.toFixed(3);
      t.style.transform = `translate(0,-50%) scale(${(0.5 + g * g * (window.innerWidth < 760 ? 1.45 : 2.1)).toFixed(3)}) rotate(${((0.5 - g) * 8).toFixed(2)}deg)`;
    });
  }
  function assignStaggerIndices() {
    document.querySelectorAll(".kinetic-rack, .masonry-grid, .editing-grid, .ad-cases-grid, .sys-grid, .campaigns-grid, .contact-grid").forEach((container) => {
      [].forEach.call(container.children, (child, i) => {
        child.style.setProperty("--i", Math.min(i, 10));
      });
    });
  }
  function initScrollEffects() {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              window.__sfx && window.__sfx("chapter");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px -10% 0px" }
      );
      document.querySelectorAll(".ch").forEach((c) => io.observe(c));
    } else {
      document.documentElement.classList.add("noio");
    }
    assignStaggerIndices();
    const nav = document.getElementById("topnav");
    const links = [].slice.call(nav.querySelectorAll(".nav-links a"));
    const prog = document.getElementById("prog");
    const secs = links.map((a) => document.querySelector(a.getAttribute("href")));
    const gaps = [].slice.call(document.querySelectorAll(".fly"));
    function upd() {
      const y = window.scrollY + window.innerHeight * 0.36;
      let k = -1;
      secs.forEach((s, i) => {
        if (s && s.offsetTop <= y) k = i;
      });
      links.forEach((a, i) => {
        const on = i === k;
        a.classList.toggle("on", on);
        if (on && a.scrollIntoView) {
          const navLinks = a.parentNode;
          if (navLinks.scrollWidth > navLinks.clientWidth) {
            navLinks.scrollTo({
              left: a.offsetLeft - navLinks.clientWidth / 2 + a.offsetWidth / 2,
              behavior: "smooth"
            });
          }
        }
      });
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      if (!document.documentElement.classList.contains("gl")) {
        updateFlyTitles(gaps);
      }
    }
    let q = false;
    window.addEventListener(
      "scroll",
      () => {
        if (q) return;
        q = true;
        requestAnimationFrame(() => {
          q = false;
          upd();
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", upd);
    upd();
  }

  // src/components/mindset-section.js
  function renderMindsetKeywords(lang) {
    const host = document.getElementById("kinetic-rack");
    if (!host) return;
    const kws = (I18N[lang] || I18N.en).ep1.keywords;
    host.innerHTML = kws.map(
      (item, idx) => `
        <article class="kw-card" style="--i:${idx}">
          <div class="kw-word">${item.word}</div>
          <p class="kw-note">${item.note}</p>
        </article>
      `
    ).join("");
    assignStaggerIndices();
  }
  function initMindsetSection(getLang2) {
    renderMindsetKeywords(getLang2());
    const sec = document.getElementById("ep1");
    const rack = document.getElementById("kinetic-rack");
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!sec || !rack || calm) return;
    function updateKinetic() {
      const cards = rack.querySelectorAll(".kw-card");
      if (!cards.length) return;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -120 || r.top > vh + 120) return;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      cards.forEach((card, i) => {
        const wave = Math.sin(p * Math.PI * 1.4 - i * 0.55);
        const y = (1 - Math.abs(wave)) * (i % 2 ? -10 : 10);
        const rot = wave * (i % 2 ? 2.4 : -2.4);
        const scale = 0.96 + Math.max(0, wave) * 0.06;
        card.style.setProperty("--kw-y", `${y.toFixed(1)}px`);
        card.style.setProperty("--kw-rot", `${rot.toFixed(2)}deg`);
        card.style.setProperty("--kw-scale", scale.toFixed(3));
      });
    }
    let queued = false;
    window.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          updateKinetic();
        });
      },
      { passive: true }
    );
    updateKinetic();
  }

  // src/data/content.js
  var CONTACTS = [
    { id: "email", label: { en: "Email" }, value: "shetaya07@gmail.com", href: "mailto:shetaya07@gmail.com", action: { en: "Send Email" } },
    { id: "phone", label: { en: "Phone" }, value: "+20 101 533 5819", href: "tel:+201015335819", action: { en: "Call Me" } },
    { id: "github", label: { en: "GitHub" }, value: "github.com/shetaya07-maker", href: "https://github.com/shetaya07-maker", action: { en: "Open GitHub" } },
    { id: "linkedin", label: { en: "LinkedIn" }, value: "linkedin.com/in/ahmed-shetaya", href: "https://www.linkedin.com/in/ahmed-shetaya", action: { en: "Open LinkedIn" } },
    { id: "location", label: { en: "Location" }, value: "Damietta, Egypt", href: "https://www.google.com/maps/search/?api=1&query=Damietta,Egypt", action: { en: "View Map" } },
    { id: "cv", label: { en: "Download CV" }, value: "Ahmed-Shetaya-CV.pdf", href: "assets/cv/Ahmed-Shetaya-CV.pdf", action: { en: "Download CV" }, download: true }
  ];
  var SKILLS = [
    { icon: "{ }", en: "Languages", items: ["JavaScript", "TypeScript"] },
    { icon: "</>", en: "Frontend", items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Responsive Web Design"] },
    { icon: "API", en: "Backend", items: ["Node.js", "Express.js", "RESTful APIs"] },
    { icon: "SQL", en: "Databases", items: ["PostgreSQL", "MongoDB"] },
    { icon: "O(n)", en: "Concepts", items: ["OOP", "Data Structures", "Algorithms", "Problem Solving"] },
    { icon: "git", en: "Tools", items: ["Git", "GitHub", "Docker", "Visual Studio Code"] }
  ];
  var JOURNEY = [
    {
      dates: { en: "COMPLETED 12/2026" },
      pos: { en: "React Front-End Developer" },
      comp: { en: "Digital Egypt Pioneers Initiative (DEPI) \xB7 iLearn" },
      bullets: {
        en: [
          "Completed 195 hours of hybrid, project-based Front-End training covering HTML5, CSS3, JavaScript, TypeScript, Bootstrap, React, Git & GitHub, Node.js + Express, Docker, prompt engineering and unit testing.",
          "Delivered Maharty, a local services platform, as the team graduation project, developing the administration and moderation area.",
          "Worked within a development team using Git and GitHub for version control and collaboration."
        ]
      },
      ach: { en: "DEPI Graduate \xB7 195 Hours" }
    },
    {
      dates: { en: "SINCE 2025" },
      pos: { en: "Volunteer" },
      comp: { en: "Min Agl Masr Family \xB7 Damietta University" },
      bullets: {
        en: ["Participate in student activities and help organize university events."]
      },
      ach: { en: "Student Activities \xB7 Damietta University" }
    },
    {
      dates: { en: "2025 \u2013 2029 (EXPECTED)" },
      pos: { en: "Bachelor's Degree, Computers & Artificial Intelligence" },
      comp: { en: "Damietta University" },
      bullets: {
        en: [
          "Computer Science and Artificial Intelligence student and Full-Stack Developer.",
          "Languages: Arabic (native), English (conversational)."
        ]
      },
      ach: { en: "CS & AI \xB7 Class of 2029" }
    }
  ];
  var PROJECTS = [
    {
      code: "P-01",
      img: "assets/images/project-maharty.svg",
      title: { en: "Maharty \u2014 Local Services Platform" },
      sub: { en: "Graduation Project \xB7 Admin & Moderation" },
      desc: { en: "A local services platform connecting customers with professionals in Egypt. I developed the administration and moderation area \u2014 admin main page, user management and dispute handling \u2014 with React.js, Node.js, Express.js and MongoDB." },
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      href: "https://maharty-self.vercel.app/",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-02",
      img: "assets/images/project-movies.png",
      title: { en: "Movie Explorer" },
      sub: { en: "React Movie Discovery App" },
      desc: { en: "A responsive movie discovery application built with React.js and TypeScript, focused on a clean interface and smooth browsing across screen sizes." },
      tech: ["React.js", "TypeScript", "REST API", "Vercel"],
      href: "https://movie-explorer-rho-rust.vercel.app",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-03",
      img: "assets/images/project-cafe.png",
      title: { en: "Caffeine Cove" },
      sub: { en: "Caf\xE9 Website" },
      desc: { en: "A modern, responsive caf\xE9 website built with React.js, TypeScript and Tailwind CSS, with a layout that adapts to all screen sizes." },
      tech: ["React.js", "TypeScript", "Tailwind CSS", "Responsive"],
      href: "https://shetaya07-maker.github.io/Caffeine-Cove/",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-04",
      img: "assets/images/project-taskflow.svg",
      title: { en: "TaskFlow" },
      sub: { en: "Task Management App" },
      desc: { en: "A React application for organizing and tracking tasks, with a clean, responsive interface for everyday task management." },
      tech: ["React.js", "TypeScript", "Playwright", "Responsive"],
      href: "https://shetaya07-maker.github.io/task-flow-react/",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-05",
      img: "assets/images/project-portfolio.png",
      title: { en: "Portfolio \u2014 Personal Website" },
      sub: { en: "This Site" },
      desc: { en: "A personal portfolio website presenting my projects and technical skills in a responsive, modern layout that works across devices." },
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive"],
      href: "https://shetaya07-maker.github.io/portfolio-/",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-06",
      img: "assets/images/project-furniture.png",
      title: { en: "Royal Furniture" },
      sub: { en: "Furniture Website" },
      desc: { en: "A fully responsive furniture e-commerce website built with HTML5 and CSS3, spanning 5+ sections, with mobile-first design tested across 3 breakpoints." },
      tech: ["HTML5", "CSS3", "Mobile-First", "Responsive"],
      href: "https://shetaya07-maker.github.io/Royal_Furniture/",
      btn: { en: "View Live Site \u2197" }
    },
    {
      code: "P-07",
      img: "assets/images/project-gathering.png",
      title: { en: "The Gathering Table" },
      sub: { en: "Restaurant Website" },
      desc: { en: "A 4-section restaurant website with menu display, a login interface and responsive product cards built from 10+ reusable components." },
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive"],
      href: "https://shetaya07-maker.github.io/The-Gathering-Table/",
      btn: { en: "View Live Site \u2197" }
    }
  ];
  var KPIS = [
    { value: 195, suffix: "", pct: 90, label: { en: "Training Hours" }, desc: { en: "Hybrid, project-based Front-End training at DEPI (iLearn) in React, TypeScript, Node.js + Express, Docker and unit testing." } },
    { value: 15, suffix: "+", pct: 80, label: { en: "Technologies" }, desc: { en: "React.js, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB and more." } },
    { value: 7, suffix: "", pct: 100, label: { en: "Projects" }, desc: { en: "Full-stack and front-end projects, from Maharty to Caffeine Cove." } },
    { value: 9, suffix: "", pct: 70, label: { en: "Certification Levels" }, desc: { en: "Five algorithms and data-structures levels plus four web and tools courses, ProgrammingAdvices 2026." } },
    { value: 7, suffix: "", pct: 100, label: { en: "Live Websites" }, desc: { en: "Every project deployed and running on the web." } }
  ];
  var CREDENTIALS = [
    {
      key: "algo",
      name: { en: "ALGORITHMS" },
      title: { en: "Algorithms & Data Structures \xB7 5 levels" },
      text: { en: "Problem-solving practice and core data structures with ProgrammingAdvices (2026)." },
      code: ["Problem-Solving Level 1", "Problem-Solving Level 5", "Problem-Solving Level 6", "Data Structures Level 1", "Data Structures Level 2"]
    },
    {
      key: "web",
      name: { en: "WEB & TOOLS" },
      title: { en: "Web & Tools \xB7 4 courses" },
      text: { en: "Front-end foundations, REST and version control with ProgrammingAdvices (2026)." },
      code: ["CSS Foundations Deep Dive", "Introduction to RESTful API", "Git & GitHub for Beginners", "Programming Foundations Level 1"]
    },
    {
      key: "stack",
      name: { en: "STACK" },
      title: { en: "Full-Stack Stack" },
      text: { en: "React.js, Next.js and TypeScript on the front end; Node.js, Express.js and PostgreSQL behind RESTful APIs." },
      code: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "RESTful APIs", "MongoDB"]
    },
    {
      key: "edu",
      name: { en: "EDUCATION" },
      title: { en: "B.Sc. Computers & Artificial Intelligence" },
      text: { en: "Damietta University, 2025 \u2013 2029 (expected)." },
      code: ["Damietta University", "2025 \u2013 2029 (Expected)", "Computers & AI"]
    },
    {
      key: "lang",
      name: { en: "LANGUAGES" },
      title: { en: "Arabic & English" },
      text: { en: "Arabic native, English conversational." },
      code: ["Arabic: Native", "English: Conversational"]
    }
  ];
  var TECH_ROW_A = ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "RESTful APIs", "Tailwind CSS"];
  var TECH_ROW_B = ["JavaScript", "HTML5", "CSS3", "Bootstrap", "Git", "GitHub", "Docker", "VS Code", "OOP", "Data Structures", "Algorithms", "Problem Solving"];

  // src/components/sections.js
  var esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var pick = (o, lang) => o && (o[lang] || o.en) || "";
  var credIdx = 0;
  var countObserver = null;
  function renderSkills(lang) {
    const host = document.getElementById("skills-host");
    if (!host) return;
    host.innerHTML = `<div class="skills-grid">${SKILLS.map(
      (s, i) => `
    <article class="skill-card" style="--i:${i}">
      <div class="skill-card-head">
        <span class="skill-icon code-icon">${esc(s.icon)}</span>
        <span class="skill-num">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3 class="skill-en">${esc(s.en)}</h3>
      <div class="sys-tech-row">${s.items.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </article>`
    ).join("")}</div>`;
  }
  function renderJourney(lang) {
    const host = document.getElementById("journey-host");
    if (!host) return;
    const d = I18N[lang].ep3;
    host.innerHTML = `<div class="journey-rail">${JOURNEY.map(
      (j, i) => `
    <div class="j-milestone ${i % 2 ? "flip" : ""}" style="--i:${i}">
      <span class="j-marker">${i + 1}</span>
      <article class="j-card">
        <span class="j-dates">${esc(pick(j.dates, lang))}</span>
        <h3 class="j-pos">${esc(pick(j.pos, lang))}</h3>
        <p class="j-comp">${esc(pick(j.comp, lang))}</p>
        <div class="j-body">
          <div>
            <span class="j-label">${d.what}</span>
            <ul class="j-list">${(j.bullets[lang] || j.bullets.en).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          </div>
          <div>
            <span class="j-label">${d.highlight}</span>
            <p class="j-ach j-ach-box">${esc(pick(j.ach, lang))}</p>
          </div>
        </div>
      </article>
    </div>`
    ).join("")}</div>`;
  }
  function renderProjects(lang) {
    const host = document.getElementById("projects-host");
    if (!host) return;
    host.innerHTML = `<div class="sys-grid">${PROJECTS.map(
      (p, i) => `
    <article class="sys-project-card" style="--i:${i}">
      <div class="sys-mockup-frame">
        <img src="${p.img}" alt="${esc(pick(p.title, lang))}" loading="lazy">
        <span class="sys-code">${p.code}</span>
      </div>
      <div class="sys-card-body">
        <h3>${esc(pick(p.title, lang))}</h3>
        <strong class="proj-sub">${esc(pick(p.sub, lang))}</strong>
        <p>${esc(pick(p.desc, lang))}</p>
        <div class="sys-tech-row">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        ${p.href ? `<a class="sys-open-btn" href="${p.href}" target="_blank" rel="noopener">${esc(pick(p.btn, lang))}</a>` : `<span class="sys-open-btn is-soon">${esc(pick(p.btn, lang))}</span>`}
      </div>
    </article>`
    ).join("")}</div>`;
  }
  function ring(pct) {
    const r = 26;
    const c = 2 * Math.PI * r;
    return `<svg class="kpi-ring" viewBox="0 0 62 62" aria-hidden="true"><circle class="bg" cx="31" cy="31" r="${r}"/><circle class="fg" cx="31" cy="31" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-pct="${pct}" data-c="${c.toFixed(1)}"/></svg>`;
  }
  function renderKpis(lang) {
    const host = document.getElementById("kpi-host");
    if (!host) return;
    host.innerHTML = `<div class="kpi-grid">${KPIS.map(
      (k, i) => `
    <article class="kpi-card" style="--i:${i}">
      <div class="kpi-card-top"><h3>${esc(pick(k.label, lang))}</h3></div>
      <div class="kpi-val-row">
        <span class="kpi-value" data-count="${k.value}" data-suffix="${k.suffix}">0${k.suffix}</span>
        ${ring(k.pct)}
      </div>
      <div class="kpi-bars" aria-hidden="true">${[40, 65, 50, 80, 60, 95, 75].map((h) => `<span style="height:${h}%"></span>`).join("")}</div>
      <p>${esc(pick(k.desc, lang))}</p>
    </article>`
    ).join("")}</div>`;
    if (countObserver) countObserver.disconnect();
    const cards = [...host.querySelectorAll(".kpi-card")];
    const run = (card) => {
      const v = card.querySelector(".kpi-value");
      const fg = card.querySelector(".fg");
      const target = +v.dataset.count;
      const suf = v.dataset.suffix;
      const t0 = performance.now();
      const dur = 1300;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        v.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      const c = +fg.dataset.c;
      fg.style.strokeDashoffset = (c * (1 - +fg.dataset.pct / 100)).toFixed(1);
    };
    if ("IntersectionObserver" in window) {
      countObserver = new IntersectionObserver(
        (es) => es.forEach((e) => {
          if (e.isIntersecting) {
            run(e.target);
            countObserver.unobserve(e.target);
          }
        }),
        { threshold: 0.35 }
      );
      cards.forEach((c) => countObserver.observe(c));
    } else cards.forEach(run);
  }
  function renderCredentials(lang) {
    const host = document.getElementById("cred-host");
    if (!host) return;
    const d = I18N[lang].systems;
    const c = CREDENTIALS[credIdx];
    host.innerHTML = `
    <div class="ai-playground">
      <div class="ai-workflow-bar">
        ${CREDENTIALS.map(
      (x, i) => `<button type="button" class="ai-step-btn ${i === credIdx ? "active" : ""}" data-cred="${i}"><span>${String(i + 1).padStart(2, "0")}</span>${esc(pick(x.name, lang))}</button>`
    ).join("")}
      </div>
      <div class="ai-stage-panel">
        <div class="ai-stage-readout">
          <h4>${esc(pick(c.title, lang))}</h4>
          <p>${esc(pick(c.text, lang))}</p>
          <div class="cred-badge">${esc(d.code)} \xB7 2026</div>
        </div>
        <div class="ai-prompt-box">
          <span class="ai-prompt-label">${esc(pick(c.title, lang))}</span>
          <code>${c.code.map((l) => `<span class="cred-line">\u2713 ${esc(l)}</span>`).join("")}</code>
        </div>
      </div>
    </div>`;
  }
  function renderStack(lang) {
    const host = document.getElementById("stack-host");
    if (!host) return;
    const d = I18N[lang].gallery;
    const row = (arr, dir) => {
      const dbl = [...arr, ...arr, ...arr, ...arr];
      return `<div class="brand-marquee-row dir-${dir}"><div class="brand-track">${dbl.map((t) => `<span class="brand-logo-card tech-card"><b>${esc(t)}</b></span>`).join("")}</div></div>`;
    };
    host.innerHTML = `
    <div class="brands-worked-wrap">
      <div class="brands-worked-head">
        <span class="brands-counter-pill">${esc(d.pill)}</span>
      </div>
      <h3 class="brands-worked-title">${esc(d.railTitle)}</h3>
      <p class="brands-worked-desc">${esc(d.railDesc)}</p>
      <div class="brand-marquee-shell">${row(TECH_ROW_A, "left")}${row(TECH_ROW_B, "right")}</div>
    </div>
    <div class="code-window">
      <div class="code-bar"><i></i><i></i><i></i><span>${esc(d.codeTitle)}</span></div>
<pre><code><span class="k">const</span> <span class="v">ahmed</span> = {
  <span class="p">role</span>: <span class="s">'Full-Stack Developer'</span>,
  <span class="p">stack</span>: [<span class="s">'React.js'</span>, <span class="s">'Next.js'</span>, <span class="s">'TypeScript'</span>, <span class="s">'Node.js'</span>, <span class="s">'PostgreSQL'</span>],
  <span class="p">study</span>: <span class="s">'Computers &amp; AI, Damietta University'</span>,
  <span class="p">training</span>: <span class="s">'DEPI \xB7 195 hours'</span>,
  <span class="p">location</span>: <span class="s">'Damietta, Egypt'</span>,
  <span class="p">openTo</span>: <span class="s">'Junior roles &amp; real projects'</span>,
};</code></pre>
    </div>`;
  }
  function renderSections(lang) {
    renderSkills(lang);
    renderJourney(lang);
    renderProjects(lang);
    renderKpis(lang);
    renderCredentials(lang);
    renderStack(lang);
    assignStaggerIndices();
  }
  function initSections(getLang2) {
    renderSections(getLang2());
    const host = document.getElementById("cred-host");
    if (host) {
      host.addEventListener("click", (e) => {
        const b = e.target.closest && e.target.closest("[data-cred]");
        if (!b) return;
        credIdx = +b.getAttribute("data-cred");
        renderCredentials(getLang2());
        window.__sfx && window.__sfx("click");
      });
    }
  }

  // src/components/contact-hub.js
  function renderContactHub(lang) {
    const host = document.getElementById("contact-hub");
    if (!host) return;
    let portraitEl = document.getElementById("contact-portrait-banner");
    if (!portraitEl) {
      portraitEl = document.createElement("div");
      portraitEl.id = "contact-portrait-banner";
      portraitEl.className = "contact-portrait-banner";
      host.parentNode?.insertBefore(portraitEl, host);
    }
    portraitEl.innerHTML = `
    <div class="contact-portrait-id">
      <strong>${PERSONAL_INFO.fullName}</strong>
      <span>${PERSONAL_INFO.jobTitle[lang] || PERSONAL_INFO.jobTitle.en}</span>
    </div>`;
    host.innerHTML = CONTACTS.map((item, idx) => {
      const ext = item.href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
      const dl = item.download ? " download" : "";
      return `
      <article class="contact-card" style="--i:${idx}">
        <h3>${item.label[lang] || item.label.en}</h3>
        <p class="contact-val ltr-inline">${item.value}</p>
        <a class="contact-btn" href="${item.href}"${ext}${dl}>${item.action[lang] || item.action.en}</a>
      </article>`;
    }).join("");
    assignStaggerIndices();
  }
  function initContactHub(getLang2) {
    renderContactHub(getLang2());
  }

  // src/components/narrator.js
  var SECTION_KEYS = [
    [".hero", "hero"],
    ["#ep1", "ep1"],
    ["#ep2", "ep2"],
    ["#ep3", "ep3"],
    ["#ep4", "ep4"],
    ["#ep5", "ep5"],
    ["#systems", "systems"],
    ["#gallery", "gallery"],
    ["#ep6", "ep6"]
  ];
  var curIdx = -1;
  var typeTimer = null;
  var currentLang = "en";
  function say(i, force = false) {
    if (!force && i === curIdx) return;
    curIdx = i;
    clearInterval(typeTimer);
    const out = document.getElementById("nart");
    if (!out) return;
    const key = SECTION_KEYS[i]?.[1] || "hero";
    const msg = (I18N[currentLang] || I18N.en).narrator.lines[key] || "";
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (calm) {
      out.textContent = msg;
      return;
    }
    let n = 0;
    out.textContent = "";
    typeTimer = setInterval(() => {
      n++;
      out.textContent = msg.slice(0, n);
      if (n >= msg.length) clearInterval(typeTimer);
    }, 22);
  }
  function updateNarratorLang(lang) {
    currentLang = lang;
    const dict = (I18N[lang] || I18N.en).narrator;
    const tag = document.getElementById("nar-label");
    const toggleBtn = document.getElementById("narf");
    const closeBtn = document.getElementById("narx");
    if (tag) tag.textContent = dict.label;
    if (toggleBtn) toggleBtn.setAttribute("aria-label", dict.toggleAria);
    if (closeBtn) closeBtn.setAttribute("aria-label", dict.closeAria);
    if (curIdx >= 0) say(curIdx, true);
  }
  function initNarrator(getLang2) {
    currentLang = getLang2();
    const els = SECTION_KEYS.map(([sel]) => document.querySelector(sel));
    const box = document.getElementById("narb");
    const narx = document.getElementById("narx");
    const narf = document.getElementById("narf");
    function pick2() {
      const y = window.innerHeight * 0.5;
      let k = 0;
      els.forEach((e, i) => {
        if (e && e.getBoundingClientRect().top <= y) k = i;
      });
      say(k);
    }
    let q = false;
    window.addEventListener(
      "scroll",
      () => {
        if (q) return;
        q = true;
        requestAnimationFrame(() => {
          q = false;
          pick2();
        });
      },
      { passive: true }
    );
    updateNarratorLang(currentLang);
    pick2();
    if (narx && box) {
      narx.addEventListener("click", () => {
        box.classList.add("off");
        window.__sfx && window.__sfx("click");
      });
    }
    if (narf && box) {
      narf.addEventListener("click", () => {
        box.classList.toggle("off");
        window.__boom && window.__boom(narf);
        window.__sfx && window.__sfx("click");
      });
    }
  }

  // src/components/i18n-controller.js
  var STORAGE_KEY = "ahmed_portfolio_lang";
  function getPath(obj, path) {
    return path.split(".").reduce((acc, part) => acc && acc[part] !== void 0 ? acc[part] : null, obj);
  }
  function getSavedLang() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "ar" || stored === "en") return stored;
    } catch {
    }
    return "en";
  }
  function applyLanguage(lang) {
    const safeLang = lang === "ar" ? "ar" : "en";
    const dict = I18N[safeLang];
    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";
    document.title = dict.metaTitle;
    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch {
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getPath(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });
    const tickerTrack = document.getElementById("hero-ticker");
    if (tickerTrack) {
      tickerTrack.textContent = dict.hero.ticker + dict.hero.ticker;
    }
    const nav = document.getElementById("topnav");
    if (nav) nav.setAttribute("aria-label", dict.navLabel);
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = dict.controls.langBtn;
      langBtn.setAttribute("aria-label", dict.controls.langAria);
    }
    const sndBtn = document.getElementById("snd");
    if (sndBtn) sndBtn.setAttribute("aria-label", dict.controls.soundLabel);
    renderMindsetKeywords(safeLang);
    updateHeroRoles(safeLang);
    updateSfxLabel(safeLang);
    renderSections(safeLang);
    renderContactHub(safeLang);
    updateNarratorLang(safeLang);
    return safeLang;
  }
  function initI18n(onChange) {
    let lang = getSavedLang();
    applyLanguage(lang);
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        lang = lang === "en" ? "ar" : "en";
        applyLanguage(lang);
        if (onChange) onChange(lang);
        window.__sfx && window.__sfx("transition");
      });
    }
    return () => lang;
  }

  // src/animations/micro-fx.js
  function initMicroFx() {
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    window.__boom = function(el) {
      if (calm || !el || !el.animate) return;
      const r = el.getBoundingClientRect();
      const cols = ["#D6FF35", "#7047EB", "#10121B", "#F4F1E8"];
      for (let i = 0; i < 14; i++) {
        const d = document.createElement("i");
        d.style.cssText = `position:fixed;z-index:95;pointer-events:none;width:10px;height:${i % 3 ? 10 : 15}px;left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${cols[i % 4]};border:1.5px solid #10121B;border-radius:${i % 2 ? "50%" : "2px"}`;
        document.body.appendChild(d);
        const a = Math.random() * 6.28;
        const v = 55 + Math.random() * 100;
        d.animate(
          [
            { transform: "translate(0,0) rotate(0)", opacity: 1 },
            {
              transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 65}px) rotate(${Math.random() * 720 - 360}deg)`,
              opacity: 0
            }
          ],
          { duration: 750 + Math.random() * 350, easing: "cubic-bezier(.2,.8,.3,1)" }
        ).onfinish = () => d.remove();
      }
    };
    document.addEventListener("click", (e) => {
      const g = e.target.closest && e.target.closest(".cta-primary, .wf-sync-btn, .mc-btn");
      if (g) window.__boom(g);
    });
  }

  // src/animations/hero-canvas.js
  function initHeroCanvas() {
    const c = document.getElementById("fx");
    if (!c || !c.getContext) return;
    const x = c.getContext("2d");
    let W = 0;
    let H = 0;
    let t = 0;
    let vis = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    function size() {
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame() {
      x.clearRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) {
        x.beginPath();
        for (let px = 0; px <= W; px += 10) {
          const y = H * (0.24 + 0.16 * i) + Math.sin(px * 5e-3 + t * (1 + i * 0.25) + i) * H * 0.04 + Math.cos(px * 0.011 - t * 1.1 + i) * H * 0.018;
          px ? x.lineTo(px, y) : x.moveTo(px, y);
        }
        x.strokeStyle = i % 2 === 0 ? "rgba(112, 71, 235, 0.28)" : "rgba(16, 18, 27, 0.18)";
        x.lineWidth = 2.4 - i * 0.35;
        x.stroke();
      }
    }
    size();
    window.addEventListener("resize", () => {
      size();
      frame();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((e) => {
        vis = e[0].isIntersecting;
      }).observe(c);
    }
    if (still) {
      frame();
      return;
    }
    (function loop() {
      requestAnimationFrame(loop);
      if (!vis) return;
      t += 0.012;
      frame();
    })();
  }

  // src/media/video-loader.js
  function initVideoLoader() {
    const vs = [].slice.call(document.querySelectorAll("video[data-src]"));
    if (!vs.length) return;
    function load(v) {
      if (v._l) return;
      const u = v.getAttribute("data-src");
      if (!u) return;
      v._l = 1;
      v.src = u;
      v.load();
    }
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              load(e.target);
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: "600px" }
      );
      vs.forEach((v) => io.observe(v));
    } else {
      vs.forEach(load);
    }
  }

  // src/animations/three-world.js
  function createCardTexture(tag, title, accent) {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 400;
    const g = c.getContext("2d");
    g.fillStyle = "#FFFFFF";
    g.fillRect(0, 0, 320, 400);
    g.strokeStyle = "#10121B";
    g.lineWidth = 10;
    g.strokeRect(5, 5, 310, 390);
    g.fillStyle = "#10121B";
    g.fillRect(16, 16, 288, 64);
    g.fillStyle = accent;
    g.font = "bold 26px Arial, sans-serif";
    g.fillText(tag, 30, 57);
    g.fillStyle = "#10121B";
    g.font = "bold 34px Arial, sans-serif";
    g.fillText(title, 26, 140);
    g.strokeStyle = "#7047EB";
    g.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const y = 188 + i * 44;
      g.fillStyle = i % 2 === 0 ? "#D6FF35" : "#10121B";
      g.fillRect(28, y, 22, 22);
      g.strokeRect(28, y, 22, 22);
      g.beginPath();
      g.moveTo(64, y + 11);
      g.lineTo(286 - i % 2 * 40, y + 11);
      g.stroke();
    }
    g.fillStyle = accent;
    g.fillRect(24, 356, 272, 16);
    return new window.THREE.CanvasTexture(c);
  }
  function initThreeWorld() {
    const THREE = window.THREE;
    const gaps = [].slice.call(document.querySelectorAll(".fly"));
    if (!THREE) {
      updateFlyTitles(gaps);
      return;
    }
    const cv = document.getElementById("gl");
    if (!cv) {
      updateFlyTitles(gaps);
      return;
    }
    let R;
    try {
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch {
      updateFlyTitles(gaps);
      return;
    }
    document.documentElement.classList.add("gl");
    let lost = false;
    let disposed = false;
    let rafId = null;
    const disposables = { geometries: [], materials: [], textures: [] };
    const trackG = (g) => {
      disposables.geometries.push(g);
      return g;
    };
    const trackM = (m) => {
      disposables.materials.push(m);
      return m;
    };
    const trackT = (t) => {
      disposables.textures.push(t);
      return t;
    };
    cv.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        lost = true;
        document.documentElement.classList.remove("gl");
        updateFlyTitles(gaps);
      },
      false
    );
    cv.addEventListener(
      "webglcontextrestored",
      () => {
        lost = false;
        document.documentElement.classList.add("gl");
      },
      false
    );
    let mob = window.innerWidth < 760;
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    R.setPixelRatio(Math.min(mob ? 1.5 : 2, window.devicePixelRatio || 1));
    const S = new THREE.Scene();
    S.fog = new THREE.FogExp2(16052712, 0.03);
    const cam = new THREE.PerspectiveCamera(mob ? 62 : 60, 1, 0.1, 240);
    const N = 20;
    const L = 320;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      pts.push(new THREE.Vector3(Math.sin(i * 1.08) * 5.2, Math.cos(i * 0.85) * 2.4, -i * L / N));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    function dotTex(c0, c1) {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d");
      const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      r.addColorStop(0, c0);
      r.addColorStop(0.28, c1);
      r.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = r;
      g.fillRect(0, 0, 128, 128);
      return trackT(new THREE.CanvasTexture(c));
    }
    S.add(new THREE.Mesh(trackG(new THREE.TubeGeometry(curve, 720, 0.04, 6, false)), trackM(new THREE.MeshBasicMaterial({ color: 14090037 }))));
    S.add(
      new THREE.Mesh(
        trackG(new THREE.TubeGeometry(curve, 500, 0.24, 8, false)),
        trackM(new THREE.MeshBasicMaterial({ color: 14090037, transparent: true, opacity: 0.12, depthWrite: false }))
      )
    );
    const p2 = pts.map((p, i) => new THREE.Vector3(p.x + Math.cos(i * 1.9) * 2.8, p.y + Math.sin(i * 1.6) * 2.1, p.z));
    S.add(
      new THREE.Mesh(
        trackG(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p2), 500, 0.028, 5, false)),
        trackM(new THREE.MeshBasicMaterial({ color: 7358443 }))
      )
    );
    const pCount = mob ? 900 : 2e3;
    const chaosPos = new Float32Array(pCount * 3);
    const clarityPos = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const tmp = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const UP = new THREE.Vector3(0, 1, 0);
    const sideV = new THREE.Vector3();
    for (let i = 0; i < pCount; i++) {
      chaosPos[i * 3] = (Math.random() - 0.5) * 66;
      chaosPos[i * 3 + 1] = (Math.random() - 0.5) * 44;
      chaosPos[i * 3 + 2] = 10 - Math.random() * (L + 28);
      const u = Math.min(0.99, i / pCount * 0.96);
      curve.getPointAt(u, tmp);
      const angle = i % 12 * (Math.PI * 2 / 12) + u * 8;
      const rad = 4.2 + i % 3 * 1.8;
      clarityPos[i * 3] = tmp.x + Math.cos(angle) * rad;
      clarityPos[i * 3 + 1] = tmp.y + Math.sin(angle) * rad;
      clarityPos[i * 3 + 2] = tmp.z;
      const mode = i % 3;
      if (mode === 0) {
        colors[i * 3] = 0.84;
        colors[i * 3 + 1] = 1;
        colors[i * 3 + 2] = 0.21;
      } else if (mode === 1) {
        colors[i * 3] = 0.44;
        colors[i * 3 + 1] = 0.28;
        colors[i * 3 + 2] = 0.92;
      } else {
        colors[i * 3] = 0.06;
        colors[i * 3 + 1] = 0.07;
        colors[i * 3 + 2] = 0.11;
      }
    }
    const pg = trackG(new THREE.BufferGeometry());
    pg.setAttribute("position", new THREE.BufferAttribute(chaosPos, 3));
    pg.setAttribute("aClarity", new THREE.BufferAttribute(clarityPos, 3));
    pg.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleUniforms = {
      uOrder: { value: 0 },
      uSize: { value: mob ? 22 : 28 },
      uMap: { value: dotTex("rgba(255,255,255,1)", "rgba(255,255,255,.85)") }
    };
    const particleMat = trackM(
      new THREE.ShaderMaterial({
        uniforms: particleUniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: `
        attribute vec3 aClarity;
        attribute vec3 color;
        uniform float uOrder;
        uniform float uSize;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec3 mixedPos = mix(position, aClarity, uOrder);
          vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
          gl_PointSize = clamp(uSize / max(1.0, -mvPosition.z), 2.0, 14.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
        fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          if (tex.a < 0.05) discard;
          gl_FragColor = vec4(vColor, tex.a * 0.88);
        }
      `
      })
    );
    S.add(new THREE.Points(pg, particleMat));
    const geoShapes = [
      trackG(new THREE.OctahedronGeometry(0.55, 0)),
      trackG(new THREE.BoxGeometry(0.75, 0.75, 0.75)),
      trackG(new THREE.TetrahedronGeometry(0.65, 0))
    ];
    const geoNodes = [];
    const nodeCount = mob ? 14 : 24;
    for (let i = 0; i < nodeCount; i++) {
      const mat = trackM(
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 14090037 : i % 3 === 1 ? 7358443 : 1053211,
          wireframe: i % 2 === 0
        })
      );
      const mesh = new THREE.Mesh(geoShapes[i % geoShapes.length], mat);
      const u = Math.min(0.96, 0.05 + i / nodeCount * 0.88);
      curve.getPointAt(u, tmp);
      curve.getTangentAt(u, tan);
      sideV.crossVectors(tan, UP).normalize();
      const side = i % 2 ? 1 : -1;
      const clarityV = tmp.clone().addScaledVector(sideV, side * 5.2).add(new THREE.Vector3(0, i % 3 - 1, 0));
      const chaosV = clarityV.clone().add(new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 14));
      mesh.position.copy(chaosV);
      S.add(mesh);
      geoNodes.push({ mesh, chaosV, clarityV, ph: Math.random() * 6.28 });
    }
    const head = new THREE.Sprite(
      trackM(
        new THREE.SpriteMaterial({
          map: dotTex("rgba(214,255,53,.95)", "rgba(112,71,235,.45)"),
          depthWrite: false,
          transparent: true
        })
      )
    );
    head.scale.set(6.8, 6.8, 1);
    S.add(head);
    const cardDefs = [
      ["EP 01", "MINDSET", THEME.electricLime],
      ["EP 01", "THINK", THEME.electricPurple],
      ["EP 02", "TOOLBOX", THEME.electricLime],
      ["EP 02", "NODE \xB7 REACT", THEME.electricPurple],
      ["EP 03", "JOURNEY", THEME.electricLime],
      ["EP 03", "TRAINING", THEME.electricPurple],
      ["EP 04", "PROJECTS", THEME.electricLime],
      ["EP 04", "WEB APPS", THEME.electricPurple],
      ["EP 05", "NUMBERS", THEME.electricLime],
      ["EP 05", "200+ HRS", THEME.electricPurple],
      ["EP 06", "CERTS", THEME.electricLime],
      ["EP 06", "15+ LEVELS", THEME.electricPurple],
      ["EP 07", "STACK", THEME.electricLime],
      ["EP 07", "SQL \xB7 API", THEME.electricPurple],
      ["EP 08", "CONTACT", THEME.electricLime],
      ["EP 08", "HIRE ME", THEME.electricPurple]
    ];
    const groups = [];
    const K = 0.92;
    const ringG = trackG(new THREE.TorusGeometry(4.8, 0.1, 10, 84));
    const ringG2 = trackG(new THREE.TorusGeometry(4.8, 0.34, 10, 84));
    const cardPlaneG = trackG(new THREE.PlaneGeometry(2.2, 2.75));
    gaps.forEach((el, gi) => {
      const g = { el, items: [], ring: new THREE.Group(), u: 0 };
      const ringColor = gi % 2 ? 7358443 : 1053211;
      g.ring.add(new THREE.Mesh(ringG, trackM(new THREE.MeshBasicMaterial({ color: ringColor }))));
      g.ring.add(
        new THREE.Mesh(
          ringG2,
          trackM(new THREE.MeshBasicMaterial({ color: 14090037, transparent: true, opacity: 0.18, depthWrite: false }))
        )
      );
      S.add(g.ring);
      for (let j = 0; j < 2; j++) {
        const def = cardDefs[(gi * 2 + j) % cardDefs.length];
        const tex = trackT(createCardTexture(def[0], def[1], def[2]));
        const grp = new THREE.Group();
        if (mob) grp.scale.set(1.22, 1.22, 1);
        const cardMesh = new THREE.Mesh(cardPlaneG, trackM(new THREE.MeshBasicMaterial({ map: tex })));
        const shadowMesh = new THREE.Mesh(
          cardPlaneG,
          trackM(new THREE.MeshBasicMaterial({ color: j % 2 ? 7358443 : 1053211 }))
        );
        shadowMesh.position.set(0.14, -0.14, -0.06);
        grp.add(shadowMesh);
        grp.add(cardMesh);
        S.add(grp);
        g.items.push({
          o: grp,
          j,
          side: j % 2 ? 1 : -1,
          ph: Math.random() * 6.28,
          dx: 3.1 + j * 0.9,
          dy: j % 2 ? 0.6 : -0.5
        });
      }
      groups.push(g);
    });
    function place() {
      const H = document.documentElement.scrollHeight - window.innerHeight;
      if (H <= 0) return;
      groups.forEach((g) => {
        const r = g.el.getBoundingClientRect();
        const mid = r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
        g.u = Math.max(0, Math.min(1, mid / H)) * K;
        const ur = Math.min(0.995, g.u + 0.02);
        g.ring.scale.setScalar(mob ? 0.64 : 1);
        curve.getPointAt(ur, g.ring.position);
        curve.getTangentAt(ur, tan);
        g.ring.lookAt(tmp.copy(g.ring.position).add(tan));
        g.items.forEach((it) => {
          const u = Math.min(0.995, g.u + 8e-3 + it.j * 0.014);
          const dx = mob ? 1.55 + it.j * 0.42 : it.dx;
          curve.getPointAt(u, tmp);
          curve.getTangentAt(u, tan);
          sideV.crossVectors(tan, UP).normalize();
          it.base = tmp.clone().addScaledVector(sideV, it.side * dx).add(new THREE.Vector3(0, 0.8 + it.dy, 0));
          it.o.position.copy(it.base);
          it.o.lookAt(tmp.copy(it.base).sub(tan));
          it.o.rotateY(-it.side * 0.36);
          it.ry = it.o.rotation.y;
        });
      });
    }
    function size() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mob = w < 760;
      R.setPixelRatio(Math.min(mob ? 1.5 : 2, window.devicePixelRatio || 1));
      R.setSize(w, h, false);
      particleUniforms.uSize.value = mob ? 22 : 28;
      cam.aspect = w / h;
      cam.fov = mob ? 62 : 60;
      cam.updateProjectionMatrix();
      place();
    }
    size();
    window.addEventListener("resize", size);
    window.addEventListener("orientationchange", () => setTimeout(size, 120));
    window.addEventListener("load", place);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(place).catch(() => {
      });
    }
    let tries = 0;
    const iv = setInterval(() => {
      place();
      if (++tries > 8) clearInterval(iv);
    }, 600);
    let target = 0;
    let cur = 0;
    let mx = 0;
    let my = 0;
    let cmx = 0;
    let cmy = 0;
    const t0 = performance.now();
    const look = new THREE.Vector3();
    const cp = new THREE.Vector3();
    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      },
      { passive: true }
    );
    let gyroAttached = false;
    function attachGyro() {
      if (gyroAttached) return;
      gyroAttached = true;
      window.addEventListener(
        "deviceorientation",
        (e) => {
          if (e.gamma == null) return;
          mx = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
          my = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 70));
        },
        { passive: true }
      );
    }
    if (typeof window.DeviceOrientationEvent !== "undefined" && typeof window.DeviceOrientationEvent.requestPermission === "function") {
      const requestIosGyro = () => {
        window.removeEventListener("pointerdown", requestIosGyro, true);
        window.DeviceOrientationEvent.requestPermission().then((state) => {
          if (state === "granted") attachGyro();
        }).catch(() => {
        });
      };
      window.addEventListener("pointerdown", requestIosGyro, true);
    } else {
      attachGyro();
    }
    function frame(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(frame);
      if (document.hidden || lost) return;
      const t = (now - t0) / 1e3;
      const H = document.documentElement.scrollHeight - window.innerHeight;
      target = window.__P != null ? window.__P : H > 0 ? Math.max(0, Math.min(1, window.scrollY / H)) : 0;
      cur += (target - cur) * (still ? 1 : 0.08);
      cmx += (mx - cmx) * 0.06;
      cmy += (my - cmy) * 0.06;
      const order = Math.max(0, Math.min(1, (cur - 0.05) / 0.74));
      particleUniforms.uOrder.value = order;
      geoNodes.forEach((gn, idx) => {
        gn.mesh.position.lerpVectors(gn.chaosV, gn.clarityV, order);
        if (!still) {
          const spinRate = (1 - order * 0.72) * 0.8 + 0.2;
          gn.mesh.rotation.x = t * spinRate + gn.ph;
          gn.mesh.rotation.y = t * spinRate * 0.7 + idx;
        }
      });
      const u = Math.min(0.97, cur * K);
      curve.getPointAt(u, cp);
      curve.getTangentAt(u, tan);
      sideV.crossVectors(tan, UP).normalize();
      cam.position.copy(cp).addScaledVector(sideV, cmx * 2.2 + Math.sin(t * 0.4) * 0.2).add(tmp.set(0, 1.05 - cmy * 1.5 + Math.cos(t * 0.5) * 0.1, 0));
      curve.getPointAt(Math.min(0.999, u + 0.03), look);
      cam.lookAt(look);
      cam.rotateZ(Math.sin(u * 34) * 0.05 + cmx * -0.07);
      curve.getPointAt(Math.min(0.999, u + 0.05 + Math.sin(t * 0.7) * 4e-3), head.position);
      const hs = 6.2 + Math.sin(t * 2.6) * 0.7;
      head.scale.set(hs, hs, 1);
      if (!still) {
        groups.forEach((g) => {
          g.ring.rotation.z = t * 0.28;
          g.items.forEach((it) => {
            if (!it.base) return;
            it.o.position.y = it.base.y + Math.sin(t * 0.85 + it.ph) * 0.16;
            it.o.rotation.y = it.ry + Math.sin(t * 0.55 + it.ph) * 0.08;
          });
        });
      }
      updateFlyTitles(gaps);
      R.render(S, cam);
    }
    window.addEventListener("pagehide", () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      disposables.geometries.forEach((g) => g.dispose && g.dispose());
      disposables.materials.forEach((m) => m.dispose && m.dispose());
      disposables.textures.forEach((t) => t.dispose && t.dispose());
      R.dispose();
    });
    rafId = requestAnimationFrame(frame);
  }

  // src/main.js
  var getLang = initI18n();
  var portraitImg = document.getElementById("hero-portrait-img");
  var portraitNote = document.getElementById("portrait-slot-note");
  if (portraitImg && PERSONAL_INFO.portraitSrc) {
    portraitImg.src = encodeURI(PERSONAL_INFO.portraitSrc);
  }
  if (portraitNote) {
    portraitNote.hidden = !PERSONAL_INFO.portraitIsPlaceholder;
  }
  initMicroFx();
  initAudioManager();
  initHeroParallax();
  initHeroCanvas();
  initMindsetSection(getLang);
  initSections(getLang);
  initVideoLoader();
  initContactHub(getLang);
  initNarrator(getLang);
  initScrollEffects();
  initThreeWorld();
})();
