/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Disable strict mode in production to prevent double-rendering issues
  reactStrictMode: true,
};

export default nextConfig;
