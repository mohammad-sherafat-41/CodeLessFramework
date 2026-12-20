# ADR 0002: Unified Application Model contracts

- Status: Accepted
- Date: 2026-12-20

A project document is the authoritative source for application intent. It references feature instances and workflow documents and embeds renderer-neutral UI definitions. Studio canvases and renderer component trees are transient views.

Contracts are versioned independently: project, feature, workflow, UI and package. Breaking changes require explicit deterministic migrations and tests. Workflow edge endpoints must resolve to node IDs; IDs are unique within each document. Schemas describe structure, not execution safety.
