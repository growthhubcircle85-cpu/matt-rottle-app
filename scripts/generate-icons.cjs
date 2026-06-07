const fs = require('fs');
const path = require('path');

const resDir = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

function createPNG() {
  const header = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdr = Buffer.from([
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE
  ]);
  const idat = Buffer.from([
    0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41, 0x54,
    0x08, 0xD7, 0x63, 0xF8, 0xCF, 0xC0, 0x00, 0x00,
    0x00, 0x02, 0x00, 0x01, 0xE2, 0x21, 0xBC, 0x33
  ]);
  const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82]);
  return Buffer.concat([header, ihdr, idat, iend]);
}

const densities = { 'mipmap-mdpi': 48, 'mipmap-hdpi': 72, 'mipmap-xhdpi': 96, 'mipmap-xxhdpi': 144, 'mipmap-xxxhdpi': 192 };
const png = createPNG();

Object.keys(densities).forEach(function(folder) {
  const dir = path.join(resDir, folder);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'ic_launcher.png'), png);
  fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), png);
  fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), png);
  console.log('Created ' + folder);
});

// Adaptive icon
const adaptiveDir = path.join(resDir, 'mipmap-anydpi-v26');
if (!fs.existsSync(adaptiveDir)) fs.mkdirSync(adaptiveDir, { recursive: true });

fs.writeFileSync(path.join(adaptiveDir, 'ic_launcher.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
  '    <background android:drawable="@color/ic_launcher_background"/>\n' +
  '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n' +
  '</adaptive-icon>');

fs.writeFileSync(path.join(adaptiveDir, 'ic_launcher_round.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
  '    <background android:drawable="@color/ic_launcher_background"/>\n' +
  '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n' +
  '</adaptive-icon>');

// Colors
const valuesDir = path.join(resDir, 'values');
if (!fs.existsSync(valuesDir)) fs.mkdirSync(valuesDir, { recursive: true });

fs.writeFileSync(path.join(valuesDir, 'colors.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<resources>\n' +
  '    <color name="ic_launcher_background">#F59E0B</color>\n' +
  '    <color name="colorPrimary">#F59E0B</color>\n' +
  '    <color name="colorPrimaryDark">#D97706</color>\n' +
  '    <color name="colorAccent">#8B5CF6</color>\n' +
  '    <color name="splash_background">#F59E0B</color>\n' +
  '</resources>');

// Splash screen drawable
const drawableDir = path.join(resDir, 'drawable');
if (!fs.existsSync(drawableDir)) fs.mkdirSync(drawableDir, { recursive: true });

fs.writeFileSync(path.join(drawableDir, 'splash.xml'),
  '<?xml version="1.0" encoding="utf-8"?>\n' +
  '<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n' +
  '    <item android:drawable="@color/splash_background"/>\n' +
  '</layer-list>');

console.log('All Android resources created!');
