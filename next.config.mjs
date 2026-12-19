/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ['pg'],
  experimental: { serverActions: { bodySizeLimit: '8mb' } },
};
export default nextConfig;
