import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // One main address: send amolexdigitaltech.com (no www) to the same path on www.
      // Only the bare domain matches, so requests to www are never redirected (no loop).
      {
        source: "/:path*",
        has: [{ type: "host", value: "amolexdigitaltech.com" }],
        destination: "https://www.amolexdigitaltech.com/:path*",
        permanent: true,
      },
      // Old page from the previous website.
      { source: "/terms-of-service", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
