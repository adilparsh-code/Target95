#!/bin/sh
set -eu

mkdir -p artifacts

collect_diagnostics() {
  adb logcat -d -v threadtime > artifacts/target95-emulator-logcat.txt 2>&1 || true
  adb shell dumpsys activity activities > artifacts/target95-emulator-activities.txt 2>&1 || true
  adb shell dumpsys activity exit-info com.target95.app > artifacts/target95-emulator-exit-info.txt 2>&1 || true
  adb shell pidof com.target95.app > artifacts/target95-emulator-pid.txt 2>&1 || true
  adb shell screencap -p /sdcard/target95-screen.png >/dev/null 2>&1 || true
  adb pull /sdcard/target95-screen.png artifacts/target95-screen.png >/dev/null 2>&1 || true
}

trap collect_diagnostics EXIT

test -s artifacts/app-debug.apk
adb wait-for-device
adb install -r artifacts/app-debug.apk
adb shell am start -W -n com.target95.app/com.target95.app.MainActivity
sleep 20
collect_diagnostics

app_pid="$(adb shell pidof com.target95.app 2>/dev/null | tr -d '\r' || true)"
if [ -z "$app_pid" ]; then
  app_pid="$(adb shell ps -A 2>/dev/null | awk '$NF ~ /^com\.target95\.app(:|$)/ { print $2; exit }' | tr -d '\r' || true)"
fi
if [ -z "$app_pid" ]; then
  echo "Target95 process was not found after launch. Activity and exit diagnostics:"
  adb shell dumpsys activity activities | grep -E -A 4 -B 2 "mResumedActivity|topResumedActivity|com.target95.app" || true
  adb shell dumpsys activity exit-info com.target95.app || true
  echo "Recent crash/WebView diagnostics:"
  grep -E -A 12 -B 6 "FATAL EXCEPTION|Process: com.target95.app|AndroidRuntime|chromium|Capacitor" artifacts/target95-emulator-logcat.txt | tail -n 240 || true
  exit 1
fi

if grep -A 20 -B 5 "Process: com.target95.app" artifacts/target95-emulator-logcat.txt | grep -q "FATAL EXCEPTION"; then
  echo "Target95 app fatal exception detected."
  exit 1
fi

adb shell uiautomator dump /sdcard/target95-window.xml >/dev/null
adb pull /sdcard/target95-window.xml artifacts/target95-window.xml
grep -F 'com.target95.app' artifacts/target95-window.xml

# Prove Capacitor's local errorPath is used when the remote site is unavailable.
adb shell svc wifi disable || true
adb shell svc data disable || true
adb shell cmd connectivity airplane-mode enable || true
adb shell pm clear com.target95.app
adb shell am start -W -n com.target95.app/com.target95.app.MainActivity

fallback_loaded=0
for attempt in $(seq 1 24); do
  adb shell uiautomator dump /sdcard/target95-offline-window.xml >/dev/null 2>&1 || true
  adb pull /sdcard/target95-offline-window.xml artifacts/target95-offline-window.xml >/dev/null 2>&1 || true
  if grep -Fq "You're offline" artifacts/target95-offline-window.xml 2>/dev/null; then
    fallback_loaded=1
    break
  fi
  sleep 5
done
test "$fallback_loaded" -eq 1
adb shell screencap -p /sdcard/target95-offline-screen.png
adb pull /sdcard/target95-offline-screen.png artifacts/target95-offline-screen.png
