/** @type {import('next').NextConfig} */
module.exports = {
  webpack(config) {
    config.module.rules.push({
      test: /\.m?js$/,
      resolve: {
        fullySpecified: false,
      },
    });

    // Handle node: scheme for webpack
    config.resolve.alias = {
      ...config.resolve.alias,
      'node:sqlite': 'node:sqlite',
      'node:crypto': 'node:crypto',
      'node:fs': 'node:fs',
      'node:path': 'node:path',
    };

    return config;
  },
};