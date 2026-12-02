import Link from "next/link";
import { Container } from "./container";
import { getAlbum } from "@/lib/music";
import styles from "./contact-experience.module.css";

// Verified public address supplied and approved by William for website use.
const contactEmail = "contact@hiddenmannamusic.com";
const contactHref = `mailto:${contactEmail}`;

const inquiries = [
  { title: "Music & General Inquiries", description: "Questions about Hidden Manna Music and On This Mountain." },
  { title: "Press & Media", description: "Interviews, media inquiries, and information related to the Press / EPK." },
  { title: "Speaking", description: "Inquiries regarding William Bell and speaking opportunities." },
];

export function ContactExperience() {
  const album = getAlbum("on-this-mountain")!;

  return <div className={styles.page}>
    <Container>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Contact</p>
        <h1>Connect With Hidden Manna Music</h1>
        <p className={styles.lead}>For questions about Hidden Manna Music, {album.title}, media inquiries, interviews, or speaking opportunities, get in touch.</p>
      </header>

      <section className={styles.conversation} aria-labelledby="conversation-title">
        <div>
          <p className={styles.eyebrow}>Get in Touch</p>
          <h2 id="conversation-title">Start a Conversation</h2>
          <p className={styles.copy}>Whether you&apos;re reaching out about the music, the message behind the songs, media, interviews, or speaking opportunities, Hidden Manna Music welcomes your inquiry.</p>
        </div>
        <div className={styles.emailPanel}>
          <p className={styles.emailLabel}>Email Hidden Manna Music</p>
          <a className={styles.email} href={contactHref}>{contactEmail}</a>
          <a className={styles.emailAction} href={contactHref}>Email Hidden Manna Music <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className={styles.inquiries} aria-labelledby="inquiries-title">
        <h2 id="inquiries-title">How Can We Help?</h2>
        <p className={styles.copy}>Use the email address above for any of these inquiries.</p>
        <dl className={styles.pathways}>
          {inquiries.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
        </dl>
      </section>

      <div className={styles.resources}>
        <section aria-labelledby="press-resources-title">
          <p className={styles.eyebrow}>For Press &amp; Media</p>
          <h2 id="press-resources-title">Press &amp; Media Resources</h2>
          <p className={styles.copy}>Looking for artist information, project details, album artwork, or the Scripture to Sound story? Visit the Hidden Manna Music Press / EPK.</p>
          <Link className={styles.link} href="/press">View Press / EPK <span aria-hidden="true">→</span></Link>
        </section>
        <section aria-labelledby="explore-music-title">
          <p className={styles.eyebrow}>Scripture to Sound</p>
          <h2 id="explore-music-title">Explore the Music</h2>
          <p className={styles.copy}>Discover {album.title} — {album.subtitle} and explore the Scripture, message, and music behind the project.</p>
          <Link className={styles.link} href={`/music/${album.slug}`}>Explore the Album <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </Container>
  </div>;
}
