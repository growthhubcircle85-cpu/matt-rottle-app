# Matt'Rottle - Play Store Submission Guide

## Complete Checklist for Google Play Store

### PREREQUISITES

1. **Google Play Developer Account** ($25 one-time fee)
   - Go to https://play.google.com/console
   - Sign up with your Google account
   - Pay the $25 registration fee
   - Complete identity verification (takes 1-48 hours)

2. **Android Studio** (required to build the APK/AAB)
   - Download from https://developer.android.com/studio
   - Install with default settings
   - Make sure Android SDK 34+ is installed

3. **Java JDK 17+** (required for Android builds)
   - Download from https://adoptium.net/
   - Install with default settings

---

### STEP-BY-STEP SUBMISSION

#### Step 1: Build the App

Open Terminal/PowerShell in the project folder:

```bash
cd C:\Users\Admin\Desktop\OPENCODE.AI\matt-rottle-app

# Install dependencies
npm install

# Build the web app
npm run build

# Sync with Android
npx cap sync android

# Open in Android Studio
npx cap open android
```

#### Step 2: Build AAB in Android Studio

1. Android Studio opens with your project
2. Wait for Gradle sync to complete (may take 5-10 minutes first time)
3. Go to **Build** → **Generate Signed Bundle / APK**
4. Select **Android App Bundle (.aab)** → Next
5. Create a new keystore:
   - Key store path: Choose a location (e.g., `C:\Users\Admin\mattrozzle-keystore.jks`)
   - Password: Create a strong password (SAVE THIS!)
   - Key alias: `mattrozzle`
   - Key password: Same or different password
   - Validity: 25+ years
   - First/Last name: Your name
   - Organizational unit: (optional)
   - Organization: Matt'Rottle
   - City: Your city
   - State: Your state
   - Country: Your country code (e.g., NG, US)
6. Click **OK**
7. Select **release** build variant
8. Click **Finish**
9. Wait for build to complete (check bottom status bar)

The AAB file will be at:
```
android/app/build/outputs/bundle/release/app-release.aab
```

#### Step 3: Prepare Store Listing

**App Name:** Matt'Rottle - Learning Companion

**Short Description (80 chars max):**
Learn Nigerian Languages, AI, Psychology, Cooking & More

**Full Description (4000 chars max):**
```
Matt'Rottle is your wise owl learning companion, offering courses in:

🦉 Nigerian Languages (Yoruba, Igbo, Hausa, Pidgin)
🤖 AI Literacy for Beginners
🧠 Human Psychology
🍳 Cooking Mastery
💪 Motivation & Mindset
💰 Financial Literacy
🌍 African Migrant Guide
📊 Data Science & Analytics
🔐 Cybersecurity Basics
📱 Digital Marketing
🧘 Mindfulness & Mental Health

Features:
• 99+ lessons across 11 courses
• Gamified learning with XP, streaks, and leagues
• Dark mode support
• Offline learning capability
• Progress tracking
• Daily challenges and friend quests
• Matt'Rottle mascot with emotional expressions

Start your learning journey today!
```

**Category:** Education

**Content Rating:** Everyone

**Privacy Policy URL:** https://your-domain.com/privacy.html
(Upload privacy.html to your hosting)

#### Step 4: Prepare Graphics

**Required Graphics:**

| Asset | Size | Description |
|-------|------|-------------|
| App Icon | 512x512 PNG | Your owl icon |
| Feature Graphic | 1024x500 PNG | Promotional banner |
| Phone Screenshots | Min 2, Max 8 | 16:9 or 9:16 ratio |
| 7-inch Tablet Screenshots | Optional | If supporting tablets |
| 10-inch Tablet Screenshots | Optional | If supporting tablets |

**Screenshot Requirements:**
- Minimum 2 screenshots required
- PNG or JPEG format
- Minimum dimension: 320px
- Maximum dimension: 3840px
- 16:9 aspect ratio recommended

#### Step 5: Upload to Play Console

1. Go to https://play.google.com/console
2. Click **Create app**
3. Fill in:
   - App name: `Matt'Rottle`
   - Default language: English
   - App or game: App
   - Free or paid: Free
4. Accept terms
5. Click **Create app**
6. Go to **Production** → **Create new release**
7. Upload `app-release.aab`
8. Fill in release notes:
   ```
   Initial release of Matt'Rottle learning app.
   - 11 courses with 99+ lessons
   - Gamified learning experience
   - Dark mode support
   ```
9. Save and review
10. Go to **Store listing** and fill in all required fields
11. Upload screenshots and graphics
12. Set content rating questionnaire
13. Set pricing (Free)
14. Click **Review release**
15. Click **Start rollout to production**

---

### SECURITY FEATURES IMPLEMENTED

| Feature | Status | Description |
|---------|--------|-------------|
| Content Security Policy | ✅ | Blocks XSS attacks |
| X-Frame-Options | ✅ | Prevents clickjacking |
| X-Content-Type-Options | ✅ | Prevents MIME sniffing |
| X-XSS-Protection | ✅ | Browser XSS filter |
| Referrer-Policy | ✅ | Controls referrer info |
| HTTPS Only | ✅ | No cleartext traffic |
| No Data Collection | ✅ | All data stored locally |
| Backup Disabled | ✅ | Prevents data extraction |
| Privacy Policy | ✅ | Required for Play Store |

---

### BUILD COMMANDS REFERENCE

```bash
# Build web app
npm run build

# Sync with Android
npx cap sync android

# Open in Android Studio
npx cap open android

# Quick rebuild (after changes)
npx cap sync android && npx cap open android
```

---

### AFTER SUBMISSION

- **Review time:** Usually 1-7 days for first submission
- **Common rejection reasons:**
  - Missing privacy policy
  - Misleading app description
  - Poor quality screenshots
  - Crashes or bugs
  - Policy violations

- **Once approved:**
  - App appears on Google Play Store
  - Users can search "Matt'Rottle" to find it
  - Updates can be pushed through Play Console

---

### FILES LOCATION

```
C:\Users\Admin\Desktop\OPENCODE.AI\matt-rottle-app\
├── dist/                    (PWA files - deploy to web hosting)
├── android/                 (Android project - open in Android Studio)
│   └── app/
│       └── src/
│           └── main/
│               ├── AndroidManifest.xml
│               ├── res/
│               │   ├── mipmap-*/     (App icons)
│               │   ├── values/       (Colors, strings)
│               │   └── xml/          (Security config)
│               └── assets/
│                   └── public/       (Your web app)
├── public/
│   ├── privacy.html         (Privacy policy)
│   ├── manifest.json        (PWA manifest)
│   ├── sw.js               (Service worker)
│   └── icons/              (App icons)
└── capacitor.config.ts     (Capacitor config)
```

---

### TROUBLESHOOTING

**Build fails:**
- Make sure Android Studio is installed
- Make sure JAVA_HOME is set correctly
- Run `npx cap sync android` before building

**App crashes on start:**
- Check Android Studio Logcat for errors
- Make sure all permissions are granted
- Test on a physical device, not just emulator

**Play Store rejection:**
- Read the rejection email carefully
- Fix the specific issue mentioned
- Resubmit with a new release
