## Relate graph database

This project uses Relate through the `@relate/relate` Node.js client.

- Persistent store: `./data/efficiency.rl`
- Inspect the existing schema and data before changing graph structure.
- Use parameterised Cypher queries; do not interpolate user input into Cypher.
- Keep graph reads bounded with `LIMIT`, or use aggregates.
- The app creates the demo graph only when no Interaction nodes exist.
- Never clear, replace or re-seed an existing store without explicit approval.
- Writes that add related graph records should use a transaction and be verified with a read.
- Do not commit API keys, personal prompts or private data.
- Relate documentation: https://relatedb.ai/docs/llms.txt
