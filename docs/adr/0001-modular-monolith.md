# ADR 0001: Modular monolith and runtime boundaries

- Status: Accepted
- Date: 2026-12-20

## Decision
Keep the initial product as a modular monorepo and modular monolith. Use C++20 for native core/runtime primitives and React + TypeScript for Studio. Persist versioned JSON contracts; designer libraries are adapters, not the source of truth. Keep Qt/QML, Web, Go and Java behind explicit renderer or process boundaries. Marketplace packages are untrusted; executable extensions require a separately designed sandbox or process isolation boundary.

## Consequences
The first vertical slice runs locally without service orchestration. Cross-language contracts require schema and compatibility tests. Split services only when scaling, deployment or isolation needs justify it.
