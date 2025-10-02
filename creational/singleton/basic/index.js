class BasicLogger {
  constructor() {
    if (BasicLogger.instance) {
      return BasicLogger.instance;
    }
    this.messages = [];
    BasicLogger.instance = this;
  }

  log(message) {
    const entry = `[basic] ${new Date().toISOString()} ${message}`;
    this.messages.push(entry);
    console.log(entry);
  }
}

module.exports = BasicLogger;

if (require.main === module) {
  const loggerA = new BasicLogger();
  const loggerB = new BasicLogger();

  loggerA.log("Logger initialized");
  loggerB.log(`Instances are the same: ${loggerA === loggerB}`);
}
