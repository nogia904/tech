const projects = {
  cropshop: {
    number: "01",
    category: "E-commerce",
    title: "Cropshop India",
    type: "Laravel multi-vendor marketplace",
    summary: "A Laravel-powered multi-vendor website for Cropshop India.",
    description: "This project brings the Cropshop India marketplace online, presenting agricultural products through a digital shopping experience designed for multiple vendors.",
    website: "https://cropshopindia.com/",
    host: "cropshopindia.com",
    focus: ["Laravel", "Multi-vendor marketplace", "E-commerce"]
  },
  peacock: {
    number: "02",
    category: "Architecture",
    title: "Peacock Architects",
    type: "Architecture studio portfolio",
    summary: "A portfolio website for an architecture and design studio.",
    description: "The Peacock Architects website gives the studio a dedicated place to introduce its work and present its portfolio online, with the projects themselves at the centre of the experience.",
    website: "https://peacockarchitects.in/",
    host: "peacockarchitects.in",
    focus: ["Architecture", "Studio portfolio", "Project showcase"]
  },
  "peacock-cms": {
    number: "03",
    category: "Content management",
    title: "Peacock Architects CMS",
    type: "Portfolio content management system",
    summary: "The content-management companion to the Peacock Architects portfolio.",
    description: "This CMS is a separate management interface for the Peacock Architects portfolio, supporting updates to the content presented on the studio website.",
    website: "https://admi.peacockarchitects.in/",
    host: "admi.peacockarchitects.in",
    focus: ["CMS", "Portfolio content", "Administration"]
  },
  toviva: {
    number: "04",
    category: "Life sciences",
    title: "Toviva Life Sciences",
    type: "Medicine showcase website",
    summary: "A digital showcase for Toviva Life Sciences and its healthcare offering.",
    description: "The Toviva Life Sciences website introduces the company online and provides a focused showcase for its medicine and life-sciences portfolio.",
    website: "https://tovivalifesciences.com/",
    host: "tovivalifesciences.com",
    focus: ["Life sciences", "Medicine showcase", "Company portfolio"]
  },
  "toviva-cms": {
    number: "05",
    category: "Content management",
    title: "Toviva CMS",
    type: "Life sciences website CMS",
    summary: "The content-management interface paired with the Toviva Life Sciences website.",
    description: "A dedicated CMS for managing the content that appears on the Toviva Life Sciences showcase website, separate from the public-facing company site.",
    website: "https://cms.tovivalifesciences.com/",
    host: "cms.tovivalifesciences.com",
    focus: ["CMS", "Life sciences", "Website content"]
  },
  lamaira: {
    number: "06",
    category: "Travel",
    title: "Lamaira Travel",
    type: "Travel and tour website",
    summary: "A travel and tour website created for Lamaira Travel.",
    description: "The Lamaira Travel website presents the travel brand online and gives visitors a place to explore its travel and tour offering.",
    website: "https://lamairatravel.com/",
    host: "lamairatravel.com",
    focus: ["Travel", "Tours", "Travel brand website"]
  },
  cinderella: {
    number: "07",
    category: "Travel",
    title: "Cinderella Travel",
    type: "Travel and tour website",
    summary: "A travel and tour website for Cinderella Travel.",
    description: "This website gives Cinderella Travel an online presence for introducing its travel services and helping visitors discover its tour offering.",
    website: "https://cinderellatravel.co.in/",
    host: "cinderellatravel.co.in",
    focus: ["Travel", "Tours", "Travel services"]
  },
  "yuv-trainings": {
    number: "08",
    category: "Education",
    title: "Yuv Trainings",
    type: "Online teaching and learning platform",
    summary: "An online learning platform with dedicated student, teacher, and admin portals.",
    description: "Yuv Trainings brings its online teaching experience together with separate entry points for students, teachers, and administrators.",
    website: "https://lms.yuvtrainings.com/login",
    host: "lms.yuvtrainings.com",
    focus: ["Online teaching", "Student portal", "Teacher portal", "Admin portal"],
    portals: [
      { label: "Student portal", url: "https://lms.yuvtrainings.com/login" },
      { label: "Teacher portal", url: "https://lms.yuvtrainings.com/teacher" },
      { label: "Admin portal", url: "https://lms.yuvtrainings.com/admin" }
    ]
  },
  firstchance: {
    number: "09",
    category: "Product",
    title: "FirstChance",
    type: "Product showcase portfolio",
    summary: "A product showcase website built for FirstChance.",
    description: "The FirstChance website presents the product and its brand through a focused showcase, giving visitors a direct way to explore the live experience.",
    website: "https://firstchance.in/",
    host: "firstchance.in",
    focus: ["Product showcase", "Portfolio website", "Brand presentation"]
  }
};

const page = document.querySelector("#project-page");
const projectId = new URLSearchParams(window.location.search).get("project");
const project = projects[projectId];

if (!project) {
  page.innerHTML = `
    <section class="detail-not-found">
      <p class="eyebrow"><span class="section-number">PROJECT /</span> Not found</p>
      <h1>This project isn’t available.</h1>
      <p>Choose a project from the selected work list to see its details.</p>
      <a class="button button-dark" href="index.html#work">Back to selected work <span aria-hidden="true">↗</span></a>
    </section>
  `;
} else {
  document.title = `${project.title} — Deepak Nogia`;

  page.innerHTML = `
    <nav class="detail-breadcrumb" aria-label="Breadcrumb">
      <a href="index.html#work">Selected work</a>
      <span aria-hidden="true">/</span>
      <span>${project.title}</span>
    </nav>
    <section class="detail-hero">
      <p class="eyebrow"><span class="section-number">PROJECT ${project.number} /</span> ${project.category}</p>
      <h1>${project.title}</h1>
      <p class="detail-summary">${project.summary}</p>
      <div class="detail-hero-actions">
        <a class="button button-dark" href="${project.website}" target="_blank" rel="noopener noreferrer">Visit live project <span aria-hidden="true">↗</span></a>
        <span class="detail-type">${project.type}</span>
      </div>
    </section>
    <section class="detail-overview">
      <div class="detail-description">
        <p class="eyebrow"><span class="section-number">01 /</span> The project</p>
        <p>${project.description}</p>
      </div>
      <div class="detail-focus">
        <p class="eyebrow"><span class="section-number">02 /</span> Project focus</p>
        <ul class="project-focus-list">${project.focus.map((item) => `<li>${item}</li>`).join("")}</ul>
        ${project.portals ? `<div class="detail-portals"><p class="eyebrow">Yuv Trainings portals</p><div id="portal-links"></div></div>` : ""}
      </div>
    </section>
    <section class="detail-preview">
      <div class="detail-preview-heading">
        <div>
          <p class="eyebrow"><span class="section-number">03 /</span> Live website</p>
          <h2>See it in context.</h2>
        </div>
        <a class="text-link" href="${project.website}" target="_blank" rel="noopener noreferrer">Open website <span>↗</span></a>
      </div>
      <div class="project-visual detail-preview-visual">
        <div class="preview-toolbar"><span class="preview-number">LIVE PREVIEW</span><span class="preview-domain">${project.host}</span><a class="preview-open" href="${project.website}" target="_blank" rel="noopener noreferrer">OPEN SITE ↗</a></div>
        <iframe class="project-frame" src="${project.website}" title="${project.title} live website preview" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation"></iframe>
      </div>
      <p class="detail-preview-note">If the website blocks previews, use one of the Open links to view it directly.</p>
    </section>
    <div class="detail-back-link"><a href="index.html#work">← Back to all projects</a></div>
  `;

  if (project.portals) {
    const portalLinks = page.querySelector("#portal-links");
    project.portals.forEach((portal) => {
      const link = document.createElement("a");
      link.href = portal.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${portal.label} ↗`;
      portalLinks.append(link);
    });
  }
}
