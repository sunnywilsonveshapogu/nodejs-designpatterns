# Intermediate Singleton

Illustrates a lazy-loading configuration singleton. The first call to `get()` loads `config.json` from disk, caches it, and shares the same data for all subsequent calls.

## Run

```bash
node index.js
```

## Key Ideas

- Delay expensive I/O until it is actually needed.
- Allow custom loaders for easier testing or alternate data sources.
- Ensure that re-instantiating the class returns the original instance.
