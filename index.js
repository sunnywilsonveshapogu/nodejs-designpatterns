const path = require('node:path');

const patterns = {
  singleton: {
    basic: path.join(__dirname, 'creational', 'singleton', 'basic', 'index.js'),
    intermediate: path.join(__dirname, 'creational', 'singleton', 'intermediate', 'index.js'),
    advanced: path.join(__dirname, 'creational', 'singleton', 'advanced', 'index.js'),
  },
  factory: {
    basic: path.join(__dirname, 'creational', 'factory', 'basic', 'index.js'),
    intermediate: path.join(__dirname, 'creational', 'factory', 'intermediate', 'index.js'),
    advanced: path.join(__dirname, 'creational', 'factory', 'advanced', 'index.js'),
  },
  builder: {
    basic: path.join(__dirname, 'creational', 'builder', 'basic', 'index.js'),
    intermediate: path.join(__dirname, 'creational', 'builder', 'intermediate', 'index.js'),
    advanced: path.join(__dirname, 'creational', 'builder', 'advanced', 'index.js'),
  },
};

console.log('Available examples by pattern level:');
for (const [pattern, levels] of Object.entries(patterns)) {
  console.log(`- ${pattern}`);
  for (const [level, filePath] of Object.entries(levels)) {
    console.log(`  - ${level}: ${filePath}`);
  }
}

module.exports = patterns;
