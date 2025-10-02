# Advanced Factory

Demonstrates an abstract factory that produces families of related objects—in this case, UI components for web and mobile platforms. Each concrete factory returns matched button and checkbox implementations.

## Run

```bash
node index.js
```

## Key Ideas

- Define abstract creators to describe the required products.
- Implement concrete factories that yield platform-specific components.
- Keep client code decoupled from concrete classes by depending on the factory interface.
