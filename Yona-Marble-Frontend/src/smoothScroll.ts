// Every in-page link (#booking, #reviews …) glides to its section instead of jumping, and the section's
// heading settles in once it lands. A wheel, touch or key press stops the glide at once, so the page is
// never taken away from the hand. With reduced motion asked for, links jump as before.
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// easeInOutCubic: a soft start and a soft landing
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let frame = 0;
export let gliding: string | null = null;

const announce = (id: string | null) => window.dispatchEvent(new CustomEvent("glide", { detail: id }));

const land = (target: HTMLElement) => {
  const head = target.querySelector<HTMLElement>("h2, h1");
  if (!head || reduced()) return;
  head.classList.remove("is-arriving");
  void head.offsetWidth; // restart the animation when the same section is chosen twice
  head.classList.add("is-arriving");
  head.addEventListener("animationend", () => head.classList.remove("is-arriving"), { once: true });
};

const stop = () => {
  if (!frame) return;
  cancelAnimationFrame(frame);
  frame = 0;
  gliding = null;
  announce(null);
};

export const glideTo = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  history.replaceState(null, "", `#${id}`);
  if (reduced()) {
    target.scrollIntoView();
    return;
  }
  stop();
  const from = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.min(max, Math.max(0, target.getBoundingClientRect().top + from));
  const distance = to - from;
  if (Math.abs(distance) < 2) {
    land(target);
    return;
  }
  // longer trips take a little longer, never so long that it feels slow
  const duration = Math.min(950, Math.max(420, Math.abs(distance) * 0.18));
  const start = performance.now();
  gliding = id;
  announce(id);
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + distance * ease(t));
    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      frame = 0;
      gliding = null;
      announce(null);
      land(target);
    }
  };
  frame = requestAnimationFrame(step);
};

let installed = false;
export const installSmoothScroll = () => {
  if (installed) return;
  installed = true;
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent(link.hash.slice(1));
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    glideTo(id);
    // the skip link and keyboard users land with focus in the section
    if (link.classList.contains("skip-link")) document.getElementById(id)?.focus({ preventScroll: true });
  });
  for (const type of ["wheel", "touchstart", "keydown"]) {
    window.addEventListener(type, stop, { passive: true });
  }
};
