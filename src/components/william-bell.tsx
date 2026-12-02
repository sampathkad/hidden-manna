import Image from "next/image";
import Link from "next/link";
import portrait from "../../public/images/william-bell.jpg";
import { Container } from "./container";
import styles from "./william-bell.module.css";

export function WilliamBell() {
  return (
    <section className={styles.section} aria-labelledby="william-bell-title">
      <Container className={styles.editorial}>
        <div className={styles.portrait}>
          <Image src={portrait} alt="William Bell seated on a wooden stool, wearing a dark suit with his hands open."
            sizes="(min-width: 48rem) 380px, (min-width: 28rem) 340px, 90vw" className={styles.image} />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Behind the Music</p>
          <h2 id="william-bell-title">William Bell</h2>
          <div className={styles.body}>
            <p>William Bell is a Bible teacher, author, and the creative voice behind Hidden Manna Music. His work is rooted in decades of biblical study with a particular focus on prophecy, covenant, fulfillment, and the redemptive story of Scripture.</p>
            <p>Hidden Manna Music extends that work into another medium—bringing biblical themes from the written and spoken word into music designed to communicate, inspire, and invite deeper engagement with Scripture.</p>
            <p>Through Scripture to Sound, the goal remains the same: let the biblical text establish the message, and allow the music to carry that message in a form that can be heard, remembered, and shared.</p>
          </div>
          <Link href="/about" className={styles.link}>Meet William <span aria-hidden="true">→</span></Link>
        </div>
      </Container>
    </section>
  );
}
