// =========================================================
// Main Script (script.js)
// Handles rendering data from data.js and mobile menu UI.
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Set current year in footer
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // 3. Render Projects from data.js
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid && typeof projectsData !== "undefined") {
    projectsGrid.innerHTML = projectsData
      .map(
        (project) => `
      <article class="project-card">
        <img
          src="${project.image}"
          alt="${project.title}"
          class="project-image"
          loading="lazy"
        />
        <div class="project-body">
          <span class="project-date">${project.date}</span>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <a
            href="${project.link}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project &rarr;
          </a>
        </div>
      </article>
    `
      )
      .join("");
  }

  // 4. Render Certificates & Activities from data.js
  const certificatesGrid = document.getElementById("certificates-grid");
  if (certificatesGrid && typeof certificatesData !== "undefined") {
    certificatesGrid.innerHTML = certificatesData
      .map(
        (cert) => `
      <div class="cert-card">
        <span class="cert-date">${cert.date}</span>
        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-issuer">${cert.issuer}</p>
      </div>
    `
      )
      .join("");
  }
});
