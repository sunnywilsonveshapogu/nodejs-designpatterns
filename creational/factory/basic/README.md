# Basic Factory

Introduces the factory pattern using a single function that creates different notification objects based on the requested type.

## Run

```bash
node index.js
```

## Key Ideas

- Use a switch statement to centralize construction logic.
- Return simple objects that expose a common interface (`send`).
- Provide a clear error when an unknown type is requested.
