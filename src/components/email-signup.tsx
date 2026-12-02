import { Container } from "./container";
import styles from "./email-signup.module.css";

// Public parameters supplied for the dedicated Hidden Manna Music AWeber form.
const aweberFields = {
  meta_web_form_id: "225164555",
  meta_split_id: "",
  listname: "awlist6977877",
  redirect: "https://www.aweber.com/thankyou-coi.htm?m=text",
  meta_redirect_onlist: "https://www.aweber.com/thankyou-coi.htm?m=text",
  meta_adtracking: "Hidden_Manna_Music_Website_Signup",
  meta_message: "1",
  meta_required: "email",
  meta_tooltip: "",
} as const;

export function EmailSignup() {
  return (
    <section id="release-updates" tabIndex={-1} className={styles.section} aria-labelledby="release-updates-title">
      <Container className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>Stay Connected</p>
          <h2 id="release-updates-title">Follow the Music.<br />Explore the Message.</h2>
          <p className={styles.description}>Get release updates, new music announcements, and occasional insights into the Scripture behind the songs from Hidden Manna Music.</p>
        </div>
        <form action="https://www.aweber.com/scripts/addlead.pl" method="post" acceptCharset="UTF-8" className={styles.form}>
          {Object.entries(aweberFields).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
          <label htmlFor="release-email" className={styles.label}>Email address</label>
          <div className={styles.controls}>
            <input id="release-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={styles.email} />
            <button type="submit" className={styles.submit}>Get Release Updates</button>
          </div>
        </form>
      </Container>
    </section>
  );
}
