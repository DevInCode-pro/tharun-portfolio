import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: PROFILE.name,
    short_name: PROFILE.firstName,
    description: PROFILE.heroSubtitle,
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#5B8CFF",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
