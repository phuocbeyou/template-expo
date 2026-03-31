module.exports = function (api) {
  api.cache(true);
  let plugins = [];

  plugins.push('react-native-worklets/plugin');
  plugins.push('hot-updater/babel-plugin');
  plugins.push([
    'react-native-unistyles/plugin',
    {
      root: './app',
      autoProcessPaths: ['./components'],
      autoProcessImports: ['@/components'],
    },
  ]);

  return {
    presets: ['babel-preset-expo'],

    plugins,
  };
};
