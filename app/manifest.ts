import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ALISA PR · PR & Digital Marketing, Dubai",
    short_name: "ALISA PR",
    description: "Founder-led PR and digital marketing consultancy in Dubai.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf5",
    theme_color: "#ec5b13",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Book a call", url: "/book" },
      { name: "WhatsApp Alisa", url: "https://wa.me/971507858298" },
    ],
  };
}
