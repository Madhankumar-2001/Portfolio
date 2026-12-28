// Builds the pages from content.js. You do not need to edit this file.
(function () {
  const S = window.SITE;
  if (!S) {
    document.body.innerHTML =
      '<p class="error">content.js has a typing mistake. Check for a missing quote or comma in your last change.</p>';
    return;
  }
  const esc = (t) =>
    String(t == null ? "" : t).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const icon = (n) => `<i class="${n} icon" aria-hidden="true"></i>`;
  const out = (url, html, cls) =>
    `<a class="${cls || ""}" href="${esc(url)}" target="_blank" rel="noopener">${html}</a>`;
  const chips = (list) =>
    `<ul class="chips">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const title = (t) => `<div class="wrap page"><h1>${t}</h1></div>`;
  const names = {
    index: "Home",
    experience: "Experience",
    projects: "Projects",
    certifications: "Certifications",
    contact: "Contact",
  };
  const kind = (t) => (/Python/.test(t) ? "py" : /PHP/.test(t) ? "php" : "web");
  const pages = {
    index: () => [
      `<header class="wrap"><div><p class="hi">Hello, I'm</p><h1>${esc(S.name)}</h1><p>${esc(S.headline)}</p>
      ${out(S.resume, icon("fa-solid fa-file-lines") + "Resume", "btn main")}${out(S.github, icon("fa-brands fa-github") + "GitHub", "btn")}${out(S.linkedin, icon("fa-brands fa-linkedin") + "LinkedIn", "btn")}</div>
      <div class="avatar"><b></b><img src="${esc(S.photo)}" alt="${esc(S.name)}" onerror="this.remove()"></div></header>`,
      `<section><h2>About</h2><p>${esc(S.about)}</p></section><section><h2>IAM expertise</h2>${chips(S.expertise)}</section><section><h2>Tools and languages</h2>${chips(S.tools)}</section>`,
    ],
    experience: () => [
      title("Experience"),
      `<section><h2>Work</h2>${S.jobs.map((j) => `<div class="box"><h3>${esc(j.role)} · ${esc(j.company)}</h3><p class="when">${esc(j.when)}</p><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</section>
       <section><h2>Education</h2>${S.education.map((e) => `<div class="box"><h3>${esc(e.course)}</h3><p class="when">${esc(e.details)}</p></div>`).join("")}</section>`,
    ],
    projects: () => [
      title("Projects"),
      `<section><div class="grid">${S.projects
        .map((p) => {
          const inner = `<h3>${esc(p.title)}</h3><p>${esc(p.tech)}</p>`;
          return p.link
            ? out(p.link, inner + "<span>View on GitHub →</span>", "card " + kind(p.tech))
            : `<div class="card ${kind(p.tech)}">${inner}</div>`;
        })
        .join("")}</div></section>`,
    ],
    certifications: () => [
      title("Certifications"),
      `<section><ol class="time">${S.certificates.map((c) => `<li><time>${esc(c.date)}</time>${c.link ? out(c.link, esc(c.title)) : `<strong>${esc(c.title)}</strong>`}<p>${esc(c.by)}</p></li>`).join("")}</ol></section><section><h2>Also completed</h2>${chips(S.alsoCompleted)}</section>`,
    ],
    contact: () => {
      const row = (ic, label, value) =>
        `<div class="box row">${icon(ic)}<div><h3>${label}</h3>${value}</div></div>`;
      return [
        title("Contact"),
        "<section>" +
          row(
            "fa-solid fa-envelope",
            "Email",
            `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`,
          ) +
          row(
            "fa-solid fa-phone",
            "Phone",
            `<a href="tel:${esc(S.phone.replace(/\s/g, ""))}">${esc(S.phone)}</a>`,
          ) +
          row(
            "fa-brands fa-github",
            "GitHub",
            out(S.github, esc(S.github.replace("https://", ""))),
          ) +
          row(
            "fa-brands fa-linkedin",
            "LinkedIn",
            out(S.linkedin, esc(S.linkedin.replace("https://www.", ""))),
          ) +
          row("fa-solid fa-location-dot", "Location", esc(S.location)) +
          "</section>",
      ];
    },
  };
  function show() {
    const single = window.SINGLE_FILE; // used only by the online preview
    let page = single ? location.hash.slice(1) : document.body.dataset.page;
    if (!pages[page]) page = "index";
    const [hero, main] = pages[page]();
    const nav = Object.keys(names)
      .map(
        (k) =>
          `<a href="${single ? "#" + k : k + ".html"}"${k === page ? ' aria-current="page"' : ""}>${names[k]}</a>`,
      )
      .join("");
    document.body.innerHTML = `<div class="hero"><nav class="wrap">${nav}</nav>${hero}</div><main class="wrap">${main}</main><footer class="wrap">© ${new Date().getFullYear()} ${esc(S.name)}</footer>`;
    document.title = names[page] + " | " + S.name;
    scrollTo(0, 0);
  }
  if (window.SINGLE_FILE) addEventListener("hashchange", show);
  show();
})();
