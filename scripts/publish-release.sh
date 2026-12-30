#!/usr/bin/env bash
set -euo pipefail

TAG="${1:-v0.1.0}"
REPO="van-fe/skiff-ime-site"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STAGING="$ROOT/.release-staging"

WIN_FILE="$STAGING/SkiffIME-Windows-Setup.exe"
MAC_FILE="$STAGING/SkiffIME-macOS.dmg"
APK_FILE="$STAGING/SkiffIME-Android.apk"

for f in "$WIN_FILE" "$MAC_FILE" "$APK_FILE"; do
  if [[ ! -f "$f" ]]; then
    echo "缺少发布文件: $f" >&2
    exit 1
  fi
done

WIN_SHA="$(shasum -a 256 "$WIN_FILE" | awk '{print $1}')"
MAC_SHA="$(shasum -a 256 "$MAC_FILE" | awk '{print $1}')"
APK_SHA="$(shasum -a 256 "$APK_FILE" | awk '{print $1}')"

WIN_BYTES="$(stat -f '%z' "$WIN_FILE")"
MAC_BYTES="$(stat -f '%z' "$MAC_FILE")"
APK_BYTES="$(stat -f '%z' "$APK_FILE")"

WIN_MB="$(awk "BEGIN {printf \"%.0f MB\", $WIN_BYTES/1048576}")"
MAC_MB="$(awk "BEGIN {printf \"%.0f MB\", $MAC_BYTES/1048576}")"
APK_MB="$(awk "BEGIN {printf \"%.0f MB\", $APK_BYTES/1048576}")"

NOTES_FILE="$(mktemp)"
trap 'rm -f "$NOTES_FILE"' EXIT

cat > "$NOTES_FILE" <<EOF
轻舟输入法 (SkiffIME) ${TAG} 桌面与移动端安装包。iOS 端通过 Apple TestFlight 分发。

| 平台 | 文件 | 大小 | SHA-256 |
| --- | --- | --- | --- |
| Windows (x64) | \`SkiffIME-Windows-Setup.exe\` | ${WIN_MB} | \`${WIN_SHA}\` |
| macOS (Universal, 已公证) | \`SkiffIME-macOS.dmg\` | ${MAC_MB} | \`${MAC_SHA}\` |
| Android (已签名) | \`SkiffIME-Android.apk\` | ${APK_MB} | \`${APK_SHA}\` |

### 安装与升级提示
- **Windows**：双击 \`SkiffIME-Windows-Setup.exe\` 一键安装或升级（保留个人词库与设置），可在系统「已安装的应用」或开始菜单卸载。
- **macOS**：打开 \`SkiffIME-macOS.dmg\` 并运行「安装轻舟输入法」，支持一键安装、保留词库升级与卸载；镜像已通过 Apple 签名与公证，兼容 Apple Silicon 与 Intel。
- **Android**：下载 \`SkiffIME-Android.apk\` 并允许安装未知应用，打开应用启用并设为默认输入法。
EOF

if gh release view "$TAG" -R "$REPO" >/dev/null 2>&1; then
  echo "Release $TAG 已存在，正在覆盖上传资产..."
  gh release upload "$TAG" "$WIN_FILE" "$MAC_FILE" "$APK_FILE" -R "$REPO" --clobber
  gh release edit "$TAG" -R "$REPO" --title "轻舟输入法 ${TAG}" --notes-file "$NOTES_FILE"
else
  echo "正在创建 Release $TAG 并上传资产..."
  gh release create "$TAG" "$WIN_FILE" "$MAC_FILE" "$APK_FILE" \
    -R "$REPO" \
    --title "轻舟输入法 ${TAG}" \
    --notes-file "$NOTES_FILE"
fi

echo "发布完成：https://github.com/${REPO}/releases/tag/${TAG}"
