import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aarogya Medical Store",
    short_name: "Aarogya",
    description: "Public pharmacy information and medicine availability",
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf8",
    theme_color: "#087f5b",
  };
}
