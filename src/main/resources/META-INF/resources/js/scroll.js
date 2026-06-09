(() => {
  const reduceMotionQuery = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  const shouldReduceMotion = () => reduceMotionQuery?.matches ?? false;

  const isExcludedRevealTarget = (element) =>
    element.id === "searchResults"
    || Boolean(element.closest("#searchResults"))
    || Boolean(element.closest(".hero-section, .dashboard-hero"));

  const reveal = (element) => {
    element.classList.add("is-revealed");
  };

  const setupRevealGroups = () => {
    document.querySelectorAll(".scroll-reveal-group").forEach((group) => {
      Array.from(group.children)
        .filter((child) => child instanceof HTMLElement)
        .filter((child) => !isExcludedRevealTarget(child))
        .forEach((child, index) => {
          child.classList.add("scroll-reveal");
          child.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
        });
    });
  };

  const getRevealTargets = () =>
    Array.from(document.querySelectorAll(".scroll-reveal"))
      .filter((element) => element instanceof HTMLElement)
      .filter((element) => !isExcludedRevealTarget(element));

  const initScrollEffects = () => {
    setupRevealGroups();

    const targets = getRevealTargets();

    if (targets.length === 0) {
      return;
    }

    if (shouldReduceMotion() || !("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          reveal(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.14,
      },
    );

    targets.forEach((target) => {
      observer.observe(target);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollEffects, { once: true });
    return;
  }

  initScrollEffects();
})();
