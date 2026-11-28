/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/calc',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig