#!/usr/bin/env bash
set -euo pipefail

TAG="${1:-v0.1.0}"
REPO="van-fe/skiff-ime-site"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STAGING="$ROOT/.release-staging"

WIN_FILE="$STAGING/SkiffIME-Windows-x64.zip"
MAC_FILE="$STAGING/SkiffIME-macOS.zip"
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
| Windows (x64) | \`SkiffIME-Windows-x64.zip\` | ${WIN_MB} | \`${WIN_SHA}\` |
| macOS | \`SkiffIME-macOS.zip\` | ${MAC_MB} | \`${MAC_SHA}\` |
| Android (已签名) | \`SkiffIME-Android.apk\` | ${APK_MB} | \`${APK_SHA}\` |

### 安装提示
- **Windows**：解压后运行 \`install-windows-ime.cmd\`；后续更新可运行 \`update-windows-ime.cmd\` 无感热更新。
- **macOS**：解压后将 \`SkiffIME.app\` 移至 \`~/Library/Input Methods/\`，注销重登后在系统设置中添加「轻舟输入法」。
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
