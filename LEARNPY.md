# LearnPy — development milestone 1
Based on futurecoder (MIT, see LICENSE.txt). Original Python curriculum and execution engine retained. New dashboard, module navigation, progress summary and dashboard theme switch. Local progress only; upstream Firebase disabled by default. No new backend, AI tutor, native mobile builds or certificates yet.

## Run
Follow UPSTREAM_README.md Running locally (Python 3.12.1, Poetry, Node >=22.17.0). Run poetry install, ./scripts/generate.sh, then in frontend npm ci, npm run build, copy course/service-worker.js to public/service-worker.js, and npm start. Open localhost:3000/course/#home. See upstream instructions for exact build layout.

## Verification
Source changes only; dependency installation, generated curriculum, browser execution and integration tests have not been completed in this environment. Dashboard dark mode applies to dashboard only. Upstream course workspace remains largely intact. Original homepage and assets remain for later migration.

## Android preview
See mobile/README.md for the experimental Android wrapper and GitHub Actions build. Local compilation was blocked by unavailable Android SDK/Gradle and dependency registry DNS resolution. No APK was generated or tested. All previously pending product features remain pending.

Cloud build preparation: the build explicitly disables upstream Firebase, and lesson/editor panels now stack at mobile widths. These changes require Android device verification.

Some upstream image assets are omitted from the initial GitHub import because their upload was blocked by automatic approval review. The course toolbar uses text labels, and app icon configuration is pending.
