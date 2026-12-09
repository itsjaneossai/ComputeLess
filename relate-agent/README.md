# ComputeLess Context Graph

**An AI-efficiency agent that learns from connected task history.**

ComputeLess Context Graph is a new, standalone hackathon subproject started on December 9, 2026. It uses Relate as its primary graph store to connect user tasks, AI interactions, models and outcomes. It then queries those relationships to recommend which model has historically delivered a good result for a task, while considering estimated request size.

## Why a graph?

A flat usage log can count requests, but it does not make the relationships between a task, the prompt, the selected model and the result easy to traverse. This project models those relationships explicitly so the recommendation engine can learn from connected context.

## Graph model

- `(:User)-[:MADE]->(:Interaction)`
- `(:Interaction)-[:FOR_TASK]->(:TaskType)`
- `(:Interaction)-[:USED_MODEL]->(:Model)`
- `(:Interaction)-[:HAS_OUTCOME]->(:Outcome)`

The recommendation query traverses task → interaction → model → outcome, groups successful results by model and ranks them by average quality and average estimated tokens.

## Relate usage

- **Package:** `@relate/relate` (Node.js native client)
- **Store mode:** persistent single-file store at `data/efficiency.rl`
- **Primary operations:** transactional graph writes and parameterised Cypher queries
- **Inspect the graph:** use the Relate CLI against `data/efficiency.rl` after installing it (see below).

## Run locally

Requirements: Node.js 18+ (Node 22 recommended) and npm.

```powershell
cd relate-agent
npm install
npm start
```

Open http://localhost:3030.

The first run creates the persistent Relate store and seeds seven clearly labelled illustrative demo interactions. Subsequent runs preserve the store and do not overwrite existing data. Add interactions through the form to extend the graph.

## Inspect with the Relate CLI (optional)

Install the CLI using the official instructions at https://relatedb.ai/docs/get-started/install/ and verify it with `relate --version`.

Inspect the graph:

```powershell
relate --database .\data\efficiency.rl --read-only --mode table "MATCH (n) RETURN labels(n) AS labels, count(*) AS nodes LIMIT 20"
relate --database .\data\efficiency.rl --read-only --mode table "MATCH (i:Interaction)-[:FOR_TASK]->(t:TaskType), (i)-[:USED_MODEL]->(m:Model), (i)-[:HAS_OUTCOME]->(o:Outcome) RETURN t.name AS task, m.name AS model, o.quality AS quality ORDER BY task LIMIT 30"
```

## Data integrity and limitations

- The initial records are synthetic demonstration data, not real user telemetry.
- Token counts are user-entered estimates; the app does not claim to measure provider-wide token or energy consumption.
- Recommendations are based on the recorded task/model/outcome history. They are not guarantees of model performance.
- The local graph is stored in `data/efficiency.rl`. Back it up before moving or deleting it.
- Do not enter sensitive prompts or private data into a public demo.

## Reuse and originality disclosure

This is a new, separately runnable subproject created during the Relate by Neo4j Hackathon period. It builds on the earlier ComputeLess product idea and reuses the name/concept of AI-efficiency assistance. The existing ComputeLess Vite application and its production deployment are not modified by this subproject. All Relate graph schema, database operations, recommendation logic and interface code in this folder were created for this hackathon entry. Only this new subproject's work is intended for judging.

## AI-assisted development

AI coding assistance was used during implementation and review. The project owner is responsible for testing, correctness, licensing and the final submission.
