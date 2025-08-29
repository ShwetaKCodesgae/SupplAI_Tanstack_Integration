# Firebase Setup Guide for SupplAI

This guide will help you complete the Firebase setup for push notifications in your React Native app.

## Prerequisites

1. Firebase project created in [Firebase Console](https://console.firebase.google.com/)
2. React Native Firebase packages installed (already done ✅)
3. Android/iOS platform configured in Firebase project

## Required Configuration Files

### Android Configuration

1. **Download `google-services.json`**
   - Go to Firebase Console → Project Settings → General
   - In "Your apps" section, select your Android app
   - Click "Download google-services.json"
   - Place the file in: `android/app/google-services.json`

### iOS Configuration

1. **Download `GoogleService-Info.plist`**
   - Go to Firebase Console → Project Settings → General
   - In "Your apps" section, select your iOS app
   - Click "Download GoogleService-Info.plist"
   - Place the file in: `ios/SupplAI/GoogleService-Info.plist`
   - Add it to your Xcode project

2. **Add to Xcode Project**
   - Open `ios/SupplAI.xcworkspace` in Xcode
   - Right-click on the project → Add Files to "SupplAI"
   - Select `GoogleService-Info.plist`
   - Make sure it's added to the target "SupplAI"

## Post-Installation Steps

### Android

1. **Clean and rebuild**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npx react-native run-android
   ```

### iOS

1. **Install CocoaPods**
   ```bash
   cd ios
   pod install
   cd ..
   npx react-native run-ios
   ```

2. **Add Capabilities in Xcode**
   - Open `ios/SupplAI.xcworkspace`
   - Select your project in Navigator
   - Go to "Signing & Capabilities"
   - Add "Push Notifications" capability
   - Add "Background Modes" capability
   - Enable "Background fetch" and "Remote notifications"

## Testing Push Notifications

### Using Firebase Console

1. Go to Firebase Console → Cloud Messaging
2. Click "Send your first message"
3. Enter notification title and text
4. Select your app from target dropdown
5. Send the test notification

### Using Firebase CLI (Advanced)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Send test notification
firebase projects:list
firebase use YOUR_PROJECT_ID
```

## Environment-Specific Configuration

### Development vs Production

For different environments, you might want separate Firebase projects:

1. **Development**: `supplai-dev`
2. **Staging**: `supplai-staging`
3. **Production**: `supplai-prod`

Update your configuration files accordingly for each environment.

## Troubleshooting

### Common Issues

1. **Android Build Errors**
   ```
   Error: google-services.json not found
   ```
   **Solution**: Make sure `google-services.json` is in `android/app/` directory

2. **iOS Build Errors**
   ```
   Error: GoogleService-Info.plist not found
   ```
   **Solution**: Add the plist file to Xcode project properly

3. **Notification Not Received**
   - Check device registration token
   - Verify app is in foreground/background
   - Check notification permissions
   - Verify Firebase project configuration

### Debug Steps

1. **Check FCM Token**
   ```javascript
   import messaging from '@react-native-firebase/messaging';
   
   messaging().getToken().then(token => {
     console.log('FCM Token:', token);
   });
   ```

2. **Check Permissions**
   ```javascript
   import messaging from '@react-native-firebase/messaging';
   
   messaging().hasPermission().then(enabled => {
     console.log('Permission enabled:', enabled);
   });
   ```

## Security Considerations

1. **Server Key Protection**
   - Never expose Firebase server key in client code
   - Use it only on your backend server
   - Store in environment variables

2. **Topic Security**
   - Use meaningful topic names
   - Implement topic-based access control
   - Validate user permissions before subscribing

## Backend Integration

Your backend should handle:

1. **Token Management**
   - Store device tokens for users
   - Update tokens when they refresh
   - Remove tokens when users logout

2. **Notification Sending**
   - Use Firebase Admin SDK
   - Implement notification queues
   - Handle delivery failures

Example backend endpoint:
```javascript
// Send notification to specific user
POST /api/notifications/send
{
  "userId": "user123",
  "title": "Trip Update",
  "body": "Your delivery has been updated",
  "data": {
    "tripId": "trip456",
    "type": "trip_update"
  }
}
```

## Performance Optimization

1. **Topic Subscriptions**
   - Subscribe to relevant topics only
   - Unsubscribe when not needed
   - Use conditional topic subscriptions

2. **Payload Size**
   - Keep notification payloads small (< 4KB)
   - Use data messages for large payloads
   - Implement pagination for large data sets

## Next Steps

1. ✅ Complete Firebase project setup
2. ✅ Add configuration files
3. ✅ Test notifications in development
4. 🔄 Implement backend notification service
5. 🔄 Add analytics and monitoring
6. 🔄 Setup production environment

## Support

For issues or questions:
- Check Firebase documentation: https://firebase.google.com/docs
- React Native Firebase docs: https://rnfirebase.io/
- Stack Overflow: Search for "react-native-firebase"
