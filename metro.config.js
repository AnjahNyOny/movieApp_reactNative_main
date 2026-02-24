// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  config.transformer = {
    ...config.transformer,
    assetPlugins: ['expo-asset/tools/hashAssetFiles'],
  };

  config.resolver = {
    ...config.resolver,
    sourceExts: ['js', 'json', 'ts', 'tsx', 'jsx'],
  };

  return config;
})();
