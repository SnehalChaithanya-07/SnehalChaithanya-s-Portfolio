window.initProjectModal = (projects) => {
  const modalEl = document.getElementById("projectModal");
  if (!modalEl) return;

  const projectModal = new bootstrap.Modal(modalEl);
  const carouselEl = document.getElementById("projectCarousel");
  const carouselInner = document.getElementById("projectCarouselInner");
  const modalCaption = document.getElementById("projectModalCaption");

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = projects.find((p) => p.id === btn.dataset.projectId);
      if (!project) return;

      document.getElementById("projectModalTitle").textContent = project.title;
      document.getElementById("projectModalSubtitle").textContent = project.subtitle;
      document.getElementById("projectModalSummary").textContent = project.summary;

      const categoryBadge = document.getElementById("projectModalCategory");
      categoryBadge.textContent = project.categoryLabel;
      categoryBadge.className = `badge mb-2 ${project.category === "ai" ? "badge-ai" : "badge-web"}`;

      const mediaWrapper = document.getElementById("projectModalMedia");
      const prevBtn = document.getElementById("carouselPrevBtn");
      const nextBtn = document.getElementById("carouselNextBtn");

      if (project.images && project.images.length > 0) {
        mediaWrapper.classList.remove("d-none");
        carouselInner.innerHTML = project.images
          .map(
            (img, idx) => `
              <div class="carousel-item ${idx === 0 ? "active" : ""}" data-caption="${img.caption}">
                <img src="${img.src}" class="d-block w-100" alt="${project.title}" />
              </div>
            `
          )
          .join("");

        const multiple = project.images.length > 1;
        prevBtn.classList.toggle("d-none", !multiple);
        nextBtn.classList.toggle("d-none", !multiple);
        modalCaption.textContent = project.images[0].caption;
      } else {
        mediaWrapper.classList.add("d-none");
        carouselInner.innerHTML = "";
        modalCaption.textContent = "";
      }

      document.getElementById("projectModalHighlights").innerHTML = project.highlights
        .map((item) => `<li>${item}</li>`)
        .join("");

      document.getElementById("projectModalStack").innerHTML = project.stack
        .map((tech) => `<span class="tech-tag">${tech}</span>`)
        .join("");

      const links = [];
      if (project.githubUrl) {
        links.push(
          `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-custom">
            <i class="fa-brands fa-github me-1"></i> GitHub
          </a>`
        );
      }
      if (project.liveUrl) {
        links.push(
          `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary-custom">
            <i class="fa-solid fa-arrow-up-right-from-square me-1"></i> Live Demo
          </a>`
        );
      }
      document.getElementById("projectModalLinks").innerHTML = links.join("");

      projectModal.show();
    });
  });

  carouselEl?.addEventListener("slid.bs.carousel", (event) => {
    const activeSlide = event.relatedTarget;
    if (activeSlide && modalCaption) {
      modalCaption.textContent = activeSlide.dataset.caption || "";
    }
  });
};
