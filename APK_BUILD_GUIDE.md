# How to Build APK for NirveonX App

## Prerequisites

You have two options to build an APK:

### Option 1: EAS Build (Cloud) - **Recommended**

1. **Create/Login to Expo Account**: If you don't have one, sign up at https://expo.dev

2. **Login to EAS**:

   ```bash
   cd /Users/sairithwikbejadi/Desktop/NirveonX/Project-N_App
   eas login
   ```

3. **Build APK**:

   ```bash
   eas build --platform android --profile preview
   ```

   This will create an APK and provide a download link when complete (usually 5-15 minutes).

4. **Download**: Once built, EAS will provide a URL to download your APK.

---

### Option 2: Local Build with Android Studio

1. **Install Android Studio**:

   - Download from https://developer.android.com/studio
   - Install Android SDK and build tools

2. **Set Environment Variables**:

   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/tools
   export PATH=$PATH:$ANDROID_HOME/tools/bin
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

3. **Install Java JDK** (if not already installed):

   ```bash
   brew install openjdk@17
   ```

4. **Build Locally**:
   ```bash
   cd /Users/sairithwikbejadi/Desktop/NirveonX/Project-N_App
   eas build --platform android --profile preview --local
   ```

---

## What's Already Done

✅ **App configured for build**:

- Added `eas.json` with build profiles
- Added Android package name: `com.nirveonx.app`
- Fixed all connectivity issues (port mismatch, CORS, auth redirects)
- Exported production bundle to `dist/` folder

✅ **Backend is production-ready**:

- CORS configured for both development and production
- Auth routes return JSON (mobile-friendly)
- All APIs tested and working

---

## Quick Start (EAS Cloud Build - Easiest)

```bash
cd /Users/sairithwikbejadi/Desktop/NirveonX/Project-N_App

# Login to Expo
eas login

# Build APK (will take 5-15 minutes)
eas build --platform android --profile preview

# Follow the prompts and wait for the build to complete
# You'll get a download URL for the APK
```

---

## Testing the APK

Once you have the APK:

1. Transfer it to your Android device
2. Enable "Install from Unknown Sources" in Settings
3. Open the APK file to install
4. **Important**: Update your backend URL in production:
   - For production deployment, update `constants/api.ts` with your actual backend URL
   - Or use environment variables to switch between dev/prod

---

## Configuration Files Created

- **[eas.json](file:///Users/sairithwikbejadi/Desktop/NirveonX/Project-N_App/eas.json)** - Build configuration
- **[app.json](file:///Users/sairithwikbejadi/Desktop/NirveonX/Project-N_App/app.json)** - App metadata with Android package

---

## Troubleshooting

### "EAS asks for login"

Run `eas login` and enter your Expo account credentials.

### "Build fails locally"

Make sure Android SDK is properly installed and environment variables are set.

### "App can't connect to backend"

Update the API URL in `constants/api.ts` to point to your production backend URL instead of `localhost:8080`.
