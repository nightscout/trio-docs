/*
 * Turns each <div class="filmstrip"> into a one-step-at-a-time view: the current screen is
 * highlighted in the middle, with an arrow on each side. Swiping still works, and without
 * JavaScript the page shows a plain row that scrolls sideways.
 */
(function () {
  const ARROW = {
    prev: "M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6z",
    next: "M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6z",
  };

  function setup(strip) {
    if (strip.dataset.ready) return;
    strip.dataset.ready = "true";

    const cards = Array.from(strip.children);
    const frame = document.createElement("div");
    frame.className = "filmstrip-frame";
    strip.before(frame);

    let current = 0;
    let target = null; // the step an arrow is scrolling to, if any

    const button = (kind, label, move) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `filmstrip-arrow ${kind}`;
      b.setAttribute("aria-label", label);
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ARROW[kind]}"/></svg>`;
      b.addEventListener("click", () => go(current + move));
      return b;
    };
    const prev = button("prev", "Previous step", -1);
    const next = button("next", "Next step", 1);
    frame.append(prev, strip, next);

    const leftFor = (card) => card.offsetLeft + card.offsetWidth / 2 - strip.clientWidth / 2;

    function mark(i) {
      current = i;
      cards.forEach((card, n) => card.classList.toggle("current", n === i));
      prev.setAttribute("aria-disabled", i === 0);
      next.setAttribute("aria-disabled", i === cards.length - 1);
    }

    function go(i) {
      if (i < 0 || i >= cards.length) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target = i;
      mark(i);
      strip.scrollTo({ left: leftFor(cards[i]), behavior: still ? "auto" : "smooth" });
    }

    function nearest() {
      const gaps = cards.map((card) => Math.abs(leftFor(card) - strip.scrollLeft));
      return gaps.indexOf(Math.min(...gaps));
    }

    strip.addEventListener("scroll", () => {
      const i = nearest();
      if (target === null) mark(i);
      else if (i === target) target = null;
    }, { passive: true });

    // A swipe or scroll takes over from an arrow that is still moving
    ["pointerdown", "touchstart", "wheel"].forEach((type) =>
      strip.addEventListener(type, () => { target = null; }, { passive: true }));

    // Tapping a dimmed screen moves to it. Tapping the current one enlarges it as usual.
    strip.addEventListener("click", (event) => {
      const i = cards.findIndex((card) => card.contains(event.target));
      if (i === -1 || i === current) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      go(i);
    }, true);

    frame.addEventListener("keydown", (event) => {
      const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!move) return;
      event.preventDefault();
      go(current + move);
    });

    new ResizeObserver(() => {
      strip.scrollTo({ left: leftFor(cards[current]), behavior: "instant" });
    }).observe(strip);

    mark(0);
  }

  document$.subscribe(() => document.querySelectorAll(".filmstrip").forEach(setup));
})();
