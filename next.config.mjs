/** @type {import('next').NextConfig} */

// Allow next/image to serve from the configured R2 public host (custom domain
// or pub-*.r2.dev), plus legacy Cloudinary URLs already stored in the database.
let r2Host = null;
try {
  if (process.env.R2_PUBLIC_BASE_URL) {
    r2Host = new URL(process.env.R2_PUBLIC_BASE_URL).hostname;
  }
} catch {
  r2Host = null;
}

const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.r2.dev" },
      ...(r2Host ? [{ protocol: "https", hostname: r2Host }] : []),
    ],
  },
};

export default nextConfig;
