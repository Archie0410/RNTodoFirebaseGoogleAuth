# rn-todo-firebase-googleauth

A feature-rich TODO app built with React Native CLI (TypeScript), Firebase Auth (Google Sign-In), and Firestore with realtime sync, offline persistence, modern UI (React Native Paper), and navigation.

## Features
- Google Sign-In (Firebase Auth) with profile (name, email, avatar)
- Create, edit, delete TODOs
- Fields: title, description, priority (Low/Medium/High), due date/time, tags, optional image attachment
- Mark complete/incomplete, subtasks, swipe actions
- Realtime sync via Firestore; offline persistence and queued writes
- Search, filters (All/Today/Upcoming/Overdue/Priority/Tag), sort (due date/priority/created)
- Dark mode toggle with persistence via AsyncStorage
- Basic Android local notifications (optional, minimal)
- Modern UI with React Native Paper + react-native-vector-icons
- React Navigation (stack + tabs)
- Basic unit tests and ESLint + Prettier

## Screenshots / Demo
- Placeholders in `docs/` (add your screenshots and a short GIF)

## Tech Stack
- react-native (CLI), typescript
- @react-native-firebase/app, auth, firestore
- @react-native-async-storage/async-storage
- @react-native-google-signin/google-signin
- react-native-paper, react-native-vector-icons
- react-navigation (stack + bottom tabs), gesture-handler, reanimated, screens, safe-area-context
- react-native-image-picker (attachment)
- jest + @testing-library/react-native
- eslint + prettier (+ husky/lint-staged optional)

## Project Structure
```
/src
  /components
  /screens
    LoginScreen.tsx
    HomeScreen.tsx
    TodoDetailScreen.tsx
    AddEditTodoScreen.tsx
    ProfileScreen.tsx
  /navigation
  /services
    firebase.ts
    auth.ts
    todoService.ts
  /hooks
  /utils
  App.tsx
android/
ios/
README.md
example.env.json
```

## Setup
1) Prereqs: Android SDK, JDK, Node 20+, Yarn/NPM. Follow React Native environment setup.

2) Firebase Project
- Create a project in Firebase Console
- Enable Authentication > Sign-in method > Google
- Create an Android app with package `com.rntodofirebasegoogleauth`
- Generate SHA-1 and SHA-256 and add to the Android app in Firebase (see below)
- Download `google-services.json` and place it at `android/app/google-services.json`

3) Google OAuth Web Client ID
- In Google Cloud Console (same project), create OAuth 2.0 Client ID (type: Web)
- Copy the client ID and place it in `env.json` at project root:

```
cp example.env.json env.json
# Edit env.json
{
  "GOOGLE_WEB_CLIENT_ID": "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com",
  "FIREBASE_PROJECT_ID": "your-project-id",
  "FIREBASE_APP_ID": "1:xxxxxxxxxxxx:android:xxxxxxxxxxxx"
}
```

4) Android Gradle
- Already pre-configured with Google Services plugin in `android/build.gradle` and `android/app/build.gradle`
- `react-native-vector-icons` fonts auto-bundled

5) Install dependencies
```
npm install
```

## Running (Android)
```
npm start   # terminal A
npm run android  # terminal B (emulator or device)
```

## Build APK
- Windows:
```
cd android && gradlew.bat assembleRelease
```
- Linux/macOS:
```
cd android && ./gradlew assembleRelease
```
- Output: `android/app/build/outputs/apk/release/app-release.apk`

Signing: For production, create a release keystore and update `android/app/build.gradle` signing configs. See React Native docs: "Signed APK Android".

## Google Sign-In Notes (Android)
- You must add SHA-1 and SHA-256 to Firebase Android app settings. To generate:
```
# Debug keystore SHA-1
keytool -list -v -keystore %USERPROFILE%\.android\debug.keystore -alias androiddebugkey -storepass android -keypass android
```
- After adding SHA fingerprints, re-download `google-services.json` and replace the file
- Ensure `GOOGLE_WEB_CLIENT_ID` (Web client) is set in `env.json`

## Firestore Rules (User Isolation)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.ownerUid;
    }
  }
}
```

## Environment
- `example.env.json` provided. Create `env.json` (ignored by git) with your values
- Do NOT commit `env.json` or `android/app/google-services.json`

## Accessibility
- Buttons have accessibility labels, touch targets are standard by Paper components

## Scripts
- `start`: Metro bundler
- `android`: Run Android app
- `ios`: Placeholder
- `lint`: ESLint
- `test`: Jest
- `build:apk`: Build release APK (Windows/Linux/macOS one-liner)

## Testing
```
npm test
```

## Known TODOs / Optional
- Local notifications for due tasks (e.g., using @notifee/react-native or react-native-push-notification)
- More filters/sorts and swipe actions
- Screenshots & GIF

## License
MIT

## Contact
Open an issue or PR on GitHub.
