const path = require('path');

const envPath = path.resolve(__dirname, '.env');

module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {

          unstable_transformImportMeta: true,
        },
      ],
    ],
    plugins: [
      // Replace import.meta with a plain object (works in release/Hermes)
      require('./babel/plugins/transformImportMetaToObject'),
      ['module:react-native-dotenv', { moduleName: '@env', path: envPath }],
      ['@babel/plugin-transform-export-namespace-from', { allowNamespaces: true }],

      'react-native-reanimated/plugin',
    ],
    env: {
      production: {
        plugins: ['react-native-paper/babel'],
      },
    },
  }
}