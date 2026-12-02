import type { Album } from "./music";

export type Availability = "available" | "coming-soon" | "sold-out" | "unavailable";
export type PaymentProvider = "stripe" | "paypal";
export type CheckoutDestination = {
  provider: PaymentProvider;
  url: string;
  // Set only after William supplies and approves the destination for this offer.
  verified: boolean;
};

type OfferBase = {
  id: string;
  albumSlug: string;
  priceCents: number;
  currency: "USD";
  availability: Availability;
  checkoutDestinations: readonly CheckoutDestination[];
};

export type PhysicalOffer = OfferBase & {
  format: "physical-cd";
  shipping: {
    region: "continental-us";
    regularPriceCents: number;
    promotion: { active: boolean; firstQualifyingOrders: number };
  };
  inventoryManagement: "manual";
  fulfilledBy: "William Bell / Hidden Manna Music";
};
export type DigitalOffer = OfferBase & { deliveryReady: boolean } & (
  { format: "digital-album" } | { format: "digital-track"; songSlug: string }
);
export type CommerceOffer = PhysicalOffer | DigitalOffer;

// Commercial availability is independent of release time and listening links.
export function getAlbumOffers(album: Album) {
  if (album.slug !== "on-this-mountain") throw new Error("No approved commerce data for this album");
  const common = { albumSlug: album.slug, currency: "USD" as const, checkoutDestinations: [] };
  const physical: PhysicalOffer = {
    ...common, id: `${album.slug}-cd`, format: "physical-cd", priceCents: 1499,
    availability: "available", inventoryManagement: "manual",
    fulfilledBy: "William Bell / Hidden Manna Music",
    shipping: { region: "continental-us", regularPriceCents: 499,
      // William updates this flag manually when the promotion ends; no order counter.
      promotion: { active: true, firstQualifyingOrders: 100 } },
  };
  const digital: DigitalOffer = {
    ...common, id: `${album.slug}-digital`, format: "digital-album", priceCents: 999,
    availability: "coming-soon", deliveryReady: false,
  };
  const tracks: DigitalOffer[] = album.tracks.map((song) => ({
    ...common, id: `${album.slug}-${song.slug}-digital`, format: "digital-track",
    songSlug: song.slug, priceCents: 129, availability: "coming-soon", deliveryReady: false,
  }));
  return { physical, digital, tracks };
}

export const availabilityLabels: Record<Availability, string> = {
  available: "Available Now", "coming-soon": "Coming Soon", "sold-out": "Sold Out", unavailable: "Temporarily Unavailable",
};

export function formatPrice(offer: Pick<OfferBase, "priceCents" | "currency">) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: offer.currency }).format(offer.priceCents / 100);
}

export function getActiveCheckouts(offer: CommerceOffer): readonly CheckoutDestination[] {
  if (offer.availability !== "available" || (offer.format !== "physical-cd" && !offer.deliveryReady)) return [];
  return offer.checkoutDestinations.filter((destination) => {
    if (!destination.verified) return false;
    try {
      const url = new URL(destination.url);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch { return false; }
  });
}
