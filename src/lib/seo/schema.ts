import { siteConfig } from "../../data/site";
import type { FAQItem } from "../../data/faq";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ServiceSchemaInput {
  name: string;
  serviceType: string;
  description: string;
  deliverables?: readonly string[];
}

export type WebPageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage";

export interface PageSchemaOptions {
  siteUrl: string;
  canonicalUrl: string;
  title: string;
  description: string;
  imageUrl: string;
  pageType?: WebPageType;
  breadcrumbs?: readonly BreadcrumbItem[];
  service?: ServiceSchemaInput;
  faqs?: readonly FAQItem[];
  includeWebSite?: boolean;
}

export function buildOrganizationNode(siteUrl: string, imageUrl: string) {
  const orgId = `${siteUrl}/#organization`;
  const logoUrl = new URL(siteConfig.logoPath, siteUrl).href;

  return {
    "@type": "Organization",
    "@id": orgId,
    identifier: siteUrl,
    name: siteConfig.name,
    url: siteUrl,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 512,
      height: 512,
      caption: `${siteConfig.name} logo`,
    },
    image: imageUrl,
    email: siteConfig.email,
    telephone: siteConfig.telephone,
    foundingDate: siteConfig.foundingDate,
    areaServed: siteConfig.areaServed,
    knowsAbout: [...siteConfig.knowsAbout],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.telephone,
        email: siteConfig.email,
        url: `${siteUrl}/contact`,
        contactType: "customer support",
        availableLanguage: ["English"],
        areaServed: siteConfig.areaServed,
      },
    ],
    sameAs: [...siteConfig.sameAs],
  };
}

export function buildWebSiteNode(siteUrl: string) {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbNode(
  siteUrl: string,
  canonicalUrl: string,
  breadcrumbs: readonly BreadcrumbItem[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item:
        crumb.path === "/"
          ? `${siteUrl}/`
          : new URL(crumb.path.replace(/\/+$/, ""), siteUrl).href,
    })),
  };
}

export function buildServiceNode(
  siteUrl: string,
  canonicalUrl: string,
  service: ServiceSchemaInput
) {
  return {
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: canonicalUrl,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: siteConfig.areaServed,
    ...(service.deliverables && service.deliverables.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${service.name} Deliverables`,
            itemListElement: service.deliverables.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item,
              },
            })),
          },
        }
      : {}),
  };
}

export function buildFaqNode(canonicalUrl: string, faqs: readonly FAQItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    url: canonicalUrl,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildPageSchemaGraph(options: PageSchemaOptions) {
  const {
    siteUrl,
    canonicalUrl,
    title,
    description,
    imageUrl,
    pageType = "WebPage",
    breadcrumbs,
    service,
    faqs,
    includeWebSite = false,
  } = options;

  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(siteUrl, imageUrl),
  ];

  if (includeWebSite) {
    graph.push(buildWebSiteNode(siteUrl));
  }

  const webPage: Record<string, unknown> = {
    "@type": pageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    webPage.breadcrumb = { "@id": `${canonicalUrl}#breadcrumb` };
    graph.push(buildBreadcrumbNode(siteUrl, canonicalUrl, breadcrumbs));
  }

  if (service) {
    webPage.mainEntity = { "@id": `${canonicalUrl}#service` };
    graph.push(buildServiceNode(siteUrl, canonicalUrl, service));
  }

  graph.push(webPage);

  if (faqs && faqs.length > 0) {
    graph.push(buildFaqNode(canonicalUrl, faqs));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
