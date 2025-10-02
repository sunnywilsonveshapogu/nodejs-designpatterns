# Advanced Singleton

Models a singleton that wraps asynchronous connection setup. It exposes an event emitter so consumers can react to `connected` or `error` events and shares the same pending promise across callers.

## Run

```bash
node index.js
```

## Key Ideas

- Cache the promise, not just the resolved value, to coalesce concurrent requests.
- Emit lifecycle events to notify interested subscribers.
- Reset the cached promise when the connection attempt fails.
