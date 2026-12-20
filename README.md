# CodeLessFramework

**A graphical application maker built around features, workflows and visual interfaces.**

CodeLessFramework aims to let product builders assemble applications by selecting capabilities, connecting workflows and composing user interfaces—without hand-writing application code for common use cases. Developers can extend the platform through SDKs and a package marketplace.

## Product pillars

- **Feature Designer:** add and configure application capabilities such as authentication, data, CRUD, messaging, reporting and integrations.
- **Workflow Designer:** connect typed triggers, conditions, actions, data operations and service calls.
- **UI Designer:** compose pages and components from a renderer-neutral UI model; target Web and Qt/QML.
- **Runtime & Build:** validate, preview, execute and package applications.
- **Marketplace:** discover, install, update and publish feature packs, workflow packs, UI components, themes, templates, integrations and runtime extensions.

## Current implementation status

This repository is at the foundation stage. The first implementation slice establishes the native C++20 project, CLI, project format draft, example project and cross-platform CI. Designers, runtime execution and Marketplace capabilities are planned in the issue tracker and will be delivered incrementally.

## Quick start

Requirements: CMake 3.20+, a C++20 compiler and Git.

```bash
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
ctest --test-dir build --output-on-failure
```

The CLI executable is named `codeless` (Windows: `codeless.exe`).

```bash
./build/codeless version
./build/codeless help
./build/codeless new ./my-app "My Application"
./build/codeless validate ./my-app
./build/codeless inspect ./my-app
```

On multi-configuration generators, the executable may be under `build/Release/`.

## Project layout

- `core/` — native core and CLI
- `schemas/` — versioned JSON contracts
- `examples/` — reference application projects
- `docs/` — architecture and contributor documentation
- `.github/workflows/` — CI automation

## Architecture principles

1. A versioned, technology-neutral Unified Application Model (UAM) is the source of truth.
2. Designer canvases are editing surfaces, not persisted domain formats.
3. UI renderers and workflow runtimes consume explicit versioned contracts.
4. Marketplace packages are untrusted inputs: validate metadata, resolve dependencies, verify integrity and enforce permissions.
5. Keep the initial system modular; introduce distributed services only where isolation or scale requires them.

## Marketplace package families

Feature packs · Workflow packs · UI components · Themes/design systems · Integrations · Runtime extensions · Project templates · Developer tools.

## Roadmap

See [the implementation issues](https://github.com/mohammad-sherafat-41/CodeLessFramework/issues) and [the product roadmap](https://github.com/mohammad-sherafat-41/CodeLessFramework/issues/1).

## License

MIT. See [LICENSE](LICENSE).
