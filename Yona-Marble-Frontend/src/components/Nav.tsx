import { contact, MAIN_ACTION } from "../content";

// Facebook and Instagram, always in the bar: beside the main button on a desktop, at the bar's end on a phone
const Social = ({ className }: { className: string }) => (
  <div className={`social ${className}`}>
    <a className="social__link" href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="שיש יונה בפייסבוק">
      <span className="social__icon social__icon--fb" aria-hidden="true" />
    </a>
    <a className="social__link" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="שיש יונה באינסטגרם">
      <span className="social__icon social__icon--ig" aria-hidden="true" />
    </a>
  </div>
);

const Logo = () => (
  <a className="nav__logo" href="#top">
    <img className="logo-mark" src="/images/web/logo-mark.png" alt="" width="46" height="40" />
    שיש יונה
  </a>
);

export const Nav = () => (
  <header className="nav nav--centre">
    <div className="wrap nav__bar">
      <a className="skip-link" href="#top">דלגו לתוכן</a>
      <Logo />
      <nav className="nav__links" aria-label="ראשי">
        <div className="nav__item"><a className="nav__link" href="#services">שירותים</a></div>
        <div className="nav__item">
          <a className="nav__link" href="#kitchen">
            עבודות
            <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <div className="nav__menu">
            <div className="wrap grid">
              <a className="menu-card span-4" href="#kitchen">
                <div className="panel"><img className="frame__img" src="/images/web/kitchen-1.webp" alt="אי מטבח שחור עם עורקי שיש לבנים" loading="lazy" /></div>
                <span className="t-card">מטבחים</span>
                <span className="t-small muted">משטחים, איים וחיפוי קיר</span>
              </a>
              <a className="menu-card span-4" href="#bath">
                <div className="panel"><img className="frame__img" src="/images/web/menu-bath.webp" alt="משטח אמבטיה משיש כהה מול מראה עגולה מוארת" loading="lazy" /></div>
                <span className="t-card">חדרי רחצה</span>
                <span className="t-small muted">משטחים וכיורים מאבן</span>
              </a>
              <a className="menu-card span-4" href="#decor">
                <div className="panel"><img className="frame__img" src="/images/web/menu-decor.webp" alt="שולחן אוכל משיש לבן עם עורקים אפורים" loading="lazy" /></div>
                <span className="t-card">ריהוט מאבן</span>
                <span className="t-small muted">שולחנות, קונסולות ומדפים</span>
              </a>
            </div>
          </div>
        </div>
        <div className="nav__item"><a className="nav__link" href="#process">תהליך</a></div>
        <div className="nav__item"><a className="nav__link" href="#reviews">ביקורות</a></div>
      </nav>
      <div className="nav__actions">
        <Social className="social--desk" />
        <a className="btn btn--primary" href="#booking">{MAIN_ACTION}</a>
      </div>
      <Social className="social--phone" />
    </div>
  </header>
);

export { Logo };
