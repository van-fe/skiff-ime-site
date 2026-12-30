# 轻舟输入法 (SkiffIME) 官网与下载中心

本仓库托管轻舟输入法（SkiffIME）的多页官网，通过 GitHub Pages 发布，安装包通过 GitHub Releases 分发。

- 在线地址：`https://van-fe.github.io/skiff-ime-site/`
- Releases：`https://github.com/van-fe/skiff-ime-site/releases`

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页：主视觉、实时候选栏体验器、四端概览与核心能力 |
| `download.html` | 下载中心：四端直链、规格对比、SHA-256 校验与安装/升级/卸载指引 |
| `features.html` | 功能与技巧：输入模式、7 套双拼方案速查、拼写 Plus、10 套双模式皮肤预览 |
| `faq.html` | 隐私与常见问题：离线安全说明、权限与故障排查 |
| `privacy.html` | 隐私政策：四端数据处理、权限用途、用户控制与英文摘要（供 iOS TestFlight 提审） |
| `changelog.html` | 更新日志：各版本发布记录 |
| `release-config.js` | 全站共享的版本号、安装包直链、大小、SHA-256 与 iOS TestFlight 链接 |
| `i18n.js` | 中英文国际化词典、浏览器语言自动识别、手动切换持久化与 `?lang=` 参数支持 |
| `site.js` | 共享交互逻辑（平台识别、候选栏演示、双拼切换、皮肤预览、校验值复制） |
| `styles.css` | 统一视觉样式与响应式布局 |
| `assets/` | 应用图标与站点 Favicon |
| `scripts/publish-release.sh` | 从 `.release-staging/` 发布或更新 GitHub Release |

## 中英文切换

站点默认按浏览器偏好语言（`navigator.languages`）自动切换中文或英文（非中文/英文浏览器默认显示英文）。访问者也可通过页面顶部右上角的 **中文 / EN** 按钮手动切换（选择保存在 `localStorage`），或在 URL 后附加 `?lang=en` / `?lang=zh` 强制预览指定语言。

## 开放 iOS TestFlight 链接

打开 [release-config.js](release-config.js)，在 `ios.testflightUrl` 中填入苹果 TestFlight 公开邀请链接（`https://testflight.apple.com/join/...`），提交并推送到 `main`。首页与下载中心会自动切换为直达安装按钮。

## 发布新版本安装包

1. 将以下 3 个文件放入 `.release-staging/`（已加入 `.gitignore`，不会提交进 Git）：
   - `SkiffIME-Windows-Setup.exe`
   - `SkiffIME-macOS.dmg`
   - `SkiffIME-Android.apk`（须为使用同一正式签名密钥签名的 APK）
2. 执行发布脚本：

   ```bash
   ./scripts/publish-release.sh v0.1.0
   ```

3. 同步更新 [release-config.js](release-config.js) 中的版本号、文件大小与 SHA-256 校验值，并在 [changelog.html](changelog.html) 补充本版说明，提交推送到 `main`。
