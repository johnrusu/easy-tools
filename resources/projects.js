// Fills the collection from the published portfolio API.
// Skeleton cards stand in until the cards are rendered; a retry message shows when the read fails.
(() => {
  const PORTFOLIO_URL = "https://rusu-ionut.ro/api/v1/portfolio";
  const REQUEST_TIMEOUT_MS = 8000;
  // The skeleton stays at least this long, so it never blinks past.
  const MIN_SKELETON_MS = 900;
  const CATEGORY_LABELS = {
    web: "Web",
    commerce: "Commerce",
    developer: "Developer tool",
  };
  const TECH_LABELS = {
    vuejs: "Vue.js",
    typescript: "TypeScript",
    javascript: "JavaScript",
    mysql: "MySQL",
    ".net": ".NET",
    php: "PHP",
    jquery: "jQuery",
    html5: "HTML5",
    "html 5": "HTML5",
    css: "CSS",
    sass: "Sass",
    less: "Less",
    mui: "MUI",
    tailwind: "Tailwind CSS",
    tailwindcss: "Tailwind CSS",
    redux: "Redux",
    pinia: "Pinia",
    bulma: "Bulma",
    bootstrap: "Bootstrap",
    nodejs: "Node.js",
    "node.js": "Node.js",
    codeigniter: "CodeIgniter",
  };
  const ICONS = [
    [/recipe|chef|cuisine/, "icon-recipe"],
    [/ziar|monitor|news/, "icon-news"],
    [/qr|wifi/, "icon-qr"],
    [/currency/, "icon-exchange"],
    [/folio|note/, "icon-notes"],
    [/url|shorten/, "icon-link"],
    [/mail|email/, "icon-mail"],
    [/checkout/, "icon-bolt"],
    [/stripe|payment/, "icon-card"],
    [/store|shop|gendyn|inchir/, "icon-store"],
    [/cities/, "icon-pin"],
  ];

  const grid = document.getElementById("projectGrid");
  const filters = [...document.querySelectorAll(".filter")];
  const search = document.getElementById("projectSearch");
  const count = document.getElementById("projectCount");
  const status = document.getElementById("resultsStatus");
  const emptyState = document.getElementById("emptyState");
  const loadError = document.getElementById("loadError");
  let category = "all";

  function toOneLine(value) {
    return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
  }

  function isWebAddress(value) {
    return typeof value === "string" && /^https?:\/\//i.test(value.trim());
  }

  function presentTitle(value) {
    const title = toOneLine(value);
    const lead = title.split("|")[0].trim();
    const chosen = lead.length >= 3 && lead.length < title.length ? lead : title;
    return chosen.replace(/\bQr\b/g, "QR");
  }

  /** Collapses editor line breaks and repairs punctuation that was stuck to the next word. */
  function presentSummary(value) {
    return toOneLine(value)
      .replace(/([.!?])([A-Z])/g, "$1 $2")
      .replace(/,(\S)/g, ", $1")
      .replace(/\b([A-Za-z]{1,3})\s+\1\b/gi, "$1");
  }

  function techLabel(value) {
    const label = toOneLine(value);
    return TECH_LABELS[label.toLowerCase()] || label;
  }

  /** A GitHub project address, never a profile or an empty path. */
  function repoUrl(value) {
    if (!isWebAddress(value)) return "";
    try {
      const url = new URL(value.trim());
      const host = url.hostname.replace(/^www\./i, "");
      if (!/^github\.com$/i.test(host)) return "";
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length < 2) return "";
      return `https://github.com/${parts[0]}/${parts[1]}`;
    } catch {
      return "";
    }
  }

  function projectText(project) {
    return toOneLine(
      `${project.title || ""} ${project.slug || ""} ${(project.techStack || []).join(" ")}`,
    ).toLowerCase();
  }

  function categoryFor(project) {
    const text = projectText(project);
    if (/\b(nodemailer|smtp|mailroom)\b|\bemail\b/.test(text)) return "developer";
    if (/stripe|adobe commerce|magento|\bcommerce\b|checkout/.test(text)) return "commerce";
    return "web";
  }

  function iconFor(project) {
    const text = toOneLine(`${project.title || ""} ${project.slug || ""}`).toLowerCase();
    for (const [pattern, icon] of ICONS) {
      if (pattern.test(text)) return icon;
    }
    return "icon-code";
  }

  function actionLabel(url) {
    if (repoUrl(url)) return "View source";
    if (/\.(png|jpe?g|gif|webp|svg)(?:$|\?)/i.test(url)) return "View preview";
    return "Visit site";
  }

  function buildCard(project, templates) {
    const card = templates.card.content.firstElementChild.cloneNode(true);
    const title = presentTitle(project.title);
    const group = categoryFor(project);
    const demo = isWebAddress(project.demoUrl) ? project.demoUrl.trim() : "";
    const source = repoUrl(project.githubUrl);
    const primary = demo || source;
    card.dataset.category = group;
    card.querySelector("[data-project-category]").textContent = CATEGORY_LABELS[group];
    card.querySelector(".project-icon use").setAttribute("href", `#${iconFor(project)}`);

    const titleLink = card.querySelector("[data-project-title-link]");
    const heading = card.querySelector("[data-project-title]");
    heading.textContent = title;
    if (primary) titleLink.href = primary;
    else titleLink.replaceWith(heading);

    const summary = card.querySelector("[data-project-summary]");
    const summaryText = presentSummary(project.summary);
    if (summaryText) summary.textContent = summaryText;
    else summary.remove();

    const stack = card.querySelector("[data-project-stack]");
    (Array.isArray(project.techStack) ? project.techStack : []).forEach((tech) => {
      const label = techLabel(tech);
      if (!label) return;
      const chip = templates.tech.content.firstElementChild.cloneNode(true);
      chip.textContent = label;
      stack.appendChild(chip);
    });
    if (!stack.children.length) stack.remove();

    const action = card.querySelector("[data-project-action]");
    if (primary) {
      const label = `${actionLabel(primary)}: ${title}`;
      action.href = primary;
      action.querySelector("[data-project-action-label]").textContent = actionLabel(primary);
      action.setAttribute("aria-label", label);
    } else {
      action.remove();
    }

    const sourceLink = card.querySelector("[data-project-source]");
    if (source && source !== primary) {
      sourceLink.href = source;
      sourceLink.setAttribute("aria-label", `Source code for ${title}`);
    } else {
      sourceLink.remove();
    }
    return card;
  }

  function matchesQuery(text, query) {
    if (!query) return true;
    if (query.length < 3) return text.includes(query);
    const pattern = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`, "iu").test(text);
  }

  function updateProjects() {
    const cards = [...grid.querySelectorAll(".project-card")];
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;
    cards.forEach((card) => {
      const matchesCategory = category === "all" || card.dataset.category === category;
      const matchesText = matchesQuery(card.textContent.toLocaleLowerCase(), query);
      card.hidden = !(matchesCategory && matchesText);
      if (!card.hidden) visibleCount += 1;
    });
    count.textContent = String(visibleCount).padStart(2, "0");
    emptyState.hidden = visibleCount !== 0 || !loadError.hidden;
    status.textContent =
      category === "all" && !query
        ? ""
        : `Showing ${visibleCount} of ${cards.length} projects`;
  }

  function bindControls() {
    filters.forEach((button) => {
      button.addEventListener("click", () => {
        category = button.dataset.filter;
        filters.forEach((filter) => {
          filter.setAttribute("aria-pressed", String(filter === button));
        });
        updateProjects();
      });
    });
    search.addEventListener("input", updateProjects);
    document.getElementById("retryLoad").addEventListener("click", () => {
      loadError.hidden = true;
      document.documentElement.classList.add("projects-loading");
      load();
    });
    document.getElementById("resetFilters").addEventListener("click", () => {
      search.value = "";
      filters[0].click();
      search.focus();
    });
  }

  function readItems(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    return fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("portfolio_read_failed");
        return response.json();
      })
      .then((body) => (body && Array.isArray(body.items) ? body.items : []))
      .finally(() => clearTimeout(timer));
  }

  function render(projects) {
    const templates = {
      card: document.getElementById("project-card-template"),
      tech: document.getElementById("project-tech-template"),
    };
    if (!templates.card || !templates.tech) return false;
    const cards = projects
      .filter((project) => {
        return (
          project &&
          project.isPublished !== false &&
          toOneLine(project.slug) !== "easy-tools" &&
          presentTitle(project.title)
        );
      })
      .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0))
      .map((project) => buildCard(project, templates));
    if (!cards.length) return false;
    grid.replaceChildren(...cards);
    return true;
  }

  function load() {
    grid.setAttribute("aria-busy", "true");
    const started = performance.now();
    return readItems(PORTFOLIO_URL)
      .catch(() => [])
      .then((projects) => render(projects))
      .catch(() => false)
      .then((rendered) => {
        const wait = Math.max(0, MIN_SKELETON_MS - (performance.now() - started));
        setTimeout(() => {
          loadError.hidden = rendered;
          updateProjects();
          grid.removeAttribute("aria-busy");
          reveal();
        }, wait);
      });
  }

  /** Swaps the skeleton for the finished cards in one step. */
  function reveal() {
    document.documentElement.classList.remove("projects-loading");
  }

  if (!grid || !search || !count || !status || !emptyState || !loadError || !filters.length) {
    document.documentElement.classList.remove("projects-loading");
    return;
  }
  bindControls();
  load();
})();
