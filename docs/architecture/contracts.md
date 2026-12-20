# Authoring contracts

Contracts use JSON Schema Draft 2020-12 and are versioned independently.

| Contract | Schema | Purpose |
|---|---|---|
| Project/UAM | [project](../../schemas/project.schema.json) | Application identity and composition |
| Feature instance | [feature](../../schemas/feature.schema.json) | Configured capability |
| Workflow | [workflow](../../schemas/workflow.schema.json) | Typed graph nodes and edges |
| UI | [ui](../../schemas/ui.schema.json) | Renderer-neutral pages and components |
| Marketplace package | [package](../../schemas/package.schema.json) | Package metadata, dependencies and permissions |

Schema validation checks structure, not runtime safety. Workflow validation must additionally
check unique node/edge IDs and reject dangling edge endpoints. Cycles require an explicit,
bounded loop contract before execution. Marketplace permissions and signatures are enforced
by runtime/installer components, not by JSON Schema.
