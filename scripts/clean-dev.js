const fs = require('fs');
const path = require('path');

// Clean development files and lock files
const cleanPaths = [
  '.next',
  'out/dev',
  'out/.next'
];

cleanPaths.forEach(cleanPath => {
  try {
    if (fs.existsSync(cleanPath)) {
      fs.rmSync(cleanPath, { recursive: true, force: true });
      console.log(`✓ Cleaned ${cleanPath}`);
    }
  } catch (error) {
    console.log(`⚠ Could not clean ${cleanPath}: ${error.message}`);
  }
});

console.log('✓ Development cleanup complete');