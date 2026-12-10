import { SyntheticEvent, useRef } from "react";
import { contact, MAIN_ACTION } from "../content";
import { sendEmail } from "../utils/mail";

// The kit's form recipe (system.md, Forms): system.js checks the fields on submit and shows each error
// under its field; this handler only sends a valid form through EmailJS and says what happened.
export const Booking = () => {
  const status = useRef<HTMLParagraphElement>(null);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return; // system.js has marked the fields
    const say = (text: string) => {
      if (status.current) status.current.textContent = text;
    };
    const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
    const wait = setTimeout(() => say("שולחים"), 300);
    if (button) button.disabled = true;
    try {
      await sendEmail(form);
      clearTimeout(wait);
      say("הבקשה לפגישת ייעוץ התקבלה. נחזור אליכם בטלפון כדי לתאם.");
      form.reset();
    } catch {
      clearTimeout(wait);
      say(`הבקשה לא נשלחה. נסו שוב, או התקשרו אלינו: ${contact.phone}.`);
    } finally {
      if (button) button.disabled = false;
    }
  };

  return (
    <section className="section" id="booking" aria-labelledby="booking-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-6">
            <div className="section-head">
              <h2 id="booking-h">פגישת ייעוץ בחולון</h2>
              <p>השאירו שם וטלפון, ונחזור אליכם לתאם פגישה ולבחור יחד את האבן.</p>
            </div>
            <ul className="rows contact-rows">
              <li>
                <span className="rows__name">כתובת</span>
                <p>{contact.address}</p>
                <a className="link" href={contact.waze} target="_blank" rel="noopener noreferrer">נווטו ב-Waze</a>
              </li>
              <li>
                <span className="rows__name">טלפון</span>
                <p><a href={contact.tel} dir="ltr">{contact.phone}</a></p>
                <a className="link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">שלחו הודעה בוואטסאפ</a>
              </li>
              <li>
                <span className="rows__name">אימייל</span>
                <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
              </li>
            </ul>
          </div>
          <form
            className="form form-panel span-6 start-7"
            noValidate
            onSubmit={handleSubmit}
            data-fix="שדות לתיקון: {n}."
          >
            <div className="field">
              <label htmlFor="f-name">שם מלא</label>
              <input id="f-name" name="fullName" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>כתבו את השם שלכם.</p>
            </div>
            <div className="field">
              <label htmlFor="f-phone">טלפון נייד</label>
              <input
                id="f-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                dir="ltr"
                pattern="05[0-9]-?[0-9]{7}"
                required
                aria-describedby="f-phone-err"
              />
              <p className="field__error" id="f-phone-err" hidden>כתבו מספר נייד בן 10 ספרות, למשל 0501234567.</p>
            </div>
            <div className="field">
              <label htmlFor="f-message">מה תרצו לעשות (לא חובה)</label>
              <textarea id="f-message" name="message" rows={3} placeholder="למשל: משטח למטבח באורך 3 מטר, כיור משולב" />
            </div>
            <div className="btn-row"><button className="btn btn--primary" type="submit">{MAIN_ACTION}</button></div>
            <p className="form__status" role="status" data-form-status ref={status}></p>
            <p className="t-small muted">נחזור אליכם בטלפון כדי לקבוע יום ושעה.</p>
          </form>
        </div>
      </div>
    </section>
  );
};
