/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei", "gsap", "@react-pdf/renderer"],
  turbopack: {},
  experimental: {}
};

export default nextConfig;
