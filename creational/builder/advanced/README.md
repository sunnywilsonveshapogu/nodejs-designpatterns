# Advanced Builder

Implements an immutable report builder backed by a director that can orchestrate complex build sequences such as executive and technical reports.

## Run

```bash
node index.js
```

## Key Ideas

- Freeze finished objects to guarantee immutability once built.
- Reuse the same builder through the director while resetting state between builds.
- Demonstrate how directors encapsulate predefined construction recipes.
