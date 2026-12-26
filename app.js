(function () {
  var root = document.getElementById("cv");
  if (!root) return;
  var profile = document.body.getAttribute("data-profile") || "khovan";
  var otherProfile = profile === "khovan" ? "it" : "khovan";
  var printBtn = document.getElementById("print-btn");
  var langButtons = document.querySelectorAll("[data-lang]");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function period(p) {
    return p ? '<span class="period">' + esc(p) + "</span>" : "";
  }

  function render(lang) {
    var d = window.CV_DATA[lang];
    var p = d.profiles[profile];
    document.documentElement.lang = lang;
    document.title = d.name + " — " + p.title;
    printBtn.textContent = d.printLabel;
    langButtons.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    var experience = p.experience.map(function (e) {
      var bullets = e.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
      return '<article class="entry"><div class="entry-head"><h3>' + esc(e.role) +
        '</h3><span class="org">' + esc(e.org) + "</span>" + period(e.period) +
        "</div><ul>" + bullets + "</ul></article>";
    }).join("");

    var projects = p.projects.map(function (pr) {
      var link = pr.url
        ? '<a class="plink" href="' + esc(pr.url) + '" target="_blank" rel="noreferrer">' + esc(pr.urlLabel) + "</a>"
        : "";
      return '<article class="project"><h3>' + esc(pr.name) + "</h3><p>" + esc(pr.desc) + "</p>" + link + "</article>";
    }).join("");

    var skills = p.skills.map(function (g) {
      var tags = g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
      return '<div class="skill-group"><h3>' + esc(g.title) + '</h3><ul class="tags">' + tags + "</ul></div>";
    }).join("");

    var education = d.education.map(function (e) {
      return '<article class="entry"><div class="entry-head"><h3>' + esc(e.school) + "</h3>" +
        period(e.period) + "</div><p>" + esc(e.detail) + "</p></article>";
    }).join("");

    var awards = d.awards.map(function (a) {
      return "<li><strong>" + esc(a.title) + "</strong>" + (a.year ? " — " + esc(a.year) : "") + "</li>";
    }).join("");

    root.innerHTML =
      '<aside class="side">' +
        '<div class="monogram" aria-hidden="true">V</div>' +
        "<h1>" + esc(d.name) + "</h1>" +
        '<p class="title">' + esc(p.title) + "</p>" +
        '<p class="tagline">' + esc(p.tagline) + "</p>" +
        "<h2>" + esc(d.contactTitle) + "</h2>" +
        '<ul class="contact">' +
          "<li>" + esc(d.location) + "</li>" +
          '<li><span class="label">Email</span><a href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a></li>" +
          '<li><span class="label">Website</span><a href="' + esc(d.websiteUrl) + '" target="_blank" rel="noreferrer">' + esc(d.website) + "</a></li>" +
          '<li><span class="label">GitHub</span><a href="' + esc(d.githubUrl) + '" target="_blank" rel="noreferrer">' + esc(d.github) + "</a></li>" +
        "</ul>" +
        '<div class="side-links">' +
          '<a href="' + esc(d.websiteUrl) + '" target="_blank" rel="noreferrer">Website</a>' +
          '<a href="' + esc(d.githubUrl) + '" target="_blank" rel="noreferrer">GitHub</a>' +
        "</div>" +
        '<p class="other-cv"><a href="../' + otherProfile + '/">' + esc(d.otherLabel) + ": hotavinh.cv/" + otherProfile + "</a></p>" +
      "</aside>" +
      '<div class="main">' +
        "<section><h2>" + esc(d.sections.experience) + "</h2>" + experience + "</section>" +
        "<section><h2>" + esc(d.sections.projects) + '</h2><div class="projects">' + projects + "</div></section>" +
        "<section><h2>" + esc(d.sections.skills) + "</h2>" + skills + "</section>" +
        "<section><h2>" + esc(d.sections.education) + "</h2>" + education + "</section>" +
        "<section><h2>" + esc(d.sections.awards) + '</h2><ul class="awards">' + awards + "</ul></section>" +
        '<p class="footer">' + esc(p.footer) + "</p>" +
      "</div>";
  }

  langButtons.forEach(function (b) {
    b.addEventListener("click", function () { render(b.getAttribute("data-lang")); });
  });
  printBtn.addEventListener("click", function () { window.print(); });
  render("vi");
})();
