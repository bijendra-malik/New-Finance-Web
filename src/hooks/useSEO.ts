import { useEffect } from "react";
const SITE_URL = "https://indexiafinance.com";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

const useSEO = ({ title, description, path, image }: SeoOptions) => {
  useEffect(() => {
    const cleanedTitle = title.toLowerCase().includes("indexia finance") ? title : `${title} | Indexia Finance`;
    const canonical = SITE_URL + path;

    document.title = cleanedTitle;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!existing) {
        const el = document.createElement("meta");
        el.setAttribute(attr, key);
        el.setAttribute("content", content);
        document.head.appendChild(el);
      } else {
        existing.setAttribute("content", content);
      }
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", cleanedTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonical);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", cleanedTitle);
    setMeta("name", "twitter:description", description);

    if (image && !image.startsWith("http")) {
      setMeta("property", "og:image", SITE_URL + image!);
      setMeta("name", "twitter:image", SITE_URL + image!);
    }

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!existingCanonical) {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      el.setAttribute("href", canonical);
      document.head.appendChild(el);
    } else {
      existingCanonical.setAttribute("href", canonical);
    }

    return () => {
      document.title = document.title;
    };
  }, []);
};

export default useSEO;
