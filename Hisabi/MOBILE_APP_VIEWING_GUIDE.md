# 📱 Hisabi Mobile App - Viewing on PC Guide

## Quick Start on PC

### Option 1: Expo Web (Recommended) ⭐
**Best for**: Fastest development, no emulator needed, runs in browser

```bash
cd mobile-app
npm install
npx expo start --web
```

Opens automatically at: **http://localhost:19006**

**Features:**
- Full mobile UI in browser
- Hot reload for instant changes
- Developer tools available
- No device needed

---

## Other Options

### Option 2: Android Emulator
**Best for**: Testing on Android-specific features

**Prerequisites:** Android Studio with emulator configured

```bash
# Start emulator first, then:
cd mobile-app
npx expo start

# Press 'a' in terminal to open in Android emulator
```

---

### Option 3: iOS Simulator (Mac Only)
**Best for**: Testing on iOS-specific features

**Prerequisites:** Xcode installed

```bash
cd mobile-app
npx expo start

# Press 'i' in terminal to open in iOS simulator
```

---

### Option 4: Expo Go App (Physical Phone)
**Best for**: Real device testing

```bash
cd mobile-app
npx expo start
```

Then:
1. Download **Expo Go** from App Store or Play Store
2. Scan the QR code displayed in terminal
3. App opens on your phone

---

## Comparison Table

| Method | Setup Time | Requirements | Best For |
|--------|-----------|--------------|----------|
| Expo Web | 1 minute | None | Quick PC testing |
| Android Emulator | 15 minutes | Android Studio | Android-specific bugs |
| iOS Simulator | 20 minutes | Mac + Xcode | iOS-specific bugs |
| Expo Go | 2 minutes | Phone + app | Real device testing |

---

## Troubleshooting

**Port 19006 already in use?**
```bash
npx expo start --web --port 19007
```

**Expo not starting?**
```bash
npm cache clean --force
rm -rf node_modules
npm install
npx expo start --web
```

**Changes not reflecting?**
- Hard refresh browser (Ctrl+Shift+R)
- Or restart: `npx expo start --web --clear`

---

## Next Steps

1. **Start with Expo Web** for development
2. **Test on physical device** with Expo Go before launch
3. **Use emulators** to test specific platform features

See [COMPLETE_DOCUMENTATION.md](./COMPLETE_DOCUMENTATION.md) for more details.
