import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // no queremos que next genere archivos extra en la raíz del repo
  agentRules: false,
};

export default nextConfig;
