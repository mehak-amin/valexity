import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeoForPath, SITE_NAME } from "../utils/seo";

function upsertMeta(attrName, attrValue, content) {
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertRouteJsonLd(structuredData) {
  const existing = document.head.querySelector('script[data-seo-route="true"]');
  if (!structuredData) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const script = existing || document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-seo-route", "true");
  script.textContent = JSON.stringify(structuredData);
  if (!existing) {
    document.head.appendChild(script);
  }
}

/**
 * Synchronizes document title, meta description, canonical URL, Open Graph,
 * Twitter Card tags, and route-level JSON-LD when navigating across routes.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);

    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", seo.robots);
    upsertLink("canonical", seo.canonicalUrl);

    upsertMeta("property", "og:type", seo.ogType);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", seo.canonicalUrl);
    upsertMeta("property", "og:image", seo.image);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", seo.image);

    upsertRouteJsonLd(seo.structuredData);
  }, [pathname]);

  return null;
}
