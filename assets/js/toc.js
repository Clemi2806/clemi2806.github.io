document.addEventListener("DOMContentLoaded", () => {
  const links = Array.from(document.querySelectorAll(".toc-link"));
  if (!links.length) return;

  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );

  sections.forEach(section => observer.observe(section));

  // Clicking a link jumps its section's heading straight to the top of the
  // viewport, which sits outside the observer's activation band above — so
  // without this, the previously active link would stay highlighted.
  links.forEach(link => {
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href").slice(1));
    });
  });

  // Ensure the last section is marked active once the user reaches the
  // bottom of the page, even if its heading never crosses the observer's
  // activation band (happens when the last section is short).
  window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
      setActive(sections[sections.length - 1].id);
    }
  }, { passive: true });
});
