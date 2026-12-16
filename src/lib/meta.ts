import { useEffect } from "react";
import { SITE } from "./site";

interface Meta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd?: object;
}

function setTag(selector: string, attr: string, key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta") as HTMLMetaElement;
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(selector.startsWith("link") ? "href" : "content", value);
}

/** Per-page title, description, canonical, Open Graph and optional JSON-LD. */
export function usePageMeta({ title, description, path, noindex, jsonLd }: Meta) {
  useEffect(() => {
    const full = path === "/" ? title : `${title} | ${SITE.name}`;
    const url = SITE.url + path;
    document.title = full;
    setTag('meta[name="description"]', "name", "description", description);
    setTag('meta[name="robots"]', "name", "robots", noindex ? "noindex" : "index, follow");
    setTag('link[rel="canonical"]', "rel", "canonical", url);
    setTag('meta[property="og:title"]', "property", "og:title", full);
    setTag('meta[property="og:description"]', "property", "og:description", description);
    setTag('meta[property="og:url"]', "property", "og:url", url);
    setTag('meta[property="og:type"]', "property", "og:type", "website");
    setTag('meta[property="og:site_name"]', "property", "og:site_name", SITE.name);
    setTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");

    const id = "ld-json";
    document.getElementById(id)?.remove();
    if (jsonLd) {
      const s = document.createElement("script");
      s.id = id;
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(s);
    }
  }, [title, description, path, noindex, jsonLd]);
}
