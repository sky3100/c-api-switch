<div align="center">

<img src="src/icons/extracted/c-api.svg" alt="C-API.CC Logo" width="72" />

# C-API Switch

### A beginner-friendly configuration manager for AI coding tools

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/website-c--api.cc-blue.svg)](https://c-api.cc)

**Website:** [c-api.cc](https://c-api.cc)

English | [中文](README_ZH.md) | [日本語](README_JA.md)

</div>

A beginner-friendly configuration manager focused on reducing the first-time setup cost.

This edition is based on CC Switch and keeps its switching and configuration logic, while making the initial setup flow easier for new users:

- Codex is shown first on the home screen.
- The add flow is simplified to an API key setup.
- Common defaults are prefilled so most users only need to paste an API key.
- Provider presets and advanced fields are hidden from the first-time setup screen.
- Advanced configuration is still visible and editable when needed.
- The main website link points to [https://c-api.cc](https://c-api.cc).

## What C-API Switch Does

C-API Switch is a desktop configuration manager for AI coding tools. It helps users manage and switch API provider settings without manually editing multiple config files.

It can manage configurations for:

- Claude Code
- Codex
- Gemini CLI
- OpenCode
- OpenClaw
- Hermes

Main capabilities:

- Save multiple API keys and provider configurations.
- Switch the active provider for supported tools.
- Import an existing local configuration.
- Keep common configuration visible and editable.
- Manage related settings from a desktop UI instead of editing JSON, TOML, or `.env` files by hand.
- Provide both installer and portable Windows builds.

This beginner edition keeps those core capabilities, while making the first setup screen much lighter for users who only need to paste an API key and start using the tool.

## Why C-API Switch Exists

AI coding tools such as Claude Code, Gemini CLI, OpenCode, and OpenClaw are powerful, but switching their API keys, models, and provider settings often means editing different `.env`, JSON, TOML, or hidden config files by hand.

C-API Switch was built to make that workflow simpler: paste an API key, use sensible defaults, and switch configurations from a desktop UI. Advanced settings are still available, but they do not block the first setup flow.

It is also designed to be lightweight and portable. For company PCs or restricted environments, the portable Windows build can be used by unpacking a zip file, without a traditional installer.

## Downloads

For Windows releases, provide one or both of the following artifacts:

- Installer: `C-API Switch_3.15.0_x64-setup.exe`
- Portable zip: include `cc-switch.exe` and `portable.ini` in the same folder

Portable marker:

```ini
# C-API Switch portable build marker
portable=true
```

## Development

Install dependencies:

```bash
pnpm install
```

Run in development mode:

```bash
pnpm tauri dev
```

Run type checks:

```bash
pnpm run typecheck
```

Build a release package:

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm run build
```

Build only the release executable without installers:

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm tauri build --no-bundle
```

## License

This project is based on CC Switch and is distributed under the MIT License.

Original copyright notice is preserved in [LICENSE](LICENSE).
