const EventEmitter = require('node:events');

class Connection extends EventEmitter {
  constructor(connectionFactory) {
    if (Connection.instance) {
      return Connection.instance;
    }
    super();
    this.connectionFactory = connectionFactory;
    this.connectionPromise = null;
    Connection.instance = this;
  }

  async getConnection() {
    if (!this.connectionPromise) {
      this.connectionPromise = this.connectionFactory()
        .then((conn) => {
          this.emit('connected', conn);
          return conn;
        })
        .catch((error) => {
          this.connectionPromise = null;
          this.emit('error', error);
          throw error;
        });
    }

    return this.connectionPromise;
  }
}

module.exports = Connection;

if (require.main === module) {
  const fakeConnector = async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return { status: 'connected', timestamp: Date.now() };
  };

  const connectionA = new Connection(fakeConnector);
  const connectionB = new Connection(() => Promise.reject(new Error('Should not run')));

  connectionA.on('connected', (conn) => {
    console.log('Connection established once:', conn);
  });

  connectionB.on('error', (err) => {
    console.error('Unexpected error:', err.message);
  });

  Promise.all([
    connectionA.getConnection(),
    connectionB.getConnection(),
  ]).then(([a, b]) => {
    console.log('Same instance shared across consumers:', a === b);
  });
}
