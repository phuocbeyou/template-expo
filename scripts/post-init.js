const fs = require('fs');
const path = require('path');


/**
 * Post-initialization script for Expo Managed Template.
 * This automates renaming and prepares native directories.
 */
const projectName = path.basename(process.cwd());

if (projectName === 'debt-flow' || projectName === 'expo-template-debt-flow') {
  console.log('Skipping rename, project name matches template name.');
  process.exit(0);
}

console.log(`🚀 Initializing template for ${projectName}...`);

const appJsonPath = path.join(process.cwd(), 'app.json');
if (fs.existsSync(appJsonPath)) {
  const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
  
  // Set basic app info
  appJson.expo.name = projectName;
  appJson.expo.slug = projectName;
  appJson.expo.scheme = projectName.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Set dynamic identifiers (Edit these to match your standard!)
  const identifier = `com.yourcompany.${projectName.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  appJson.expo.ios.bundleIdentifier = identifier;
  appJson.expo.android.package = identifier;

  fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2));
  console.log('✅ Updated app.json with your dynamic identifiers.');
}

const packageJsonPath = path.join(process.cwd(), 'package.json');
if (fs.existsSync(packageJsonPath)) {
  const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  pkg.name = projectName;
  delete pkg.private; 
  fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2));
  console.log('✅ Updated package.json.');
}

console.log('\n✨ Template initialized successfully!');
console.log('----------------------------------------------------');
console.log('💡 TIP: To generate your Android/iOS folders with your custom naming, run:');
console.log(`\x1b[36m   npx expo prebuild\x1b[0m`);
console.log('----------------------------------------------------\n');

