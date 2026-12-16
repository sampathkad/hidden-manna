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
    <iframe
      src="https://www.youtube.com/embed/d9a_dHj8Njk"
      title="On This Mountain - Hidden Manna Music"
      className={styles.video}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>

  <figcaption className={styles.caption}>
    <span>On This Mountain</span>
    <span>Hidden Manna Music</span>
  </figcaption>

 <div className={styles.actions}>
        <a
          href="https://shop.hiddenmannamusic.com/product/on-this-mountain/"
          style={{
            display: "inline-block",
            padding: "14px 32px",
            background: "linear-gradient(135deg, #ffd426 0%, #ff8c00 100%)",
            color: "#1c1000",
            fontWeight: 700,
            fontSize: "16px",
            textDecoration: "none",
            borderRadius: "6px",
            boxShadow: "0 4px 14px rgba(255, 140, 0, 0.35)"
          }}
        >
          Buy Now
        </a>
      </div>
</figure>


      </Container>
    </section>
  );
}
