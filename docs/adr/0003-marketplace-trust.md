# ADR 0003: Marketplace trust model

- Status: Accepted
- Date: 2026-12-20

Marketplace packages are data by default. An installer must validate manifests, compatibility, dependency constraints, archive paths and integrity before writing files. Publisher signatures and revocation are required before public marketplace execution is enabled. Never load arbitrary package scripts or native libraries into Studio. Runtime extensions require explicit permissions and an isolated WASI or process host.

This repository currently provides contract examples only; it does not claim a secure installer, signature verification or sandbox host.
