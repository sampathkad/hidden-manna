
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { getAlbum } from "@/lib/music";
import portrait from "../../../public/images/william-bell.jpg";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "About — Hidden Manna Music" },
  description:
    "Learn about William Bell, Hidden Manna Music, and the Scripture to Sound vision behind music shaped by biblical text, message, and fulfillment.",
};

export default function AboutPage() {
  const album = getAlbum("on-this-mountain");

  return (
    <div className={styles.page}>
      <Container>

        <header className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              About Hidden Manna Music
            </p>

            <h1>Where Scripture Becomes Sound</h1>

            <p className={styles.lead}>
              Hidden Manna Music brings biblical teaching and
              musical expression together through Scripture to Sound—
              music shaped by the text, message, and redemptive
              story of Scripture.
            </p>
          </div>

          {album && (
            <figure className={styles.heroArtwork}>
              <div className={styles.artworkFrame}>
                <Image
                  {...album.artwork}
                  alt={album.artwork.alt}
                  sizes="(min-width: 80rem) 32rem, (min-width: 64rem) 40vw, 90vw"
                  className={styles.image}
                />
              </div>

              <figcaption className={styles.caption}>
                <span>On This Mountain</span>
                <span>Hidden Manna Music</span>
              </figcaption>
            </figure>
          )}
        </header>

        <section className={styles.story} aria-labelledby="story-title">
          <div>
            <p className={styles.eyebrow}>The Story</p>
            <h2 id="story-title">From the Written Word to Music</h2>
          </div>

          <div className={styles.copy}>
            <p className={styles.opening}>
              Hidden Manna Music grew from a simple idea: biblical truth
              communicated through teaching can also be carried through music.
            </p>

            <p>
              For William Bell, the music is an extension of a larger work
              centered on Scripture—particularly its themes of prophecy,
              covenant, fulfillment, redemption, and the completed work of God.
            </p>

            <p>
              Rather than beginning with a musical concept and adding biblical
              language afterward, the process begins with the text. Scripture
              establishes the foundation. Its message shapes the theme.
              Music becomes another way to carry that message forward.
            </p>
          </div>
        </section>

      </Container>

      <section className={styles.mission} aria-labelledby="mission-title">
        <Container>
          <p className={styles.eyebrow}>Hidden Manna Music</p>
          <h2 id="mission-title">Scripture to Sound</h2>

          <ol className={styles.progression}>
            <li><span aria-hidden="true">01</span>Scripture becomes message.</li>
            <li><span aria-hidden="true">02</span>Message becomes music.</li>
            <li><span aria-hidden="true">03</span>Music carries the message forward.</li>
          </ol>

          <p className={styles.missionCopy}>
            Scripture to Sound is the creative framework behind Hidden Manna
            Music. The biblical text is not decoration around the music;
            it is the foundation from which the message and musical
            expression develop.
          </p>
        </Container>
      </section>

      <Container>

        <section className={styles.voice} aria-labelledby="voice-title">
          <div className={styles.biography}>
            <p className={styles.eyebrow}>The Creative Voice</p>
            <h2 id="voice-title">William Bell</h2>

            <div className={styles.copy}>
              <p>
                William Bell is a Bible teacher, author, and the creative
                voice behind Hidden Manna Music. His work is rooted in
                decades of biblical study with a particular focus on
                prophecy, covenant, fulfillment, and the redemptive
                story of Scripture.
              </p>

              <p>
                Hidden Manna Music extends that work into another medium—
                bringing biblical themes from the written and spoken word
                into music designed to communicate, inspire, and invite
                deeper engagement with Scripture.
              </p>

              <p>
                Through Scripture to Sound, the goal remains the same:
                let the biblical text establish the message, and allow
                the music to carry that message in a form that can be
                heard, remembered, and shared.
              </p>
            </div>
          </div>

          <Image
            src={portrait}
            alt="William Bell seated on a wooden stool, wearing a dark suit with his hands open."
            sizes="(min-width: 64rem) 440px, (min-width: 40rem) 380px, 90vw"
            className={styles.portrait}
          />
        </section>

        {album && (
          <section className={styles.album} aria-labelledby="project-title">
            <Image
              {...album.artwork}
              alt={album.artwork.alt}
              sizes="(min-width: 64rem) 360px, (min-width: 40rem) 300px, 90vw"
              className={styles.artwork}
            />

            <div>
              <p className={styles.eyebrow}>The First Project</p>
              <h2 id="project-title">{album.title}</h2>
              <p className={styles.subtitle}>{album.subtitle}</p>

              <div className={styles.copy}>
                <p>
                  On This Mountain gives musical expression to a biblical
                  story of promise, prophecy, judgment, Kingdom,
                  transformation, worship, and fulfillment.
                </p>

                <p>
                  Across ten songs, the project moves from the prophetic
                  hope of death being swallowed up in victory through the
                  coming of Christ, the Kingdom, the house not made with
                  hands, covenantal transformation, and the glory of
                  God&apos;s completed work.
                </p>
              </div>

              <Link className={styles.link} href={`/music/${album.slug}`}>
                Explore the Album <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        )}

        <section className={styles.deeper} aria-labelledby="deeper-title">
          <h2 id="deeper-title">Go Behind the Music</h2>

          <div>
            <p>
              Explore the biblical texts and messages that shape selected
              songs through the Lyrics &amp; Scripture experience.
            </p>

            <Link className={styles.link} href="/lyrics-scripture">
              Explore Lyrics &amp; Scripture <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="closing-title">
          <p className={styles.eyebrow}>Hidden Manna Music</p>
          <h2 id="closing-title">Scripture to Sound</h2>
          <p>
            The text establishes the message. The music carries it forward.
          </p>
        </section>

      </Container>
    </div>
  );
}
