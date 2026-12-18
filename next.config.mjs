/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: '2mb' },
  },
  // node-postgres bundles an optional 'pg-native' that we don't use; mark
  // it external so webpack stops trying to resolve it. Same for unzipper's
  // optional '@aws-sdk/client-s3' (pulled in via exceljs; never called here).
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [...(config.externals || []), 'pg-native', '@aws-sdk/client-s3'];
    }
    return config;
  },
};

export default nextConfig;
