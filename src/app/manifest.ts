import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rayyan Aljamal — Noda",
    short_name: "Rayyan Aljamal",
    description: "Freelance full-stack developer and Noda web development agency in Irbid, Jordan. Websites, e-commerce stores, web apps, games and AI tools in Arabic and English.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef0f3",
    theme_color: "#eef0f3",
    lang: "en",
    dir: "ltr",
    categories: ["business", "productivity"],
    icons: [{ src: "/og-image.png", sizes: "1200x630", type: "image/png", purpose: "any" }],
  };
}
