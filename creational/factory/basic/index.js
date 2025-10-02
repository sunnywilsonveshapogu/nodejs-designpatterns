function createNotification(type, message) {
  switch (type) {
    case 'email':
      return { type, message, send: () => console.log(`[email] ${message}`) };
    case 'sms':
      return { type, message, send: () => console.log(`[sms] ${message}`) };
    default:
      throw new Error(`Unknown notification type: ${type}`);
  }
}

module.exports = { createNotification };

if (require.main === module) {
  const email = createNotification('email', 'Welcome aboard');
  const sms = createNotification('sms', '2FA code: 123456');

  email.send();
  sms.send();
}
