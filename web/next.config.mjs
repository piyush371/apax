/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    const backend = process.env.BACKEND_URL || "http://127.0.0.1:4000";
    return [
      { source: "/user/:path*", destination: `${backend}/user/:path*` },
      { source: "/activity/:path*", destination: `${backend}/activity/:path*` },
      { source: "/balance/:path*", destination: `${backend}/balance/:path*` },
    ];
  },
};

export default nextConfig;
