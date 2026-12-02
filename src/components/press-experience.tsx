import Image from "next/image";
import Link from "next/link";
import { Container } from "./container";
import { MusicTrackList } from "./music/album-presentation";
import { getAlbum, getMusicUrl } from "@/lib/music";
import portrait from "../../public/images/william-bell.jpg";
import styles from "./press-experience.module.css";

export function PressExperience() {
  const album = getAlbum("on-this-mountain")!;
  const facts = [
    { label: "Project", value: album.title },
    { label: "Subtitle", value: album.subtitle },
    ...(album.release ? [{ label: "Release date", value: album.release.displayDate }] : []),
    { label: "Tracks", value: String(album.tracks.length) },
  ];
  // Only approved visuals are listed. Future verified assets can extend this collection.
  const assets = [
    { label: "Artist portrait", name: "William Bell", image: { src: portrait, alt: "William Bell seated on a wooden stool, wearing a dark suit with his hands open." }, className: styles.portrait },
    { label: "Album artwork", name: album.title, image: album.artwork, className: styles.artwork },
  ];
  return <div className={styles.page}><Container>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Press / EPK</p>
      <h1>Hidden Manna Music</h1>
      <p className={styles.statement}>Scripture to Sound</p>
      <p className={styles.intro}>Hidden Manna Music brings biblical teaching and musical expression together through Scripture to Sound—music shaped by the text, message, and redemptive story of Scripture.</p>
      <div className={styles.identity}><p>William Bell</p><p>{album.title} <span>— {album.subtitle}</span></p>{album.release && <p><time dateTime={album.release.date}>{album.release.displayDate}</time></p>}</div>
    </header>
    <section className={styles.section} aria-labelledby="artist-title">
      <div><p className={styles.eyebrow}>Artist Overview</p><h2 id="artist-title">William Bell</h2></div>
      <div className={styles.copy}>
        <p>William Bell is a Bible teacher, author, and the creative voice behind Hidden Manna Music. His work is rooted in decades of biblical study with a particular focus on prophecy, covenant, fulfillment, and the redemptive story of Scripture.</p>
        <p>Hidden Manna Music extends that work into another medium—bringing biblical themes from the written and spoken word into music designed to communicate, inspire, and invite deeper engagement with Scripture.</p>
        <p>Through Scripture to Sound, the goal remains the same: let the biblical text establish the message, and allow the music to carry that message in a form that can be heard, remembered, and shared.</p>
      </div>
    </section>
    <section className={styles.section} aria-labelledby="project-title">
      <div><p className={styles.eyebrow}>Featured Project</p><h2 id="project-title">{album.title}</h2><p className={styles.subtitle}>{album.subtitle}</p></div>
      <div className={styles.copy}><p>On This Mountain gives musical expression to a biblical story of promise, prophecy, judgment, Kingdom, transformation, worship, and fulfillment.</p><p>Across ten songs, the project moves from the prophetic hope of death being swallowed up in victory through the coming of Christ, the Kingdom, the house not made with hands, covenantal transformation, and the glory of God&apos;s completed work.</p><Link className={styles.link} href={`/music/${album.slug}`}>Explore the Album <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className={styles.details} aria-labelledby="facts-title">
      <div><h2 id="facts-title">Project Facts</h2><dl className={styles.facts}>{facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
      <div><h2 id="tracks-title">Track List</h2><MusicTrackList album={album} /><Link className={styles.link} href={getMusicUrl(album.tracks[0])}>Listen to the 90-second title-track preview <span aria-hidden="true">→</span></Link></div>
    </section>
    <section className={styles.framework} aria-labelledby="framework-title">
      <p className={styles.eyebrow}>The Creative Framework</p><h2 id="framework-title">Scripture to Sound</h2>
      <ol className={styles.progression}>{album.editorial?.philosophy.progression.map((step, index) => <li key={step}><span aria-hidden="true">0{index + 1}</span>{step}</li>)}</ol>
      <p className={styles.copy}>Scripture to Sound is the creative framework behind Hidden Manna Music. The biblical text is not decoration around the music; it is the foundation from which the message and musical expression develop.</p>
      <Link className={styles.link} href="/lyrics-scripture">Explore Lyrics &amp; Scripture <span aria-hidden="true">→</span></Link>
    </section>
    <section className={styles.assets} aria-labelledby="assets-title">
      <p className={styles.eyebrow}>Press Assets</p><h2 id="assets-title">Artist &amp; Project Imagery</h2>
      <div className={styles.assetGrid}>{assets.map((asset) => <figure key={asset.label}><div className={styles.imageStage}><Image {...asset.image} alt={asset.image.alt} sizes="(min-width: 64rem) 440px, (min-width: 40rem) 40vw, 85vw" className={asset.className} /></div><figcaption><span>{asset.label}</span>{asset.name}</figcaption></figure>)}</div>
    </section>
    <section className={styles.section} aria-labelledby="inquiries-title"><div><p className={styles.eyebrow}>Get in Touch</p><h2 id="inquiries-title">Press &amp; Media Inquiries</h2></div><div className={styles.copy}><p>For interviews, media inquiries, speaking opportunities, or information about Hidden Manna Music, use the contact page.</p><Link className={styles.link} href="/contact">Contact Hidden Manna Music <span aria-hidden="true">→</span></Link></div></section>
  </Container></div>;
}
