
/* =====================================
   FORME STUDIO — INTERACTIONS
   GSAP / ScrollTrigger / Lenis
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* CURRENT YEAR */

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* MOBILE NAVIGATION */

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  function closeMenu() {
    if (!menuToggle || !navigation) return;

    menuToggle.classList.remove("open");
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

      const open = menuToggle.classList.toggle("open");

      navigation.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));

    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        navigation.classList.contains("open") &&
        !event.target.closest(".header")
      ) {
        closeMenu();
      }
    });

  }


  /* PORTFOLIO FILTERS */

  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");

  filters.forEach(button => {

    button.addEventListener("click", () => {

      const selected = button.dataset.filter;

      filters.forEach(filter => {
        filter.classList.toggle("active", filter === button);
      });

      projects.forEach(project => {

        const matches =
          selected === "all" ||
          project.dataset.category === selected;

        project.hidden = !matches;

        if (matches && window.gsap && !reduceMotion) {

          gsap.fromTo(
            project,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );

        }

      });

      if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
      }

    });

  });


  /* CONTACT FORM */

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);

      const name = data.get("name");
      const email = data.get("email");
      const type = data.get("type");
      const message = data.get("message");

      const subject = encodeURIComponent(
        `FORME Studio — Project enquiry from ${name}`
      );

      const body = encodeURIComponent(
`Hello FORME Studio,

My name is ${name}.

Email: ${email}

Project type: ${type}

Project details:
${message}

Kind regards,
${name}`
      );

      // Replace with the actual business email before launch.
      const recipient = "hello@formestudio.co.za";

      window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

    });

  }


  /* SMOOTH SCROLLING — LENIS */

  let lenis = null;

  if (!reduceMotion && window.Lenis) {

    lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1
    });

  }

  // Anchor navigation with Lenis support.
  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const href = link.getAttribute("href");

      if (!href || href === "#") return;

      const target = document.querySelector(href);

      if (!target) return;

      event.preventDefault();

      if (lenis) {

        lenis.scrollTo(target, {
          offset: -85,
          duration: 1.25
        });

      } else {

        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth"
        });

      }

    });

  });


  /* GSAP + SCROLLTRIGGER */

  const gsapReady =
    window.gsap &&
    window.ScrollTrigger &&
    !reduceMotion;

  if (!gsapReady) return;

  gsap.registerPlugin(ScrollTrigger);

  /* HERO INTRODUCTION */

  const hero = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  hero
    .from(".hero-content .eyebrow", {
      autoAlpha: 0,
      y: 20,
      duration: 0.7
    })
    .from(".hero-title", {
      autoAlpha: 0,
      y: 35,
      duration: 1
    }, "-=0.35")
    .from(".hero-description", {
      autoAlpha: 0,
      y: 18,
      duration: 0.7
    }, "-=0.55")
    .from(".hero-content .under-link", {
      autoAlpha: 0,
      y: 15,
      duration: 0.6
    }, "-=0.4")
    .from(".hero-image", {
      clipPath: "inset(0 0 15% 0)",
      autoAlpha: 0,
      duration: 1.3,
      ease: "power2.out"
    }, "-=1")
    .from(".hero-image img", {
      scale: 1.08,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1.2");


  /* GENERAL STAGGERED REVEALS */

  gsap.utils.toArray(".reveal").forEach(element => {

    if (element.closest(".hero")) return;

    gsap.fromTo(
      element,
      {
        autoAlpha: 0,
        y: 25
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      }
    );

  });


    /* PROJECT IMAGE FADE-INS */

  gsap.utils.toArray(".project-image").forEach(image => {

    gsap.fromTo(
      image,
      {
        autoAlpha: 0,
        y: 22
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: image,
          start: "top 86%",
          once: true
        }
      }
    );

  });


  /* STUDIO IMAGE PARALLAX */

  gsap.to(".studio-image img", {

    yPercent: -6,
    ease: "none",

    scrollTrigger: {
      trigger: ".studio-image",
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }

  });


  /* PINNED MANIFESTO */

  // Only pin on larger screens to preserve mobile usability.
  if (window.matchMedia("(min-width: 900px)").matches) {

    const manifesto = gsap.timeline({

      scrollTrigger: {
        trigger: ".manifesto",
        start: "top top",
        end: "+=300",
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }

    });

    manifesto
      .to(".manifesto h2", {
        scale: 0.93,
        y: -35,
        ease: "none"
      }, 0)
      .to(".manifesto p", {
        y: -18,
        ease: "none"
      }, 0);

  }


  /* LENIS RAF */

  if (lenis) {

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add(time => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

  }


  /* FINAL REFRESH */

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

});
