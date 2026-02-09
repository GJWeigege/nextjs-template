/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  // 如果需要静态导出，取消下面的注释
  // output: 'export',
  // images: {
  //   unoptimized: true,
  // },
};

export default nextConfig;

