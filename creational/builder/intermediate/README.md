# Intermediate Builder

Provides a SQL query builder that conditionally adds fields and clauses before materializing the final query string.

## Run

```bash
node index.js
```

## Key Ideas

- Start with defaults (select all fields) and override them through builder methods.
- Collect clauses incrementally before assembling the final string.
- Validate critical inputs such as the table name during `build()`.
