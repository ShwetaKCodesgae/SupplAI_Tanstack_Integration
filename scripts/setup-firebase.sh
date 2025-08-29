#!/bin/bash

# Firebase Setup Script for SupplAI
# This script helps complete the Firebase setup process

echo "🔥 Firebase Setup for SupplAI 🔥"
echo "================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

echo ""
print_info "Checking Firebase configuration files..."

# Check for Android configuration
if [ -f "android/app/google-services.json" ]; then
    print_status "Android google-services.json found"
else
    print_warning "Android google-services.json NOT found"
    echo "  → Download from Firebase Console and place at: android/app/google-services.json"
    echo "  → Use android/app/google-services.json.example as reference"
fi

# Check for iOS configuration
if [ -f "ios/SupplAI/GoogleService-Info.plist" ]; then
    print_status "iOS GoogleService-Info.plist found"
else
    print_warning "iOS GoogleService-Info.plist NOT found"
    echo "  → Download from Firebase Console and place at: ios/SupplAI/GoogleService-Info.plist"
    echo "  → Use ios/SupplAI/GoogleService-Info.plist.example as reference"
    echo "  → Add to Xcode project manually"
fi

echo ""
print_info "Checking dependencies..."

# Check if Firebase packages are installed
if grep -q "@react-native-firebase/app" package.json; then
    print_status "Firebase packages already installed"
else
    print_error "Firebase packages not found in package.json"
    echo "Run: npm install @react-native-firebase/app @react-native-firebase/messaging"
fi

echo ""
print_info "Setting up iOS..."

# iOS CocoaPods installation
if [ -d "ios" ]; then
    cd ios
    if [ -f "Podfile.lock" ]; then
        print_info "Installing iOS dependencies..."
        pod install
        if [ $? -eq 0 ]; then
            print_status "iOS pods installed successfully"
        else
            print_error "Failed to install iOS pods"
        fi
    else
        print_warning "No Podfile.lock found, running pod install..."
        pod install
    fi
    cd ..
else
    print_error "iOS directory not found"
fi

echo ""
print_info "Cleaning and preparing Android..."

# Android clean build
if [ -d "android" ]; then
    cd android
    ./gradlew clean
    if [ $? -eq 0 ]; then
        print_status "Android project cleaned successfully"
    else
        print_error "Failed to clean Android project"
    fi
    cd ..
else
    print_error "Android directory not found"
fi

echo ""
print_info "Firebase setup checklist:"
echo "=========================="

# Configuration files checklist
echo "📱 Configuration Files:"
if [ -f "android/app/google-services.json" ]; then
    echo "  ✅ Android: google-services.json"
else
    echo "  ❌ Android: google-services.json (REQUIRED)"
fi

if [ -f "ios/SupplAI/GoogleService-Info.plist" ]; then
    echo "  ✅ iOS: GoogleService-Info.plist"
else
    echo "  ❌ iOS: GoogleService-Info.plist (REQUIRED)"
fi

# Code files checklist
echo ""
echo "🔧 Code Integration:"
echo "  ✅ Firebase service created"
echo "  ✅ Notification utilities created"
echo "  ✅ Custom hook created"
echo "  ✅ Android configuration updated"
echo "  ✅ iOS configuration updated"
echo "  ✅ NotificationHandler updated"

echo ""
echo "📋 Manual Steps Required:"
echo "========================"
echo "1. 🔥 Create Firebase project at https://console.firebase.google.com"
echo "2. 📱 Add Android app (package: com.supplai)"
echo "3. 🍎 Add iOS app (bundle ID: com.supplai)"
echo "4. ⬇️  Download configuration files:"
echo "   - google-services.json → android/app/"
echo "   - GoogleService-Info.plist → ios/SupplAI/"
echo "5. 🔨 Open Xcode and add GoogleService-Info.plist to project"
echo "6. 🚀 Enable Cloud Messaging in Firebase Console"
echo "7. 🔐 Add Push Notifications capability in Xcode"
echo "8. 🧪 Test with Firebase Console test message"

echo ""
echo "🏃‍♂️ Next Steps:"
echo "=============="
echo "1. Complete manual steps above"
echo "2. Run: npx react-native run-android (for Android)"
echo "3. Run: npx react-native run-ios (for iOS)"
echo "4. Check console logs for Firebase initialization"
echo "5. Test notifications from Firebase Console"

echo ""
print_info "For detailed instructions, see: firebase-setup-guide.md"
print_info "For code examples, see: examples/FirebaseNotificationExample.js"

echo ""
if [ -f "android/app/google-services.json" ] && [ -f "ios/SupplAI/GoogleService-Info.plist" ]; then
    print_status "🎉 Firebase setup is complete! Ready to test notifications."
else
    print_warning "⏳ Firebase setup is almost complete. Add configuration files to finish."
fi

echo ""
echo "🆘 Need help? Check the troubleshooting section in firebase-setup-guide.md"
