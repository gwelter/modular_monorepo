const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

module.exports = withNativeWind(getDefaultConfig(__dirname), {
  input: "./src/global.css",
  // NativeWind defaults to 14. 16 keeps sizes identical to the web app.
  inlineRem: 16,
});
