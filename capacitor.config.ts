/**
 * Capacitor configuration for the Target95 Android wrapper.
 *
 * The Android shell loads the already-deployed Target95 web application.
 * Keep this origin aligned with the production domain configured in Play
 * Console. No Firebase secrets or server credentials belong in this file.
 */
const config = {
  appId: "com.target95.app",
  appName: "Target95",
  webDir: "public",
  server: {
    url: "https://target95.vercel.app",
    cleartext: false,
    androidScheme: "https",
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      launchAutoHide: true,
      backgroundColor: "#101a35",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#101a35",
    },
  },
};

export default config;
