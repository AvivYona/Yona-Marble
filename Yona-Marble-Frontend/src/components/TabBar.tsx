import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gliding } from "../smoothScroll";
import { contact } from "../content";

// Phone and tablet navigation, after Apple's tab bar: a floating glass bar of four sections, each one
// word under its icon, the current one filled in the brand green. Actions are not tabs, so WhatsApp
// floats beside the bar as its own round button (on a desktop it floats alone in the corner).
type Tab = { id: string; label: string; outline: string; filled: string };

const TABS: Tab[] = [
  {
    id: "kitchen",
    label: "עבודות",
    outline: "M22 11l-1.3-1.3a2.4 2.4 0 0 0-3.4 0L11 16M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2M10 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z",
    filled: "M10 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2h-6a4 4 0 0 1-4-4V8z",
  },
  {
    id: "process",
    label: "תהליך",
    outline: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    filled: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6.25a.75.75 0 0 1 .75.75v4.6l2.67 1.78a.75.75 0 1 1-.84 1.25l-3-2a.75.75 0 0 1-.33-.63V7a.75.75 0 0 1 .75-.75z",
  },
  {
    id: "reviews",
    label: "ביקורות",
    outline: "M11.5 2.3a.53.53 0 0 1 .95 0l2.3 4.7a2.1 2.1 0 0 0 1.6 1.16l5.17.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.1 2.1 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.1 2.1 0 0 0-1.97 0L6.4 21a.53.53 0 0 1-.77-.56l.88-5.14a2.1 2.1 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.1 2.1 0 0 0 1.6-1.16z",
    filled: "M11.5 2.3a.53.53 0 0 1 .95 0l2.3 4.7a2.1 2.1 0 0 0 1.6 1.16l5.17.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.1 2.1 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.1 2.1 0 0 0-1.97 0L6.4 21a.53.53 0 0 1-.77-.56l.88-5.14a2.1 2.1 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.1 2.1 0 0 0 1.6-1.16z",
  },
  {
    id: "booking",
    label: "ייעוץ",
    outline: "M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18M9 16l2 2 4-4",
    filled: "M8 1.25a.75.75 0 0 1 .75.75v1.25h6.5V2a.75.75 0 0 1 1.5 0v1.25H19A3 3 0 0 1 22 6.25V9H2V6.25a3 3 0 0 1 3-3h2.25V2A.75.75 0 0 1 8 1.25zM2 10.5h20V20a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-9.5zm13.53 2.97a.75.75 0 0 0-1.06 0L11 16.94l-1.47-1.47a.75.75 0 1 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4a.75.75 0 0 0 0-1.06z",
  },
];

// which tab a section belongs to
const OWNER: Record<string, string> = { kitchen: "kitchen", bath: "kitchen", decor: "kitchen", process: "process", reviews: "reviews", booking: "booking" };

const Icon = ({ d, filled }: { d: string; filled: boolean }) =>
  filled ? (
    <svg className="dtab__icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={d} fillRule="evenodd" /></svg>
  ) : (
    <svg className="dtab__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  );

export const WhatsAppButton = () => (
  <a className="wa-fab" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="שלחו לנו הודעה בוואטסאפ">
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path d="M16.04 3C9 3 3.3 8.66 3.3 15.65c0 2.24.6 4.43 1.72 6.35L3.2 28.6l6.8-1.77a12.8 12.8 0 0 0 6.04 1.53h.01c7.03 0 12.75-5.67 12.75-12.66C28.8 8.66 23.07 3 16.04 3zm0 23.2h-.01a10.6 10.6 0 0 1-5.4-1.47l-.39-.23-4.04 1.05 1.08-3.92-.25-.4a10.42 10.42 0 0 1-1.62-5.58c0-5.8 4.75-10.53 10.6-10.53 2.83 0 5.5 1.1 7.5 3.09a10.43 10.43 0 0 1 3.1 7.45c0 5.81-4.75 10.54-10.57 10.54zm5.8-7.88c-.32-.16-1.88-.92-2.17-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.87-1.76-2.19-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.4 5.42 4.77.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.88-.76 2.14-1.5.27-.74.27-1.37.19-1.5-.08-.13-.29-.21-.61-.37z" />
    </svg>
  </a>
);

export const TabBar = () => {
  const [active, setActive] = useState<string | null>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [tapped, setTapped] = useState<string | null>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const ids = Object.keys(OWNER);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const on = ids.filter((id) => seen.get(id));
        setActive(on.length ? OWNER[on[on.length - 1]] : null);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // while a tap glides the page, the pill goes straight to the chosen tab instead of visiting each one
    const onGlide = (e: Event) => setTarget(((e as CustomEvent).detail as string | null) ?? gliding);
    window.addEventListener("glide", onGlide);
    return () => {
      io.disconnect();
      window.removeEventListener("glide", onGlide);
    };
  }, []);

  const current = target ? OWNER[target] ?? null : active;

  // the pill slides under the current tab
  useLayoutEffect(() => {
    const place = () => {
      const el = current && bar.current?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  return (
    <div className="dock">
      <nav className="tabbar" aria-label="ניווט באתר" ref={bar}>
        <span
          className={`tabbar__pill${pill ? " is-on" : ""}`}
          style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
          aria-hidden="true"
        />
        {TABS.map((t) => {
          const on = current === t.id;
          return (
            <a
              key={t.id}
              className={`dtab${tapped === t.id ? " is-tapped" : ""}`}
              data-tab={t.id}
              href={`#${t.id}`}
              aria-current={on ? "location" : undefined}
              onClick={() => setTapped(t.id)}
              onAnimationEnd={() => setTapped(null)}
            >
              <Icon d={on ? t.filled : t.outline} filled={on} />
              <span>{t.label}</span>
            </a>
          );
        })}
      </nav>
      <WhatsAppButton />
    </div>
  );
};
