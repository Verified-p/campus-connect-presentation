(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const slideNumber = document.getElementById("slideNumber");
  const slideTotal = document.getElementById("slideTotal");
  const currentTitle = document.getElementById("currentTitle");
  const progressFill = document.getElementById("progressFill");
  const overviewOverlay = document.getElementById("overviewOverlay");
  const overviewGrid = document.getElementById("overviewGrid");
  let current = 0;

  slideTotal.textContent = String(slides.length).padStart(2, "0");

  function showSlide(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    slideNumber.textContent = String(current + 1).padStart(2, "0");
    currentTitle.textContent = slides[current].dataset.title || `Slide ${current + 1}`;
    progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
    document.title = `${slides[current].dataset.title || "Campus Connect"} | HCI Presentation`;
    [...overviewGrid.children].forEach((item, i) => item.classList.toggle("selected", i === current));
  }

  function buildOverview() {
    slides.forEach((slide, i) => {
      const item = document.createElement("button");
      item.className = "overview-item";
      item.innerHTML = `<span>${String(i + 1).padStart(2, "0")}</span><b>${slide.dataset.title || `Slide ${i + 1}`}</b>`;
      item.addEventListener("click", () => {
        showSlide(i);
        closeOverview();
      });
      overviewGrid.appendChild(item);
    });
  }

  function openOverview() {
    overviewOverlay.classList.add("open");
    overviewOverlay.setAttribute("aria-hidden", "false");
  }
  function closeOverview() {
    overviewOverlay.classList.remove("open");
    overviewOverlay.setAttribute("aria-hidden", "true");
  }
  function next() { showSlide(current + 1); }
  function previous() { showSlide(current - 1); }

  prevBtn.addEventListener("click", previous);
  nextBtn.addEventListener("click", next);
  document.getElementById("overviewBtn").addEventListener("click", openOverview);
  document.getElementById("closeOverview").addEventListener("click", closeOverview);
  overviewOverlay.addEventListener("click", (event) => {
    if (event.target === overviewOverlay) closeOverview();
  });
  document.getElementById("fullscreenBtn").addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (error) {
      console.warn("Fullscreen is not available in this browser.", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (overviewOverlay.classList.contains("open")) {
      if (event.key === "Escape") closeOverview();
      return;
    }
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault(); next();
    } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault(); previous();
    } else if (event.key === "Home") {
      showSlide(0);
    } else if (event.key === "End") {
      showSlide(slides.length - 1);
    } else if (event.key.toLowerCase() === "o") {
      openOverview();
    } else if (event.key.toLowerCase() === "f") {
      document.getElementById("fullscreenBtn").click();
    }
  });

  let touchStartX = 0;
  document.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  document.addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 65) delta < 0 ? next() : previous();
  }, { passive: true });

  buildOverview();
  showSlide(0);
})();