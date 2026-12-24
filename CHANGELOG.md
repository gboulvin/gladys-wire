# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-10

### Added

- First version of the Wire integration: a send-only `communication` channel that posts Gladys messages in a Wire conversation through a Wire bot token (per-user `contact_schema`), with a "Send a test message" action and an overridable HTTPS bot API address.
- Manifest texts and documentation in English, French, German and Spanish.

### Removed

- The template demo devices, weather driver, scene trigger/action and widget.

[Unreleased]: https://github.com/gboulvin/gladys-wire/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-wire/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-wire/releases/tag/v1.1.0
