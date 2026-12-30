(() => {
  "use strict";

  const RELEASE_CONFIG = {
    version: "v0.1.0",
    repoUrl: "https://github.com/van-fe/skiff-ime-site",
    releasesUrl: "https://github.com/van-fe/skiff-ime-site/releases",
    windows: {
      id: "windows",
      name: "Windows",
      req: "Windows 10 / 11，x64",
      summary: "单文件图形安装程序，支持一键安装、覆盖升级与开始菜单/系统应用列表卸载，内置 190 万桌面词库、端侧 AI 重排与手写模型。",
      fileName: "SkiffIME-Windows-Setup.exe",
      size: "117 MB",
      sha256: "382180c380fb83d6b99f1c2a62082b7439c3e5119d89f11c5444e5640effb9f4",
      url: "https://github.com/van-fe/skiff-ime-site/releases/latest/download/SkiffIME-Windows-Setup.exe",
      ctaLabel: "下载 Windows 安装包",
    },
    macos: {
      id: "macos",
      name: "macOS",
      req: "macOS 13 及以上，Apple Silicon / Intel 通用",
      summary: "已通过 Apple 公证的 Universal DMG 安装包，内置 190 万桌面词库与端侧 AI 重排，双击打开即可图形化安装、保留词库升级或卸载。",
      fileName: "SkiffIME-macOS.dmg",
      size: "117 MB",
      sha256: "08a7179d27ee600e83b47cdcd6d508c7ddefacebf83ffad311e33f4084738e1c",
      url: "https://github.com/van-fe/skiff-ime-site/releases/latest/download/SkiffIME-macOS.dmg",
      ctaLabel: "下载 macOS 安装包",
    },
    android: {
      id: "android",
      name: "Android",
      req: "Android 8.0 及以上，arm64-v8a / x86_64",
      summary: "已签名正式安装包，内置 69 万移动端离线词库、端侧 AI 重排、手写识别与离线语音推理库（支持 arm64-v8a / x86_64）。",
      fileName: "SkiffIME-Android.apk",
      size: "168 MB",
      sha256: "0d61d71951fb6194cef8fa073568147d315af649e335b010f612212bea21df84",
      url: "https://github.com/van-fe/skiff-ime-site/releases/latest/download/SkiffIME-Android.apk",
      ctaLabel: "下载 Android 安装包",
    },
    ios: {
      id: "ios",
      name: "iOS",
      req: "iOS 15.0 及以上，iPhone / iPad",
      summary: "当前仅通过 Apple TestFlight 渠道分发，键盘扩展内置 69 万移动端离线词库、端侧 AI 重排与手写识别，支持零网络离线输入。",
      channel: "TestFlight 内测",
      // 填入 TestFlight 公开邀请链接后，页面会自动切换为直达安装按钮。
      testflightUrl: "",
    },
  };

  const DEMO_MODES = {
    quanpin: {
      label: "全拼",
      input: "qingzhouyiguowanzhongshan",
      preedit: "qing'zhou'yi'guo'wan'zhong'shan",
      latency: "0.14 ms",
      candidates: [
        { text: "轻舟已过万重山", badge: "整句" },
        { text: "轻舟", note: "qīng zhōu" },
        { text: "轻舟已过" },
        { text: "清粥" },
        { text: "万重山" },
      ],
    },
    calc: {
      label: "拼写 Plus",
      input: "=128*3.5",
      preedit: "=128*3.5",
      latency: "0.03 ms",
      candidates: [
        { text: "448", badge: "计算" },
        { text: "128×3.5=448", badge: "算式" },
        { text: "肆佰肆拾捌元整", badge: "大写" },
      ],
    },
    fx: {
      label: "拼写 Plus",
      input: "=100usd",
      preedit: "=100usd",
      latency: "0.04 ms",
      candidates: [
        { text: "¥724.50", badge: "汇率", note: "USD 转 CNY" },
        { text: "$100" },
        { text: "100usd" },
      ],
    },
    xiaohe: {
      label: "小鹤双拼",
      input: "qsvuyigowjvssj",
      preedit: "qing'zhou'yi'guo'wan'zhong'shan",
      latency: "0.11 ms",
      candidates: [
        { text: "轻舟已过万重山", badge: "双拼" },
        { text: "轻舟" },
        { text: "清风" },
        { text: "轻盈" },
        { text: "万重" },
      ],
    },
    t9: {
      label: "T9 九宫格",
      input: "94463684744",
      preedit: "zhi'neng'ti'shi",
      latency: "0.18 ms",
      candidates: [
        { text: "智能提示", badge: "九宫格" },
        { text: "智能体是" },
        { text: "职能" },
        { text: "智能" },
        { text: "提示" },
      ],
    },
  };

  function detectPlatform() {
    const ua = navigator.userAgent || "";
    const platform = navigator.platform || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
    if (/Android/i.test(ua)) return "android";
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return "windows";
    if (/Mac/i.test(platform) || /Macintosh/i.test(ua)) return "macos";
    return "unknown";
  }

  function shortSha(hash) {
    return `${hash.slice(0, 12)}...${hash.slice(-8)}`;
  }

  function formatCleanNumber(val) {
    if (Number.isInteger(val)) return String(val);
    return Number(val.toFixed(6)).toString();
  }

  function toRmbUpper(num) {
    if (!Number.isFinite(num) || num < 0 || num >= 1e12) return "";
    const digits = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"];
    const units = ["", "拾", "佰", "仟"];
    const bigUnits = ["", "万", "亿"];
    const totalCents = Math.round(num * 100);
    let intPart = Math.floor(totalCents / 100);
    const jiao = Math.floor((totalCents % 100) / 10);
    const fen = totalCents % 10;

    let intStr = "";
    if (intPart === 0) {
      intStr = "零";
    } else {
      let groupIdx = 0;
      let zeroPending = false;
      while (intPart > 0) {
        const group = intPart % 10000;
        if (group === 0) {
          if (intStr !== "") zeroPending = true;
        } else {
          let gStr = "";
          let gZero = false;
          let gVal = group;
          for (let i = 0; i < 4; i++) {
            const d = gVal % 10;
            if (d === 0) {
              if (gStr !== "") gZero = true;
            } else {
              if (gZero) {
                gStr = "零" + gStr;
                gZero = false;
              }
              gStr = digits[d] + units[i] + gStr;
            }
            gVal = Math.floor(gVal / 10);
          }
          if (zeroPending && group < 1000) {
            intStr = "零" + intStr;
          }
          intStr = gStr + bigUnits[groupIdx] + (zeroPending && group >= 1000 ? "零" : "") + intStr;
          zeroPending = false;
        }
        intPart = Math.floor(intPart / 10000);
        groupIdx++;
      }
    }

    if (jiao === 0 && fen === 0) return `${intStr}元整`;
    let frac = "";
    if (jiao > 0) frac += `${digits[jiao]}角`;
    else if (fen > 0 && intStr !== "零") frac += "零";
    if (fen > 0) frac += `${digits[fen]}分`;
    return `${intStr}元${frac}`;
  }

  function safeEvalMath(expr) {
    const cleaned = expr.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/");
    if (!/^[0-9+\-*/().^%]+$/.test(cleaned)) return null;
    const normalized = cleaned.replace(/\^/g, "**");
    try {
      const tokens = normalized.match(/\d+(?:\.\d+)?|\*\*|[()+\-*/%]/g);
      if (!tokens || tokens.join("") !== normalized) return null;
      let pos = 0;
      const peek = () => tokens[pos];
      const next = () => tokens[pos++];

      function parseExpr() {
        let left = parseTerm();
        while (peek() === "+" || peek() === "-") {
          const op = next();
          const right = parseTerm();
          left = op === "+" ? left + right : left - right;
        }
        return left;
      }

      function parseTerm() {
        let left = parsePower();
        while (peek() === "*" || peek() === "/" || peek() === "%") {
          const op = next();
          const right = parsePower();
          if (op === "*") left *= right;
          else if (op === "/") left = right === 0 ? NaN : left / right;
          else left = right === 0 ? NaN : left % right;
        }
        return left;
      }

      function parsePower() {
        let base = parseUnary();
        if (peek() === "**") {
          next();
          const exp = parsePower();
          base = Math.pow(base, exp);
        }
        return base;
      }

      function parseUnary() {
        if (peek() === "+") {
          next();
          return parseUnary();
        }
        if (peek() === "-") {
          next();
          return -parseUnary();
        }
        return parsePrimary();
      }

      function parsePrimary() {
        const tok = next();
        if (tok === "(") {
          const val = parseExpr();
          if (next() !== ")") return NaN;
          return val;
        }
        const n = Number(tok);
        return Number.isFinite(n) ? n : NaN;
      }

      const result = parseExpr();
      if (pos !== tokens.length || !Number.isFinite(result)) return null;
      return result;
    } catch {
      return null;
    }
  }

  function evaluateCustomInput(raw) {
    const trimmed = raw.trim();
    if (!trimmed) {
      return {
        label: "待输入",
        preedit: "输入拼音、算式或单位换算",
        latency: "0.01 ms",
        candidates: [
          { text: "轻舟已过万重山", badge: "示例" },
          { text: "448", badge: "=128*3.5" },
          { text: "¥724.50", badge: "=100usd" },
        ],
      };
    }

    const eqExpr = trimmed.startsWith("=")
      ? trimmed.slice(1).trim()
      : trimmed.endsWith("=") && /[+\-*/^%]/.test(trimmed)
        ? trimmed.slice(0, -1).trim()
        : null;

    if (eqExpr !== null) {
      if (!eqExpr) {
        return {
          label: "拼写 Plus",
          preedit: "=",
          latency: "0.01 ms",
          candidates: [
            { text: "=128*3.5", badge: "算式" },
            { text: "=100usd", badge: "汇率" },
            { text: "=68kg", badge: "换算" },
          ],
        };
      }

      const unitMatch = eqExpr.match(/^([+-]?\d+(?:\.\d+)?)\s*([a-zA-Z$]+)$/);
      if (unitMatch) {
        const num = Number(unitMatch[1]);
        const unit = unitMatch[2].toLowerCase();
        if (unit === "usd" || unit === "$") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [
              { text: `¥${(num * 7.245).toFixed(2)}`, badge: "汇率", note: "USD 转 CNY" },
              { text: `$${formatCleanNumber(num)}` },
              { text: eqExpr },
            ],
          };
        }
        if (unit === "cny" || unit === "rmb") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [
              { text: `$${(num / 7.245).toFixed(2)}`, badge: "汇率", note: "CNY 转 USD" },
              { text: `¥${formatCleanNumber(num)}` },
            ],
          };
        }
        if (unit === "kg") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${formatCleanNumber(num * 2)} 斤`, badge: "换算" },
              { text: `${(num * 2.20462).toFixed(2)} lb`, badge: "磅" },
              { text: `${formatCleanNumber(num * 1000)} g`, badge: "克" },
            ],
          };
        }
        if (unit === "cm") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${(num / 100).toFixed(2)} m`, badge: "换算" },
              { text: `${(num / 2.54).toFixed(2)} in`, badge: "英寸" },
            ],
          };
        }
        if (unit === "c") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${(num * 1.8 + 32).toFixed(1)} °F`, badge: "温度" },
              { text: `${(num + 273.15).toFixed(2)} K`, badge: "开尔文" },
            ],
          };
        }
        if (unit === "mb") {
          return {
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${(num / 1024).toFixed(2)} GB`, badge: "存储" },
              { text: `${formatCleanNumber(num * 1024)} KB`, badge: "换算" },
            ],
          };
        }
      }

      const val = safeEvalMath(eqExpr);
      if (val !== null) {
        const formatted = formatCleanNumber(val);
        const pretty = eqExpr.replace(/\*/g, "×").replace(/\//g, "÷");
        const candidates = [
          { text: formatted, badge: "计算" },
          { text: `${pretty}=${formatted}`, badge: "算式" },
        ];
        const rmb = toRmbUpper(val);
        if (rmb) candidates.push({ text: rmb, badge: "大写" });
        return {
          label: "拼写 Plus",
          preedit: trimmed,
          latency: "0.03 ms",
          candidates,
        };
      }
    }

    const lower = trimmed.toLowerCase();
    for (const mode of Object.values(DEMO_MODES)) {
      if (mode.input.toLowerCase() === lower) {
        return mode;
      }
    }

    if (lower === "rq" || lower === "jintian") {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      return {
        label: "日期快捷",
        preedit: trimmed,
        latency: "0.02 ms",
        candidates: [
          { text: `${y}-${m}-${d}`, badge: "日期" },
          { text: `${y}年${now.getMonth() + 1}月${now.getDate()}日`, badge: "中文" },
          { text: `${y}/${m}/${d}` },
        ],
      };
    }

    if (lower === "skiff" || lower === "qingzhou") {
      return {
        label: "全拼",
        preedit: "qing'zhou",
        latency: "0.08 ms",
        candidates: [
          { text: "轻舟", badge: "常用" },
          { text: "轻舟输入法" },
          { text: "SkiffIME" },
          { text: "清粥" },
        ],
      };
    }

    return {
      label: "模拟演示",
      preedit: trimmed,
      latency: "0.12 ms",
      candidates: [
        { text: trimmed, badge: "原样" },
        { text: "轻舟已过万重山", note: "点上方切换预设" },
        { text: "=128*3.5", note: "试试行内计算" },
      ],
    };
  }

  function hydrateHeroAndPlatforms() {
    const detected = detectPlatform();
    const primaryCta = document.getElementById("primary-cta");
    const primaryNote = document.getElementById("primary-cta-note");

    if (detected === "windows" || detected === "macos" || detected === "android") {
      const info = RELEASE_CONFIG[detected];
      primaryCta.textContent = info.ctaLabel;
      primaryCta.setAttribute("href", info.url);
      primaryNote.textContent = `已识别当前系统为 ${info.name}，安装包 ${RELEASE_CONFIG.version}（${info.size}）。`;
    } else if (detected === "ios") {
      if (RELEASE_CONFIG.ios.testflightUrl) {
        primaryCta.textContent = "前往 TestFlight 安装";
        primaryCta.setAttribute("href", RELEASE_CONFIG.ios.testflightUrl);
        primaryCta.setAttribute("target", "_blank");
        primaryCta.setAttribute("rel", "noopener noreferrer");
        primaryNote.textContent = "iOS 端通过 Apple TestFlight 分发。";
      } else {
        primaryCta.textContent = "查看 iOS TestFlight 说明";
        primaryCta.setAttribute("href", "#download");
        primaryCta.addEventListener("click", (e) => {
          e.preventDefault();
          openTestFlightPanel();
          document.getElementById("download").scrollIntoView({ behavior: "smooth" });
        });
        primaryNote.textContent = "iOS 端暂时仅通过 TestFlight 分发，公开链接即将开放。";
      }
    }

    const grid = document.getElementById("platform-grid");
    const ordered = [
      RELEASE_CONFIG.windows,
      RELEASE_CONFIG.macos,
      RELEASE_CONFIG.android,
      RELEASE_CONFIG.ios,
    ];

    grid.innerHTML = "";
    for (const item of ordered) {
      const cell = document.createElement("article");
      cell.className = "platform-cell";
      if (item.id === detected) cell.classList.add("is-detected");

      const top = document.createElement("div");
      const topBar = document.createElement("div");
      topBar.className = "platform-top";

      const title = document.createElement("h3");
      title.className = "platform-name";
      title.textContent = item.name;
      topBar.appendChild(title);

      if (item.id === detected) {
        const badge = document.createElement("span");
        badge.className = "platform-badge";
        badge.textContent = "当前设备";
        topBar.appendChild(badge);
      } else if (item.id === "ios" && !item.testflightUrl) {
        const badge = document.createElement("span");
        badge.className = "platform-badge platform-badge-neutral";
        badge.textContent = "即将开放";
        topBar.appendChild(badge);
      }

      const req = document.createElement("p");
      req.className = "platform-req";
      req.textContent = item.req;

      const summary = document.createElement("p");
      summary.className = "platform-summary";
      summary.textContent = item.summary;

      top.appendChild(topBar);
      top.appendChild(req);
      top.appendChild(summary);

      const bottom = document.createElement("div");
      bottom.className = "platform-meta";

      if (item.id === "ios") {
        const line = document.createElement("div");
        line.className = "meta-line";
        line.innerHTML = `<span>分发渠道</span><strong>${item.channel}</strong>`;
        bottom.appendChild(line);

        const actions = document.createElement("div");
        actions.className = "platform-actions";

        if (item.testflightUrl) {
          const link = document.createElement("a");
          link.className = "btn btn-primary";
          link.href = item.testflightUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "前往 TestFlight 安装";
          actions.appendChild(link);
        } else {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn btn-secondary";
          btn.textContent = "TestFlight 内测即将开放";
          btn.setAttribute("aria-controls", "ios-testflight-panel");
          btn.addEventListener("click", () => openTestFlightPanel(true));
          actions.appendChild(btn);
        }
        bottom.appendChild(actions);
      } else {
        const sizeLine = document.createElement("div");
        sizeLine.className = "meta-line";
        sizeLine.innerHTML = `<span>${RELEASE_CONFIG.version}</span><strong>${item.size}</strong>`;
        bottom.appendChild(sizeLine);

        const actions = document.createElement("div");
        actions.className = "platform-actions";

        const link = document.createElement("a");
        link.className = item.id === detected ? "btn btn-primary" : "btn btn-secondary";
        link.href = item.url;
        link.textContent = item.ctaLabel;
        actions.appendChild(link);

        const shaRow = document.createElement("div");
        shaRow.className = "checksum-row";

        const shaText = document.createElement("span");
        shaText.className = "checksum-short mono";
        shaText.title = `SHA-256: ${item.sha256}`;
        shaText.textContent = `SHA-256 ${shortSha(item.sha256)}`;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "copy-btn";
        copyBtn.textContent = "复制";
        copyBtn.setAttribute("aria-label", `复制 ${item.name} 安装包 SHA-256 校验值`);
        copyBtn.addEventListener("click", () => copyText(item.sha256, copyBtn));

        shaRow.appendChild(shaText);
        shaRow.appendChild(copyBtn);
        actions.appendChild(shaRow);
        bottom.appendChild(actions);
      }

      cell.appendChild(top);
      cell.appendChild(bottom);
      grid.appendChild(cell);
    }

    if (detected === "windows" || detected === "macos" || detected === "android" || detected === "ios") {
      activateInstallTab(detected);
    }
  }

  function openTestFlightPanel(scrollIntoView = false) {
    const panel = document.getElementById("ios-testflight-panel");
    panel.hidden = false;
    if (scrollIntoView) {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function copyText(text, buttonEl) {
    const done = () => {
      const prev = buttonEl.textContent;
      buttonEl.textContent = "已复制";
      window.setTimeout(() => {
        buttonEl.textContent = prev;
      }, 1600);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } finally {
      ta.remove();
    }
  }

  function initPlayground() {
    const modeButtons = Array.from(document.querySelectorAll(".mode-tab"));
    const input = document.getElementById("demo-input");
    const preeditEl = document.getElementById("candidate-preedit");
    const modeLabelEl = document.getElementById("candidate-mode-label");
    const latencyEl = document.getElementById("latency-readout");
    const listEl = document.getElementById("candidate-list");
    const scratchpadEl = document.getElementById("scratchpad-text");
    const backspaceBtn = document.getElementById("btn-backspace");
    const clearBtn = document.getElementById("btn-clear");

    let committed = "";
    let currentCandidates = [];
    let selectedIndex = 0;

    function renderScratchpad() {
      scratchpadEl.innerHTML = "";
      if (!committed) {
        const ph = document.createElement("span");
        ph.className = "scratchpad-placeholder";
        ph.textContent = "点击下方候选词或按 1–5 上屏体验";
        scratchpadEl.appendChild(ph);
      } else {
        scratchpadEl.textContent = committed;
      }
    }

    function commitCandidate(index) {
      const item = currentCandidates[index];
      if (!item) return;
      committed += item.text;
      renderScratchpad();
    }

    function renderState(state) {
      preeditEl.textContent = state.preedit;
      modeLabelEl.textContent = state.label;
      latencyEl.textContent = state.latency;
      currentCandidates = state.candidates || [];
      selectedIndex = 0;

      listEl.innerHTML = "";
      currentCandidates.forEach((cand, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "candidate-item" + (idx === selectedIndex ? " is-selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", idx === selectedIndex ? "true" : "false");

        const num = document.createElement("span");
        num.className = "candidate-index mono";
        num.textContent = String(idx + 1);
        btn.appendChild(num);

        const word = document.createElement("span");
        word.className = "candidate-word";
        word.textContent = cand.text;
        btn.appendChild(word);

        if (cand.badge) {
          const badge = document.createElement("span");
          badge.className = "candidate-badge";
          badge.textContent = cand.badge;
          btn.appendChild(badge);
        }

        if (cand.note) {
          const note = document.createElement("span");
          note.className = "candidate-note";
          note.textContent = cand.note;
          btn.appendChild(note);
        }

        btn.addEventListener("mouseenter", () => {
          selectedIndex = idx;
          updateSelectedStyles();
        });
        btn.addEventListener("click", () => {
          commitCandidate(idx);
        });
        listEl.appendChild(btn);
      });
    }

    function updateSelectedStyles() {
      const items = listEl.querySelectorAll(".candidate-item");
      items.forEach((el, idx) => {
        const active = idx === selectedIndex;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const modeKey = btn.dataset.mode;
        const mode = DEMO_MODES[modeKey];
        if (!mode) return;
        modeButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        input.value = mode.input;
        renderState(mode);
      });
    });

    input.addEventListener("input", () => {
      modeButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      renderState(evaluateCustomInput(input.value));
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && currentCandidates.length > 0) {
        e.preventDefault();
        commitCandidate(selectedIndex);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (/^[1-5]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentCandidates.length) {
          e.preventDefault();
          selectedIndex = idx;
          updateSelectedStyles();
          commitCandidate(idx);
        }
      }
    });

    backspaceBtn.addEventListener("click", () => {
      const chars = Array.from(committed);
      chars.pop();
      committed = chars.join("");
      renderScratchpad();
    });

    clearBtn.addEventListener("click", () => {
      committed = "";
      renderScratchpad();
    });

    renderState(DEMO_MODES.quanpin);
  }

  function activateInstallTab(target) {
    const tabs = Array.from(document.querySelectorAll(".install-tab"));
    const panels = Array.from(document.querySelectorAll(".install-panel"));
    tabs.forEach((tab) => {
      const active = tab.dataset.install === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== `panel-${target}`;
    });
  }

  function initInstallTabs() {
    document.querySelectorAll(".install-tab").forEach((tab) => {
      tab.addEventListener("click", () => activateInstallTab(tab.dataset.install));
    });
    const closeBtn = document.getElementById("btn-close-testflight");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        document.getElementById("ios-testflight-panel").hidden = true;
      });
    }
  }

  hydrateHeroAndPlatforms();
  initPlayground();
  initInstallTabs();
})();
