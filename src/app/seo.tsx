import type { Metadata } from "next";

export const base = "https://afdeef.org";
export const photo = base + "/images/table_ronde_stage.jpg";
export const film = "/documentaire/burn-out-maternel";
export const video = "/videos/AFDEEF_DOCUMENTAIRE_OFFICIEL_PAYSAGE_16X9.mp4";
const orgId = base + "/#organisation";
const siteId = base + "/#site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = base + path;
  const images = [{ url: photo, alt: "Table ronde de l’AFDEEF à Yaoundé" }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "AFDEEF", title, description, url, locale: "fr_CM", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function StructuredData({ path, title, description }: { path: string; title: string; description: string }) {
  const url = base + path;
  const graph = [
    {
      "@type": "Organization", "@id": orgId, url: base + "/",
      name: "Association des Femmes Dynamiques Engagées pour l’Épanouissement de la Famille",
      alternateName: "AFDEEF", logo: base + "/images/logo_icon.png",
      sameAs: ["https://www.facebook.com/p/Afdeef-61559663872248/"],
      address: { "@type": "PostalAddress", addressLocality: "Yaoundé", addressCountry: "CM" },
    },
    {
      "@type": "WebSite", "@id": siteId, url: base + "/", name: "AFDEEF",
      inLanguage: "fr-CM", publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage", "@id": url + "#page", url, name: title, description,
      inLanguage: "fr-CM", isPartOf: { "@id": siteId }, about: { "@id": orgId },
      mainEntity: path === film ? { "@id": url + "#video" } : { "@id": orgId },
    },
    ...(path === film ? [{
      "@type": "VideoObject", "@id": url + "#video", name: "Le silence des mères",
      description, thumbnailUrl: photo, uploadDate: "2026-11-06T16:16:30+01:00", duration: "PT1M19S",
      contentUrl: base + video, publisher: { "@id": orgId },
    }] : []),
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
