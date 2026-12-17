import { createFileRoute } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { LocationSheet } from "@/components/layout/location-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { Hero } from "@/components/home/hero";
import { MostOrdered } from "@/components/home/most-ordered";
import { OffersGrid } from "@/components/home/offers-grid";
import { CategoryExplorer } from "@/components/home/category-explorer";
import { CartPanel } from "@/components/order/cart-panel";
import { Rewards } from "@/components/home/rewards";
import { DealBanner } from "@/components/marketing/deal-banner";
import { StickyOrderCTA } from "@/components/layout/sticky-order-cta";
import { AccountModule } from "@/components/home/account-module";
import { GiftCardBlock } from "@/components/home/gift-card-block";
import { OrderYourWay } from "@/components/home/order-your-way";
import { NeedHelp } from "@/components/home/need-help";
import { LocationsSection } from "@/components/home/locations-section";
import { LocationStrip } from "@/components/home/location-strip";
import { PromoTicker } from "@/components/marketing/promo-ticker";
import { OrderSheet } from "@/components/layout/order-sheet";
import { businessJsonLd } from "@/config/business";
import { canonicalUrl } from "@/config/site";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import { brandJsonLd } from "@/lib/brand/schema";
import { itemForClover } from "@/lib/brand/facts";
import { brandSeo } from "@/lib/brand/facts";
import type { Brand } from "@/config/brands";

/** Head of the home page: Pizza Algérie's title, description, schema.org and canonical address. */
function homeHead(brand: Brand) {
  const { title, description } = brandSeo(brand);
  const image = itemForClover(brand.heroItems[0] ?? "")?.image;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl("/") },
      ...(image ? [{ property: "og:image", content: `${currentOrigin()}${image}` }] : []),
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(brandJsonLd(brand)) },
      { type: "application/ld+json", children: JSON.stringify(businessJsonLd()) },
    ],
  };
}

export const Route = createFileRoute("/")({
  head: () => homeHead(currentBrand()),
  component: PPPIndex,
});

function PPPIndex() {
  return (
    <div id="top" className="min-h-screen bg-background pb-16 lg:pb-0">
      <PromoTicker />
      <PPPHeader />
      <main>
        <Hero />
        <MostOrdered />
        <OffersGrid />
        <DealBanner />
        <CategoryExplorer />
        <OrderYourWay />
        <Rewards />
        <AccountModule />
        <GiftCardBlock />
        <LocationsSection />
        <LocationStrip />
        <NeedHelp />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <StickyOrderCTA />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}
