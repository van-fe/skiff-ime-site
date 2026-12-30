# 轻舟输入法 (SkiffIME) 官方下载页

本仓库托管轻舟输入法（SkiffIME）的介绍页与全平台下载入口，通过 GitHub Pages 发布，安装包通过 GitHub Releases 分发。

- 在线地址：`https://van-fe.github.io/skiff-ime-site/`
- Releases：`https://github.com/van-fe/skiff-ime-site/releases`

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 页面结构 |
| `styles.css` | 视觉样式与响应式布局 |
| `app.js` | 版本配置（`RELEASE_CONFIG`）、实时候选栏体验器与交互逻辑 |
| `assets/` | 应用图标与站点 Favicon |
| `scripts/publish-release.sh` | 从 `.release-staging/` 发布或更新 GitHub Release |

## 开放 iOS TestFlight 链接

打开 [app.js](app.js)，在 `RELEASE_CONFIG.ios.testflightUrl` 中填入苹果 TestFlight 公开邀请链接（`https://testflight.apple.com/join/...`），提交并推送到 `main`。页面会自动将 iOS 按钮切换为跳转 TestFlight 的直达链接。

## 发布新版本安装包

1. 将以下 3 个文件放入 `.release-staging/`（已加入 `.gitignore`，不会提交进 Git）：
   - `SkiffIME-Windows-Setup.exe`
   - `SkiffIME-macOS.dmg`
   - `SkiffIME-Android.apk`（须为使用同一正式签名密钥签名的 APK）
2. 执行发布脚本：

   ```bash
   ./scripts/publish-release.sh v0.1.0
   ```

3. 同步更新 `app.js` 中的版本号、文件大小与 SHA-256 校验值，提交并推送到 `main`。
