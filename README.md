# LearnPy

Interactive Python learning by GInnoTech Solutions. LearnPy is a development preview built on futurecoder by Alex Hall and contributors (see LICENSE.txt).

## Current functionality

- Interactive Python lessons and practice with automatic assessment
- Built-in code editor, Python shell and useful error explanations
- Course library, dashboard, progress tracking and dashboard theme setting
- Responsive lesson workspace and an experimental Android wrapper

This is an early development build. Account synchronization, AI tutor, gamification, advanced learning tracks and other planned product features are not yet implemented.

## Android test build

Open the repository's **Actions** tab, select **LearnPy Android debug APK**, and choose the latest successful run. Download the **LearnPy-debug-APK** artifact and extract `app-debug.apk`. The APK is for internal testing, not production release.

The workflow builds the original Python learning engine and curriculum before generating the Android package. Installation, exercise execution and offline behavior must be tested on an actual Android device.

## Development

See [LEARNPY.md](LEARNPY.md), [mobile/README.md](mobile/README.md) and the [upstream build instructions](UPSTREAM_README.md#running-locally). Upstream Firebase is disabled by default; configure your own backend before enabling cloud functionality. Do not use upstream deployment scripts to deploy to futurecoder's infrastructure.

## License

The original futurecoder MIT license and attribution are preserved in [LICENSE.txt](LICENSE.txt).
