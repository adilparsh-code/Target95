/**
 * Capacitor configuration for the Target95 Android application.
 *
 * The app runs the dedicated same-origin Android entry route. This keeps
 * the Android experience separate at navigation level while reusing the
 * existing authenticated Target95 web platform and backend.
 */
const config = {
  appId: "com.target95.app",
  appName: "Target95",
  webDir: "public",
  server: {
    url: "https://target95.vercel.app/android",
    cleartext: false,
    androidScheme: "https",
    allowNavigation: [
      "target95.vercel.app",
    ],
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
