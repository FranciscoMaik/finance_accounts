const nativewindPlugin = require('nativewind/babel');

module.exports = (api) => {
  api.cache(true);
  const nwResult = nativewindPlugin();
  return {
    presets: ['babel-preset-expo'],
    plugins: nwResult.plugins.filter(Boolean), // Remove null values
  };
};
