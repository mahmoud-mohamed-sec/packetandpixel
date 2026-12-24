import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Packet And Pixel",
    short_name: "PacketAndPixel",
    description: "Practical cybersecurity courses in Arabic and English.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [{ src: "/brand/logo.webp", sizes: "512x512", type: "image/webp", purpose: "any" }],
  };
}
