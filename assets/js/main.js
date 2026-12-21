/* ==========================================================================
   Builds the pages from content.js and runs the interactions.
   You should not need to edit this file to change your content.
   All text is inserted as plain text (never as HTML), so nothing in
   content.js can inject code into the page.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var doc = document.documentElement;
  var ROOT = doc.getAttribute("data-root") || "./";
  var PAGE = doc.getAttribute("data-page");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!S) {
    document.getElementById("main").textContent =
      "The content file could not be loaded. Check content.js for a missing comma or quote.";
    return;
  }
  doc.classList.add("js");

  /* ---------- Small helpers ---------- */

  // h("div", {class: "x"}, [children]) creates elements safely.
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "text") el.textContent = v;
        else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }

  function isExternal(url) { return /^https?:\/\//.test(url); }

  // Links: external ones open in a new tab without giving that tab access to this page.
  function link(url, attrs, children) {
    attrs = attrs || {};
    attrs.href = isExternal(url) || /^mailto:/.test(url) ? url : ROOT + url;
    if (isExternal(url)) { attrs.target = "_blank"; attrs.rel = "noopener noreferrer"; }
    return h("a", attrs, children);
  }

  // Text with *stars* becomes teal italics.
  function emText(str) {
    return str.split(/(\*[^*]+\*)/).filter(Boolean).map(function (part) {
      return part.charAt(0) === "*" ? h("em", { text: part.slice(1, -1) }) : part;
    });
  }

  function picture(base, alt, cls, eager, w, hgt) {
    return h("picture", null, [
      h("source", { srcset: ROOT + base + ".webp", type: "image/webp" }),
      h("img", { src: ROOT + base + ".jpg", alt: alt, class: cls, loading: eager ? "eager" : "lazy", decoding: "async", width: w, height: hgt, fetchpriority: eager ? "high" : null })
    ]);
  }

  function arrow() { return h("span", { class: "arr", "aria-hidden": "true", text: "→" }); }

  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  /* ---------- View (For labs / For teams) ---------- */

  var view = (function () {
    var q = new URLSearchParams(location.search).get("view");
    if (q === "labs" || q === "teams") return q;
    var saved = store("view");
    return saved === "teams" ? "teams" : "labs";
  })();
  var viewListeners = [];
  function setView(v) {
    view = v;
    store("view", v);
    doc.classList.toggle("view-teams", v === "teams");
    viewListeners.forEach(function (fn) { fn(v); });
  }
  doc.classList.toggle("view-teams", view === "teams");

  /* ---------- Header ---------- */

  function buildHeader() {
    var header = document.getElementById("site-header");
    var brand = link("index.html", { class: "brand", "aria-label": S.profile.name + ", home" }, [
      h("span", { class: "brand-mark", text: S.profile.initials }),
      h("span", { class: "brand-name", text: S.profile.name })
    ]);
    var right = h("div", { class: "nav-right" });
    var navChildren = [brand];

    if (PAGE === "home") {
      var links = h("nav", { class: "nav-links", id: "nav-links", "aria-label": "Main" },
        [["About", "about"], ["Research", "research"], ["Projects", "projects"], ["Experience", "experience"], ["Contact", "contact"]]
          .map(function (l) { return h("a", { href: "#" + l[1], "data-sec": l[1], text: l[0] }); }));
      navChildren.push(links);

      var pill = h("span", { class: "lens-pill", "aria-hidden": "true" });
      var bLabs = h("button", { type: "button", text: "For labs" });
      var bTeams = h("button", { type: "button", text: "For teams" });
      var lens = h("div", { class: "lens", role: "group", "aria-label": "Show this site for" }, [pill, bLabs, bTeams]);
      function syncLens() {
        bLabs.setAttribute("aria-pressed", String(view === "labs"));
        bTeams.setAttribute("aria-pressed", String(view === "teams"));
        var b = view === "labs" ? bLabs : bTeams;
        pill.style.width = b.offsetWidth + "px";
        pill.style.transform = "translateX(" + (b.offsetLeft - 4) + "px)";
      }
      bLabs.addEventListener("click", function () { setView("labs"); });
      bTeams.addEventListener("click", function () { setView("teams"); });
      viewListeners.push(syncLens);
      window.addEventListener("resize", syncLens);
      right.appendChild(lens);

      var menuBtn = h("button", { class: "menu-btn", type: "button", "aria-label": "Open menu", "aria-expanded": "false", "aria-controls": "nav-links" }, [h("span")]);
      menuBtn.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      links.addEventListener("click", function (e) {
        if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
      });
      right.appendChild(menuBtn);
      requestAnimationFrame(syncLens);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncLens);
    } else {
      right.appendChild(link("index.html#research", { class: "back-link" }, ["← Back to portfolio"]));
    }
    navChildren.push(right);
    header.appendChild(h("div", { class: "wrap nav" }, navChildren));
  }

  /* ---------- Home sections ---------- */

  function heroSection() {
    var p = S.profile;
    var net = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    net.setAttribute("viewBox", "0 0 600 400");
    net.setAttribute("class", "hero-net");
    net.setAttribute("aria-hidden", "true");
    var lines = [[40,60,180,140],[180,140,330,70],[180,140,260,290],[330,70,470,150],[260,290,470,150],[470,150,570,320],[260,290,420,370]];
    var dots = [[40,60,4],[180,140,5],[330,70,4],[260,290,5],[470,150,6,1],[570,320,4],[420,370,4]];
    lines.forEach(function (l) {
      var e = document.createElementNS(net.namespaceURI, "line");
      e.setAttribute("x1", l[0]); e.setAttribute("y1", l[1]); e.setAttribute("x2", l[2]); e.setAttribute("y2", l[3]);
      net.appendChild(e);
    });
    dots.forEach(function (d) {
      var c = document.createElementNS(net.namespaceURI, "circle");
      c.setAttribute("cx", d[0]); c.setAttribute("cy", d[1]); c.setAttribute("r", d[2]);
      if (d[3]) c.setAttribute("class", "hot");
      net.appendChild(c);
    });

    function pathCard(kickerText, kickerCls, title, sub, target, v) {
      return h("a", { class: "card path", href: "#" + target, onclick: function () { setView(v); } }, [
        h("small", { class: "kicker " + kickerCls, text: kickerText }),
        h("strong", null, [title + " ", arrow()]),
        h("span", { class: "sub", text: sub })
      ]);
    }

    return h("section", { class: "wrap hero o-hero", "aria-label": "Introduction" }, [
      net,
      h("div", { class: "hero-text" }, [
        h("p", { class: "eyebrow kicker enter" }, [h("span", { class: "dot", "aria-hidden": "true" }), p.eyebrow]),
        h("h1", { class: "enter d1" }, emText(p.headline)),
        h("p", { class: "intro enter d2", text: p.intro }),
        h("div", { class: "paths enter d3" }, [
          pathCard("For PhD positions and labs", "blue", "Explore my research", "Publications, thesis, research interests", "research", "labs"),
          pathCard("For hiring teams", "amber", "See my work", "Projects, skills, experience", "projects", "teams")
        ])
      ]),
      h("div", { class: "hero-photo enter d4" }, [
        picture(p.photo, p.photoAlt, "", true, 900, 1200),
        h("div", { class: "photo-badge" }, [h("small", { text: p.photoBadgeSmall }), h("strong", { text: p.photoBadge })])
      ])
    ]);
  }

  function statsSection() {
    return h("div", { class: "wrap o-stats" }, [
      h("section", { class: "stats reveal", "aria-label": "Highlights" }, S.highlights.map(function (s) {
        var val = s.text !== undefined
          ? h("div", { class: "stat-value", text: s.text })
          : h("div", { class: "stat-value", "data-count": s.count, "data-decimals": s.decimals || 0, text: fmt(s.count, s.decimals || 0) });
        return h("div", { class: "stat" }, [val, h("div", { class: "stat-label", text: s.label })]);
      }))
    ]);
  }

  function fmt(n, d) { return Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }

  function lensSection() {
    var box = h("section", { class: "wrap section o-lens", "aria-live": "polite" });
    function render(v) {
      var data = v === "labs" ? S.labs : S.teams;
      box.textContent = "";
      box.appendChild(h("div", { class: "lens-panel swap" }, [
        h("p", { class: "kicker " + (v === "labs" ? "blue" : "amber"), text: data.kicker }),
        h("h2", { text: data.heading }),
        h("div", { class: "grid-4" }, data.items.map(function (it) {
          return h("div", { class: "card lift mini" }, [h("h3", { text: it.title }), h("p", { text: it.text })]);
        }))
      ]));
    }
    render(view);
    viewListeners.push(render);
    return box;
  }

  function aboutSection() {
    var a = S.about;
    return h("section", { class: "wrap section o-about", id: "about" }, [
      h("div", { class: "about reveal" }, [
        picture(a.photo, a.photoAlt, "", false, 1353, 736),
        h("div", { class: "about-text" }, [h("p", { class: "kicker", text: "About" }), h("h2", { class: "h2", text: "About me" })]
          .concat(a.paragraphs.map(function (t) { return h("p", { text: t }); })))
      ])
    ]);
  }

  function researchSection() {
    var first = S.research[0];
    var rest = S.research.slice(1);
    var url = function (r) { return "research/" + r.slug + "/"; };
    return h("section", { class: "wrap section o-research", id: "research" }, [
      h("div", { class: "section-head reveal" }, [h("p", { class: "kicker", text: "Featured research" }), h("h2", { class: "h2", text: "My research" })]),
      link(url(first), { class: "card feature reveal" }, [
        first.image ? picture(first.image, first.imageAlt, "", false, 768, 1024) : null,
        h("div", { class: "feature-body" }, [
          h("span", { class: "badge " + first.badgeColor, text: first.badge }),
          h("h3", { text: first.title }),
          h("p", { text: first.summary }),
          h("span", { class: "more" }, [(first.cta || "Read the full study") + " ", arrow()])
        ])
      ]),
      h("div", { class: "studies" }, rest.map(function (r) {
        return link(url(r), { class: "card study reveal" }, [
          h("span", { class: "badge " + r.badgeColor, text: r.badge }),
          h("h3", { text: r.title }),
          h("p", { text: r.summary }),
          h("span", { class: "more" }, [(r.cta || "Read the full study") + " ", arrow()])
        ]);
      }))
    ]);
  }

  function projectsSection() {
    var filter = "All";
    var showAll = false;
    var grid = h("div", { class: "project-grid" });
    var moreWrap = h("div", { class: "show-more" });
    var chips = S.projectFilters.map(function (f) {
      return h("button", { class: "chip", type: "button", "aria-pressed": String(f === filter), text: f, onclick: function () {
        filter = f;
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.textContent === f)); });
        render();
      } });
    });

    function render() {
      var list = S.projects.filter(function (p) { return filter === "All" || p.category === filter; });
      var limited = filter === "All" && !showAll ? list.slice(0, 6) : list;
      grid.textContent = "";
      limited.forEach(function (p, i) {
        var card = link(p.url, { class: "card project pop", "aria-label": p.title + " on GitHub" }, [
          h("span", { class: "tag", text: p.tag }),
          h("h3", { text: p.title }),
          h("div", { class: "metric" }, [h("b", { text: p.metric }), h("span", { text: p.metricLabel })]),
          h("p", { text: p.text }),
          h("span", { class: "stack", text: p.stack }),
          h("span", { class: "more" }, ["View on GitHub ", arrow()])
        ]);
        card.style.animationDelay = (i * 60) + "ms";
        grid.appendChild(card);
      });
      moreWrap.textContent = "";
      if (filter === "All" && list.length > 6) {
        moreWrap.appendChild(h("button", { class: "btn", type: "button", text: showAll ? "Show fewer projects" : "Show all " + list.length + " projects", onclick: function () {
          showAll = !showAll;
          render();
          if (!showAll) document.getElementById("projects").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
        } }));
      }
    }
    render();

    return h("section", { class: "wrap section o-projects", id: "projects" }, [
      h("div", { class: "projects-head reveal" }, [
        h("div", null, [h("p", { class: "kicker", text: "Selected projects" }), h("h2", { class: "h2", text: "Projects" })]),
        h("div", { class: "filters", role: "group", "aria-label": "Filter projects" }, chips)
      ]),
      grid, moreWrap
    ]);
  }

  function experienceSection() {
    return h("section", { class: "wrap section o-exp", id: "experience" }, [
      h("div", { class: "two-col" }, [
        h("div", { class: "reveal" }, [
          h("p", { class: "kicker", text: "Experience" }), h("h2", { class: "h2", text: "Experience" }),
          h("ol", { class: "timeline" }, S.experience.map(function (e) {
            return h("li", null, [h("div", { class: "when", text: e.dates }), h("h3", { text: e.role + " · " + e.org }), h("p", { text: e.text })]);
          }))
        ]),
        h("div", { class: "reveal" }, [
          h("p", { class: "kicker", text: "Education and leadership" }), h("h2", { class: "h2", text: "Education and leadership" }),
          h("div", { class: "stack-list" }, S.education.map(function (e) {
            return h("div", { class: "card lift edu" }, [
              h("div", { class: "edu-top" }, [h("h3", { text: e.title }), e.tag ? h("span", { class: "tag", text: e.tag }) : null]),
              h("p", { text: e.detail })
            ]);
          }))
        ])
      ])
    ]);
  }

  function skillsSection() {
    return h("section", { class: "wrap section o-skills", "aria-label": "Technical expertise" }, [
      h("p", { class: "kicker reveal", text: "Technical expertise" }),
      h("div", { class: "skills" }, S.skills.map(function (g) {
        return h("div", { class: "reveal" }, [h("h3", { text: g.group }), h("div", { class: "pills" }, g.items.map(function (s) { return h("span", { class: "pill", text: s }); }))]);
      }))
    ]);
  }

  function contactSection() {
    var c = S.contact, L = S.links;
    var actions = h("div", { class: "actions" });
    function renderActions() {
      actions.textContent = "";
      actions.appendChild(link("mailto:" + S.profile.email, { class: "btn primary" }, ["Email me"]));
      if (S.cv.academic === S.cv.resume) {
        actions.appendChild(link(S.cv.resume, { class: "btn", download: "" }, ["Download CV"]));
      } else {
        var first = view === "labs" ? ["Academic CV", S.cv.academic] : ["Resume", S.cv.resume];
        var second = view === "labs" ? ["Resume", S.cv.resume] : ["Academic CV", S.cv.academic];
        actions.appendChild(link(first[1], { class: "btn", download: "" }, [first[0]]));
        actions.appendChild(link(second[1], { class: "btn", download: "" }, [second[0]]));
      }
      [["LinkedIn", L.linkedin], ["GitHub", L.github], ["Google Scholar", L.scholar], ["ORCID", L.orcid]].forEach(function (x) {
        if (x[1]) actions.appendChild(link(x[1], { class: "btn" }, [x[0]]));
      });
    }
    renderActions();
    viewListeners.push(renderActions);

    var copyBtn = h("button", { class: "copy", type: "button", text: "Copy", "aria-label": "Copy email address", onclick: function () {
      var done = function () { toast("Email copied"); };
      if (navigator.clipboard) navigator.clipboard.writeText(S.profile.email).then(done, function () { toast(S.profile.email); });
      else toast(S.profile.email);
    } });

    return h("div", { class: "wrap o-contact", id: "contact" }, [
      h("section", { class: "contact reveal" }, [
        h("h2", { text: c.heading }),
        h("p", { text: c.text }),
        actions,
        h("div", { class: "email-line" }, [S.profile.email, copyBtn])
      ])
    ]);
  }

  /* ---------- Research page ---------- */

  function researchPage(slug) {
    var idx = -1;
    S.research.forEach(function (r, i) { if (r.slug === slug) idx = i; });
    var main = document.getElementById("main");
    if (idx < 0) { main.appendChild(h("div", { class: "wrap narrow r-hero" }, [h("h1", { text: "Study not found" })])); return; }
    var r = S.research[idx], pg = r.page, next = S.research[(idx + 1) % S.research.length];
    document.title = (r.shortTitle || r.title) + " | " + S.profile.name;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", r.summary);

    var authors = h("p", { class: "authors enter d2" });
    pg.authors.forEach(function (a, i) {
      if (i) authors.appendChild(document.createTextNode(", "));
      authors.appendChild(a === S.profile.name ? h("strong", { text: a }) : document.createTextNode(a));
    });
    authors.appendChild(document.createTextNode(" · " + pg.affiliation));

    var kids = [
      h("div", { class: "r-hero" }, [
        h("span", { class: "badge enter " + r.badgeColor, text: pg.venue }),
        h("h1", { class: "enter d1", text: pg.fullTitle || r.title }),
        authors,
        pg.buttons ? h("div", { class: "actions enter d3" }, pg.buttons.map(function (b, i) {
          return b.url ? link(b.url, { class: "btn" + (i === 0 ? " primary" : "") }, [b.label + " ↗"]) : h("span", { class: "btn disabled", text: b.label });
        })) : null
      ])
    ];
    if (pg.heroImage) kids.push(h("div", { class: "reveal" }, [picture(pg.heroImage, pg.heroImageAlt, "r-image", false, 1353, 736)]));
    if (pg.pipeline) {
      var row = h("div", { class: "pipeline-row" });
      pg.pipeline.forEach(function (s, i) {
        if (i) row.appendChild(h("span", { class: "pipe-arrow", "aria-hidden": "true", text: "→" }));
        row.appendChild(h("div", { class: "step" }, [h("strong", { text: s.title }), h("span", { text: s.text })]));
      });
      kids.push(h("section", { class: "pipeline reveal", "aria-label": "How the system works" }, [h("p", { class: "kicker", text: "How the system works" }), row]));
    }
    if (pg.numbers) kids.push(h("section", { class: "stats r-stats reveal", "aria-label": "Key numbers" }, pg.numbers.map(function (n) {
      return h("div", { class: "stat" }, [h("div", { class: "stat-value", text: n.value }), h("div", { class: "stat-label", text: n.label })]);
    })));

    pg.sections.forEach(function (sec, i) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1) + " · " + sec.label;
      var body = [];
      if (sec.heading) body.push(h("h2", { text: sec.heading }));
      if (sec.text) body.push(h("p", { text: sec.text }));
      if (sec.list) body.push(h("ul", null, sec.list.map(function (t) { return h("li", { text: t }); })));
      if (sec.cards) body.push(h("div", { class: "r-cards" + (sec.stacked ? " stacked" : "") }, sec.cards.map(function (c) {
        return h("div", { class: "card lift r-card" }, [h("small", { text: c.kicker }), c.title ? h("h3", { text: c.title }) : null, h("p", { text: c.text })]);
      })));
      if (sec.timeline) body.push(h("ol", { class: "timeline" }, sec.timeline.map(function (t) {
        return h("li", { class: t.good ? "good" : "warn" }, [h("div", { class: "when", text: t.kicker }), h("p", { text: t.text })]);
      })));
      if (sec.links) body.push(h("div", { class: "r-links" }, sec.links.map(function (l) {
        return l.url ? link(l.url, null, [l.label + " ↗"]) : h("span", { class: "muted", text: l.label });
      })));
      kids.push(h("section", { class: "r-section reveal" }, [h("p", { class: "kicker", text: num }), h("div", null, body)]));
    });

    kids.push(link("research/" + next.slug + "/", { class: "card next reveal" }, [
      h("small", { text: idx + 1 < S.research.length ? "Next study" : "Back to the first study" }),
      h("strong", null, [(next.shortTitle || next.title) + " ", arrow()])
    ]));
    main.appendChild(h("div", { class: "wrap narrow" }, kids));
  }

  /* ---------- Footer ---------- */

  function buildFooter() {
    var f = document.getElementById("site-footer");
    f.appendChild(h("div", { class: "wrap" }, [
      h("span", { text: "© " + new Date().getFullYear() + " " + S.profile.name + " · " + S.profile.location }),
      h("nav", { "aria-label": "Footer" }, [
        link(S.links.linkedin, null, ["LinkedIn"]),
        link(S.links.github, null, ["GitHub"]),
        link("mailto:" + S.profile.email, null, ["Email"])
      ])
    ]));
  }

  /* ---------- Motion: reveal, count-up, progress, active nav ---------- */

  function startMotion() {
    var reveals = document.querySelectorAll(".reveal");
    var counters = document.querySelectorAll("[data-count]");
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      reveals.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });

      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { el.textContent = fmt(0, +el.getAttribute("data-decimals")); co.observe(el); });
    }

    var bar = document.getElementById("progress-bar");
    var header = document.getElementById("site-header");
    var navLinks = document.querySelectorAll(".nav-links a");
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
        header.classList.toggle("scrolled", scrollY > 8);
        var current = "";
        navLinks.forEach(function (a) {
          var sec = document.getElementById(a.getAttribute("data-sec"));
          if (sec && sec.getBoundingClientRect().top < innerHeight * 0.35) {
            if (!current || sec.getBoundingClientRect().top > document.getElementById(current).getBoundingClientRect().top) current = a.getAttribute("data-sec");
          }
        });
        navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-sec") === current); });
        ticking = false;
      });
    }
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function countUp(el) {
    var target = +el.getAttribute("data-count"), d = +el.getAttribute("data-decimals"), start = null, dur = 1400;
    function step(ts) {
      if (start === null) start = ts;
      var t = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(target * eased, d);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Build ---------- */

  buildHeader();
  if (PAGE === "home") {
    var main = document.getElementById("main");
    [heroSection(), statsSection(), lensSection(), aboutSection(), researchSection(), projectsSection(), experienceSection(), skillsSection(), contactSection()]
      .forEach(function (s) { main.appendChild(s); });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
  } else if (PAGE === "research") {
    researchPage(doc.getAttribute("data-slug"));
  }
  buildFooter();
  startMotion();
})();
