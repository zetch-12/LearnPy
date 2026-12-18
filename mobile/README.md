# Android test build

This experimental Capacitor wrapper packages LearnPy's current web frontend and Python runtime. No hosted backend or AI provider is configured. Android WebView service-worker support, Python execution, offline behavior and installation must be verified on a device.

## GitHub Actions

Open Actions > LearnPy Android debug APK > latest run. If successful, download the LearnPy-debug-APK artifact, extract it and install app-debug.apk. The workflow also supports Run workflow manually. Do not publish the debug APK as a production release.

## Local build (for developers)

Use Python 3.12.1, Poetry, Node 22.17+, JDK 21 and Android SDK 35. From the repository root:

```sh
poetry install
FUTURECODER_LANGUAGE=en poetry run python -m translations.generate_po_file
FUTURECODER_LANGUAGE=en poetry run python -m scripts.generate_static_files
cd frontend
npm ci
REACT_APP_LANGUAGE=en REACT_APP_DISABLE_FIREBASE=1 REACT_APP_PRECACHE=1 npm run build
cd ../mobile
bash prepare.sh
npm install
npx cap add android
npx cap sync android
cd android
bash gradlew assembleDebug
```

The debug APK is generated in android/app/build/outputs/apk/debug/app-debug.apk relative to mobile.
