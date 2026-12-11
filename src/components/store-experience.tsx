import Image from "next/image";
import Link from "next/link";
import { Container } from "./container";
import { getAlbum } from "@/lib/music";
import { availabilityLabels, formatPrice, getActiveCheckouts, getAlbumOffers, type CommerceOffer } from "@/lib/commerce";
import styles from "./store-experience.module.css";

function PurchaseArea({ offer }: { offer: CommerceOffer }) {
  const destinations = getActiveCheckouts(offer);
  if (destinations.length) return <div className={styles.actions}>{destinations.map(({ provider, url }) =>
    <a key={provider} className={styles.link} href={url}>{provider === "stripe" ? "Pay by Credit or Debit Card" : "Pay with PayPal"} <span aria-hidden="true">→</span></a>)}</div>;
  if (offer.availability === "sold-out" || offer.availability === "unavailable") {
    return <p className={styles.purchaseNote}>{availabilityLabels[offer.availability]}</p>;
  }
  if (offer.format === "physical-cd") {
    return (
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
    );
  }
  return <p className={styles.purchaseNote}>Direct digital purchase coming soon.</p>;
}

export function StoreExperience() {
  const album = getAlbum("on-this-mountain")!;
  const { physical, digital, tracks } = getAlbumOffers(album);
  // Append only approved product photographs here when supplied; no fake gallery slots.
  const productImages = [album.artwork];
  const shippingPrice = formatPrice({ priceCents: physical.shipping.regularPriceCents, currency: physical.currency });

  return <div className={styles.page}><Container>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Hidden Manna Music Store</p>
      <h1>{album.title}</h1>
      <p className={styles.subtitle}>{album.subtitle}</p>
      <p className={styles.lead}>Experience the music of Scripture to Sound through the physical CD, complete digital album, and individual tracks.</p>
    </header>

    <section className={styles.physical} aria-labelledby="cd-title">
      <div className={styles.gallery}>{productImages.map((asset) => <figure key={asset.src}>
        <Image {...asset} alt={asset.alt} sizes="(min-width: 64rem) 520px, (min-width: 40rem) 440px, 88vw" className={styles.artwork} />
        <figcaption>{album.title} · Album artwork</figcaption>
      </figure>)}</div>
      <div className={styles.offer}>
        <p className={styles.eyebrow}>{availabilityLabels[physical.availability]}</p>
        <h2 id="cd-title">Physical CD</h2>
        <p className={styles.productName}>{album.title}</p>
        <p className={styles.price}>{formatPrice(physical)} <span>{physical.currency}</span></p>
        <div className={styles.shipping}>
          <h3>{physical.shipping.promotion.active ? `Free continental-U.S. shipping for the first ${physical.shipping.promotion.firstQualifyingOrders} qualifying CD orders.` : "Continental-U.S. shipping"}</h3>
          <p>{physical.shipping.promotion.active ? `After the first ${physical.shipping.promotion.firstQualifyingOrders} qualifying orders, continental-U.S. shipping is ${shippingPrice} flat rate.` : `Continental-U.S. shipping is ${shippingPrice} flat rate.`}</p>
          <p>Physical shipping is limited to the continental United States. International shipping is not offered at this time.</p>
        </div>
        <PurchaseArea offer={physical} />
      </div>
    </section>

    <section className={styles.digital} aria-labelledby="digital-title">
      <div><p className={styles.eyebrow}>{availabilityLabels[digital.availability]}</p><h2 id="digital-title">Digital Album</h2><p className={styles.copy}>The complete {album.tracks.length}-track album, from the promise of victory to the praise of the Great I Am.</p></div>
      <div><p className={styles.price}>{formatPrice(digital)} <span>{digital.currency}</span></p><PurchaseArea offer={digital} /></div>
    </section>

    <section className={styles.tracksSection} aria-labelledby="tracks-title">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>The Songs</p><h2 id="tracks-title">Individual Tracks</h2></div><p className={styles.copy}>Direct individual-track purchasing is being prepared.<br />All prices are in USD.</p></div>
      <ol className={styles.tracks} aria-label={`${album.title} individual digital tracks`} role="list">
        {tracks.map((offer, index) => {
          const song = album.tracks[index];
          return <li key={offer.id}><span className={styles.trackNumber} aria-hidden="true">{String(song.trackNumber).padStart(2, "0")}</span><span className={styles.trackTitle}>{song.title}</span><span className={styles.trackPrice}>{formatPrice(offer)}</span></li>;
        })}
      </ol>
    </section>

    <section className={styles.explore} aria-labelledby="explore-title"><div><p className={styles.eyebrow}>Scripture to Sound</p><h2 id="explore-title">Go Behind the Music</h2></div><div><p className={styles.copy}>Explore the album story, the songs, and the approved 90-second title-track preview.</p><Link className={styles.link} href={`/music/${album.slug}`}>Explore the Album <span aria-hidden="true">→</span></Link></div></section>
  </Container></div>;
}
