# Architecture overview

## Current foundation

The first repository slice deliberately starts with a small native C++20 CLI and versioned JSON contracts. It does not yet claim to implement the graphical designers, workflow execution or marketplace server.

## Intended system shape

```text
Studio (Web / Desktop)
  Feature Designer | Workflow Designer | UI Designer | Marketplace
                         |
                  Unified Application Model
                         |
       Validation | Dependency Resolution | Compiler
                         |
        Runtime | Renderers | Build & Deployment
                         |
        Web | Qt/QML | Server | Embedded (future)
```

## Model ownership

The Unified Application Model (UAM) is the durable source of truth. Editor state, graph-canvas coordinates and renderer-specific implementation details must not become the canonical application format.

## Marketplace package model

All installable extensions use a common package identity and manifest, with typed payloads:
- feature packs
- workflow packs
- UI components
- themes and design systems
- integrations/connectors
- runtime extensions
- project templates
- developer tools

The package manager must resolve versions and dependencies before installation. Package content is untrusted. Future runtime extensions must execute through a constrained WASI host or isolated worker process rather than being loaded arbitrarily into the Studio process.

## Technology boundaries

- C++20/23: native model services, CLI, compiler/runtime core.
- TypeScript: Studio shell and Web renderer.
- React Flow: initial workflow canvas interaction layer only; persisted workflow graphs use a framework-owned schema.
- Qt 6 / QML: native UI renderer.
- Go and Java: optional out-of-process workers and integrations behind versioned service contracts.
- JSON Schema: authoring and package contracts.
- CMake/Ninja: native build system.

## Near-term vertical slice

Create a small inventory application by selecting a data/CRUD feature, defining a Product entity, composing CRUD workflows, designing a list/form UI, binding UI actions and previewing the result. Marketplace packages should power the same feature/node/component contracts used by first-party built-ins.
