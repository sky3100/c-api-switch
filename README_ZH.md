<div align="center">

<img src="src/icons/extracted/c-api.svg" alt="C-API.CC Logo" width="72" />

# C-API Switch

### 面向 AI 编程工具的新手友好配置管理器

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/website-c--api.cc-blue.svg)](https://c-api.cc)

**官网：** [c-api.cc](https://c-api.cc)

[English](README.md) | 中文 | [日本語](README_JA.md)

</div>

C-API Switch 是一个降低首次使用门槛的新手友好配置管理器。

本版本基于 CC Switch，保留原有配置切换能力，同时把首次配置流程简化为更适合新手的 API 密钥填写流程：

- 首页优先显示 Codex。
- 添加入口改为“添加 API 密钥”。
- 常用默认配置已预填，大多数用户只需要粘贴 API 密钥。
- 首次添加页面隐藏供应商预设、官网链接、备注、测速、API 格式等干扰项。
- 高级配置仍然可以查看和编辑，方便有经验的用户调整。
- 官网链接指向 [https://c-api.cc](https://c-api.cc)。

## C-API Switch 能做什么

C-API Switch 是一个面向 AI 编程工具的桌面配置管理器。它可以帮助用户管理和切换不同 API 服务的配置，避免手动修改多个配置文件。

它可以管理以下工具的配置：

- Claude Code
- Codex
- Gemini CLI
- OpenCode
- OpenClaw
- Hermes

主要能力：

- 保存多个 API 密钥和服务配置。
- 在支持的工具之间切换当前使用的服务配置。
- 导入本机已有配置。
- 保留通用配置的查看和编辑能力。
- 通过桌面界面管理配置，减少手动编辑 JSON、TOML、`.env` 文件的操作。
- 支持 Windows 安装版和绿色版发布。

这个版本保留这些核心能力，同时把首次使用页面做得更轻，让只需要填写 API 密钥的用户可以更快开始使用。

## 为什么做 C-API Switch

Claude Code、Gemini CLI、OpenCode、OpenClaw 等 AI 编程工具很强大，但切换 API Key、模型和服务配置时，经常需要手动修改不同位置的 `.env`、JSON、TOML 或隐藏配置文件。

C-API Switch 就是为了解决这个痛点而做的：粘贴 API Key，使用常用默认配置，然后通过桌面界面完成切换。高级配置仍然可以编辑，但不会挡在首次使用流程前面。

它也重视轻量和便携。对于公司电脑或受限环境，可以使用 Windows 绿色版，解压 zip 后直接运行，不需要传统安装流程。

## 发布文件

Windows 可以发布以下文件：

- 安装版：`C-API Switch_3.15.0_x64-setup.exe`
- 绿色版：将 `cc-switch.exe` 和 `portable.ini` 放在同一目录后压缩为 zip

绿色版标记文件：

```ini
# C-API Switch portable build marker
portable=true
```

## 本地开发

安装依赖：

```bash
pnpm install
```

开发预览：

```bash
pnpm tauri dev
```

类型检查：

```bash
pnpm run typecheck
```

发布版编译：

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm run build
```

只编译 release exe，不打安装包：

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm tauri build --no-bundle
```

## 开源说明

本项目基于 CC Switch 二次开发，遵循 MIT License。

原始版权声明保留在 [LICENSE](LICENSE) 中。
