import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // The stylesheet is tiny: in the HTML it saves the only blocking request.
    inlineCss: true,
  },
  // Both pages now live on the home page. Temporary while the redesign is on
  // trial, so browsers don't remember it.
  async redirects() {
    return ["/about", "/projects"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
