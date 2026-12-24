import { contact, MAIN_ACTION } from "../content";

// The ways to reach the shop, always in the bar. Phone and tablet: call and Waze at the bar's start,
// Facebook and Instagram at its end. Desktop: the number and the two networks beside the main button.
const Icon = ({ name }: { name: string }) => <span className={`social__icon social__icon--${name}`} aria-hidden="true" />;

const Networks = () => (
  <>
    <a className="social__link" href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="שיש יונה בפייסבוק"><Icon name="fb" /></a>
    <a className="social__link" href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="שיש יונה באינסטגרם"><Icon name="ig" /></a>
  </>
);

const DeskContact = () => (
  <div className="social social--desk">
    <a className="nav__phone" href={contact.tel}><Icon name="phone" /><span dir="ltr">{contact.phone}</span></a>
    <Networks />
  </div>
);

const PhoneReach = () => (
  <div className="social social--phone social--start">
    <a className="social__link" href={contact.tel} aria-label={`התקשרו אלינו: ${contact.phone}`}><Icon name="phone" /></a>
    <a className="social__link" href={contact.waze} target="_blank" rel="noopener noreferrer" aria-label="נווטו אלינו ב-Waze"><Icon name="waze" /></a>
  </div>
);

const PhoneNetworks = () => (
  <div className="social social--phone social--end"><Networks /></div>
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
        <DeskContact />
        <a className="btn btn--primary" href="#booking">{MAIN_ACTION}</a>
      </div>
      <PhoneReach />
      <PhoneNetworks />
    </div>
  </header>
);

export { Logo };
