module.exports = {
  "parser": "@babel/eslint-parser",
  "env": {
    "es6": true,
    "node": true,
  },
  "parserOptions": {
    "sourceType": "module",
    "babelOptions": {
      "presets": ["@babel/preset-env"],
    },
    "requireConfigFile": false,
  },
  "extends": [
    "eslint:recommended",
    "plugin:node/recommended",
    "google",
  ],
  "rules": {
    "no-restricted-globals": ["error", "name", "length"],
    "prefer-arrow-callback": "error",
    "quotes": ["error", "double", {"allowTemplateLiterals": true}],
  },
  "overrides": [
    {
      "files": ["**/*.spec.*"],
      "env": {
        "mocha": true,
      },
      "rules": {},
    },
  ],
  "globals": {},
};
