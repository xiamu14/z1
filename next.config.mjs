/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "picx.zhimg.com" },
      { hostname: "pic.dmjnb.com" },
      { hostname: "pica.zhimg.com" },
      { hostname: "pbs.twimg.com" },
      { hostname: "images.pexels.com" },
      { hostname: "pub-f588820721c2423d8874ab668e6f5a74.r2.dev" },
      { hostname: "liblibai-online.liblib.cloud" },
      { hostname: "s2.eslite.com" },
    ],
    disableStaticImages: false,
  },
};

export default nextConfig;
