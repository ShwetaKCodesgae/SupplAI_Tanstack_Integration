# Android Build Fix for Firebase Integration

## Issue
You're encountering a Java heap space error when building the Android app with Firebase integration. This is a common issue that occurs when the Java Virtual Machine runs out of memory during the build process.

## What I've Fixed

### 1. ✅ Updated `android/gradle.properties`
- Increased Java heap size from 2GB to 4GB
- Added heap dump on out of memory error for debugging
- Enabled Gradle optimizations (parallel builds, caching, configure on demand)
- Added R8 full mode optimization

### 2. ✅ Updated `android/app/build.gradle`
- Added MultiDex support
- Increased DEX heap size to 4GB
- Added multidex dependency

### 3. ✅ Updated `MainApplication.kt`
- Extended `MultiDexApplication` instead of `Application`
- Added MultiDex import

## Commands to Run

Please run these commands in order:

### Step 1: Clean everything
```bash
cd /Users/shwetakharche/ReactNative/TanStackRectQueryApps/SupplAI

# Clean React Native cache
npx react-native clean

# Clean Android builds
cd android
./gradlew clean
cd ..

# Clean node modules (optional but recommended)
rm -rf node_modules
yarn install
```

### Step 2: Clean Gradle cache (if still having issues)
```bash
# Clean Gradle cache globally
rm -rf ~/.gradle/caches/
```

### Step 3: Restart Metro and build
```bash
# Start Metro in one terminal
npx react-native start --reset-cache

# In another terminal, run Android build
yarn android
# or
npx react-native run-android
```

## Alternative Build Command (if above fails)

If you're still getting memory issues, try building with increased memory:

```bash
# Build with specific memory settings
cd android
./gradlew assembleDebug -Dorg.gradle.jvmargs="-Xmx4096m -XX:MaxMetaspaceSize=1024m"
cd ..
```

## If Still Having Issues

### Option 1: Build only for one architecture
```bash
# Build for arm64 only (most common for real devices)
npx react-native run-android --variant=debug --architectures=arm64-v8a
```

### Option 2: Use Android Studio
1. Open `android/` folder in Android Studio
2. Let it sync and index
3. Build from Android Studio (Build → Make Project)
4. Run from Android Studio

### Option 3: Check your system resources
- Close unnecessary applications
- Ensure you have at least 8GB RAM available
- Check disk space (need at least 5GB free)

## Verification Steps

After successful build:

1. **Check Firebase initialization**
   ```bash
   # Look for these logs in console:
   # "✅ Firebase notifications initialized successfully"
   # "FCM Token: [your-token]"
   ```

2. **Test notification permissions**
   - App should request notification permission on first launch
   - Check device settings to ensure notifications are enabled

3. **Test Firebase token generation**
   - Token should be logged in console
   - Token should be sent to your backend (when implemented)

## Firebase Configuration Status

✅ **Completed:**
- Firebase dependencies installed
- Android configuration files updated
- iOS configuration files updated
- NotificationHandler integrated
- Firebase service created
- Utility functions created
- Custom hook created

🔄 **Remaining:**
- Add `GoogleService-Info.plist` to iOS project in Xcode
- Test notifications from Firebase Console
- Implement backend token management

## Next Steps After Successful Build

1. **iOS Setup:**
   ```bash
   cd ios
   pod install
   cd ..
   npx react-native run-ios
   ```

2. **Add iOS Configuration:**
   - Open `ios/SupplAI.xcworkspace` in Xcode
   - Add `GoogleService-Info.plist` to project
   - Enable Push Notifications capability
   - Enable Background Modes capability

3. **Test Notifications:**
   - Use Firebase Console to send test notifications
   - Check console logs for token and message handling

## Troubleshooting

If you encounter other issues:

1. **Check React Native Doctor:**
   ```bash
   npx react-native doctor
   ```

2. **Verify Android SDK:**
   - Ensure Android 34 SDK is installed
   - Check ANDROID_HOME environment variable

3. **Check Java Version:**
   ```bash
   java -version
   # Should be Java 17 or 11
   ```

## Support

If you're still having issues, please share:
1. The exact error message
2. Your system specifications (RAM, OS version)
3. Java version (`java -version`)
4. Android SDK version
5. Any additional error logs
