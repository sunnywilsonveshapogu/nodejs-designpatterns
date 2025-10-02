const fs = require('node:fs');
const path = require('node:path');

class ConfigSingleton {
  constructor(loader = ConfigSingleton.defaultLoader) {
    if (!ConfigSingleton.instance) {
      ConfigSingleton.instance = this;
      this.loader = loader;
      this.config = null;
    }
    return ConfigSingleton.instance;
  }

  static defaultLoader() {
    const configPath = path.join(__dirname, 'config.json');
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  }

  get(key) {
    if (!this.config) {
      this.config = this.loader();
    }
    return this.config[key];
  }
}

module.exports = ConfigSingleton;

if (require.main === module) {
  const first = new ConfigSingleton();
  const second = new ConfigSingleton();
  console.log('Config values match:', first.get('appName') === second.get('appName'));
}
