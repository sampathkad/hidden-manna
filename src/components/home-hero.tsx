import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { Container } from "./container";
import styles from "./home-hero.module.css";

type HomeHeroProps = {
  artwork: { src: ImageProps["src"]; alt: string };
};

export function HomeHero({ artwork }: HomeHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.brand}>Hidden Manna Music</p>
          <p className={styles.statement}>Scripture to Sound</p>
          <h1 id="hero-title" className={styles.title}>On This<br />Mountain</h1>
          <p className={styles.positioning}>The Soundtrack to Covenant Fulfillment</p>
          <div className={styles.actions}>
            <a href="#release-updates" className={styles.updates}>
              Get Release Updates
            </a>
            <Link className={styles.explore} href="/music">Explore the Music <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <figure className={styles.artwork}>
          <div className={styles.artworkFrame}>
            <Image src={artwork.src} alt={artwork.alt} fill sizes="(min-width: 80rem) 32rem, (min-width: 64rem) 40vw, (min-width: 40rem) 32rem, 90vw" preload className={styles.image} />
          </div>
          <figcaption className={styles.caption}><span>On This Mountain</span><span>Hidden Manna Music</span></figcaption>
        </figure>
      </Container>
    </section>
  );
}
