import { useEffect, useRef, useState } from "react";
import { GOOGLE_REVIEWS_URL, loadReviews, savedReviews, type Review, type ReviewsData } from "../reviews";
import { MAIN_ACTION, services } from "../content";
import { Arrow } from "./Arrow";

export const Hero = () => {
  const logo = useRef<HTMLImageElement>(null);

  // phone and tablet: while the big logo is on screen the small bar above it steps aside
  useEffect(() => {
    const el = logo.current;
    if (!el) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("logo-in-view", e.isIntersecting), {
      rootMargin: "-30px 0px 0px 0px",
    });
    io.observe(el);
    return () => {
      io.disconnect();
      root.classList.remove("logo-in-view");
    };
  }, []);

  return (
  <section className="hero hero--split" data-enter aria-labelledby="hero-h">
    <div className="wrap">
      <div className="hero-text grid hero__grid">
        <div className="hero__text span-5">
          <img
            ref={logo}
            className="hero__logo"
            src="/images/web/logo-hero.webp"
            alt="שיש יונה, Yona Marble"
            width="600"
            height="518"
            {...{ fetchpriority: "high" }}
          />
          <h1 id="hero-h">משטחי שיש למטבח ולאמבטיה בחולון</h1>
          <p className="hero__lead">
            בוחרים איתכם את האבן, מעבדים אותה במכונת CNC ומתקינים אצלכם בבית. שיש טבעי, גרניט, גרניט
            פורצלן ואבן קיסר, עם ניסיון של יותר מ-30 שנה.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#booking">{MAIN_ACTION}<Arrow /></a>
            <a className="btn btn--secondary" href="#kitchen">ראו עבודות</a>
          </div>
        </div>
        <div className="hero__media span-6 start-7">
          <img
            src="/images/web/hero-kitchen.webp"
            alt="אי מטבח מצופה שיש לבן עם עורקים אפורים, כולל כיריים משולבות"
            style={{ ["--ly-pos" as string]: "50% 55%" }}
            {...{ fetchpriority: "high" }}
            data-source="client"
            data-subject="marble kitchen island"
          />
        </div>
      </div>
    </div>
  </section>
  );
};

export const Services = () => (
  <section className="section" id="services" aria-labelledby="services-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="services-h">מה אנחנו מייצרים מאבן</h2>
        <p>כל עבודה נחתכת לפי המידות של הבית שלכם, מהמשטח ועד הכיור.</p>
      </div>
      <div className="grid grid--top fill" data-peek>
        <ul className="rows span-5">
          {services.map((s) => (
            <li key={s.key} data-peek-to={s.key} tabIndex={0}>
              <span className="rows__name">{s.name}</span>
              <p>{s.line}</p>
            </li>
          ))}
        </ul>
        <div className="frame frame--photo frame--fill span-6 start-7">
          {services.map((s, i) => (
            <img
              key={s.key}
              className="frame__img"
              data-peek-for={s.key}
              src={s.img}
              alt={s.alt}
              hidden={i > 0}
              data-source="client"
            />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Kitchen = () => (
  <section className="section" id="kitchen" aria-labelledby="kitchen-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="kitchen-h">
          משטחי מטבח שעשינו. <span className="muted">שיש טבעי, גרניט וגרניט פורצלן במבחר צבעים וגימורים.</span>
        </h2>
      </div>
      <div className="grid photo-row">
        <div className="frame frame--photo frame--square span-4"><img className="frame__img" src="/images/web/kitchen-1.webp" alt="אי מטבח שחור עם עורקי שיש לבנים ושלושה כיסאות בר" loading="lazy" data-source="client" style={{ objectPosition: "38% 50%" }} /></div>
        <div className="frame frame--photo frame--square span-4"><img className="frame__img" src="/images/web/kitchen-2.webp" alt="משטח וחיפוי קיר משיש בהיר עם עורקים חומים" loading="lazy" data-source="client" /></div>
        <div className="frame frame--photo frame--square span-4"><img className="frame__img" src="/images/web/kitchen-3.webp" alt="אי מטבח מאבן בהירה עם מגירות וכיריים" loading="lazy" data-source="client" /></div>
      </div>
    </div>
  </section>
);

export const About = () => (
  <section className="section statement" id="about" data-moment="word-highlight" aria-label="על שיש יונה">
    <div className="wrap">
      <p className="t-label">שיש יונה</p>
      <p className="mo-wh__text">
        אנחנו עובדים בשיש יותר מ-30 שנה, מול הספקים המובילים בארץ ובעולם. אתם מקבלים ליווי צמוד מבחירת
        המשטח ועד ההתקנה בבית, עם <strong>שקיפות מלאה</strong> בכל שלב.
      </p>
    </div>
  </section>
);

export const Bath = () => (
  <section className="section ground-inverse" id="bath" aria-labelledby="bath-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="bath-h">
          משטחים וכיורים לאמבטיה. <span className="muted">אבן שעומדת במים ובאדים, בגימור לפי בחירתכם.</span>
        </h2>
      </div>
      <div className="grid photo-pair">
        <div className="frame frame--photo span-6" style={{ ["--ratio" as string]: "75%" }}><img className="frame__img" src="/images/web/bath-1.webp" alt="משטח אמבטיה משיש לבן עם כיור משולב וברז זהב" loading="lazy" data-source="client" /></div>
        <div className="frame frame--photo span-6" style={{ ["--ratio" as string]: "75%" }}><img className="frame__img" src="/images/web/bath-2.webp" alt="ארון אמבטיה עם משטח שיש שחור ושני כיורים" loading="lazy" data-source="client" /></div>
      </div>
    </div>
  </section>
);

const steps = [
  {
    title: "בוחרים חומר וצבע",
    text: "שיש טבעי, גרניט, גרניט פורצלן או אבן קיסר. אנחנו עוזרים לבחור לפי המטבח, השימוש והתקציב.",
    img: "/images/web/step-1-stones.webp",
    alt: "ארבע דוגמאות אבן: שיש לבן עם עורקים אפורים, שיש שחור עם עורקים לבנים, אבן אפורה ושיש לבן עם עורקים כהים",
  },
  {
    title: "חיתוך ועיבוד במכונת CNC",
    text: "המשטח נחתך לפי המידות, כולל פתחים לכיור ולכיריים וגימור של כל הקצוות.",
    img: "/images/web/step-2-cut.webp",
    alt: "פינה חתוכה במדויק של כיור משולב במשטח אבן, עם ברז שחור",
  },
  {
    title: "התקנה בבית",
    text: "מתקינים את המשטח, את הכיור ואת הברז, ומשאירים לכם מטבח מוכן לשימוש.",
    img: "/images/web/step-3.webp",
    alt: "משטח שיש לבן מותקן במטבח, עם כיריים וחיפוי קיר תואם",
  },
];

export const Process = () => (
  <section className="section" id="process" aria-labelledby="process-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="process-h">איך עובדים איתנו</h2>
        <p>שלושה שלבים, מהבחירה באבן ועד מטבח מוכן לשימוש.</p>
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li className="step" key={s.title}>
            <div className="frame frame--photo step__photo"><img className="frame__img" src={s.img} alt={s.alt} loading="lazy" data-source="client" /></div>
            <span className="step__num" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const STEP = 6;
const monthYear = new Intl.DateTimeFormat("he-IL", { month: "long", year: "numeric" });

const Face = ({ name, photo }: { name: string; photo: string }) => {
  const [broken, setBroken] = useState(!photo);
  return broken ? (
    <span className="review__face review__face--letter" aria-hidden="true">{name.trim().charAt(0)}</span>
  ) : (
    <img className="review__face" src={photo} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
  );
};

const Stars = ({ n, size = "" }: { n: number; size?: string }) => (
  <span className={`stars ${size}`} aria-hidden="true">{"★".repeat(Math.round(n))}</span>
);

const ReviewCard = ({ r, extra }: { r: Review; extra: boolean }) => {
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState(false);
  const text = useRef<HTMLQuoteElement>(null);

  // "read on" only when six lines really cut the review, measured again when the card changes width
  useEffect(() => {
    const el = text.current;
    if (!el || open) return;
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, extra, r.text]);

  return (
    <li className={`review-card${extra ? " is-extra" : ""}`}>
      <Stars n={r.stars} />
      <span className="sr-only">{r.stars} מתוך 5 כוכבים</span>
      <blockquote ref={text} className={`review-card__text${open ? "" : " is-clamped"}`}>{r.text}</blockquote>
      {(cut || open) && (
        <button className="review-card__more" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "פחות" : "המשך הביקורת"}
        </button>
      )}
      <div className="person">
        <Face name={r.name} photo={r.photo} />
        <div>
          <p className="person__name">{r.name}</p>
          <p className="t-small muted">{r.date ? monthYear.format(new Date(r.date)) : ""}</p>
        </div>
      </div>
    </li>
  );
};

export const Reviews = () => {
  const [data, setData] = useState<ReviewsData>(savedReviews);
  const [shown, setShown] = useState(STEP);

  useEffect(() => {
    const ctrl = new AbortController();
    loadReviews(ctrl.signal).then((fresh) => fresh && setData(fresh)).catch(() => {});
    return () => ctrl.abort();
  }, []);

  const more = data.reviews.length - shown;

  return (
    <section className="section ground-surface" id="reviews" aria-labelledby="reviews-h">
      <div className="wrap">
        <div className="reviews-head">
          <h2 id="reviews-h">מה הלקוחות כותבים עלינו בגוגל</h2>
          <div className="rating">
            <span className="rating__num">{data.rating.toFixed(1)}</span>
            <div>
              <Stars n={5} size="stars--lg" />
              <p className="t-small muted">{data.count} ביקורות בגוגל</p>
            </div>
          </div>
        </div>
        <ul className="review-cards" aria-label="ביקורות">
          {data.reviews.map((r, i) => (
            <ReviewCard r={r} extra={i >= shown} key={r.id + i} />
          ))}
        </ul>
        <div className="btn-row reviews-actions">
          {more > 0 && (
            <button className="btn btn--secondary reviews-more" type="button" onClick={() => setShown((n) => n + STEP)}>
              הציגו עוד ביקורות
            </button>
          )}
          <a className="link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">כל הביקורות בגוגל</a>
        </div>
      </div>
    </section>
  );
};

export const Decor = () => (
  <section className="section" id="decor" aria-labelledby="decor-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="decor-h">
          ריהוט מאבן בהתאמה אישית. <span className="muted">שולחנות, קונסולות, מדפים וחיפוי קיר, לפי המידות שלכם.</span>
        </h2>
      </div>
      <div className="grid photo-four">
        <div className="frame frame--photo frame--portrait span-3"><img className="frame__img" src="/images/web/decor-1.webp" alt="שולחן קובייה משיש שחור עם אגרטל ופמפס" loading="lazy" data-source="client" /></div>
        <div className="frame frame--photo frame--portrait span-3"><img className="frame__img" src="/images/web/decor-2.webp" alt="שולחן סלון נמוך משיש שחור" loading="lazy" data-source="client" /></div>
        <div className="frame frame--photo frame--portrait span-3"><img className="frame__img" src="/images/web/decor-3.webp" alt="שולחן אוכל עגול משיש לבן עם כיסאות עץ" loading="lazy" data-source="client" /></div>
        <div className="frame frame--photo frame--portrait span-3"><img className="frame__img" src="/images/web/decor-4.webp" alt="שני אדניות גבוהות משיש לבן עם פמפס" loading="lazy" data-source="client" /></div>
      </div>
    </div>
  </section>
);
