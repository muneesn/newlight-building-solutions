/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: "dist",
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/index.html"
        }
      ],
      afterFiles: [],
      fallback: []
    };
  }
};

export default nextConfig;
