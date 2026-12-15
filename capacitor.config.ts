/**
 * Capacitor configuration for the Target95 Android shell.
 *
 * The native Android Gradle project is committed. This is a remote-origin
 * wrapper; lessons, authentication and progress still require network access.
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
