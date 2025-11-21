/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'gohealth.solutions' },
    ],
  },
}
module.exports = nextConfig