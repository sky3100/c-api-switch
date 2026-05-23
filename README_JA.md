<div align="center">

<img src="src/icons/extracted/c-api.svg" alt="C-API.CC Logo" width="72" />

# C-API Switch

### AI コーディングツール向けの初心者にやさしい設定管理ツール

[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-orange.svg)](https://tauri.app/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/website-c--api.cc-blue.svg)](https://c-api.cc)

**Website:** [c-api.cc](https://c-api.cc)

[English](README.md) | [中文](README_ZH.md) | 日本語

</div>

C-API Switch は、初回セットアップの負担を減らすことに重点を置いた初心者にやさしい設定管理ツールです。

この版は CC Switch をベースにしており、元の設定切り替え機能を維持しつつ、初めて使うユーザー向けに API キー入力フローを簡略化しています。

- ホーム画面では Codex を先頭に表示します。
- 追加フローは API キー入力を中心に簡略化されています。
- 一般的な既定設定はあらかじめ入力されており、多くのユーザーは API キーを貼り付けるだけで始められます。
- 初回設定画面では、プリセット、公式サイト URL、メモ、速度テスト、API 形式などの項目を非表示にしています。
- 高度な設定は必要に応じて確認・編集できます。
- 公式サイトリンクは [https://c-api.cc](https://c-api.cc) を指します。

## C-API Switch でできること

C-API Switch は、AI コーディングツール向けのデスクトップ設定管理ツールです。複数の設定ファイルを手動で編集せずに、API プロバイダー設定を管理・切り替えできます。

対応する設定:

- Claude Code
- Codex
- Gemini CLI
- OpenCode
- OpenClaw
- Hermes

主な機能:

- 複数の API キーとプロバイダー設定を保存できます。
- 対応ツールで使用するプロバイダーを切り替えられます。
- 既存のローカル設定をインポートできます。
- 共通設定を確認・編集できます。
- JSON、TOML、`.env` を手動編集せず、デスクトップ UI から設定を管理できます。
- Windows のインストーラー版とポータブル版を配布できます。

この版では、これらの基本機能を維持しながら、API キーを貼り付けるだけで始めたいユーザー向けに初回セットアップ画面を軽くしています。

## リリースファイル

Windows 向けには次のファイルを配布できます。

- インストーラー: `C-API Switch_3.15.0_x64-setup.exe`
- ポータブル版: `cc-switch.exe` と `portable.ini` を同じフォルダーに置いて zip 化

ポータブル版のマーカーファイル:

```ini
# C-API Switch portable build marker
portable=true
```

## 開発

依存関係をインストール:

```bash
pnpm install
```

開発モード:

```bash
pnpm tauri dev
```

型チェック:

```bash
pnpm run typecheck
```

リリースビルド:

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm run build
```

インストーラーを作らず release exe だけをビルド:

```powershell
$env:RUSTUP_TOOLCHAIN='stable'; pnpm tauri build --no-bundle
```

## ライセンス

このプロジェクトは CC Switch をベースにしており、MIT License の下で配布されます。

元の著作権表示は [LICENSE](LICENSE) に保持されています。
