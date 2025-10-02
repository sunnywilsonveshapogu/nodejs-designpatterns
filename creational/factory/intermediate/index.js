class Payment {
  constructor(amount) {
    this.amount = amount;
  }

  process() {
    throw new Error('Implement in subclass');
  }
}

class CardPayment extends Payment {
  process() {
    console.log(`Processed card payment of $${this.amount}`);
  }
}

class CashPayment extends Payment {
  process() {
    console.log(`Processed cash payment of $${this.amount}`);
  }
}

class PaymentFactory {
  constructor() {
    this.registry = new Map();
  }

  register(type, creator) {
    this.registry.set(type, creator);
  }

  create(type, amount) {
    const creator = this.registry.get(type);
    if (!creator) {
      throw new Error(`Payment type not registered: ${type}`);
    }
    return creator(amount);
  }
}

module.exports = { PaymentFactory, CardPayment, CashPayment };

if (require.main === module) {
  const factory = new PaymentFactory();
  factory.register('card', (amount) => new CardPayment(amount));
  factory.register('cash', (amount) => new CashPayment(amount));

  const payments = [
    factory.create('card', 100),
    factory.create('cash', 50),
  ];

  payments.forEach((payment) => payment.process());
}
