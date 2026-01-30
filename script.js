class CinematicLanding {
  constructor() {
    this.cursor = document.getElementById("cursor");
    this.cursorTrail = document.getElementById("cursor-trail");
    this.navbar = document.getElementById("navbar");
    this.progressBar = document.getElementById("progress-bar");

    this.mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    this.cursorPos = { x: this.mouse.x, y: this.mouse.y };
    this.trailPos = { x: this.mouse.x, y: this.mouse.y };

    this.magneticElements = document.querySelectorAll(".magnetic-element");

    this.init();
  }

  init() {
    this.bindEvents();
    this.setupScrollObservers();
    this.animateCursor();
    this.animateTrail();
  }

  bindEvents() {
    document.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    // Scroll progress bar + navbar style
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    });

    // Smooth scroll for nav links
    document
      .querySelectorAll(".nav-item[data-scroll]")
      .forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const id = link.dataset.scroll;
          const target = document.getElementById(id);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });

    // Magnetic hover
    this.magneticElements.forEach((el) => {
      el.addEventListener("mousemove", (e) => this.magnetize(e, el));
      el.addEventListener("mouseleave", () => this.resetMagnet(el));
    });
  }

  updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    this.progressBar.style.width = `${progress}%`;

    this.navbar.classList.toggle("scrolled", scrollY > 60);
  }

  setupScrollObservers() {
    // Highlight active nav link
    const sections = document.querySelectorAll("[data-scroll-section]");
    const navItems = document.querySelectorAll(".nav-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.scrollSection;
            navItems.forEach((link) => {
              link.classList.toggle("active", link.dataset.scroll === id);
            });
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "-20% 0px -45% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Magnetic hover effect
  magnetize(e, el) {
    const rect = el.getBoundingClientRect();
    const strength = 0.25;

    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;

    el.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  }

  resetMagnet(el) {
    el.style.transform = "translate(0, 0)";
  }

  // Cursor animation
  animateCursor() {
    if (!this.cursor) return;

    const ease = 0.18;
    const render = () => {
      this.cursorPos.x += (this.mouse.x - this.cursorPos.x) * ease;
      this.cursorPos.y += (this.mouse.y - this.cursorPos.y) * ease;

      this.cursor.style.transform = `translate(${this.cursorPos.x}px, ${this.cursorPos.y}px) translate(-50%, -50%)`;

      requestAnimationFrame(render);
    };
    render();
  }

  animateTrail() {
    if (!this.cursorTrail) return;

    const ease = 0.08;
    const render = () => {
      this.trailPos.x += (this.mouse.x - this.trailPos.x) * ease;
      this.trailPos.y += (this.mouse.y - this.trailPos.y) * ease;

      this.cursorTrail.style.transform = `translate(${this.trailPos.x}px, ${this.trailPos.y}px) translate(-50%, -50%)`;

      requestAnimationFrame(render);
    };
    render();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new CinematicLanding();
});
