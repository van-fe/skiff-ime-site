(() => {
  "use strict";

  const STORAGE_KEY = "skiff_lang";
  const RELEASE_VERSION = (window.SKIFF_RELEASE && window.SKIFF_RELEASE.version) || "v0.1.1";

  const PAGE_META = {
    home: {
      title: "SkiffIME — Cross-Platform Offline Chinese IME",
      description:
        "SkiffIME is a lightweight, offline-first Chinese input method across Windows, macOS, Android, and iOS. All four platforms bundle a full 1.9M-entry lexicon for fast, private local typing.",
    },
    download: {
      title: "Downloads — SkiffIME",
      description:
        "Download the Windows installer, Apple-notarized macOS DMG, signed Android APK, and view iOS TestFlight beta details.",
    },
    features: {
      title: "Features & Tips — SkiffIME",
      description:
        "Explore SkiffIME input modes, 7 Shuangpin layouts, Spelling Plus quick syntax, 10 dual-mode desktop skins, and on-device smart typing features.",
    },
    faq: {
      title: "Privacy & FAQ — SkiffIME",
      description:
        "Learn about SkiffIME offline privacy, local data protection, system permissions, upgrades, dictionary imports, and iOS TestFlight FAQs.",
    },
    privacy: {
      title: "Privacy Policy — SkiffIME",
      description:
        "SkiffIME Privacy Policy covering data handling, system permissions, optional network access, and user controls across iOS, macOS, Windows, and Android.",
    },
    changelog: {
      title: "Changelog — SkiffIME",
      description:
        "Release notes and platform updates for official SkiffIME builds.",
    },
  };

  const TEXT = {
    // Common
    "common.brandName": "SkiffIME",
    "common.brandSub": "Chinese IME",
    "common.nav.home": "Home",
    "common.nav.download": "Download",
    "common.nav.features": "Features",
    "common.nav.faq": "Privacy & FAQ",
    "common.nav.changelog": "Changelog",
    "common.footer.brand": "SkiffIME",
    "common.footer.download": "Download",
    "common.footer.features": "Features",
    "common.footer.faq": "Privacy & FAQ",
    "common.footer.privacy": "Privacy Policy",
    "common.footer.changelog": "Changelog",
    "common.footer.repo": "Site Repository",
    "common.copy": "Copy",

    // Home
    "home.hero.title": "Swift as a Skiff",
    "home.hero.desc":
      "A lightweight, fast, offline-first Chinese input method built for Windows, macOS, Android, and iOS. Complete pinyin, handwriting, and voice input locally—your keystrokes and dictionaries stay on your device by default.",
    "home.hero.ctaPrimary": "Go to Downloads",
    "home.hero.ctaSecondary": "View All 4 Platforms",
    "home.hero.note":
      `Current release ${RELEASE_VERSION} — direct installers for Windows, macOS, and Android, plus iOS TestFlight beta.`,
    "home.pg.mode.quanpin": "Quanpin",
    "home.pg.mode.calc": "Calculator",
    "home.pg.mode.fx": "FX Convert",
    "home.pg.mode.umode": "U Radical",
    "home.pg.mode.xiaohe": "Xiaohe",
    "home.pg.mode.t9": "T9 9-Key",
    "home.pg.scratchpadPlaceholder": "Click a candidate below or press 1–5 to commit",
    "home.pg.backspace": "Backspace",
    "home.pg.clear": "Clear",
    "home.pg.inputLabel": "Type Pinyin, math, conversion, or U-mode radicals",
    "home.platforms.title": "Four Platforms",
    "home.platforms.desc":
      "Native graphical installers for Windows and macOS, signed APK for Android, and Apple TestFlight for iOS.",
    "home.platforms.link": "View checksums & install guides",
    "home.core.title": "Core Capabilities",
    "home.core.desc":
      "Consistent typing experience across desktop and mobile, balancing instant response with light resource usage.",
    "home.core.link": "Explore Shuangpin layouts & features",
    "home.core.r1.dt": "High-Speed Native Engine & 1.9M Lexicon",
    "home.core.r1.dd":
      "Built for instant response with a compact, full 1.9M-entry offline lexicon bundled on all four platforms—ready to type right away with no network delay.",
    "home.core.r2.dt": "Full Pinyin Modes & Mixed Input",
    "home.core.r2.dd":
      "Supports Quanpin, Jianpin initials, 7 Shuangpin layouts, T9 9-Key, 18 fuzzy pinyin pairs, real-time Traditional/Simplified conversion, Quanpin U-mode radical/stroke lookup, and mixed Chinese-English-number typing.",
    "home.core.r3.dt": "Spelling Plus & Domain Packs",
    "home.core.r3.dd":
      "Inline calculator with RMB uppercase output, multi-currency and unit conversion, quick date/time triggers, emoji suggestions, and 8 optional domain lexicons covering medicine, IT, finance, law, and more.",
    "home.core.r4.dt": "On-Device Smart Prediction, Handwriting & Voice",
    "home.core.r4.dd":
      "All four platforms include offline smart prediction and handwriting recognition. Android also supports on-demand offline voice input so your audio never leaves your phone.",
    "home.core.r5.dt": "Local Privacy & Encrypted Sync",
    "home.core.r5.dd":
      "Core typing runs completely offline with zero keystroke uploads. Local learning data and migration backups are encrypted, with optional encrypted sync over your local network.",
    "home.callout.title": `Get started with SkiffIME ${RELEASE_VERSION}`,
    "home.callout.desc":
      "All installers are distributed via direct GitHub Releases links with SHA-256 checksums.",
    "home.callout.primary": "Go to Downloads",
    "home.callout.secondary": "Privacy & Permissions",

    // Download
    "download.head.title": "Download SkiffIME",
    "download.head.desc":
      `Current release ${RELEASE_VERSION}. Direct GitHub Releases installers for Windows, macOS, and Android; iOS is currently distributed via Apple TestFlight.`,
    "download.head.releaseBtn": "View Release Details",
    "download.tf.title": "iOS TestFlight Beta",
    "download.tf.body1":
      "iOS is currently distributed exclusively via Apple TestFlight. Once the public invite link opens, it will appear right on this page. Install Apple's TestFlight app from the App Store, then open the invite link to join the beta and install SkiffIME.",
    "download.tf.body2":
      "Targets iOS 15.0 and later. The keyboard extension bundles the full 1.9M offline lexicon, on-device smart prediction, and handwriting recognition—full offline typing works without enabling Full Access.",
    "download.tf.close": "Close",
    "download.spec.title": "Platform Comparison",
    "download.spec.desc":
      "All four platforms bundle the full 1.9M-entry offline lexicon for fast, network-free typing.",
    "download.spec.th.platform": "Platform",
    "download.spec.th.req": "Requirements",
    "download.spec.th.format": "Format",
    "download.spec.th.dict": "Offline Lexicon",
    "download.spec.th.ai": "On-Device Features",
    "download.spec.th.upgrade": "Upgrade & Uninstall",
    "download.spec.th.sign": "Signing",
    "download.spec.win.req": "Windows 10 / 11 (64-bit)",
    "download.spec.win.dict": "1.9M entries",
    "download.spec.win.ai": "Smart prediction, handwriting",
    "download.spec.win.upgrade": "In-place upgrade; uninstall from Apps or Start Menu",
    "download.spec.win.sign": "No extra runtime required",
    "download.spec.mac.req": "macOS 13+ (Apple Silicon / Intel)",
    "download.spec.mac.dict": "1.9M entries",
    "download.spec.mac.ai": "Smart prediction, 10 dual-mode skins",
    "download.spec.mac.upgrade": "Run installer for one-click upgrade or uninstall",
    "download.spec.mac.sign": "Developer ID signed & Apple notarized",
    "download.spec.and.req": "Android 8.0+",
    "download.spec.and.dict": "1.9M entries",
    "download.spec.and.ai": "Smart prediction, handwriting, offline voice",
    "download.spec.and.upgrade": "Install newer APK over existing; uninstall in System Settings",
    "download.spec.and.sign": "Release signed APK",
    "download.spec.ios.req": "iOS 15.0+, iPhone / iPad",
    "download.spec.ios.format": "Apple TestFlight",
    "download.spec.ios.dict": "1.9M entries",
    "download.spec.ios.ai": "Smart prediction, handwriting",
    "download.spec.ios.upgrade": "Update via TestFlight; long-press icon to remove",
    "download.spec.ios.sign": "App Store Connect beta signing",
    "download.install.title": "Install, Upgrade & Uninstall",
    "download.install.desc":
      "Follow the steps for first-time installation or in-place upgrades on each platform.",
    "download.install.win.s2":
      "When an older version is detected, re-running the new installer switches to Upgrade / Repair mode and keeps your personal lexicon and settings.",
    "download.install.mac.s2":
      "Launch the installer inside the image and click Install Now to register and enable SkiffIME automatically—no manual copying or reboot needed.",
    "download.install.mac.s3":
      "When an older version is present, the installer automatically offers one-click Upgrade (preserving your dictionary and preferences) or Uninstall.",
    "download.install.and.s2":
      "Open SkiffIME and follow the prompt to enable and select it as your default keyboard in system settings.",
    "download.install.and.s3":
      "Install future APK releases directly over the existing app to upgrade. For offline voice typing, open Settings → Offline Voice Input to download or import voice packs.",
    "download.install.ios.s1":
      "Install Apple's official TestFlight app from the App Store.",
    "download.install.ios.s2":
      "Once the public TestFlight invite link is listed on this page, tap it to open TestFlight and accept the beta invite.",
    "download.install.ios.s3":
      "After installation, go to Settings → General → Keyboard → Keyboards → Add New Keyboard and add SkiffIME. Full Access is not required for offline typing.",
    "download.verify.title": "Verify Installer Integrity",
    "download.verify.desc":
      "Compare the output below with the SHA-256 checksum shown on each download card to verify file integrity.",

    // Features
    "features.head.title": "Features & Tips",
    "features.head.desc":
      "All platforms share the same typing rules, Spelling Plus tools, and domain lexicons for a seamless switch between devices.",
    "features.jump.modes": "Input Modes",
    "features.jump.shuangpin": "Shuangpin",
    "features.jump.spellingPlus": "Spelling Plus",
    "features.jump.skins": "Desktop Skins",
    "features.jump.onDevice": "On-Device & Sync",
    "features.modes.title": "Input Modes",
    "features.modes.desc":
      "Consistent rules and candidate behavior across Windows, macOS, Android, and iOS.",
    "features.modes.r1.dt": "Quanpin & Jianpin",
    "features.modes.r2.dt": "T9 9-Key",
    "features.modes.r2.dd":
      "Designed for comfortable one-handed typing on phones, with full-sentence pinyin recognition, Jianpin shortcuts, and smart English prefix completion.",
    "features.modes.r3.dt": "18 Fuzzy Pinyin Pairs",
    "features.modes.r3.lead":
      "Toggle initial and final fuzzy rules independently to match regional pronunciation:",
    "features.modes.r4.dt": "U-Mode Radical & Stroke Lookup",
    "features.modes.r5.dt": "Traditional Chinese & Mixed Input",
    "features.modes.r5.dd":
      "Real-time Traditional Chinese output, mixed Chinese-English typing with automatic bidirectional spacing, Shift uppercase preservation, and common alphanumeric terms.",
    "features.modes.r6.dt": "8 Domain Lexicon Packs",
    "features.modes.r6.dd":
      "Toggle optional specialty packs covering clinical medicine, software/AI, finance & audit, law, advanced math/science, civil engineering, history/humanities, and gaming/esports.",
    "features.sp.title": "7 Shuangpin Layouts",
    "features.sp.desc":
      "Quick reference for all 7 supported Shuangpin keyboard layouts.",
    "features.sp.tab.xiaohe": "Xiaohe",
    "features.sp.tab.ziranma": "Ziranma",
    "features.sp.tab.microsoft": "Microsoft",
    "features.sp.tab.sougou": "Sogou",
    "features.sp.tab.zhinengabc": "Zhineng ABC",
    "features.sp.tab.pinyinjiajia": "Pinyin Jiajia",
    "features.sp.tab.ziguang": "Ziguang",
    "features.plus.title": "Spelling Plus Quick Reference",
    "features.plus.desc":
      "Calculate, convert, insert timestamps, and pair brackets directly inside any text field.",
    "features.plus.th.cap": "Feature",
    "features.plus.th.in": "Example Input",
    "features.plus.th.out": "Candidate Output",
    "features.plus.th.note": "Notes",
    "features.plus.r1.c": "Inline Math",
    "features.plus.r1.n":
      "Supports +, −, ×, ÷, parentheses, exponent, modulo, plus RMB uppercase",
    "features.plus.r2.c": "Currency Conversion",
    "features.plus.r3.c": "Weight & Length",
    "features.plus.r4.c": "Temp & Storage",
    "features.plus.r5.c": "Date & Time",
    "features.plus.r5.n": "ISO, slash, Chinese date formats, and full timestamps",
    "features.plus.r6.c": "Emoji & Paired Punctuation",
    "features.plus.r6.o": "😊 and automatic cursor centering",
    "features.plus.r6.n":
      "Built-in emoji/kaomoji lookup; desktop auto-centers cursor between paired symbols",
    "features.skins.title": "10 Dual-Mode Desktop Skins",
    "features.skins.desc":
      "macOS and Windows share 10 dual-mode candidate window themes that follow your system Light/Dark appearance.",
    "features.skins.light": "Light",
    "features.skins.dark": "Dark",
    "features.ondevice.title": "On-Device Features & Sync",
    "features.ondevice.desc":
      "Keep smart prediction, handwriting, voice input, and device sync fast, local, and private.",
    "features.ondevice.r1.dt": "Offline Smart Prediction",
    "features.ondevice.r1.dd":
      "Built-in offline language intelligence refines long sentences and context-sensitive candidates directly on your device without any cloud requests.",
    "features.ondevice.r2.dt": "Offline Handwriting",
    "features.ondevice.r2.dd":
      "Supports overlapped and multi-character handwriting input so you can quickly enter rare or unfamiliar characters offline.",
    "features.ondevice.r3.dt": "Android Offline Voice",
    "features.ondevice.r3.dd":
      "Download or import offline voice packs on demand in settings to transcribe speech locally without uploading audio.",
    "features.ondevice.r4.dt": "Encrypted LAN Sync",
    "features.ondevice.r4.dd":
      "Discover paired devices on the same local network to sync quick phrases, dictionaries, and settings directly. Local learning data and migration backups stay encrypted.",

    // FAQ
    "faq.head.title": "Privacy & FAQ",
    "faq.head.desc":
      "Because an input method handles what you type every day, SkiffIME performs typing, smart prediction, handwriting, and voice transcription locally on your device.",
    "faq.principles.title": "Privacy & Security Principles",
    "faq.principles.policyLink": "Read full Privacy Policy →",
    "faq.p1.h": "Zero Keystroke Uploads",
    "faq.p1.p":
      "Quanpin, Shuangpin, T9, Spelling Plus, Traditional/Simplified conversion, and word-frequency learning all run locally. No keystrokes or typed text are ever sent to any server.",
    "faq.p2.h": "Local Encrypted Protection",
    "faq.p2.p":
      "Personal learning data, custom habits, and migration backups are encrypted locally so sensitive text is never stored in plaintext.",
    "faq.p3.h": "Peer-to-Peer LAN Sync",
    "faq.p3.p":
      "Cross-device dictionary and quick-phrase sync runs directly over your local network without passing through third-party cloud relays.",
    "faq.p4.h": "On-Device Offline Voice",
    "faq.p4.p":
      "Android voice input runs entirely on your device. Audio is processed locally and never uploaded to cloud speech services.",
    "faq.list.title": "Frequently Asked Questions",
    "faq.q1.q": "Why are desktop installers ~117 MB and the Android APK ~180 MB?",
    "faq.q1.p1":
      "To guarantee offline reliability and instant response, all four packages bundle full offline assets directly:",
    "faq.q1.p2":
      "Desktop installers bundle the complete 1.9M-entry lexicon, offline smart prediction, and handwriting resources in one ready-to-use package.",
    "faq.q1.p3":
      "The Android package additionally includes offline voice support alongside the full 1.9M offline lexicon, smart prediction, and handwriting recognition.",
    "faq.q2.q": "Will upgrading erase my personal dictionary, quick phrases, or settings?",
    "faq.q2.p1":
      "No. Upgrading via the Windows installer, macOS DMG installer, or installing a newer Android APK replaces only program files and built-in lexicons while leaving your user data intact.",
    "faq.q2.p2":
      "When uninstalling on Windows or macOS, personal dictionaries and settings are preserved by default unless you explicitly check “Also delete personal lexicon and settings.”",
    "faq.q3.q": "Why does macOS ask for Accessibility permission?",
    "faq.q3.p1":
      "Basic Pinyin, Shuangpin, selection, and settings do not require Accessibility permission. It is only needed if you want SkiffIME to auto-center the cursor inside paired brackets or quotes in apps like Chrome and VS Code (System Settings → Privacy & Security → Accessibility).",
    "faq.q4.q": "Does the iOS keyboard require “Allow Full Access”?",
    "faq.q4.p1":
      "No. With Full Access turned off, the keyboard still provides the full 1.9M offline lexicon, on-device smart prediction, handwriting, Shuangpin, and T9 typing. Enable it only if you need clipboard access, key sounds, or LAN sync.",
    "faq.q5.q": "How do I enable offline voice input on Android?",
    "faq.q5.p1":
      "Because voice packs are large, they are not preinstalled in the APK. After installing, open SkiffIME Settings → Offline Voice Input to download an offline voice pack on demand or import one locally.",
    "faq.q6.q": "Can I import my own dictionary files?",
    "faq.q7.q": "Why doesn’t typing u trigger radical mode in Shuangpin?",
    "faq.q8.q": "How can I try the iOS version?",

    // Privacy Policy
    "privacy.head.title": "Privacy Policy",
    "privacy.head.desc":
      "This policy explains how SkiffIME handles on-device input data, system permissions, and optional network requests across iOS, macOS, Windows, Android, and this website.",
    "privacy.head.meta": "Effective and last updated: 2026-12-30",
    "privacy.core.title": "Core Commitments",
    "privacy.c1.h": "No Personal Data Collected",
    "privacy.c1.p":
      "No account is required. SkiffIME collects no name, phone number, email, or advertising identifiers, integrates no third-party ad, analytics, or crash SDKs, and performs no cross-app tracking. Our iOS Privacy Manifest declares no tracking and no data collected.",
    "privacy.c2.h": "Zero Keystroke Uploads",
    "privacy.c2.p":
      "Quanpin, Shuangpin, T9, Jianpin, handwriting recognition, personal word-frequency learning, and on-device smart prediction run entirely on your device. No keystrokes or typed text are ever uploaded.",
    "privacy.c3.h": "Local Storage & Encryption",
    "privacy.c3.p":
      "Preferences, quick phrases, custom stickers, word frequencies, and learning memory stay strictly on your device. On iOS, data is shared only locally among the app and its extensions via system app-group storage. Local learning data and migration backups are encrypted.",
    "privacy.c4.h": "Minimal Network Access",
    "privacy.c4.p":
      "SkiffIME operates offline by default. Network requests occur only when you explicitly trigger LAN sync, hotword pack updates, or Android voice pack downloads, and never include typed text or personal identifiers.",
    "privacy.perm.title": "System Permissions & Optional Network Access",
    "privacy.perm.desc":
      "All permissions and network features are optional. Core offline typing works normally even when they are turned off or denied.",
    "privacy.perm.th.platform": "Platform",
    "privacy.perm.th.cap": "Permission / Capability",
    "privacy.perm.th.req": "Required",
    "privacy.perm.th.usage": "Purpose & Data Flow",
    "privacy.perm.r1.c": "Allow Full Access",
    "privacy.perm.r1.r": "Optional (offline typing works without it)",
    "privacy.perm.r1.u":
      "Used only to read the system clipboard, copy/paste custom stickers, play key sounds/haptics, run LAN device sync, and share preferences between the host app and keyboard extension. Keystrokes are never uploaded.",
    "privacy.perm.r2.c": "Local Network",
    "privacy.perm.r2.r": "Optional",
    "privacy.perm.r2.u":
      "Used only when you initiate LAN sync to discover paired devices on the same network and transfer clipboard items, dictionaries, learning memory, and quick phrases directly with encryption—no cloud relay.",
    "privacy.perm.r3.c": "Share Extension / Photo Picker",
    "privacy.perm.r3.r": "Optional",
    "privacy.perm.r3.u":
      "Saves user-selected images or Live Photos locally on your device as custom stickers; nothing is uploaded to external servers.",
    "privacy.perm.r4.p": "All",
    "privacy.perm.r4.c": "Public Hotword Pack Update",
    "privacy.perm.r4.r": "Optional",
    "privacy.perm.r4.u":
      "When manually triggered, downloads verified public hotword updates read-only without uploading local dictionaries or personal data.",
    "privacy.perm.r5.c": "Offline Voice Pack Download",
    "privacy.perm.r5.r": "Optional",
    "privacy.perm.r5.u":
      "Downloads voice packs only when you tap download. Recording and transcription run completely locally and are never uploaded.",
    "privacy.perm.r6.c": "Accessibility",
    "privacy.perm.r6.r": "Optional",
    "privacy.perm.r6.u":
      "Used solely to move the cursor between paired brackets or quotes; never logs or uploads screen content.",
    "privacy.ctrl.title": "Storage, Deletion & User Controls",
    "privacy.ctrl.r1.dt": "Export & Clear",
    "privacy.ctrl.r1.dd":
      "Inside app settings, you can export encrypted migration backups, reset personal smart-prediction memory, clear clipboard history, or delete personal dictionaries and quick phrases.",
    "privacy.ctrl.r2.dt": "Revoke Permissions",
    "privacy.ctrl.r2.dd":
      "You can revoke Allow Full Access, Local Network, or Accessibility in system settings at any time. Related optional features stop immediately while local offline typing continues working.",
    "privacy.ctrl.r3.dt": "Permanent Removal",
    "privacy.ctrl.r3.dd":
      "Uninstalling the app deletes its local app data. On Windows and macOS, the uninstaller lets you check “Also delete personal lexicon and settings” to remove local user data as well.",
    "privacy.contact.title": "Policy Updates & Contact",
    "privacy.contact.p1":
      "If future features change how data is handled, this page will be updated with a new effective date.",

    // Changelog
    "changelog.head.title": "Changelog",
    "changelog.head.desc":
      "Product updates, typing improvements, and release highlights across official SkiffIME builds.",
    "changelog.head.releaseBtn": "View GitHub Releases",
    "changelog.tag.current": "Current",
    "changelog.v011.g1.h": "Cross-Device Sync & Reliability",
    "changelog.v011.g1.l1":
      "Hardened cross-device LAN clipboard sync with automatic start and reconnect when opening the keyboard.",
    "changelog.v011.g1.l2":
      "Improved clipboard media seeding and recovery across macOS and Windows.",
    "changelog.v011.g1.l3":
      "Fixed deleted clipboard text and media reappearing after reopening the keyboard via persistent deletion tombstones.",
    "changelog.v011.g2.h": "Installers & Distribution",
    "changelog.v010.g1.h": "Core Experience & Lexicon",
    "changelog.v010.g1.l1":
      "All four platforms ship with the full 1.9M-entry offline lexicon for fast, network-free typing.",
    "changelog.v010.g1.l2":
      "Supports Quanpin, Jianpin, 7 Shuangpin layouts, T9 9-Key, 18 fuzzy pinyin pairs, Traditional/Simplified conversion, U-mode radical & stroke lookup, Spelling Plus, mixed Chinese-English input, and automatic bidirectional spacing.",
    "changelog.v010.g1.l3":
      "Improved compound-word suggestions, T9 sentence accuracy, and English Shift capitalization preservation.",
    "changelog.v010.g1.l4":
      "Added encrypted local protection for personal learning data and migration backups, plus smoother LAN device sync.",
    "changelog.v010.g2.l2":
      "Supports one-click installation, automatic upgrade detection, Start Menu shortcuts, and uninstall from Windows Installed Apps.",
    "changelog.v010.g2.l3":
      "Added all 10 dual-mode skins, offline smart prediction, and handwriting recognition, and fixed clipboard preview truncation.",
    "changelog.v010.g3.l2":
      "Includes a graphical installer supporting one-click install, upgrade while preserving dictionaries, and clean uninstall.",
    "changelog.v010.g3.l3":
      "Shipped all 10 dual-mode skins with noticeably faster candidate response.",
    "changelog.v010.g4.l2":
      "Bundles the full 1.9M offline lexicon, on-device smart prediction, handwriting recognition, and optional offline voice support.",
    "changelog.v010.g4.l3":
      "Smoother typing responsiveness, a new top-bar keyboard switcher, improved key sounds over Bluetooth, and refined punctuation alignment.",
    "changelog.v010.g5.h": "iOS (TestFlight)",
    "changelog.v010.g5.l2":
      "Keyboard extension bundles the full 1.9M offline lexicon, on-device smart prediction, and handwriting recognition; improved symbol-page swiping, U-mode layout, and clipboard prompt timing.",

    // Attributes
    "common.brandHomeLabel": "SkiffIME Home",
    "common.navLabel": "Primary navigation",
    "common.langSwitchLabel": "Switch language",
    "home.pg.label": "Interactive candidate bar demo",
    "home.pg.tablistLabel": "Input mode examples",
    "home.pg.backspaceLabel": "Backspace",
    "home.pg.clearLabel": "Clear",
    "home.pg.inputPlaceholder": "Try =128*3.5, =100usd, or uhuohuo",
    "home.pg.latencyLabel": "Simulated decoding latency",
    "home.pg.windowLabel": "Simulated candidate window",
    "home.pg.listLabel": "Candidate list",
    "download.install.tablistLabel": "Platform installation guides",
    "features.modes.r3.chipLabel": "Supported fuzzy pinyin pairs",
    "features.sp.tablistLabel": "Switch Shuangpin layout",
    "features.skins.themeGroupLabel": "Preview light or dark appearance",
    "features.skins.gridLabel": "Select a skin to preview",
  };

  const HTML = {
    // Home
    "home.pg.caption":
      'Simulated locally in your browser. Try math (<code class="mono">=128*3.5</code>), currency/unit conversions (<code class="mono">=100usd</code>, <code class="mono">=68kg</code>), date/time (<code class="mono">rq</code> / <code class="mono">sj</code>), and radical lookup (<code class="mono">uhuohuo</code>).',

    // Download
    "download.spec.win.format": '<code class="mono">.exe</code> single-file installer',
    "download.spec.mac.format": '<code class="mono">.dmg</code> graphical installer',
    "download.spec.and.format": '<code class="mono">.apk</code> package',
    "download.install.win.s1":
      'Download and run <code class="mono">SkiffIME-Windows-Setup.exe</code>, then click One-Click Install.',
    "download.install.win.s3":
      'Press <code class="mono">Win + Space</code> to switch to SkiffIME. To uninstall, use Settings → Apps → Installed apps or the Start Menu shortcut.',
    "download.install.mac.s1":
      'Download and open <code class="mono">SkiffIME-macOS.dmg</code> (Developer ID signed and Apple notarized for Apple Silicon and Intel).',
    "download.install.and.s1":
      'Download the signed <code class="mono">SkiffIME-Android.apk</code> and allow installation from your browser when prompted.',

    // Features
    "features.modes.r1.dd":
      'Smooth full-sentence decoding with inline editing, mixed Quanpin and initial Jianpin (e.g., <code class="mono">qzsr</code>), and intelligent typo tolerance.',
    "features.modes.r4.dd":
      'Quanpin-only (<code class="mono">u</code> is an active key in Shuangpin). Type <code class="mono">uhuohuo</code> for “炎”, <code class="mono">umumumu</code> for “森”, or <code class="mono">ujinjinjin</code> for “鑫”; also supports <code class="mono">h/s/p/n/z</code> five-stroke lookup for rare characters.',
    "features.plus.r1.i": '<code class="mono">=128*3.5</code> or <code class="mono">125+375=</code>',
    "features.plus.r1.o": '<code class="mono">448</code>, <code class="mono">128×3.5=448</code>, 肆佰肆拾捌元整',
    "features.plus.r2.i": '<code class="mono">=100usd</code>, <code class="mono">=500cny</code>',
    "features.plus.r2.o": '<code class="mono">¥724.50</code>, <code class="mono">$69.01</code>',
    "features.plus.r2.n":
      'Supports <code class="mono">usd</code>, <code class="mono">cny/rmb</code>, <code class="mono">eur</code>, <code class="mono">jpy</code>, <code class="mono">hkd</code>',
    "features.plus.r3.i": '<code class="mono">=68kg</code>, <code class="mono">=180cm</code>, <code class="mono">=10km</code>',
    "features.plus.r3.o": '<code class="mono">136斤</code>, <code class="mono">1.8 m</code>, <code class="mono">6.21 mi</code>',
    "features.plus.r3.n":
      'Supports <code class="mono">kg</code> / <code class="mono">lb</code>, <code class="mono">cm</code>, <code class="mono">km</code> / <code class="mono">mi</code>',
    "features.plus.r4.i": '<code class="mono">=37.5c</code>, <code class="mono">=2048mb</code>',
    "features.plus.r4.o": '<code class="mono">99.5 °F</code>, <code class="mono">2 GB</code>',
    "features.plus.r4.n":
      'Supports <code class="mono">c</code> / <code class="mono">f</code> and <code class="mono">mb</code> / <code class="mono">gb</code>',
    "features.plus.r5.i":
      '<code class="mono">rq</code>, <code class="mono">jintian</code>, <code class="mono">mingtian</code>, <code class="mono">sj</code>',
    "features.plus.r5.o": '<code class="mono">2026-12-30</code>, 2026年12月30日, <code class="mono">12:48</code>',
    "features.plus.r6.i": '<code class="mono">kaixin</code>, paired brackets/quotes',

    // FAQ
    "faq.q6.p1":
      'Yes. Desktop and mobile settings support importing <code class="mono">.scel</code>, Rime <code class="mono">.yaml</code>, and plain-text <code class="mono">.txt</code> dictionaries, stored strictly in your local user directory.',
    "faq.q7.p1":
      'In Shuangpin layouts such as Xiaohe, Ziranma, Microsoft, Sogou, Zhineng ABC, Pinyin Jiajia, and Ziguang, <code class="mono">u</code> is a real initial or final key (e.g., <code class="mono">u = sh</code> in Xiaohe). U-mode radical lookup is therefore limited to Quanpin to avoid key collisions.',
    "faq.q8.p1":
      'iOS is currently distributed exclusively via Apple TestFlight. Once the public invite link opens, it will be posted in the <a class="text-link" href="download.html#ios">Download Center</a> so you can install TestFlight and join the beta.',

    // Privacy Policy
    "privacy.contact.p2":
      'For privacy questions or feedback, please open an issue on GitHub: <a class="text-link" href="https://github.com/van-fe/skiff-ime-site/issues" target="_blank" rel="noopener noreferrer">https://github.com/van-fe/skiff-ime-site/issues</a>',

    // Changelog
    "changelog.v011.g2.l1":
      'Windows: released single-file installer <code class="mono">SkiffIME-Windows-Setup.exe</code> (142 MB).',
    "changelog.v011.g2.l2":
      'macOS: released Universal installer <code class="mono">SkiffIME-macOS.dmg</code> (138 MB), Developer ID signed and Apple notarized.',
    "changelog.v011.g2.l3":
      'Android: released signed installer <code class="mono">SkiffIME-Android.apk</code> (252 MB).',
    "changelog.v011.g2.l4":
      'iOS: uploaded <code class="mono">0.1.1 (1)</code> build to Apple TestFlight.',
    "changelog.v010.g2.l1":
      'Released single-file graphical installer <code class="mono">SkiffIME-Windows-Setup.exe</code> (117 MB, no extra runtime required).',
    "changelog.v010.g3.l1":
      'Released Universal installer <code class="mono">SkiffIME-macOS.dmg</code> (117 MB) for Apple Silicon and Intel, Developer ID signed and Apple notarized.',
    "changelog.v010.g4.l1":
      'Released signed installer <code class="mono">SkiffIME-Android.apk</code> (180 MB) for Android 8.0 and later.',
    "changelog.v010.g5.l1":
      'Completed <code class="mono">0.1.0 (4)</code> archive and prepared public beta distribution via Apple TestFlight.',
  };

  const PLATFORM_EN = {
    windows: {
      req: "Windows 10 / 11 (64-bit)",
      format: "Single-file installer (.exe)",
      dictLabel: "1.9M full entries",
      summary:
        "Single-file graphical installer supporting one-click install, in-place upgrades, and uninstall via Installed Apps or Start Menu. Bundles the 1.9M lexicon, on-device smart prediction, and handwriting recognition.",
      ctaLabel: "Download for Windows",
    },
    macos: {
      req: "macOS 13+ (Apple Silicon / Intel)",
      format: "Apple-notarized image (.dmg)",
      dictLabel: "1.9M full entries",
      summary:
        "Apple-notarized Universal DMG with the 1.9M lexicon and on-device smart prediction. Open to install, upgrade while preserving dictionaries, or uninstall via a native GUI.",
      ctaLabel: "Download for macOS",
    },
    android: {
      req: "Android 8.0+",
      format: "Signed package (.apk)",
      dictLabel: "1.9M full entries",
      summary:
        "Release-signed APK bundling the 1.9M offline lexicon, on-device smart prediction, handwriting recognition, and offline voice support.",
      ctaLabel: "Download for Android",
    },
    ios: {
      req: "iOS 15.0+, iPhone / iPad",
      format: "Apple TestFlight",
      dictLabel: "1.9M full entries",
      summary:
        "Currently distributed via Apple TestFlight. The keyboard extension bundles the 1.9M offline lexicon, on-device smart prediction, and handwriting recognition for zero-network typing.",
      channel: "TestFlight Beta",
    },
  };

  const UI = {
    copied: { zh: "已复制", en: "Copied" },
    copy: { zh: "复制", en: "Copy" },
    thisDevice: { zh: "当前设备", en: "This Device" },
    comingSoon: { zh: "即将开放", en: "Coming Soon" },
    distribution: { zh: "分发渠道", en: "Distribution" },
    tfInstall: { zh: "前往 TestFlight 安装", en: "Install via TestFlight" },
    tfViewInfo: { zh: "查看 iOS TestFlight 说明", en: "View iOS TestFlight Details" },
    tfComingSoon: { zh: "TestFlight 内测即将开放", en: "TestFlight Beta Coming Soon" },
    heroCtaPrimaryFallback: { zh: "前往下载中心", en: "Go to Downloads" },
    heroNoteFallback: {
      zh: `当前版本 ${RELEASE_VERSION}，提供 Windows、macOS、Android 安装包与 iOS TestFlight 内测入口。`,
      en: `Current release ${RELEASE_VERSION} — direct installers for Windows, macOS, and Android, plus iOS TestFlight beta.`,
    },
    downloadHeadDesc: {
      zh: (ver) => `当前版本 ${ver}。Windows、macOS 与 Android 提供 GitHub Releases 直链安装包，iOS 端暂时仅通过 Apple TestFlight 分发。`,
      en: (ver) => `Current release ${ver}. Direct GitHub Releases installers for Windows, macOS, and Android; iOS is currently distributed via Apple TestFlight.`,
    },
    homeCalloutTitle: {
      zh: (ver) => `开始使用轻舟输入法 ${ver}`,
      en: (ver) => `Get started with SkiffIME ${ver}`,
    },
    heroDetectedNote: {
      zh: (name, ver, size) => `已识别当前系统为 ${name}，安装包 ${ver}（${size}）。`,
      en: (name, ver, size) => `Detected ${name} — installer ${ver} (${size}).`,
    },
    heroIosReadyNote: {
      zh: "iOS 端通过 Apple TestFlight 分发。",
      en: "iOS builds are distributed via Apple TestFlight.",
    },
    heroIosPendingNote: {
      zh: "iOS 端暂时仅通过 TestFlight 分发，公开链接即将开放。",
      en: "iOS is currently distributed via TestFlight only; the public invite link is opening soon.",
    },
    copyShaAria: {
      zh: (name) => `复制 ${name} 安装包 SHA-256 校验值`,
      en: (name) => `Copy SHA-256 checksum for ${name}`,
    },
    scratchpadPlaceholder: {
      zh: "点击下方候选词或按 1–5 上屏体验",
      en: "Click a candidate below or press 1–5 to commit",
    },
    modeLabels: {
      quanpin: { zh: "全拼", en: "Quanpin" },
      calc: { zh: "拼写 Plus", en: "Spelling Plus" },
      fx: { zh: "拼写 Plus", en: "Spelling Plus" },
      umode: { zh: "U 模式拆字", en: "U Radical" },
      xiaohe: { zh: "小鹤双拼", en: "Xiaohe" },
      t9: { zh: "T9 九宫格", en: "T9 9-Key" },
      idle: { zh: "待输入", en: "Ready" },
      date: { zh: "日期快捷", en: "Date" },
      time: { zh: "时间快捷", en: "Time" },
      demo: { zh: "模拟演示", en: "Demo" },
    },
    badges: {
      整句: "Sentence",
      计算: "Calc",
      算式: "Expr",
      大写: "RMB",
      汇率: "FX",
      拆字: "Radical",
      双拼: "Shuangpin",
      九宫格: "T9",
      示例: "Sample",
      换算: "Convert",
      欧元: "EUR",
      磅: "lb",
      英尺: "ft/in",
      温度: "Temp",
      存储: "Storage",
      日期: "Date",
      中文: "Chinese",
      时间: "Time",
      时间戳: "Timestamp",
      常用: "Common",
      原样: "Literal",
    },
    notes: {
      "USD 转 CNY": "USD → CNY",
      "CNY 转 USD": "CNY → USD",
      "EUR 转 CNY": "EUR → CNY",
      "JPY 转 CNY": "JPY → CNY",
      "HKD 转 CNY": "HKD → CNY",
      "试试 uhuohuo": "Try uhuohuo",
      "试试行内计算": "Try inline math",
    },
    idlePreedit: {
      zh: "输入拼音、算式、换算或 U 模式拆字",
      en: "Type Pinyin, math, conversion, or U-mode radicals",
    },
    schemeRuleLabels: {
      initials: { zh: "声母映射", en: "Initials" },
      zeroRule: { zh: "零声母规则", en: "Zero-Initial" },
    },
    schemesEn: {
      xiaohe: {
        name: "Xiaohe Shuangpin",
        summary: "One of the most popular Shuangpin layouts, designed for balanced left- and right-hand typing.",
        initials: "zh = V, ch = I, sh = U",
        zeroRule: "Double single-letter finals (aa / ee / oo); type two-letter finals directly (ai / an / ang / ei / en / eng / er / ou); ang also supports ah.",
      },
      ziranma: {
        name: "Ziranma Shuangpin",
        summary: "A classic Shuangpin layout sharing zh/ch/sh keys with Xiaohe and supporting both direct and o-prefixed zero-initials.",
        initials: "zh = V, ch = I, sh = U",
        zeroRule: "Accepts direct finals (aa / ai / an / ah / ao) as well as o-prefixed keys (oa / ol / oj / oh / ok).",
      },
      microsoft: {
        name: "Microsoft Shuangpin",
        summary: "Matches Windows built-in Microsoft Pinyin Shuangpin, placing ing on the semicolon key ;.",
        initials: "zh = V, ch = I, sh = U",
        zeroRule: "Uses o as the zero-initial prefix (oa = a, ol = ai, oj = an, oh = ang, ok = ao, ob = ou), keeping aa / ee / er.",
      },
      sougou: {
        name: "Sogou Shuangpin",
        summary: "Matches Sogou Pinyin Shuangpin key assignments, placing ing on the semicolon key ;.",
        initials: "zh = V, ch = I, sh = U",
        zeroRule: "Same as Microsoft Shuangpin: o-prefixed zero-initial syllables while keeping aa / ee / er.",
      },
      zhinengabc: {
        name: "Zhineng ABC Shuangpin",
        summary: "Classic Zhineng ABC mapping with zh/ch/sh assigned to a/e/v.",
        initials: "zh = A, ch = E, sh = V",
        zeroRule: "Uses o as the zero-initial prefix (oa / ol / oj / oh / ok / oq / of / og / or / oo / ob), keeping aa / ee / er.",
      },
      pinyinjiajia: {
        name: "Pinyin Jiajia Shuangpin",
        summary: "Tailored for longtime Pinyin Jiajia users with zh/ch/sh mapped to v/u/i.",
        initials: "zh = V, ch = U, sh = I",
        zeroRule: "Supports both a/e/o prefix doubling and direct final keys (e.g., aa / as / af / ag / ad or oa / os / of / og / od).",
      },
      ziguang: {
        name: "Ziguang Shuangpin",
        summary: "Matches Ziguang Huayu Pinyin with zh/ch/sh mapped to u/a/i and ing on the semicolon key ;.",
        initials: "zh = U, ch = A, sh = I",
        zeroRule: "Uses o as the zero-initial prefix (oa / op / or / os / oq / oe / ok / ow / ot / oj / oo / oz), keeping aa / ee / er.",
      },
    },
    skinsEn: {
      auto: { name: "Liquid Glass", sub: "Translucent glass, jade accent" },
      porcelain: { name: "Warm Porcelain", sub: "Ivory daylight, charcoal clay" },
      pureMinimal: { name: "Pure Minimal", sub: "High-contrast monochrome" },
      mistBlue: { name: "Mist Blue", sub: "Cool airy slate & azure" },
      retroKeycap: { name: "Retro Keycap", sub: "Vintage grey, crimson switch" },
      airBorderless: { name: "Borderless Air", sub: "Frameless white & pitch black" },
      bambooInk: { name: "Bamboo Ink", sub: "Xuan paper & pine-soot dark" },
      titaniumOrange: { name: "Titanium Industrial", sub: "Brushed titanium, safety orange" },
      twilightPlum: { name: "Twilight Plum", sub: "Muted lavender & night plum" },
      sakuraTea: { name: "Sakura Tea", sub: "Washi blush & camellia red" },
    },
  };

  let currentLang = "zh";
  const listeners = new Set();
  const originalCache = {
    title: null,
    description: null,
    text: new Map(),
    html: new Map(),
    attrs: new Map(),
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    const v = raw.trim().toLowerCase();
    if (v.startsWith("zh")) return "zh";
    if (v.startsWith("en")) return "en";
    return null;
  }

  function readQueryLang() {
    try {
      const search = (window.location && window.location.search) || "";
      if (!search) return null;
      const params = new URLSearchParams(search);
      return normalizeLang(params.get("lang"));
    } catch {
      return null;
    }
  }

  function readStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors (private browsing / restricted context).
    }
  }

  function detectLanguage() {
    // 1. Explicit URL parameter (?lang=en / ?lang=zh) takes priority without persisting.
    const queryLang = readQueryLang();
    if (queryLang) return queryLang;

    // 2. User's saved choice in localStorage.
    const storedLang = readStoredLang();
    if (storedLang) return storedLang;

    // 3. Browser preferred languages in order.
    let list = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      list = navigator.languages;
    } else if (navigator.language || navigator.userLanguage) {
      list = [navigator.language || navigator.userLanguage];
    }

    const valid = list.filter((item) => typeof item === "string" && item.trim() !== "");
    if (valid.length === 0) return "zh";

    for (const item of valid) {
      const match = normalizeLang(item);
      if (match) return match;
    }
    return "en";
  }

  function cacheOriginals() {
    if (originalCache.title === null) {
      originalCache.title = document.title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && originalCache.description === null) {
      originalCache.description = metaDesc.getAttribute("content") || "";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!originalCache.text.has(el)) {
        originalCache.text.set(el, el.textContent);
      }
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      if (!originalCache.html.has(el)) {
        originalCache.html.set(el, el.innerHTML);
      }
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      if (!originalCache.attrs.has(el)) {
        const spec = el.getAttribute("data-i18n-attr") || "";
        const map = {};
        spec.split(",").forEach((pair) => {
          const idx = pair.indexOf(":");
          if (idx <= 0) return;
          const attr = pair.slice(0, idx).trim();
          map[attr] = el.getAttribute(attr) || "";
        });
        originalCache.attrs.set(el, map);
      }
    });
  }

  function applyLanguage(lang) {
    cacheOriginals();
    currentLang = lang === "en" ? "en" : "zh";
    const isEn = currentLang === "en";

    document.documentElement.lang = isEn ? "en" : "zh-CN";

    const pageKey = (document.body && document.body.dataset && document.body.dataset.page) || "";
    const metaEn = PAGE_META[pageKey];
    if (isEn && metaEn) {
      document.title = metaEn.title;
    } else if (originalCache.title !== null) {
      document.title = originalCache.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      if (isEn && metaEn) {
        metaDesc.setAttribute("content", metaEn.description);
      } else if (originalCache.description !== null) {
        metaDesc.setAttribute("content", originalCache.description);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (isEn && key && Object.prototype.hasOwnProperty.call(TEXT, key)) {
        el.textContent = TEXT[key];
      } else if (originalCache.text.has(el)) {
        el.textContent = originalCache.text.get(el);
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (isEn && key && Object.prototype.hasOwnProperty.call(HTML, key)) {
        el.innerHTML = HTML[key];
      } else if (originalCache.html.has(el)) {
        el.innerHTML = originalCache.html.get(el);
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr") || "";
      const origMap = originalCache.attrs.get(el) || {};
      spec.split(",").forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx <= 0) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        if (isEn && key && Object.prototype.hasOwnProperty.call(TEXT, key)) {
          el.setAttribute(attr, TEXT[key]);
        } else if (Object.prototype.hasOwnProperty.call(origMap, attr)) {
          el.setAttribute(attr, origMap[attr]);
        }
      });
    });

    document.querySelectorAll("[data-only-lang]").forEach((el) => {
      el.hidden = el.getAttribute("data-only-lang") !== currentLang;
    });

    document.querySelectorAll(".lang-switch button[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    listeners.forEach((cb) => cb(currentLang));
  }

  function stripLangQueryParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    } catch {
      // Ignore history API errors.
    }
  }

  function setLang(lang, options = {}) {
    const next = lang === "en" ? "en" : "zh";
    if (options.persist !== false) {
      writeStoredLang(next);
      stripLangQueryParam();
    }
    applyLanguage(next);
  }

  function bindSwitcher() {
    document.querySelectorAll(".lang-switch button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang");
        if (next && next !== currentLang) {
          setLang(next, { persist: true });
        }
      });
    });
  }

  function init() {
    bindSwitcher();
    applyLanguage(detectLanguage());
  }

  window.SKIFF_I18N = {
    init,
    detectLanguage,
    getLang: () => currentLang,
    setLang,
    t: (key) => (Object.prototype.hasOwnProperty.call(TEXT, key) ? TEXT[key] : key),
    onChange: (cb) => {
      if (typeof cb === "function") listeners.add(cb);
    },
    UI,
    PLATFORM_EN,
    PAGE_META,
    TEXT,
    HTML,
  };
})();
