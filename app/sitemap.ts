import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ali-shehada.vercel.app";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/categories`, lastModified: new Date() },
    { url: `${base}/cart`, lastModified: new Date() },
    { url: `${base}/orders`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
  ];
}
