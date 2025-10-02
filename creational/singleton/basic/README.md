# Basic Singleton

Demonstrates the singleton pattern with a simple logger that shares state across imports and instantiations. The class caches the first created instance and returns it whenever the constructor is invoked again.

## Run

```bash
node index.js
```

## Key Ideas

- Store the singleton instance on the constructor itself.
- Share a mutable `messages` array across the application.
- Keep the implementation minimal for quick comprehension.
