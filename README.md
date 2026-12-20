# CodeLessFramework

**A graphical application maker built around features, workflows and visual interfaces.**

CodeLessFramework aims to let product builders assemble applications by selecting capabilities,
connecting workflows and composing user interfaces—without hand-writing application code for
common use cases. Developers can extend it through SDKs and a governed package marketplace.

## Product pillars
- Feature Designer: configure capabilities such as authentication, data, CRUD, messaging and integrations.
- Workflow Designer: connect triggers, conditions, actions, data operations and approvals.
- UI Designer: compose renderer-neutral pages and components for Web and Qt/QML.
- Runtime & Build: validate, preview, execute and package applications.
- Marketplace: discover, install, update and publish feature packs, workflows, UI components, themes, templates and integrations.

## Current implementation
- C++20/CMake native CLI with version, help, new, validate and inspect commands.
- Versioned project, feature, workflow, UI and package JSON Schema contracts.
- React + TypeScript Studio shell with project navigation and searchable feature catalog.
- Example package manifest, workflow graph and Inventory UAM project.
- Cross-platform native CI and Studio production-build CI.

The Studio is currently a UI scaffold; feature selections are local component state. The CLI
validator still performs basic structural checks rather than full JSON Schema validation.
Workflow execution, persistent project editing, Web/QML rendering, package installation,
signatures and sandbox enforcement are not yet implemented.

## Quick start
Native CLI:
```bash
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
ctest --test-dir build --output-on-failure
./build/codeless new ./my-app "My Application"
```

Studio:
```bash
cd studio
npm install
npm run dev
```

See architecture decisions in docs/adr and contract documentation in docs/architecture/contracts.md.

## License
MIT. See LICENSE.
