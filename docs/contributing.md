# Contributing

## Development setup

Install Git, CMake 3.20 or newer, and a C++20 compiler.

```bash
cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build --config Debug
ctest --test-dir build --output-on-failure
```

## Contribution rules

- Keep pull requests focused and reviewable.
- Add tests for behavior and failure cases.
- Update schemas and documentation alongside contract changes.
- Do not persist editor-library-specific state as the canonical UAM.
- Do not load untrusted extension code into the Studio process.
- Avoid committing credentials, tokens, private keys or generated build artifacts.

## Commit style

Use concise imperative messages, for example: `Add initial project schema`.
