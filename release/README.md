# cc-switch.exe 发布说明

本目录用于直接上传单文件版 `cc-switch.exe`。

- 文件：`cc-switch.exe`
- 版本：`3.15.0`
- 来源提交：`fe2af774 Update default C-API base URL`
- 构建命令：`pnpm tauri build --no-bundle --ci`
- 构建说明：只生成主程序 EXE，不生成 MSI/NSIS 安装包。
- SHA256：`B54C22D61746FCA361C7D80BF9696FA3306B23A857C1CD5C0D46AC0C56C324FB`

本次版本已将默认 `base_url` 从 `https://c-api.cc/v1` 改为 `https://c-api.cc`。
