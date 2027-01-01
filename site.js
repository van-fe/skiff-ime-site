(() => {
  "use strict";

  const RELEASE = window.SKIFF_RELEASE;
  const I18N = window.SKIFF_I18N;
  if (!RELEASE || !I18N) return;

  const UI = I18N.UI;
  const getLang = () => I18N.getLang();

  // Initialize i18n first so static DOM matches detected/saved/query language.
  I18N.init();

  function getPlatformCopy(item, lang) {
    if (lang !== "en") return item;
    const en = I18N.PLATFORM_EN && I18N.PLATFORM_EN[item.id];
    return en ? Object.assign({}, item, en) : item;
  }

  function localizeBadge(badge, lang) {
    if (!badge || lang !== "en") return badge;
    return (UI.badges && UI.badges[badge]) || badge;
  }

  function localizeNote(note, lang) {
    if (!note || lang !== "en") return note;
    return (UI.notes && UI.notes[note]) || note;
  }

  const DEMO_MODES = {
    quanpin: {
      modeKey: "quanpin",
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
      modeKey: "calc",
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
      modeKey: "fx",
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
    umode: {
      modeKey: "umode",
      label: "U 模式拆字",
      input: "uhuohuo",
      preedit: "u'huo'huo",
      latency: "0.05 ms",
      candidates: [
        { text: "炎", badge: "拆字", note: "yán 火+火" },
        { text: "焱", note: "uhuohuohuo" },
        { text: "火" },
      ],
    },
    xiaohe: {
      modeKey: "xiaohe",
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
      modeKey: "t9",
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

  const UMODE_MAP = {
    uhuohuo: { text: "炎", note: "yán 火+火", alts: ["焱", "火"] },
    uhuohuohuo: { text: "焱", note: "yàn 火+火+火", alts: ["炎", "火"] },
    umumu: { text: "林", note: "lín 木+木", alts: ["森", "木"] },
    umumumu: { text: "森", note: "sēn 木+木+木", alts: ["林", "木"] },
    ujinjinjin: { text: "鑫", note: "xīn 金+金+金", alts: ["金"] },
    ushuishuishui: { text: "淼", note: "miǎo 水+水+水", alts: ["水"] },
    utututu: { text: "垚", note: "yáo 土+土+土", alts: ["圭", "土"] },
    ukoukoukou: { text: "品", note: "pǐn 口+口+口", alts: ["吕", "口"] },
    uririri: { text: "晶", note: "jīng 日+日+日", alts: ["昌", "日"] },
    ushishishi: { text: "磊", note: "lěi 石+石+石", alts: ["石"] },
    ulonglonglong: { text: "龘", note: "dá 龍+龍+龍", alts: ["龖"] },
    urenrenren: { text: "众", note: "zhòng 人+人+人", alts: ["从", "人"] },
    unvzi: { text: "好", note: "hǎo 女+子", alts: ["女", "子"] },
  };

  const SHUANGPIN_SCHEMES = {
    xiaohe: {
      name: "小鹤双拼",
      summary: "当前双拼用户中最常见的方案之一，韵母排布注重左右手均衡。",
      initials: "zh = V，ch = I，sh = U",
      zeroRule: "单字母韵母双写（aa / ee / oo），两字母韵母直接键入（ai / an / ang / ei / en / eng / er / ou），ang 另支持 ah",
      samples: [
        ["a / ai / an / ang", "A / D / J / H"],
        ["ei / en / eng / ao", "W / F / G / C"],
        ["ia, ua / ie / iu", "X / P / Q"],
        ["ian / iang, uang / iao", "M / L / N"],
        ["in / ing, uai / uan", "B / K / R"],
        ["ong, iong / ue, ve / ui, v", "S / T / V"],
      ],
      demo: "qingzhou → qs vu",
    },
    ziranma: {
      name: "自然码双拼",
      summary: "经典双拼方案，与小鹤双拼共享 zh/ch/sh 声母键位，零声母同时支持传统双写与 o 引导。",
      initials: "zh = V，ch = I，sh = U",
      zeroRule: "支持 aa / ai / an / ah / ao 等直接输入，同时兼容 oa / ol / oj / oh / ok 等 o 引导键位",
      samples: [
        ["a / ai / an / ang", "A / L / J / H"],
        ["ei / en / eng / ao", "Z / F / G / K"],
        ["ia, ua / ie / iu", "W / X / Q"],
        ["ian / iang, uang / iao", "M / D / C"],
        ["in / ing, uai / uan, er", "N / Y / R"],
        ["ong, iong / ue, ve / ui, v", "S / T / V"],
      ],
      demo: "qingzhou → qy vb",
    },
    microsoft: {
      name: "微软双拼",
      summary: "与 Windows 自带微软拼音双拼键位一致，ing 位于分号键 ;。",
      initials: "zh = V，ch = I，sh = U",
      zeroRule: "统一以 o 作为零声母引导键（oa = a，ol = ai，oj = an，oh = ang，ok = ao，ob = ou），保留 aa / ee / er",
      samples: [
        ["a / ai / an / ang", "A / L / J / H"],
        ["ei / en / eng / ao", "Z / F / G / K"],
        ["ia, ua / ie / iu", "W / X / Q"],
        ["ian / iang, uang / iao", "M / D / C"],
        ["in / ing / uan, er", "N / ; 或 Y / R"],
        ["ong, iong / ue, ve / ui", "S / T 或 V / V"],
      ],
      demo: "qingzhou → q; vb",
    },
    sougou: {
      name: "搜狗双拼",
      summary: "与搜狗输入法双拼键位保持一致，ing 位于分号键 ;。",
      initials: "zh = V，ch = I，sh = U",
      zeroRule: "与微软双拼一致，采用 o 引导零声母音节并保留 aa / ee / er",
      samples: [
        ["a / ai / an / ang", "A / L / J / H"],
        ["ei / en / eng / ao", "Z / F / G / K"],
        ["ia, ua / ie / iu", "W / X / Q"],
        ["ian / iang, uang / iao", "M / D / C"],
        ["in / ing / uan, er", "N / ; 或 Y / R"],
        ["ong, iong / ue, ve / ui", "S / T 或 V / V"],
      ],
      demo: "qingzhou → q; vb",
    },
    zhinengabc: {
      name: "智能 ABC 双拼",
      summary: "经典的智能 ABC 键位布局，zh/ch/sh 分别映射至 a/e/v。",
      initials: "zh = A，ch = E，sh = V",
      zeroRule: "使用 o 引导零声母音节（oa / ol / oj / oh / ok / oq / of / og / or / oo / ob），保留 aa / ee / er",
      samples: [
        ["a / ai / an / ang", "A / L / J / H"],
        ["ei / en / eng / ao", "Q / F / G / K"],
        ["ia, ua / ie / iu", "D / X / R"],
        ["ian / iang, uang / iao", "W / T / Z"],
        ["in, uai / ing / uan", "C / Y / P"],
        ["ong, iong / ue, ve / ui", "S / V 或 M / M"],
      ],
      demo: "qingzhou → qy ab",
    },
    pinyinjiajia: {
      name: "拼音加加双拼",
      summary: "适合拼音加加老用户的双拼方案，zh/ch/sh 映射至 v/u/i。",
      initials: "zh = V，ch = U，sh = I",
      zeroRule: "零声母同时支持 a / e / o 前缀双写与对应韵母键（如 aa / as / af / ag / ad 或 oa / os / of / og / od）",
      samples: [
        ["a / ai / an / ang", "A / S / F / G"],
        ["ei / en / eng / ao", "W / R / T / D"],
        ["ia, ua / ie / iu", "B / M / N"],
        ["ian / iang, uang / iao", "J / H / K"],
        ["in / ing, er / uan", "L / Q / C"],
        ["ong, iong / ue, ve, uai / ui, v", "Y / X / V"],
      ],
      demo: "qingzhou → qq vp",
    },
    ziguang: {
      name: "紫光双拼",
      summary: "与紫光华宇拼音键位一致，zh/ch/sh 映射至 u/a/i，ing 位于分号键 ;。",
      initials: "zh = U，ch = A，sh = I",
      zeroRule: "以 o 引导零声母音节（oa / op / or / os / oq / oe / ok / ow / ot / oj / oo / oz），保留 aa / ee / er",
      samples: [
        ["a / ai / an / ang", "A / P / R / S"],
        ["ei / en / eng / ao", "K / W / T / Q"],
        ["ia, ua / ie / iu", "X / D / J"],
        ["ian / iang, uang / iao", "F / G / B"],
        ["in, uai / ing / uan", "Y / ; / L"],
        ["ong, iong / ue, ve, ui / un", "H / N / M"],
      ],
      demo: "qingzhou → q; uz",
    },
  };

  const DESKTOP_SKINS = [
    {
      id: "auto",
      name: "原生琉璃",
      sub: "液态玻璃，翡翠强调",
      light: { canvas: "#ECF2EE", surface: "rgba(253,254,255,0.97)", border: "rgba(0,0,0,0.16)", text: "#181B20", index: "#5F6773", pillBg: "rgba(7,168,85,0.12)", pillBorder: "rgba(7,168,85,0.28)", selText: "#057A3D", accent: "#07A855" },
      dark: { canvas: "#141619", surface: "rgba(28,30,34,0.96)", border: "rgba(255,255,255,0.18)", text: "#F3F5F8", index: "#ADB6C4", pillBg: "rgba(16,168,119,0.28)", pillBorder: "rgba(63,224,172,0.35)", selText: "#5EF1C3", accent: "#1CC272" },
    },
    {
      id: "porcelain",
      name: "凝脂微光",
      sub: "日间暖瓷，夜间炭陶",
      light: { canvas: "#ECE8E0", surface: "#FFFDFA", border: "rgba(96,86,70,0.18)", text: "#24201A", index: "#6B6254", pillBg: "rgba(31,122,104,0.13)", pillBorder: "rgba(31,122,104,0.28)", selText: "#13594B", accent: "#1F7A68" },
      dark: { canvas: "#171411", surface: "#221F1B", border: "rgba(245,239,230,0.17)", text: "#F7F3EC", index: "#C7BFA9", pillBg: "rgba(46,184,151,0.25)", pillBorder: "rgba(46,184,151,0.38)", selText: "#74ECCF", accent: "#2EB897" },
    },
    {
      id: "pureMinimal",
      name: "极简纯境",
      sub: "高对比度，极简黑白",
      light: { canvas: "#F1F3F7", surface: "#FFFFFF", border: "rgba(0,0,0,0.13)", text: "#16181E", index: "#5A6170", pillBg: "rgba(24,26,31,0.09)", pillBorder: "rgba(24,26,31,0.22)", selText: "#0C0E13", accent: "#181A1F" },
      dark: { canvas: "#0B0C0E", surface: "#121316", border: "rgba(255,255,255,0.16)", text: "#F5F7FA", index: "#A6AEBC", pillBg: "rgba(232,236,242,0.17)", pillBorder: "rgba(232,236,242,0.30)", selText: "#FFFFFF", accent: "#E8ECF2" },
    },
    {
      id: "mistBlue",
      name: "晴空雾蓝",
      sub: "清透雾蓝，冷静护眼",
      light: { canvas: "#DDE6F2", surface: "#F6FAFF", border: "rgba(27,54,93,0.16)", text: "#132033", index: "#4A5E7A", pillBg: "rgba(37,99,235,0.12)", pillBorder: "rgba(37,99,235,0.26)", selText: "#1D4ED8", accent: "#2563EB" },
      dark: { canvas: "#0E131B", surface: "#151C27", border: "rgba(199,220,255,0.17)", text: "#F0F5FC", index: "#A8B9D0", pillBg: "rgba(79,140,255,0.25)", pillBorder: "rgba(79,140,255,0.38)", selText: "#9EC2FF", accent: "#4F8CFF" },
    },
    {
      id: "retroKeycap",
      name: "客制键帽",
      sub: "复古灰白，胭脂红轴",
      light: { canvas: "#D7D2C6", surface: "#F7F4EC", border: "rgba(90,84,73,0.28)", text: "#22201C", index: "#5E584C", pillBg: "rgba(200,75,49,0.14)", pillBorder: "rgba(200,75,49,0.34)", selText: "#9C321C", accent: "#C84B31" },
      dark: { canvas: "#18191C", surface: "#25272C", border: "rgba(245,239,230,0.21)", text: "#F2EFE9", index: "#A9A59C", pillBg: "rgba(224,90,63,0.26)", pillBorder: "rgba(224,90,63,0.42)", selText: "#FFA28F", accent: "#E05A3F" },
    },
    {
      id: "airBorderless",
      name: "无界纯净",
      sub: "无框悬浮，纯白纯黑",
      light: { canvas: "#F2F4F8", surface: "#FFFFFF", border: "rgba(20,23,31,0.09)", text: "#14171F", index: "#5C6473", pillBg: "rgba(43,52,69,0.09)", pillBorder: "transparent", selText: "#0F1219", accent: "#2B3445" },
      dark: { canvas: "#000000", surface: "#07080A", border: "rgba(255,255,255,0.12)", text: "#F2F5F9", index: "#8A93A3", pillBg: "rgba(226,232,240,0.15)", pillBorder: "transparent", selText: "#FFFFFF", accent: "#E2E8F0" },
    },
    {
      id: "bambooInk",
      name: "竹影松烟",
      sub: "徽宣竹青，松烟深墨",
      light: { canvas: "#DCE4DC", surface: "#F8FAF7", border: "rgba(35,59,45,0.16)", text: "#18261E", index: "#485E51", pillBg: "rgba(43,110,79,0.13)", pillBorder: "rgba(43,110,79,0.28)", selText: "#1B5238", accent: "#2B6E4F" },
      dark: { canvas: "#0D1310", surface: "#141D18", border: "rgba(183,228,199,0.16)", text: "#EBF3EE", index: "#9BB3A4", pillBg: "rgba(78,168,123,0.25)", pillBorder: "rgba(78,168,123,0.38)", selText: "#8CE3B6", accent: "#4EA87B" },
    },
    {
      id: "titaniumOrange",
      name: "钛金工业",
      sub: "拉丝钛灰，国际橙轴",
      light: { canvas: "#D4D7DC", surface: "#F4F5F7", border: "rgba(30,34,41,0.22)", text: "#141619", index: "#4B515C", pillBg: "rgba(234,88,12,0.13)", pillBorder: "rgba(234,88,12,0.32)", selText: "#B53D04", accent: "#EA580C" },
      dark: { canvas: "#101215", surface: "#181A1F", border: "rgba(216,222,233,0.20)", text: "#F1F3F7", index: "#9AA2B1", pillBg: "rgba(255,100,34,0.25)", pillBorder: "rgba(255,100,34,0.40)", selText: "#FFA782", accent: "#FF6422" },
    },
    {
      id: "twilightPlum",
      name: "暮山烟紫",
      sub: "藕荷灰紫，夜幕深梅",
      light: { canvas: "#E6E1EE", surface: "#FCFBFD", border: "rgba(61,43,94,0.16)", text: "#211A30", index: "#5B4F73", pillBg: "rgba(104,73,194,0.12)", pillBorder: "rgba(104,73,194,0.26)", selText: "#4C319E", accent: "#6849C2" },
      dark: { canvas: "#110E19", surface: "#1A1625", border: "rgba(223,212,255,0.17)", text: "#F4F0FC", index: "#B3A6CC", pillBg: "rgba(126,91,239,0.26)", pillBorder: "rgba(126,91,239,0.40)", selText: "#CCBFFF", accent: "#7E5BEF" },
    },
    {
      id: "sakuraTea",
      name: "薄樱茶白",
      sub: "和纸灰粉，山茶绯红",
      light: { canvas: "#EFE2E5", surface: "#FFFCFC", border: "rgba(110,59,71,0.16)", text: "#2B1B1F", index: "#6E4F57", pillBg: "rgba(196,69,105,0.12)", pillBorder: "rgba(196,69,105,0.26)", selText: "#9C2B4B", accent: "#C44569" },
      dark: { canvas: "#150F12", surface: "#21171B", border: "rgba(255,217,226,0.17)", text: "#FAF0F2", index: "#C7AAB2", pillBg: "rgba(217,91,125,0.26)", pillBorder: "rgba(217,91,125,0.40)", selText: "#FFB0C5", accent: "#D95B7D" },
    },
  ];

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
          if (zeroPending && group < 1000) intStr = "零" + intStr;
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
          base = Math.pow(base, parsePower());
        }
        return base;
      }

      function parseUnary() {
        if (peek() === "+") { next(); return parseUnary(); }
        if (peek() === "-") { next(); return -parseUnary(); }
        return parsePrimary();
      }

      function parsePrimary() {
        const tok = next();
        if (tok === "(") {
          const val = parseExpr();
          return next() === ")" ? val : NaN;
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
        modeKey: "idle",
        label: "待输入",
        preeditIsIdle: true,
        preedit: UI.idlePreedit[getLang()],
        latency: "0.01 ms",
        candidates: [
          { text: "轻舟已过万重山", badge: "示例" },
          { text: "448", badge: "=128*3.5" },
          { text: "炎", badge: "uhuohuo" },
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
          modeKey: "calc",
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
            modeKey: "fx",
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
            modeKey: "fx",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [
              { text: `$${(num / 7.245).toFixed(2)}`, badge: "汇率", note: "CNY 转 USD" },
              { text: `€${(num / 7.852).toFixed(2)}`, badge: "欧元" },
            ],
          };
        }
        if (unit === "eur") {
          return {
            modeKey: "fx",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [
              { text: `¥${(num * 7.852).toFixed(2)}`, badge: "汇率", note: "EUR 转 CNY" },
              { text: `€${formatCleanNumber(num)}` },
            ],
          };
        }
        if (unit === "jpy") {
          return {
            modeKey: "fx",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [{ text: `¥${(num * 0.0472).toFixed(2)}`, badge: "汇率", note: "JPY 转 CNY" }],
          };
        }
        if (unit === "hkd") {
          return {
            modeKey: "fx",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.04 ms",
            candidates: [{ text: `¥${(num * 0.931).toFixed(2)}`, badge: "汇率", note: "HKD 转 CNY" }],
          };
        }
        if (unit === "kg") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${formatCleanNumber(num * 2)} 斤`, badge: "换算" },
              { text: `${(num * 2.20462).toFixed(2)} lb`, badge: "磅" },
            ],
          };
        }
        if (unit === "lb" || unit === "lbs") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${(num * 0.453592).toFixed(2)} kg`, badge: "换算" }],
          };
        }
        if (unit === "cm") {
          const totalIn = num / 2.54;
          const feet = Math.floor(totalIn / 12);
          const inches = totalIn - feet * 12;
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [
              { text: `${formatCleanNumber(num / 100)} m`, badge: "换算" },
              { text: `${feet}'${inches.toFixed(1)}"`, badge: "英尺" },
            ],
          };
        }
        if (unit === "km") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${(num / 1.60934).toFixed(2)} mi`, badge: "换算" }],
          };
        }
        if (unit === "mi" || unit === "mile") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${(num * 1.60934).toFixed(2)} km`, badge: "换算" }],
          };
        }
        if (unit === "c") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${formatCleanNumber(num * 1.8 + 32)} °F`, badge: "温度" }],
          };
        }
        if (unit === "f") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${((num - 32) / 1.8).toFixed(1)} °C`, badge: "温度" }],
          };
        }
        if (unit === "mb") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${formatCleanNumber(num / 1024)} GB`, badge: "存储" }],
          };
        }
        if (unit === "gb") {
          return {
            modeKey: "calc",
            label: "拼写 Plus",
            preedit: trimmed,
            latency: "0.03 ms",
            candidates: [{ text: `${formatCleanNumber(num * 1024)} MB`, badge: "存储" }],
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
        return { modeKey: "calc", label: "拼写 Plus", preedit: trimmed, latency: "0.03 ms", candidates };
      }
    }

    const lower = trimmed.toLowerCase();
    for (const mode of Object.values(DEMO_MODES)) {
      if (mode.input.toLowerCase() === lower) return mode;
    }

    if (UMODE_MAP[lower]) {
      const hit = UMODE_MAP[lower];
      return {
        modeKey: "umode",
        label: "U 模式拆字",
        preedit: trimmed,
        latency: "0.05 ms",
        candidates: [
          { text: hit.text, badge: "拆字", note: hit.note },
          ...hit.alts.map((t) => ({ text: t })),
        ],
      };
    }

    if (lower === "rq" || lower === "riqi" || lower === "jintian") {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      return {
        modeKey: "date",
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

    if (lower === "sj" || lower === "shijian") {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      return {
        modeKey: "time",
        label: "时间快捷",
        preedit: trimmed,
        latency: "0.02 ms",
        candidates: [
          { text: `${hh}:${mm}`, badge: "时间" },
          { text: `${y}-${m}-${d} ${hh}:${mm}:${ss}`, badge: "时间戳" },
        ],
      };
    }

    if (lower === "skiff" || lower === "qingzhou") {
      return {
        modeKey: "quanpin",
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
      modeKey: "demo",
      label: "模拟演示",
      preedit: trimmed,
      latency: "0.12 ms",
      candidates: [
        { text: trimmed, badge: "原样" },
        { text: "炎", note: "试试 uhuohuo" },
        { text: "=128*3.5", note: "试试行内计算" },
      ],
    };
  }

  function copyText(text, buttonEl) {
    const lang = getLang();
    const copiedLabel = UI.copied[lang];
    if (!buttonEl.dataset.origLabel || (buttonEl.textContent !== UI.copied.zh && buttonEl.textContent !== UI.copied.en)) {
      buttonEl.dataset.origLabel = buttonEl.textContent;
    }
    const done = () => {
      buttonEl.textContent = copiedLabel;
      if (buttonEl._copyTimer) window.clearTimeout(buttonEl._copyTimer);
      buttonEl._copyTimer = window.setTimeout(() => {
        buttonEl.textContent = UI.copy[getLang()] || buttonEl.dataset.origLabel;
        buttonEl._copyTimer = null;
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

  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.getAttribute("data-copy") || "", btn);
      });
    });
  }

  function hydrateReleaseMeta() {
    const lang = getLang();
    document.querySelectorAll("[data-release-version]").forEach((el) => {
      el.textContent = RELEASE.version;
    });
    document.querySelectorAll("[data-release-tag-link]").forEach((el) => {
      el.setAttribute("href", `${RELEASE.releasesUrl}/tag/${RELEASE.version}`);
    });
    const downloadDesc = document.querySelector('[data-i18n="download.head.desc"]');
    if (downloadDesc && UI.downloadHeadDesc) {
      downloadDesc.textContent = UI.downloadHeadDesc[lang](RELEASE.version);
    }
    const calloutTitle = document.querySelector('[data-i18n="home.callout.title"]');
    if (calloutTitle && UI.homeCalloutTitle) {
      calloutTitle.textContent = UI.homeCalloutTitle[lang](RELEASE.version);
    }
  }

  function hydrateHeroCta(detected) {
    const primaryCta = document.getElementById("primary-cta");
    const primaryNote = document.getElementById("primary-cta-note");
    if (!primaryCta || !primaryNote) return;

    const lang = getLang();
    primaryCta.removeAttribute("target");
    primaryCta.removeAttribute("rel");

    if (detected === "windows" || detected === "macos" || detected === "android") {
      const info = getPlatformCopy(RELEASE[detected], lang);
      primaryCta.textContent = info.ctaLabel;
      primaryCta.setAttribute("href", info.url);
      primaryNote.textContent = UI.heroDetectedNote[lang](info.name, RELEASE.version, info.size);
    } else if (detected === "ios") {
      if (RELEASE.ios.testflightUrl) {
        primaryCta.textContent = UI.tfInstall[lang];
        primaryCta.setAttribute("href", RELEASE.ios.testflightUrl);
        primaryCta.setAttribute("target", "_blank");
        primaryCta.setAttribute("rel", "noopener noreferrer");
        primaryNote.textContent = UI.heroIosReadyNote[lang];
      } else {
        primaryCta.textContent = UI.tfViewInfo[lang];
        primaryCta.setAttribute("href", "download.html#ios");
        primaryNote.textContent = UI.heroIosPendingNote[lang];
      }
    } else {
      primaryCta.textContent = UI.heroCtaPrimaryFallback[lang];
      primaryCta.setAttribute("href", "download.html");
      primaryNote.textContent = UI.heroNoteFallback[lang];
    }
  }

  function hydrateHomeStrip(detected) {
    const strip = document.getElementById("home-platform-strip");
    if (!strip) return;

    const lang = getLang();
    const sep = lang === "en" ? " · " : "，";
    const ordered = [RELEASE.windows, RELEASE.macos, RELEASE.android, RELEASE.ios];
    strip.innerHTML = "";
    for (const rawItem of ordered) {
      const item = getPlatformCopy(rawItem, lang);
      const cell = document.createElement("a");
      cell.className = "strip-cell" + (item.id === detected ? " is-detected" : "");
      cell.href = item.id === "ios" && item.testflightUrl
        ? item.testflightUrl
        : `download.html#${item.id}`;
      if (item.id === "ios" && item.testflightUrl) {
        cell.target = "_blank";
        cell.rel = "noopener noreferrer";
      }

      const top = document.createElement("div");
      top.className = "strip-top";
      const name = document.createElement("span");
      name.className = "strip-name";
      name.textContent = item.name;
      top.appendChild(name);

      if (item.id === detected) {
        const badge = document.createElement("span");
        badge.className = "platform-badge";
        badge.textContent = UI.thisDevice[lang];
        top.appendChild(badge);
      } else if (item.id === "ios" && !item.testflightUrl) {
        const badge = document.createElement("span");
        badge.className = "platform-badge platform-badge-neutral";
        badge.textContent = UI.comingSoon[lang];
        top.appendChild(badge);
      }

      const meta = document.createElement("span");
      meta.className = "strip-meta";
      meta.textContent = item.id === "ios"
        ? `${item.channel}${sep}${item.dictLabel}`
        : `${item.format}${sep}${item.size}`;

      cell.appendChild(top);
      cell.appendChild(meta);
      strip.appendChild(cell);
    }
  }

  function openTestFlightPanel(scrollIntoView = false) {
    const panel = document.getElementById("ios-testflight-panel");
    if (!panel) return;
    panel.hidden = false;
    if (scrollIntoView) {
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  let tfCloseBound = false;

  function hydrateDownloadMatrix(detected) {
    const grid = document.getElementById("platform-grid");
    if (!grid) return;

    const lang = getLang();
    const ordered = [RELEASE.windows, RELEASE.macos, RELEASE.android, RELEASE.ios];
    grid.innerHTML = "";
    for (const rawItem of ordered) {
      const item = getPlatformCopy(rawItem, lang);
      const cell = document.createElement("article");
      cell.className = "platform-cell" + (item.id === detected ? " is-detected" : "");
      cell.id = `card-${item.id}`;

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
        badge.textContent = UI.thisDevice[lang];
        topBar.appendChild(badge);
      } else if (item.id === "ios" && !item.testflightUrl) {
        const badge = document.createElement("span");
        badge.className = "platform-badge platform-badge-neutral";
        badge.textContent = UI.comingSoon[lang];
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
        line.innerHTML = `<span>${UI.distribution[lang]}</span><strong>${item.channel}</strong>`;
        bottom.appendChild(line);

        const actions = document.createElement("div");
        actions.className = "platform-actions";

        if (item.testflightUrl) {
          const link = document.createElement("a");
          link.className = "btn btn-primary";
          link.href = item.testflightUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = UI.tfInstall[lang];
          actions.appendChild(link);
        } else {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn btn-secondary";
          btn.textContent = UI.tfComingSoon[lang];
          btn.setAttribute("aria-controls", "ios-testflight-panel");
          btn.addEventListener("click", () => openTestFlightPanel(true));
          actions.appendChild(btn);
        }
        bottom.appendChild(actions);
      } else {
        const sizeLine = document.createElement("div");
        sizeLine.className = "meta-line";
        sizeLine.innerHTML = `<span>${RELEASE.version}</span><strong>${item.size}</strong>`;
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
        copyBtn.textContent = UI.copy[lang];
        copyBtn.setAttribute("aria-label", UI.copyShaAria[lang](item.name));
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

    if (!tfCloseBound) {
      const closeBtn = document.getElementById("btn-close-testflight");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          document.getElementById("ios-testflight-panel").hidden = true;
        });
        tfCloseBound = true;
      }
    }
  }

  function initInstallTabs(detected) {
    const tabs = Array.from(document.querySelectorAll(".install-tab"));
    const panels = Array.from(document.querySelectorAll(".install-panel"));
    if (!tabs.length || !panels.length) return;

    function activate(target) {
      tabs.forEach((tab) => {
        const active = tab.dataset.install === target;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== `panel-${target}`;
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activate(tab.dataset.install));
    });

    const hash = window.location.hash.replace("#", "");
    if (["windows", "macos", "android", "ios"].includes(hash)) {
      activate(hash);
      if (hash === "ios" && !RELEASE.ios.testflightUrl) {
        openTestFlightPanel(false);
      }
    } else if (["windows", "macos", "android", "ios"].includes(detected)) {
      activate(detected);
    }
  }

  function initPlayground() {
    const input = document.getElementById("demo-input");
    const preeditEl = document.getElementById("candidate-preedit");
    const modeLabelEl = document.getElementById("candidate-mode-label");
    const latencyEl = document.getElementById("latency-readout");
    const listEl = document.getElementById("candidate-list");
    const scratchpadEl = document.getElementById("scratchpad-text");
    const backspaceBtn = document.getElementById("btn-backspace");
    const clearBtn = document.getElementById("btn-clear");
    if (!input || !preeditEl || !listEl || !scratchpadEl) return null;

    const modeButtons = Array.from(document.querySelectorAll(".mode-tab"));
    let committed = "";
    let currentCandidates = [];
    let selectedIndex = 0;
    let activeState = DEMO_MODES.quanpin;

    function renderScratchpad() {
      scratchpadEl.innerHTML = "";
      if (!committed) {
        const ph = document.createElement("span");
        ph.className = "scratchpad-placeholder";
        ph.textContent = UI.scratchpadPlaceholder[getLang()];
        scratchpadEl.appendChild(ph);
      } else {
        scratchpadEl.textContent = committed;
      }
    }

    function updateSelectedStyles() {
      listEl.querySelectorAll(".candidate-item").forEach((el, idx) => {
        const active = idx === selectedIndex;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function commitCandidate(index) {
      const item = currentCandidates[index];
      if (!item) return;
      committed += item.text;
      renderScratchpad();
    }

    function renderState(state) {
      activeState = state;
      const lang = getLang();
      preeditEl.textContent = state.preeditIsIdle ? UI.idlePreedit[lang] : state.preedit;
      modeLabelEl.textContent = (state.modeKey && UI.modeLabels[state.modeKey] && UI.modeLabels[state.modeKey][lang]) || state.label;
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
          badge.textContent = localizeBadge(cand.badge, lang);
          btn.appendChild(badge);
        }

        if (cand.note) {
          const note = document.createElement("span");
          note.className = "candidate-note";
          note.textContent = localizeNote(cand.note, lang);
          btn.appendChild(note);
        }

        btn.addEventListener("mouseenter", () => {
          selectedIndex = idx;
          updateSelectedStyles();
        });
        btn.addEventListener("click", () => commitCandidate(idx));
        listEl.appendChild(btn);
      });
    }

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = DEMO_MODES[btn.dataset.mode];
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

    renderScratchpad();
    renderState(activeState);

    return () => {
      renderScratchpad();
      renderState(activeState);
    };
  }

  function initShuangpinSwitcher() {
    const tabsWrap = document.getElementById("shuangpin-tabs");
    const detailWrap = document.getElementById("shuangpin-detail");
    if (!tabsWrap || !detailWrap) return null;

    const tabs = Array.from(tabsWrap.querySelectorAll("[data-scheme]"));
    let currentKey = "xiaohe";

    function render(key) {
      currentKey = key;
      const data = SHUANGPIN_SCHEMES[key];
      if (!data) return;
      const lang = getLang();
      const loc = lang === "en" && UI.schemesEn[key] ? UI.schemesEn[key] : data;

      tabs.forEach((t) => {
        const active = t.dataset.scheme === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      const rowsHtml = data.samples
        .map(
          ([finals, keys]) =>
            `<div class="scheme-map-item"><span class="scheme-finals mono">${finals}</span><span class="scheme-keys mono">${lang === "en" ? keys.replace(/ 或 /g, " / ") : keys}</span></div>`
        )
        .join("");

      detailWrap.innerHTML = `
        <div class="scheme-meta-top">
          <div>
            <h3 class="scheme-title">${loc.name}</h3>
            <p class="scheme-summary">${loc.summary}</p>
          </div>
          <code class="scheme-demo mono">${data.demo}</code>
        </div>
        <div class="scheme-rules">
          <div><span class="rule-label">${UI.schemeRuleLabels.initials[lang]}</span><span class="mono">${loc.initials}</span></div>
          <div><span class="rule-label">${UI.schemeRuleLabels.zeroRule[lang]}</span><span>${loc.zeroRule}</span></div>
        </div>
        <div class="scheme-map-grid">${rowsHtml}</div>
      `;
    }

    tabs.forEach((t) => t.addEventListener("click", () => render(t.dataset.scheme)));
    render(currentKey);
    return () => render(currentKey);
  }

  function initSkinPreview() {
    const grid = document.getElementById("skin-grid");
    const canvas = document.getElementById("skin-preview-canvas");
    const bar = document.getElementById("skin-preview-bar");
    const nameEl = document.getElementById("skin-preview-name");
    const subEl = document.getElementById("skin-preview-sub");
    const themeBtns = Array.from(document.querySelectorAll("[data-skin-theme]"));
    if (!grid || !canvas || !bar) return null;

    let currentSkin = DESKTOP_SKINS[0];
    let currentTheme = "light";

    function getSkinCopy(skin, lang) {
      if (lang === "en" && UI.skinsEn[skin.id]) {
        return UI.skinsEn[skin.id];
      }
      return { name: skin.name, sub: skin.sub };
    }

    function buildSkinGrid() {
      const lang = getLang();
      grid.innerHTML = "";
      for (const skin of DESKTOP_SKINS) {
        const copy = getSkinCopy(skin, lang);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skin-card";
        btn.dataset.skinId = skin.id;

        const swatch = document.createElement("span");
        swatch.className = "skin-swatch";
        const halfL = document.createElement("span");
        halfL.style.background = `linear-gradient(135deg, ${skin.light.surface} 55%, ${skin.light.accent} 55%)`;
        const halfD = document.createElement("span");
        halfD.style.background = `linear-gradient(135deg, ${skin.dark.surface} 55%, ${skin.dark.accent} 55%)`;
        swatch.appendChild(halfL);
        swatch.appendChild(halfD);

        const textWrap = document.createElement("span");
        textWrap.className = "skin-card-text";
        const n = document.createElement("span");
        n.className = "skin-card-name";
        n.textContent = copy.name;
        const s = document.createElement("span");
        s.className = "skin-card-sub";
        s.textContent = copy.sub;
        textWrap.appendChild(n);
        textWrap.appendChild(s);

        btn.appendChild(swatch);
        btn.appendChild(textWrap);
        btn.addEventListener("click", () => {
          currentSkin = skin;
          applyPreview();
        });
        grid.appendChild(btn);
      }
    }

    function applyPreview() {
      const lang = getLang();
      const copy = getSkinCopy(currentSkin, lang);
      const t = currentSkin[currentTheme];
      canvas.style.backgroundColor = t.canvas;
      bar.style.backgroundColor = t.surface;
      bar.style.borderColor = t.border;
      bar.style.color = t.text;

      const items = [
        { idx: "1", text: "轻舟输入法", active: true },
        { idx: "2", text: "轻舟", active: false },
        { idx: "3", text: "清粥", active: false },
        { idx: "4", text: "情衷", active: false },
      ];
      bar.innerHTML = "";
      for (const item of items) {
        const el = document.createElement("span");
        el.className = "skin-cand" + (item.active ? " is-active" : "");
        if (item.active) {
          el.style.backgroundColor = t.pillBg;
          el.style.borderColor = t.pillBorder;
          el.style.color = t.selText;
        }
        const iSpan = document.createElement("span");
        iSpan.className = "skin-cand-idx mono";
        iSpan.style.color = item.active ? t.selText : t.index;
        iSpan.textContent = item.idx;
        const tSpan = document.createElement("span");
        tSpan.textContent = item.text;
        el.appendChild(iSpan);
        el.appendChild(tSpan);
        bar.appendChild(el);
      }

      if (nameEl) nameEl.textContent = copy.name;
      if (subEl) subEl.textContent = copy.sub;

      grid.querySelectorAll(".skin-card").forEach((card) => {
        const active = card.dataset.skinId === currentSkin.id;
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-pressed", active ? "true" : "false");
      });

      themeBtns.forEach((b) => {
        const active = b.dataset.skinTheme === currentTheme;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    themeBtns.forEach((b) => {
      b.addEventListener("click", () => {
        currentTheme = b.dataset.skinTheme;
        applyPreview();
      });
    });

    buildSkinGrid();
    applyPreview();

    return () => {
      buildSkinGrid();
      applyPreview();
    };
  }

  const detected = detectPlatform();
  initCopyButtons();
  hydrateReleaseMeta();
  hydrateHeroCta(detected);
  hydrateHomeStrip(detected);
  hydrateDownloadMatrix(detected);
  initInstallTabs(detected);
  const refreshPlayground = initPlayground();
  const refreshShuangpin = initShuangpinSwitcher();
  const refreshSkinPreview = initSkinPreview();

  I18N.onChange(() => {
    hydrateReleaseMeta();
    hydrateHeroCta(detected);
    hydrateHomeStrip(detected);
    hydrateDownloadMatrix(detected);
    if (refreshPlayground) refreshPlayground();
    if (refreshShuangpin) refreshShuangpin();
    if (refreshSkinPreview) refreshSkinPreview();
  });
})();
