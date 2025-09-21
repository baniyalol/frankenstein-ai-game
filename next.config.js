/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
  },
  // Ensure the app works properly when deployed to a subdirectory
  basePath: '',
  // Enable static exports for easier deployment
  output: 'standalone',
}


