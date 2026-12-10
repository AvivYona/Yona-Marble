import { contact, MAIN_ACTION } from "../content";
import { Arrow } from "./Arrow";
import { Logo } from "./Nav";

export const Closing = () => (
  <footer className="footer closing" id="contact" aria-labelledby="close-h">
    <div className="wrap">
      <div className="closing__cta close--type">
        <div className="section-head">
          <h2 id="close-h">{MAIN_ACTION}</h2>
          <p>
            או התקשרו אלינו: <a href={contact.tel} dir="ltr">{contact.phone}</a>
          </p>
        </div>
        <a className="btn btn--primary btn--xl btn--wide" href="#booking">{MAIN_ACTION}<Arrow /></a>
      </div>
      <div className="closing__links">
        <div className="grid">
          <div className="span-4 stack-4">
            <Logo />
            <p className="footer__lede">משטחים, כיורים וריהוט מאבן למטבח, לאמבטיה ולבית. {contact.address}.</p>
          </div>
          <div className="span-2 footer__col">
            <h3>עבודות</h3>
            <ul>
              <li><a href="#kitchen">מטבחים</a></li>
              <li><a href="#bath">חדרי רחצה</a></li>
              <li><a href="#decor">ריהוט מאבן</a></li>
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>החברה</h3>
            <ul>
              <li><a href="#services">שירותים</a></li>
              <li><a href="#process">תהליך העבודה</a></li>
              <li><a href="#reviews">ביקורות</a></li>
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>קשר</h3>
            <ul>
              <li><a href={contact.waze} target="_blank" rel="noopener noreferrer">ניווט ב-Waze</a></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">וואטסאפ</a></li>
              <li><a href={`mailto:${contact.email}`}>אימייל</a></li>
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>עקבו אחרינו</h3>
            <ul>
              <li><a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>&copy; 2026 שיש יונה</span>
        </div>
      </div>
    </div>
  </footer>
);
