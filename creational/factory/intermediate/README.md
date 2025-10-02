# Intermediate Factory

Explores a registry-based factory that can produce different payment strategies. Types are registered at runtime, making the factory extensible without modifying its internals.

## Run

```bash
node index.js
```

## Key Ideas

- Define a common base class to enforce a shared interface.
- Maintain a registry of creator functions keyed by payment type.
- Separate type registration from object creation for flexibility.
