import type { MetadataRoute } from "next";

const BASE = "https://montanismo.com/monta";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-04-27");

  return [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Categories
    { url: `${BASE}/categorias/crampones`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/categorias/piolets`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/categorias/chaquetas`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/categorias/arneses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/categorias/mochilas`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    // Reviews
    { url: `${BASE}/resenas`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/resenas/arneses-black-diamond-solution`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/resenas/crampones-black-diamond-sabretooth`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/resenas/chaquetas-patagonia-m10`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Blog
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/blog/mejores-crampones-2026`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/blog/guia-equipo-principiantes`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    // Info
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/contacto`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/politica-privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/disclaimer-afiliados`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];
}
