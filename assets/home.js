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
    kindlehf: {
      text: "推荐下载 <strong>硬浮点版（amber-reader-kindlehf.tar.gz）</strong>：专为固件 5.16.3 及以上 Kindle 打造，体积更轻巧（约 9.9 MB）。",
      pkg: "kindlehf"
    },
    universal: {
      text: "推荐下载 <strong>双架构通用版（amber-reader-universal.tar.gz）</strong>：同时内置新旧两套程序，启动时自动识别固件，不确定版本选它绝不会错！",
      pkg: "universal"
    },
    kindlepw2: {
      text: "推荐下载 <strong>软浮点版（amber-reader-kindlepw2.tar.gz）</strong>：专为固件 5.16.3 以下的早期软浮点 Kindle 准备，功能完整一致。",
      pkg: "kindlepw2"
    }
  };

  const pickerBtns = Array.from(document.querySelectorAll("[data-pick-fw]"));
  const pickerResultText = document.getElementById("pickerResultText");
  const pkgCards = Array.from(document.querySelectorAll("[data-pkg-card]"));

  function applyPicker(choice) {
    const info = PICKER_INFO[choice] || PICKER_INFO.kindlehf;
    pickerBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.pickFw === choice));
    });
    if (pickerResultText) {
      pickerResultText.innerHTML = info.text;
    }
    pkgCards.forEach(function (card) {
      card.classList.toggle("pkg--highlighted", card.dataset.pkgCard === info.pkg);
    });
  }

  pickerBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyPicker(btn.dataset.pickFw);
    });
  });

  /* ===== 3. Segmented Tabs inside Install Steps (Device Connection & OS) ===== */
  document.querySelectorAll("[data-tab-group]").forEach(function (group) {
    const tabs = Array.from(group.querySelectorAll("[role='tab']"));
    const panels = Array.from(group.querySelectorAll("[role='tabpanel']"));

    function activate(tabId) {
      tabs.forEach(function (tab) {
        tab.setAttribute("aria-selected", String(tab.dataset.tab === tabId));
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.dataset.panel !== tabId;
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activate(tab.dataset.tab);
      });
    });
  });

  /* ===== 4. Interactive Pre-Unplug Verification Checklist ===== */
  const checkInputs = Array.from(document.querySelectorAll("[data-install-check]"));
  const checkProgress = document.getElementById("checkProgress");
  const checkFill = document.getElementById("checkFill");
  const checkDone = document.getElementById("checkDone");

  function updateChecklist() {
    const total = checkInputs.length;
    let done = 0;
    checkInputs.forEach(function (input) {
      const row = input.closest(".check-row");
      if (input.checked) {
        done += 1;
        if (row) row.classList.add("is-checked");
      } else if (row) {
        row.classList.remove("is-checked");
      }
    });
    if (checkProgress) checkProgress.textContent = done + " / " + total;
    if (checkFill) checkFill.style.width = (total > 0 ? Math.round((done / total) * 100) : 0) + "%";
    if (checkDone) checkDone.classList.toggle("is-visible", total > 0 && done === total);
  }

  checkInputs.forEach(function (input) {
    input.addEventListener("change", updateChecklist);
  });
  updateChecklist();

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
    const listHtml = items
      .map(function (item) {
        return "<li>" + item + "</li>";
      })
      .join("");
    verifyReport.innerHTML =
      '<div class="' + cls + '">' + escapeHtml(summaryText) + "</div>" +
      '<ul class="verify-list">' + listHtml + "</ul>";
    verifyReport.classList.add("is-visible");
  }

  if (verifyBtn) {
    if (typeof window.showDirectoryPicker !== "function") {
      verifyBtn.disabled = true;
      verifyBtn.textContent = "当前浏览器不支持文件夹直选（请用上方 5 项清单核对）";
    } else {
      verifyBtn.addEventListener("click", async function () {
        try {
          const root = await window.showDirectoryPicker({ mode: "read" });
          const findings = [];
          let errors = 0;
          let warnings = 0;

          // Scan top-level names only (fast, never traverses all books in documents/)
          const topNames = [];
          for await (const entry of root.values()) {
            topNames.push({ name: entry.name, kind: entry.kind });
          }

          const badge = {
            ok: '<span class="verify-badge verify-badge--ok">通过</span>',
            warn: '<span class="verify-badge verify-badge--warn">提醒</span>',
            err: '<span class="verify-badge verify-badge--err">错误</span>'
          };

          const strayArchive = topNames.find(function (e) {
            return e.kind === "file" && /^amber-reader.*\.(tar\.gz|tgz|tar|zip)$/i.test(e.name);
          });
          if (strayArchive) {
            warnings += 1;
            findings.push(badge.warn + "发现未清理的压缩包 <code>" + escapeHtml(strayArchive.name) + "</code>：Kindle 不能直接运行压缩包，请确认已完成解压。");
          }

          const wrapperDir = topNames.find(function (e) {
            return e.kind === "directory" && /^amber-reader-(kindlehf|kindlepw2|universal)/i.test(e.name);
          });
          if (wrapperDir) {
            errors += 1;
            findings.push(badge.err + "检测到外层包裹文件夹 <code>" + escapeHtml(wrapperDir.name) + "/</code>：这是解压多套的一层！请打开它，把里面的 <code>amber-reader</code> 等文件夹移出来放到 Kindle 根目录。");
          }

          // Check required amber-reader/
          const appDir = await getSubDir(root, "amber-reader");
          const pickedAppItself = !appDir && (await hasFile(root, "start.sh"));

          if (pickedAppItself) {
            warnings += 1;
            findings.push(badge.warn + "你似乎直接选中了 <code>amber-reader</code> 文件夹本身；建议返回上一层选择整个 <strong>Kindle 根目录</strong>（包含 <code>documents</code> 的那一层）以一并核对启动入口。");
          }

          const targetAppDir = appDir || (pickedAppItself ? root : null);
          if (!targetAppDir) {
            errors += 1;
            findings.push(badge.err + "未找到必需的 <code>amber-reader</code> 文件夹：请把解压出的整个 <code>amber-reader</code> 文件夹复制到 Kindle 根目录。");
          } else {
            const hasStart = await hasFile(targetAppDir, "start.sh");
            const nestedApp = await getSubDir(targetAppDir, "amber-reader");
            if (!hasStart && nestedApp && (await hasFile(nestedApp, "start.sh"))) {
              errors += 1;
              findings.push(badge.err + "检测到经典<strong>套娃错误</strong>（<code>amber-reader/amber-reader/start.sh</code>）！请把里层 <code>amber-reader</code> 中的所有文件上移一层。");
            } else if (!hasStart) {
              errors += 1;
              findings.push(badge.err + "<code>amber-reader/</code> 内缺少 <code>start.sh</code>，文件可能不完整，请重新解压拷贝。");
            } else {
              findings.push(badge.ok + "已找到核心启动脚本 <code>amber-reader/start.sh</code>（层级正确，没有套娃）。");
            }

            const hasHf = await hasFile(targetAppDir, "amber-reader-kindlehf");
            const hasPw2 = await hasFile(targetAppDir, "amber-reader-kindlepw2");
            if (hasHf && hasPw2) {
              findings.push(badge.ok + "已检测到<strong>双架构通用版（universal）</strong>主程序，兼容所有越狱固件。");
            } else if (hasHf) {
              findings.push(badge.ok + "已检测到<strong>硬浮点版（kindlehf）</strong>主程序（适用于固件 <strong>5.16.3 及以上</strong>）。");
            } else if (hasPw2) {
              findings.push(badge.ok + "已检测到<strong>软浮点版（kindlepw2）</strong>主程序（适用于固件 <strong>5.16.3 以下</strong>）。");
            } else {
              errors += 1;
              findings.push(badge.err + "未在 <code>amber-reader/</code> 内找到主程序 <code>amber-reader-kindlehf</code> 或 <code>amber-reader-kindlepw2</code>。");
            }

            const assetsDir = await getSubDir(targetAppDir, "assets");
            const hasEmoji = assetsDir ? await hasFile(assetsDir, "AndroidEmoji.ttf") : false;
            if (hasEmoji) {
              findings.push(badge.ok + "资源文件完整（<code>amber-reader/assets/AndroidEmoji.ttf</code> 存在）。");
            } else {
              warnings += 1;
              findings.push(badge.warn + "缺少 <code>amber-reader/assets/AndroidEmoji.ttf</code>，建议确认解压与拷贝完整。");
            }
          }

          // Check launch entrypoints when scanning Kindle root
          if (!pickedAppItself) {
            const docsDir = await getSubDir(root, "documents");
            const hasShEntry = docsDir ? await hasFile(docsDir, "AmberReader.sh") : false;

            const extDir = await getSubDir(root, "extensions");
            const kualDir = extDir ? await getSubDir(extDir, "amber-reader") : null;
            const hasKualXml = kualDir ? await hasFile(kualDir, "config.xml") : false;
            const hasKualMenu = kualDir ? await hasFile(kualDir, "menu.json") : false;
            const misplacedStart = kualDir ? await hasFile(kualDir, "start.sh") : false;
            const hasKualEntry = hasKualXml && hasKualMenu;

            if (misplacedStart) {
              errors += 1;
              findings.push(badge.err + "检测到 <code>extensions/amber-reader/</code> 里放了 <code>start.sh</code>！请勿把应用本体放进 <code>extensions</code>，那里只应有 <code>config.xml</code> 和 <code>menu.json</code>。");
            }

            if (hasShEntry) {
              findings.push(badge.ok + "已检测到<strong>书库直启入口</strong> <code>documents/AmberReader.sh</code>。");
            }
            if (hasKualEntry) {
              findings.push(badge.ok + "已检测到<strong>KUAL 菜单入口</strong> <code>extensions/amber-reader/</code>（config.xml + menu.json）。");
            }
            if (!hasShEntry && !hasKualEntry) {
              errors += 1;
              findings.push(badge.err + "未找到任何启动入口：请至少拷贝 <code>documents/AmberReader.sh</code>（书库直启）或 <code>extensions/amber-reader/</code>（KUAL 启动）其中之一。");
            }
          }

          if (errors === 0 && warnings === 0) {
            renderVerifyReport("ok", "检查全部通过！目录结构完全正确，可以安全弹出并拔线启动。", findings);
            checkInputs.forEach(function (inp) { inp.checked = true; });
            updateChecklist();
          } else if (errors === 0) {
            renderVerifyReport("warn", "核心文件已到位，但有 " + warnings + " 项细节建议确认：", findings);
          } else {
            renderVerifyReport("err", "发现 " + errors + " 处安装问题，请按下方提示修正后再拔线：", findings);
          }
        } catch (err) {
          if (err && err.name === "AbortError") return;
          renderVerifyReport("warn", "未能读取所选文件夹（MTP 虚拟存储无法被浏览器直接选取，请改用上方 5 项清单手动核对）。", []);
        }
      });
    }
  }

  /* ===== 6. Render Latest Release Info & Changelog Teaser (Built-in + Live Sync) ===== */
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

    // Update Homepage Changelog Teaser Card
    const teaserTag = document.getElementById("teaserTag");
    const teaserHeadline = document.getElementById("teaserHeadline");
    const teaserDate = document.getElementById("teaserDate");
    const teaserList = document.getElementById("teaserList");
    const teaserPills = document.getElementById("teaserVersionPills");
    const teaserCount = document.getElementById("teaserReleaseCount");

    if (teaserTag) teaserTag.textContent = latest.tag;
    if (teaserHeadline) teaserHeadline.textContent = latest.headline || ("安泊阅读 " + latest.tag);
    if (teaserDate) {
      teaserDate.textContent = (latest.date || "") + (latest.build ? " · " + latest.build : "");
    }
    if (teaserCount) {
      teaserCount.textContent = "查看完整更新日志（共 " + releases.length + " 个版本）→";
    }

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
          const suffix = idx === 0 ? " 最新" : "";
          return (
            '<a class="' + cls + '" href="changelog.html#' + encodeURIComponent(rel.tag) + '">' +
            escapeHtml(rel.tag) + suffix +
            "</a>"
          );
        })
        .join("");
    }
  }

  // Immediate offline render from built-in data
  renderLatestRelease(Data.BUILTIN_RELEASES);

  // Silent live sync with GitHub Releases
  Data.syncReleases().then(function (result) {
    if (result && result.liveSynced && result.releases.length > 0) {
      renderLatestRelease(result.releases);
    }
  });
})();
