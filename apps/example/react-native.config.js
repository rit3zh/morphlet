const path = require('path');
const pkg = require('../../packages/morphlet/package.json');
const library = require('../../packages/morphlet/react-native.config.js');

module.exports = {
  dependencies: {
    [pkg.name]: {
      root: path.join(__dirname, '../../packages/morphlet'),
      platforms: {
        ios: {},
        android: library.dependency.platforms.android,
      },
    },
  },
};
