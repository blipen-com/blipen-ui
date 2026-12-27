const pesos = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
const arquivo = (nome) => `./assets/fonts/Inter-${nome}.ttf`;

module.exports = {
  name: 'Blipen UI',
  slug: 'blipen-ui-exemplo',
  scheme: 'blipenui',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  experiments: { reactCompiler: true },
  ios: { bundleIdentifier: 'com.blipen.ui.exemplo', supportsTablet: true },
  android: { package: 'com.blipen.ui.exemplo' },
  plugins: [
    'expo-system-ui',
    'expo-status-bar',
    ['expo-build-properties', { ios: { deploymentTarget: '17.0' }, android: { minSdkVersion: 29 } }],
    ['expo-localization', { supportedLocales: ['pt-BR', 'en', 'es', 'fr', 'de', 'it'] }],
    ['expo-font', {
      ios: { fonts: Object.values(pesos).map(arquivo) },
      android: { fonts: [{ fontFamily: 'Inter', fontDefinitions: Object.entries(pesos).map(([peso, nome]) => ({ path: arquivo(nome), weight: Number(peso) })) }] },
    }],
  ],
};
