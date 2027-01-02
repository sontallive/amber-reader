(function () {
  "use strict";

  const Data = window.AmberData;
  if (!Data) return;

  Data.initMobileNav();

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ===== 1. Showcase Gallery & Lightbox ===== */
  const SLIDES = [
    { src: "assets/promo/01-brand-hero.png", title: "01 / 06 · 安泊阅读首页与沉浸正文实机画面" },
    { src: "assets/promo/02-reading-highlights.png", title: "02 / 06 · 五种纸面画线笔触与自定义排版" },
    { src: "assets/promo/03-manga-fullscreen.png", title: "03 / 06 · 纯图全屏高清漫画阅览" },
    { src: "assets/promo/04-sources-plugins.png", title: "04 / 06 · 兼容 Legado 书源、Z-Library 与 OPDS 插件" },
    { src: "assets/promo/05-stats-control.png", title: "05 / 06 · 阅读统计与 Kindle 原生硬件直控" },
    { src: "assets/promo/06-screensaver-quotes.png", title: "06 / 06 · 划线引文待机屏保（五款 16 阶高定版式）" }
  ];

  let currentSlide = 0;
  const stageImg = document.getElementById("stageImg");
  const stageViewport = document.getElementById("stageViewport");
  const slideTabs = Array.from(document.querySelectorAll(".showcase__tab"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function selectSlide(idx) {
    currentSlide = (idx + SLIDES.length) % SLIDES.length;
    const item = SLIDES[currentSlide];
    if (stageImg) {
      stageImg.src = item.src;
      stageImg.alt = item.title;
    }
    slideTabs.forEach(function (btn, i) {
      btn.setAttribute("aria-selected", String(i === currentSlide));
    });
    if (lightbox && lightbox.classList.contains("is-open")) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
      lightboxCaption.textContent = item.title;
    }
  }

  slideTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectSlide(Number(btn.dataset.idx));
    });
  });

  function openLightbox() {
    if (!lightbox) return;
    const item = SLIDES[currentSlide];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (stageViewport) {
    stageViewport.addEventListener("click", openLightbox);
    stageViewport.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
  }
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbClose = document.getElementById("lbClose");
  if (lbPrev) lbPrev.addEventListener("click", function () { selectSlide(currentSlide - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { selectSlide(currentSlide + 1); });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") selectSlide(currentSlide - 1);
    if (e.key === "ArrowRight") selectSlide(currentSlide + 1);
  });

  /* ===== 2. 3-Second Package Picker ===== */
  const PICKER_INFO = {
    kindlehf: "推荐 <strong>kindlehf 硬浮点版</strong>（约 9.5 MB，固件 ≥ 5.16.3）。",
    universal: "推荐 <strong>universal 通用版</strong>（约 18.7 MB，自动识别固件，不会选错）。",
    kindlepw2: "推荐 <strong>kindlepw2 软浮点版</strong>（约 9.5 MB，固件 < 5.16.3）。"
  };

  const pickerBtns = Array.from(document.querySelectorAll("[data-pick-fw]"));
  const pickerResultText = document.getElementById("pickerResultText");
  const pkgCards = Array.from(document.querySelectorAll("[data-pkg-card]"));

  function applyPicker(choice) {
    pickerBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.pickFw === choice));
    });
    if (pickerResultText) {
      pickerResultText.innerHTML = PICKER_INFO[choice] || PICKER_INFO.kindlehf;
    }
    pkgCards.forEach(function (card) {
      card.classList.toggle("pkg--highlighted", card.dataset.pkgCard === choice);
    });
  }

  pickerBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyPicker(btn.dataset.pickFw);
    });
  });

  /* ===== 3. Interactive 4-Step Visual Walkthrough ===== */
  const walkTabs = Array.from(document.querySelectorAll("[data-walk-tab]"));
  const walkPanes = Array.from(document.querySelectorAll("[data-walk-pane]"));
  let activeStep = 1;

  function showStep(step) {
    activeStep = Math.max(1, Math.min(4, Number(step) || 1));
    walkTabs.forEach(function (tab) {
      tab.setAttribute("aria-selected", String(Number(tab.dataset.walkTab) === activeStep));
    });
    walkPanes.forEach(function (pane) {
      pane.hidden = Number(pane.dataset.walkPane) !== activeStep;
    });
  }

  walkTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showStep(tab.dataset.walkTab);
    });
  });

  document.querySelectorAll("[data-walk-go]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showStep(btn.dataset.walkGo);
    });
  });

  // Step 1: Windows vs macOS unzip diagram toggle
  const unzipTabs = Array.from(document.querySelectorAll("[data-unzip-os]"));
  const unzipWinFlow = document.getElementById("unzipWinFlow");
  const unzipMacFlow = document.getElementById("unzipMacFlow");

  unzipTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const os = tab.dataset.unzipOs;
      unzipTabs.forEach(function (t) {
        t.setAttribute("aria-selected", String(t === tab));
      });
      if (unzipWinFlow) unzipWinFlow.hidden = os !== "win";
      if (unzipMacFlow) unzipMacFlow.hidden = os !== "mac";
    });
  });

  // Step 2: USB vs MTP OS window mockup toggle
  const ROOT_MODES = {
    "win-usb": {
      path: '<span class="os-path__seg">此电脑</span><span>›</span><span class="os-path__seg os-path__seg--active">Kindle (D:)</span>',
      tag: "这一层 = Kindle 根目录",
      tip: "适用 KPW3 / KPW4 / KPW5、Oasis 2/3 等 USB 盘机型。连线后直接打开 Kindle 盘符即可。"
    },
    "win-mtp": {
      path: '<span class="os-path__seg">此电脑</span><span>›</span><span class="os-path__seg">Kindle</span><span>›</span><span class="os-path__seg os-path__seg--active">Internal Storage</span>',
      tag: "这一层 = Kindle 根目录",
      tip: "适用 KPW6 / KPW7（12 代）、Colorsoft、Kindle 2024。必须双击进入 Internal Storage！"
    },
    "mac-usb": {
      path: '<span class="os-path__seg">访达 Finder</span><span>›</span><span class="os-path__seg os-path__seg--active">Kindle</span>',
      tag: "这一层 = Kindle 根目录",
      tip: "macOS 老款 USB 机型：点开访达左侧边栏的 Kindle，右侧第一层就是根目录。"
    },
    "mac-mtp": {
      path: '<span class="os-path__seg">OpenMTP</span><span>›</span><span class="os-path__seg os-path__seg--active">Kindle 顶层目录</span>',
      tag: "这一层 = Kindle 根目录",
      tip: 'macOS 访达不能直接读 12 代 MTP，请用免费工具 <a href="https://openmtp.ganeshrvel.com/" target="_blank" rel="noopener" style="color:var(--amber-deep);text-decoration:underline;font-weight:700;">OpenMTP ↗</a> 连接，右侧顶层即根目录。'
    }
  };

  const rootTabs = Array.from(document.querySelectorAll("[data-root-mode]"));
  const osPathBar = document.getElementById("osPathBar");
  const osPathTag = document.getElementById("osPathTag");
  const rootModeTip = document.getElementById("rootModeTip");

  rootTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const cfg = ROOT_MODES[tab.dataset.rootMode];
      if (!cfg) return;
      rootTabs.forEach(function (t) {
        t.setAttribute("aria-selected", String(t === tab));
      });
      if (osPathBar) osPathBar.innerHTML = cfg.path;
      if (osPathTag) osPathTag.textContent = cfg.tag;
      if (rootModeTip) rootModeTip.innerHTML = cfg.tip;
    });
  });

  // Step 3: Interactive Drag-and-Drop Copy Diagram (Library vs KUAL vs Both)
  const copyModeTabs = Array.from(document.querySelectorAll("[data-copy-mode]"));
  function applyCopyMode(mode) {
    const showLib = mode === "lib" || mode === "both";
    const showKual = mode === "kual" || mode === "both";
    copyModeTabs.forEach(function (t) {
      t.setAttribute("aria-selected", String(t.dataset.copyMode === mode));
    });
    document.querySelectorAll("[data-map-group='lib']").forEach(function (el) {
      el.classList.toggle("map-row--active", showLib && el.classList.contains("map-row"));
      el.classList.toggle("map-row--dim", !showLib && el.classList.contains("map-row"));
      el.classList.toggle("copy-arrow-item--dim", !showLib && el.classList.contains("copy-arrow-item"));
    });
    document.querySelectorAll("[data-map-group='kual']").forEach(function (el) {
      el.classList.toggle("map-row--active", showKual && el.classList.contains("map-row"));
      el.classList.toggle("map-row--dim", !showKual && el.classList.contains("map-row"));
      el.classList.toggle("copy-arrow-item--dim", !showKual && el.classList.contains("copy-arrow-item"));
    });
  }

  copyModeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      applyCopyMode(tab.dataset.copyMode);
    });
  });
  applyCopyMode("lib");

  // Step 4: Symptom Diagnosis Pills
  const SYMPTOM_ANSWERS = {
    noicon: "<strong>原因：</strong>书库未刷新，或尚未启用 SH Integration / KPM。<br><strong>解法：</strong>拔线等 10 秒并检查书库筛选是否为「全部」；若点开变成一页代码，说明缺脚本支持，请改用 <strong>KUAL → 安泊阅读</strong> 或先装 Universal Hotfix。",
    nolog: "<strong>原因：</strong><code>amber-reader/start.sh</code> 路径不对（99% 是套娃了）。<br><strong>解法：</strong>插回电脑看 <code>amber-reader</code> 里有没有生成 <code>amber.log</code>；若完全没有，点下方<strong>「错法 1：套娃了」</strong>对照修正。",
    wrongabi: "<strong>原因：</strong>硬浮点 / 软浮点包选反了（日志里会写 <code>Missing ... kindlehf / kindlepw2</code>）。<br><strong>解法：</strong>直接重新下载 <strong>universal 通用版</strong> 解压并覆盖 <code>amber-reader</code> 文件夹即可。"
  };

  const symptomBtns = Array.from(document.querySelectorAll("[data-symptom]"));
  const symptomAnswer = document.getElementById("symptomAnswer");
  symptomBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.dataset.symptom;
      symptomBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      if (symptomAnswer && SYMPTOM_ANSWERS[key]) {
        symptomAnswer.innerHTML = SYMPTOM_ANSWERS[key];
      }
    });
  });

  /* ===== 4. Right vs Wrong Interactive Visual Inspector ===== */
  const INSPECTOR_CASES = {
    ok: {
      bad: false,
      barTitle: "Kindle 根目录（正确示范）",
      statusText: "正确示范",
      badgeText: "装对了长这样",
      title: "3 秒核对要点",
      points: [
        "<strong>1. 同层并列：</strong><code>amber-reader</code> 直接在 Kindle 根目录，与 <code>documents</code> 并列。",
        "<strong>2. 不套娃：</strong>点开 <code>amber-reader</code> 第一眼就能看到 <code>start.sh</code> 与主程序。",
        "<strong>3. 有入口：</strong><code>documents/AmberReader.sh</code> 或 <code>extensions/amber-reader/</code> 至少装了一个。"
      ],
      tree:
        '<ul class="ftree__branch">' +
          '<li><div class="ftree__row"><span class="ftree__name ftree__name--hi">amber-reader/</span><span class="ftree__note">必需 · 与 documents 同层</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li class="ftree__row"><span class="ftree__name ftree__name--hi">start.sh</span><span class="ftree__note">打开直接可见</span></li>' +
              '<li class="ftree__row"><span class="ftree__name ftree__name--hi">amber-reader-kindlehf</span><span class="ftree__note">约 10 MB 主程序（或 kindlepw2 / 都有）</span></li>' +
              '<li class="ftree__row"><span class="ftree__name">native-input-* · icon.png · assets/</span></li>' +
            '</ul>' +
          '</li>' +
          '<li><div class="ftree__row"><span class="ftree__name">documents/</span><span class="ftree__note">保留你原有的电子书</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li class="ftree__row"><span class="ftree__name ftree__name--hi">AmberReader.sh</span><span class="ftree__note">书库直启入口（~5 KB）</span></li>' +
            '</ul>' +
          '</li>' +
          '<li><div class="ftree__row"><span class="ftree__name">extensions/</span><span class="ftree__note">保留原有 KUAL 插件</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li><div class="ftree__row"><span class="ftree__name ftree__name--hi">amber-reader/</span><span class="ftree__note">KUAL 入口（仅 2 个小文件）</span></div>' +
                '<ul class="ftree__branch ftree__branch--nested">' +
                  '<li class="ftree__row"><span class="ftree__name">config.xml · menu.json</span></li>' +
                '</ul>' +
              '</li>' +
            '</ul>' +
          '</li>' +
        '</ul>'
    },
    nested: {
      bad: true,
      barTitle: "常见装错 1：文件夹套娃",
      statusText: "错误示范",
      badgeText: "最常见错误 · 点开闪退无日志",
      title: "多套了一层目录，启动器找不到 start.sh",
      points: [
        "<strong>错在哪：</strong>把外框目录（如 <code>amber-reader-kindlehf/</code>）直接拷进了根目录，或者把 <code>amber-reader</code> 拖进了另一个 <code>amber-reader</code> 里。",
        "<strong>怎么改：</strong>把里层含 <code>start.sh</code> 的 <code>amber-reader</code> 剪切出来，直接放到 Kindle 根目录，删掉多余的外壳文件夹。"
      ],
      tree:
        '<ul class="ftree__branch">' +
          '<li><div class="ftree__row"><span class="ftree__name ftree__name--bad">amber-reader-kindlehf/</span><span class="ftree__note">错：多了外框壳！</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li class="ftree__row"><span class="ftree__name">amber-reader/start.sh</span></li>' +
            '</ul>' +
          '</li>' +
          '<li><div class="ftree__row"><span class="ftree__name">amber-reader/</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li><div class="ftree__row"><span class="ftree__name ftree__name--bad">amber-reader/</span><span class="ftree__note">错：套娃了一层！</span></div>' +
                '<ul class="ftree__branch ftree__branch--nested">' +
                  '<li class="ftree__row"><span class="ftree__name">start.sh</span></li>' +
                '</ul>' +
              '</li>' +
            '</ul>' +
          '</li>' +
        '</ul>'
    },
    archive: {
      bad: true,
      barTitle: "常见装错 2：没解压完直接拷压缩包",
      statusText: "错误示范",
      badgeText: "书库和 KUAL 完全看不到图标",
      title: "Kindle 不能直接运行 .tar.gz 或 .tar 文件",
      points: [
        "<strong>错在哪：</strong>直接拷了 <code>.tar.gz</code>，或 Windows 下只解压了一遍留下 <code>.tar</code> 文件。",
        "<strong>怎么改：</strong>删掉压缩包，回到电脑上解压到直接看到 <code>amber-reader</code>、<code>documents</code>、<code>extensions</code> 三个文件夹后再拷贝。"
      ],
      tree:
        '<ul class="ftree__branch">' +
          '<li class="ftree__row"><span class="ftree__name ftree__name--bad">amber-reader-kindlehf.tar.gz</span><span class="ftree__note">错：压缩包没解压</span></li>' +
          '<li class="ftree__row"><span class="ftree__name ftree__name--bad">amber-reader-kindlehf.tar</span><span class="ftree__note">错：只解了第一层</span></li>' +
          '<li class="ftree__row"><span class="ftree__name">documents/</span></li>' +
        '</ul>'
    },
    wrongdir: {
      bad: true,
      barTitle: "常见装错 3：把主程序误放进 extensions",
      statusText: "错误示范",
      badgeText: "KUAL 看得到菜单，点开立刻闪退",
      title: "把 10 MB 的主程序和 KUAL 入口搞混了",
      points: [
        "<strong>错在哪：</strong>两个文件夹都叫 <code>amber-reader</code>，结果把装有 <code>start.sh</code> 的主程序放进了 <code>extensions/</code>，根目录里反而空着。",
        "<strong>怎么改：</strong>10 MB 主程序放 <strong>Kindle 根目录/amber-reader/</strong>；<code>extensions/amber-reader/</code> 里只放 <code>config.xml</code> 与 <code>menu.json</code>。"
      ],
      tree:
        '<ul class="ftree__branch">' +
          '<li class="ftree__row"><span class="ftree__name ftree__name--bad">（根目录缺少 amber-reader/）</span></li>' +
          '<li><div class="ftree__row"><span class="ftree__name">extensions/</span></div>' +
            '<ul class="ftree__branch ftree__branch--nested">' +
              '<li><div class="ftree__row"><span class="ftree__name ftree__name--bad">amber-reader/start.sh</span><span class="ftree__note">错：主程序放错地方了！</span></div></li>' +
            '</ul>' +
          '</li>' +
        '</ul>'
    }
  };

  const caseTabs = Array.from(document.querySelectorAll("[data-case]"));
  const inspCard = document.getElementById("inspectorTreeCard");
  const inspBarTitle = document.getElementById("inspectorBarTitle");
  const inspStatus = document.getElementById("inspectorStatus");
  const inspTree = document.getElementById("inspectorTreeBody");
  const inspBadge = document.getElementById("inspectorExplainBadge");
  const inspTitle = document.getElementById("inspectorExplainTitle");
  const inspPoints = document.getElementById("inspectorExplainPoints");

  function showCase(key) {
    const c = INSPECTOR_CASES[key] || INSPECTOR_CASES.ok;
    caseTabs.forEach(function (t) {
      t.setAttribute("aria-selected", String(t.dataset.case === key));
    });
    if (inspCard) {
      inspCard.classList.toggle("explorer-card--bad", c.bad);
      inspCard.classList.toggle("explorer-card--ok", !c.bad);
    }
    if (inspBarTitle) inspBarTitle.textContent = c.barTitle;
    if (inspStatus) {
      inspStatus.textContent = c.statusText;
      inspStatus.className = "explorer-status " + (c.bad ? "explorer-status--bad" : "explorer-status--ok");
    }
    if (inspTree) inspTree.innerHTML = c.tree;
    if (inspBadge) {
      inspBadge.textContent = c.badgeText;
      inspBadge.className = "case-explain__badge " + (c.bad ? "case-explain__badge--bad" : "case-explain__badge--ok");
    }
    if (inspTitle) inspTitle.textContent = c.title;
    if (inspPoints) {
      inspPoints.innerHTML = c.points.map(function (p) { return "<li>" + p + "</li>"; }).join("");
    }
  }

  caseTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showCase(tab.dataset.case);
    });
  });
  showCase("ok");

  /* ===== 5. Local Folder Auto-Verifier (Zero-Upload, File System Access API) ===== */
  const verifyBtn = document.getElementById("autoVerifyBtn");
  const verifyReport = document.getElementById("autoVerifyReport");

  async function hasFile(dirHandle, name) {
    try {
      await dirHandle.getFileHandle(name);
      return true;
    } catch (_) {
      return false;
    }
  }

  async function getSubDir(dirHandle, name) {
    try {
      return await dirHandle.getDirectoryHandle(name);
    } catch (_) {
      return null;
    }
  }

  function renderVerifyReport(level, summaryText, items) {
    if (!verifyReport) return;
    const cls =
      level === "ok"
        ? "verify-summary verify-summary--ok"
        : level === "warn"
        ? "verify-summary verify-summary--warn"
        : "verify-summary verify-summary--err";
    const listHtml = items.map(function (item) { return "<li>" + item + "</li>"; }).join("");
    verifyReport.innerHTML =
      '<div class="' + cls + '">' + escapeHtml(summaryText) + "</div>" +
      '<ul class="verify-list">' + listHtml + "</ul>";
    verifyReport.classList.add("is-visible");
    if (window.AmberTrack && typeof window.AmberTrack.verifyResult === "function") {
      window.AmberTrack.verifyResult(level);
    }
  }

  if (verifyBtn) {
    if (typeof window.showDirectoryPicker !== "function") {
      verifyBtn.disabled = true;
      verifyBtn.textContent = "当前浏览器不支持文件夹直选（对照左侧图示核对即可）";
    } else {
      verifyBtn.addEventListener("click", async function () {
        try {
          const root = await window.showDirectoryPicker({ mode: "read" });
          const findings = [];
          let errors = 0;
          let warnings = 0;
          const badge = {
            ok: '<span class="verify-badge verify-badge--ok">通过</span>',
            warn: '<span class="verify-badge verify-badge--warn">提醒</span>',
            err: '<span class="verify-badge verify-badge--err">错误</span>'
          };

          const topNames = [];
          for await (const entry of root.values()) {
            topNames.push({ name: entry.name, kind: entry.kind });
          }

          const strayArchive = topNames.find(function (e) {
            return e.kind === "file" && /^amber-reader.*\.(tar\.gz|tgz|tar|zip)$/i.test(e.name);
          });
          if (strayArchive) {
            warnings += 1;
            findings.push(badge.warn + "发现压缩包 <code>" + escapeHtml(strayArchive.name) + "</code>，请确认已解压。");
          }

          const wrapperDir = topNames.find(function (e) {
            return e.kind === "directory" && /^amber-reader-(kindlehf|kindlepw2|universal)/i.test(e.name);
          });
          if (wrapperDir) {
            errors += 1;
            findings.push(badge.err + "检测到外框目录 <code>" + escapeHtml(wrapperDir.name) + "/</code>，请把里面的 <code>amber-reader</code> 移到根目录。");
          }

          const appDir = await getSubDir(root, "amber-reader");
          const pickedAppItself = !appDir && (await hasFile(root, "start.sh"));
          if (pickedAppItself) {
            warnings += 1;
            findings.push(badge.warn + "你选中了 <code>amber-reader</code> 本身，建议选上一层 Kindle 根目录以一并查入口。");
          }

          const targetAppDir = appDir || (pickedAppItself ? root : null);
          if (!targetAppDir) {
            errors += 1;
            findings.push(badge.err + "根目录缺少必需的 <code>amber-reader/</code> 文件夹。");
          } else {
            const hasStart = await hasFile(targetAppDir, "start.sh");
            const nestedApp = await getSubDir(targetAppDir, "amber-reader");
            if (!hasStart && nestedApp && (await hasFile(nestedApp, "start.sh"))) {
              errors += 1;
              findings.push(badge.err + "检测到套娃（<code>amber-reader/amber-reader/start.sh</code>），请上移一层！");
            } else if (!hasStart) {
              errors += 1;
              findings.push(badge.err + "<code>amber-reader/</code> 缺少 <code>start.sh</code>。");
            } else {
              findings.push(badge.ok + "找到 <code>amber-reader/start.sh</code>（层级正确）。");
            }

            const hasHf = await hasFile(targetAppDir, "amber-reader-kindlehf");
            const hasPw2 = await hasFile(targetAppDir, "amber-reader-kindlepw2");
            if (hasHf && hasPw2) {
              findings.push(badge.ok + "已检测到<strong>通用版（universal）</strong>主程序。");
            } else if (hasHf) {
              findings.push(badge.ok + "已检测到<strong>硬浮点版（kindlehf）</strong>（固件 ≥ 5.16.3）。");
            } else if (hasPw2) {
              findings.push(badge.ok + "已检测到<strong>软浮点版（kindlepw2）</strong>（固件 < 5.16.3）。");
            } else {
              errors += 1;
              findings.push(badge.err + "缺少主程序 <code>amber-reader-kindlehf</code> 或 <code>kindlepw2</code>。");
            }
          }

          if (!pickedAppItself) {
            const docsDir = await getSubDir(root, "documents");
            const hasShEntry = docsDir ? await hasFile(docsDir, "AmberReader.sh") : false;
            const extDir = await getSubDir(root, "extensions");
            const kualDir = extDir ? await getSubDir(extDir, "amber-reader") : null;
            const hasKualEntry = kualDir && (await hasFile(kualDir, "config.xml")) && (await hasFile(kualDir, "menu.json"));
            const misplacedStart = kualDir ? await hasFile(kualDir, "start.sh") : false;

            if (misplacedStart) {
              errors += 1;
              findings.push(badge.err + "<code>extensions/amber-reader/</code> 误放了 <code>start.sh</code>，那里只应放 2 个小配置文件。");
            }
            if (hasShEntry) findings.push(badge.ok + "找到书库入口 <code>documents/AmberReader.sh</code>。");
            if (hasKualEntry) findings.push(badge.ok + "找到 KUAL 入口 <code>extensions/amber-reader/</code>。");
            if (!hasShEntry && !hasKualEntry) {
              errors += 1;
              findings.push(badge.err + "未找到启动入口：需至少拷贝 <code>documents/AmberReader.sh</code> 或 <code>extensions/amber-reader/</code>。");
            }
          }

          if (errors === 0 && warnings === 0) {
            renderVerifyReport("ok", "体检通过！结构完全正确，可以安全拔线启动。", findings);
          } else if (errors === 0) {
            renderVerifyReport("warn", "核心文件到位，有 " + warnings + " 项提醒：", findings);
          } else {
            renderVerifyReport("err", "发现 " + errors + " 处错误，修正后再拔线：", findings);
          }
        } catch (err) {
          if (err && err.name === "AbortError") return;
          renderVerifyReport("warn", "无法读取所选目录（MTP 设备请直接对照左侧图示核对）。", []);
        }
      });
    }
  }

  /* ===== 6. Render Latest Release Info & Changelog Teaser ===== */
  function renderLatestRelease(releases) {
    if (!Array.isArray(releases) || releases.length === 0) return;
    const latest = releases[0];

    document.querySelectorAll("[data-release-tag]").forEach(function (el) {
      el.textContent = latest.tag;
    });

    const dateEl = document.getElementById("releaseDate");
    if (dateEl && latest.date) {
      dateEl.textContent = "发布日期：" + latest.date + (latest.build ? " · " + latest.build : "") + " · GitHub 官方发布包";
    }

    if (Array.isArray(latest.assets)) {
      latest.assets.forEach(function (asset) {
        const sizeEl = document.querySelector('[data-size="' + asset.name + '"]');
        if (sizeEl && asset.size) {
          sizeEl.textContent = Data.formatSizeMB(asset.size);
        }
      });
    }

    const teaserTag = document.getElementById("teaserTag");
    const teaserHeadline = document.getElementById("teaserHeadline");
    const teaserDate = document.getElementById("teaserDate");
    const teaserList = document.getElementById("teaserList");
    const teaserPills = document.getElementById("teaserVersionPills");
    const teaserCount = document.getElementById("teaserReleaseCount");

    if (teaserTag) teaserTag.textContent = latest.tag;
    if (teaserHeadline) teaserHeadline.textContent = latest.headline || ("安泊阅读 " + latest.tag);
    if (teaserDate) teaserDate.textContent = (latest.date || "") + (latest.build ? " · " + latest.build : "");
    if (teaserCount) teaserCount.textContent = "查看完整更新日志（共 " + releases.length + " 个版本）→";

    if (teaserList && Array.isArray(latest.changes)) {
      teaserList.innerHTML = latest.changes
        .slice(0, 6)
        .map(function (c) {
          const meta = Data.TYPE_META[c.type] || Data.TYPE_META.feat;
          return (
            '<li><span class="change-tag ' + meta.cls + '">' + meta.label + "</span>" +
            "<span><strong>" + escapeHtml(c.title) + "</strong></span></li>"
          );
        })
        .join("");
    }

    if (teaserPills) {
      teaserPills.innerHTML = releases
        .slice(0, 6)
        .map(function (rel, idx) {
          const cls = idx === 0 ? "version-pill version-pill--latest" : "version-pill";
          return (
            '<a class="' + cls + '" href="changelog.html#' + encodeURIComponent(rel.tag) + '">' +
            escapeHtml(rel.tag) + (idx === 0 ? " 最新" : "") +
            "</a>"
          );
        })
        .join("");
    }
  }

  renderLatestRelease(Data.BUILTIN_RELEASES);
  Data.syncReleases().then(function (result) {
    if (result && result.liveSynced && result.releases.length > 0) {
      renderLatestRelease(result.releases);
    }
  });
})();
