import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'de.wa.miragemurmurs',
  appName: 'miragemurmurs',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Keyboard: {
      resize: 'ionic',
      style: 'dark'
    },
    LocalNotifications: {
      "smallIcon": "notification",
      "iconColor": "#1abc9c"
    }
  }
};

export default config;
