/**
 * Capacitor configuration for the Target95 Android shell.
 *
 * This is currently a remote-origin wrapper foundation. The native Android
 * project is not generated yet. Do not describe this as offline capable.
 */
const config = {
  appId: "com.target95.app",
  appName: "Target95",
  webDir: "public",
  server: {
    url: "https://target95.vercel.app",
    errorPath: "error.html",
    cleartext: false,
    androidScheme: "https",
    allowNavigation: ["target95.vercel.app"],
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
