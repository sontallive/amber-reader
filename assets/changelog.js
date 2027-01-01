(function () {
  "use strict";

  const Data = window.AmberData;
  if (!Data) return;

  Data.initMobileNav();

  let allReleases = Data.BUILTIN_RELEASES.slice();
  let activeType = "all";
  let searchQuery = "";

  const timelineEl = document.getElementById("changelogTimeline");
  const jumpListEl = document.getElementById("versionJumpList");
  const resultNoteEl = document.getElementById("resultNote");
  const statLatestEl = document.getElementById("statLatest");
  const statCountEl = document.getElementById("statCount");
  const statUpdatedEl = document.getElementById("statUpdated");
  const syncStatusEl = document.getElementById("syncStatus");
  const searchInput = document.getElementById("changelogSearch");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter-type]"));

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateStats(releases) {
    if (!releases.length) return;
    const latest = releases[0];
    if (statLatestEl) statLatestEl.textContent = latest.tag;
    if (statCountEl) statCountEl.textContent = releases.length + " 个版本";
    if (statUpdatedEl) statUpdatedEl.textContent = latest.date || "—";
  }

  function renderJumpPills(releases) {
    if (!jumpListEl) return;
    jumpListEl.innerHTML = releases
      .map(function (rel, idx) {
        const cls = idx === 0 ? "jump-pill jump-pill--latest" : "jump-pill";
        const suffix = idx === 0 ? " 最新" : "";
        return (
          '<a class="' + cls + '" href="#' + encodeURIComponent(rel.tag) + '">' +
          escapeHtml(rel.tag) + suffix +
          "</a>"
        );
      })
      .join("");
  }

  function matchesChange(change, queryLower) {
    if (activeType !== "all" && change.type !== activeType) return false;
    if (!queryLower) return true;
    const hay = [change.title].concat(change.details || []).join(" ").toLowerCase();
    return hay.indexOf(queryLower) !== -1;
  }

  function renderReleaseEntry(rel, isLatest, filteredChanges) {
    const badgeHtml = isLatest
      ? '<span class="release-rail__badge release-rail__badge--latest">最新版本</span>'
      : rel.isInitial
      ? '<span class="release-rail__badge release-rail__badge--initial">首发版本</span>'
      : "";

    const changesHtml = filteredChanges
      .map(function (c) {
        const meta = Data.TYPE_META[c.type] || Data.TYPE_META.feat;
        let detailsHtml = "";
        if (Array.isArray(c.details) && c.details.length === 1) {
          detailsHtml = '<p class="change-item__text">' + escapeHtml(c.details[0]) + "</p>";
        } else if (Array.isArray(c.details) && c.details.length > 1) {
          detailsHtml =
            '<ul class="change-item__details">' +
            c.details
              .map(function (d) {
                return "<li>" + escapeHtml(d) + "</li>";
              })
              .join("") +
            "</ul>";
        }
        return (
          '<li class="change-item">' +
            '<span class="change-tag ' + meta.cls + '">' + meta.label + "</span>" +
            '<div class="change-item__content">' +
              '<div class="change-item__title">' + escapeHtml(c.title) + "</div>" +
              detailsHtml +
            "</div>" +
          "</li>"
        );
      })
      .join("");

    const assetsHtml = (rel.assets || [])
      .map(function (asset, idx) {
        const sizeLabel = asset.size ? Data.formatSizeMB(asset.size) : "";
        const btnCls = idx === 0 && isLatest ? "asset-btn asset-btn--primary" : "asset-btn";
        return (
          '<a class="' + btnCls + '" href="' + escapeHtml(asset.url) + '">' +
            "<span>" + escapeHtml(asset.label) + "</span>" +
            (sizeLabel ? '<span class="asset-btn__size">' + escapeHtml(sizeLabel) + "</span>" : "") +
          "</a>"
        );
      })
      .join("");

    const shaHtml = rel.sha256
      ? '<details class="sha-details">' +
          "<summary><span>查看该版本 SHA-256 校验值</span><span>展开 ▾</span></summary>" +
          '<div class="sha-details__body">' +
            "<pre>" + escapeHtml(rel.sha256) + "</pre>" +
            '<button type="button" class="sha-copy-btn" data-copy-sha="' + escapeHtml(rel.tag) + '">复制 SHA-256 校验文本</button>' +
          "</div>" +
        "</details>"
      : "";

    return (
      '<article class="release-entry" id="' + escapeHtml(rel.tag) + '">' +
        '<aside class="release-rail">' +
          '<div class="release-rail__ver-row">' +
            '<span class="release-rail__tag">' + escapeHtml(rel.tag) + "</span>" +
            badgeHtml +
          "</div>" +
          '<div class="release-rail__meta">' +
            (rel.date ? "<span>发布日期：" + escapeHtml(rel.date) + "</span>" : "") +
            (rel.build ? '<span class="release-rail__build">内部构建：' + escapeHtml(rel.build) + "</span>" : "") +
          "</div>" +
          '<a class="release-rail__gh" href="' + escapeHtml(rel.htmlUrl) + '" target="_blank" rel="noopener">GitHub Release 原文 ↗</a>' +
        "</aside>" +
        '<div class="release-card' + (isLatest ? " release-card--latest" : "") + '">' +
          '<header class="release-card__head">' +
            '<h2 class="release-card__headline">' + escapeHtml(rel.headline) + "</h2>" +
            (rel.summary ? '<p class="release-card__summary">' + escapeHtml(rel.summary) + "</p>" : "") +
          "</header>" +
          '<ul class="change-list">' + changesHtml + "</ul>" +
          '<div class="release-assets">' +
            '<div class="release-assets__label">该版本手动安装包（三选一，首次安装请参考<a href="index.html#install" style="color:var(--amber-deep);text-decoration:underline;margin-left:4px;">小白安装教程</a>）</div>' +
            '<div class="asset-btns">' + assetsHtml + "</div>" +
            shaHtml +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderTimeline() {
    if (!timelineEl) return;
    const queryLower = searchQuery.trim().toLowerCase();
    const matchedEntries = [];
    let totalMatchedItems = 0;

    allReleases.forEach(function (rel, idx) {
      const tagMatches =
        queryLower &&
        (rel.tag.toLowerCase().indexOf(queryLower) !== -1 ||
          (rel.headline || "").toLowerCase().indexOf(queryLower) !== -1);

      const filteredChanges = (rel.changes || []).filter(function (c) {
        if (activeType !== "all" && c.type !== activeType) return false;
        if (tagMatches) return true;
        return matchesChange(c, queryLower);
      });

      if (filteredChanges.length > 0) {
        totalMatchedItems += filteredChanges.length;
        matchedEntries.push(renderReleaseEntry(rel, idx === 0, filteredChanges));
      }
    });

    if (matchedEntries.length === 0) {
      timelineEl.innerHTML =
        '<div class="cl-empty">' +
          "<p><strong>没有找到符合筛选条件的更新记录</strong></p>" +
          '<p style="margin-top:6px;">可以尝试切换「全部」分类或清空搜索关键词。</p>' +
        "</div>";
    } else {
      timelineEl.innerHTML = matchedEntries.join("");
    }

    if (resultNoteEl) {
      if (activeType === "all" && !queryLower) {
        resultNoteEl.textContent = "共展示 " + allReleases.length + " 个正式发布版本，按发布时间由新到旧排列。";
      } else {
        resultNoteEl.textContent =
          "筛选结果：匹配 " + matchedEntries.length + " 个版本中的 " + totalMatchedItems + " 条更新记录。";
      }
    }
  }

  // Filter buttons
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeType = btn.dataset.filterType || "all";
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderTimeline();
    });
  });

  // Search box
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value || "";
      renderTimeline();
    });
  }

  // Copy SHA-256 handler (event delegation)
  if (timelineEl) {
    timelineEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-copy-sha]");
      if (!btn) return;
      const tag = btn.getAttribute("data-copy-sha");
      const rel = allReleases.find(function (r) { return r.tag === tag; });
      if (!rel || !rel.sha256) return;

      const doneText = "✓ 已复制 SHA-256";
      const origText = "复制 SHA-256 校验文本";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(rel.sha256).then(function () {
          btn.textContent = doneText;
          setTimeout(function () { btn.textContent = origText; }, 1800);
        });
      }
    });
  }

  // Initial synchronous render (instant, works offline)
  updateStats(allReleases);
  renderJumpPills(allReleases);
  renderTimeline();

  // Scroll to deep-linked version hash if present
  if (window.location.hash) {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const el = document.getElementById(targetId);
    if (el) {
      setTimeout(function () {
        el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  }

  // Live sync with GitHub Releases so any newly published version appears automatically
  Data.syncReleases().then(function (result) {
    if (!result) return;
    if (result.liveSynced) {
      allReleases = result.releases;
      updateStats(allReleases);
      renderJumpPills(allReleases);
      renderTimeline();
      if (syncStatusEl) {
        syncStatusEl.classList.add("sync-status--live");
        syncStatusEl.innerHTML =
          '<span class="sync-status__dot"></span>' +
          (result.addedCount > 0
            ? "已同步 GitHub Releases（新增 " + result.addedCount + " 个最新版本）"
            : "已与 GitHub Releases 实时同步");
      }
    }
  });
})();
