import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl, SITE_URL } from "@/config/site";
import { canOrder, openLocations, type RestaurantLocation } from "@/config/locations";
import { pppBusiness } from "@/config/business";

const TITLE_EN = "About | Pizza Algérie Montréal";
const DESC_EN =
  "Pizza Algérie serves Montréal from two kitchens: 6280 Somerled in NDG and 5839 Jean-Talon E in Saint-Léonard. Open daily 11 am–11 pm. Call 450-999-4999.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE_EN },
      { name: "description", content: DESC_EN },
      { property: "og:title", content: TITLE_EN },
      { property: "og:description", content: DESC_EN },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/about") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/about") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": canonicalUrl("/about"),
              url: canonicalUrl("/about"),
              name: TITLE_EN,
              description: DESC_EN,
              about: { "@type": "Organization", name: "Pizza Algérie", url: SITE_URL },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "À propos",
                  item: canonicalUrl("/about"),
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">{children}</p>
  );
}

function AboutPage() {
  const { t } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="relative isolate overflow-hidden border-b border-border">
          <div className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-16 lg:py-20">
            <Reveal>
              <Eyebrow>{t("Pizza Algérie — about", "Pizza Algérie — à propos")}</Eyebrow>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-3 font-display text-[2.6rem] uppercase leading-[0.86] sm:text-7xl lg:text-8xl">
                {t("Pizza Algérie.", "Pizza Algérie.")}
                <br />
                <span className="text-flame">
                  {t("Two kitchens, Montréal.", "Deux cuisines, Montréal.")}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
                {t(
                  "Pizza Algérie cooks for Notre-Dame-de-Grâce and Saint-Léonard. Order for pickup or delivery, or call us.",
                  "Pizza Algérie cuisine pour Notre-Dame-de-Grâce et Saint-Léonard. Commandez pour ramassage ou livraison, ou appelez-nous.",
                )}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to="/order"
                  className="cta-motion inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-xs uppercase tracking-widest text-primary-foreground focus-ppp"
                >
                  {t("Order now", "Commander")}
                </Link>
                <a
                  href={`tel:${pppBusiness.phone.e164}`}
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-xs uppercase tracking-widest transition-colors hover:border-primary focus-ppp"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {pppBusiness.phone.display}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-14">
          <Eyebrow>{t("Our restaurants", "Nos restaurants")}</Eyebrow>
          <h2 className="mt-2 font-display text-3xl uppercase leading-none sm:text-5xl">
            {t("Find us", "Où nous trouver")}
          </h2>
          <div className="mt-6 grid gap-px border border-border bg-border">
            {openLocations.map((loc, i) => (
              <LocationRow key={loc.id} loc={loc} index={i} />
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {t("Open every day, 11 am to 11 pm.", "Ouvert tous les jours, de 11 h à 23 h.")}
          </p>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function LocationRow({ loc, index }: { loc: RestaurantLocation; index: number }) {
  const { t } = usePPP();
  return (
    <Reveal delay={index * 90} className="flex flex-col gap-4 bg-background p-5 sm:p-6">
      <div>
        <h3 className="font-display text-3xl uppercase leading-none sm:text-4xl">
          {loc.neighborhood}
        </h3>
        <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            {loc.address}
            {loc.postalCode ? `, ${loc.city} ${loc.postalCode}` : `, ${loc.city}`}
          </span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link
          to="/locations/$slug"
          params={{ slug: loc.slug }}
          className="cta-motion inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-xs uppercase tracking-widest transition-colors hover:border-primary focus-ppp"
        >
          {t("View location", "Voir l'emplacement")}
          <ArrowUpRight className="cta-arrow h-3.5 w-3.5" />
        </Link>
        {loc.google.directionsUrl && (
          <a
            href={loc.google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-xs uppercase tracking-widest transition-colors hover:border-primary focus-ppp"
          >
            <Navigation className="h-3.5 w-3.5" />
            {t("Directions", "Itinéraire")}
          </a>
        )}
        {canOrder(loc) && loc.menuScope === "verified" && (
          <Link
            to="/order"
            className="cta-motion inline-flex items-center gap-2 bg-primary px-4 py-2.5 font-display text-xs uppercase tracking-widest text-primary-foreground focus-ppp"
          >
            {t("Order", "Commander")}
          </Link>
        )}
      </div>
    </Reveal>
  );
}
