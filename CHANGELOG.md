# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

### Added

- First version of the Wire integration: a send-only `communication` channel that posts Gladys messages in a Wire conversation through a Wire bot token (per-user `contact_schema`), with a "Send a test message" action and an overridable HTTPS bot API address.
- Manifest texts and documentation in English, French, German and Spanish.

### Removed

- The template demo devices, weather driver, scene trigger/action and widget.

[Unreleased]: https://github.com/gboulvin/gladys-wire/commits/main
