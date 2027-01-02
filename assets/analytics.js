(function (global) {
  "use strict";

  const isChangelog = /changelog\.html$/i.test(global.location.pathname);
  const pageName = isChangelog ? "changelog" : "home";

  function sanitizeToken(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 48);
  }

  function trackEvent(name) {
    const clean = sanitizeToken(name);
    if (!clean) return;
    try {
      if (typeof global.clarity === "function") {
        global.clarity("event", clean);
      }
    } catch (_) {}
  }

  function setTag(key, value) {
    const k = sanitizeToken(key);
    const v = String(value == null ? "" : value).trim().slice(0, 80);
    if (!k || !v) return;
    try {
      if (typeof global.clarity === "function") {
        global.clarity("set", k, v);
      }
    } catch (_) {}
  }

  setTag("site_page", pageName);

  // Capture-phase delegation covers static buttons and dynamically rendered release links
  document.addEventListener(
    "click",
    function (e) {
      const target = e.target && e.target.closest
        ? e.target.closest("a, button, summary, [role='button'], [role='tab']")
        : null;
      if (!target) return;

      // 1. Links: package downloads, GitHub links, external helpers, internal CTAs
      if (target.tagName === "A") {
        const rawHref = target.getAttribute("href") || "";
        const fullHref = target.href || "";

        const dlMatch = fullHref.match(
          /\/releases\/(?:latest\/download|download\/([^/?#]+))\/([^/?#]+)/i
        );
        if (dlMatch) {
          const ver = decodeURIComponent(dlMatch[1] || "latest");
          const file = decodeURIComponent(dlMatch[2] || "").toLowerCase();
          let pkg = "other";
          if (file.indexOf("kindlehf") !== -1) pkg = "kindlehf";
          else if (file.indexOf("kindlepw2") !== -1) pkg = "kindlepw2";
          else if (file.indexOf("universal") !== -1) pkg = "universal";
          else if (file.indexOf("sha256") !== -1) pkg = "sha256";

          trackEvent("dl_" + pkg);
          setTag("dl_pkg", pkg);
          setTag("dl_ver", ver);
          setTag("dl_from", pageName);
          return;
        }

        if (/^https?:\/\//i.test(fullHref) && target.hostname !== global.location.hostname) {
          if (target.hostname === "github.com") {
            const p = target.pathname.toLowerCase();
            const tagMatch = target.pathname.match(/\/releases\/tag\/([^/?#]+)/i);
            if (p.indexOf("/issues") !== -1) {
              trackEvent("out_gh_issues");
            } else if (tagMatch) {
              trackEvent("out_gh_release_tag");
              setTag("view_release_tag", decodeURIComponent(tagMatch[1]));
            } else if (p.indexOf("/releases") !== -1) {
              trackEvent("out_gh_releases");
            } else if (p.indexOf("/licenses") !== -1) {
              trackEvent("out_gh_licenses");
            } else {
              trackEvent("out_gh_repo");
            }
          } else if (target.hostname.indexOf("openmtp") !== -1) {
            trackEvent("out_openmtp");
          } else {
            trackEvent("out_external");
          }
          return;
        }

        if (target.classList.contains("hero__pill")) {
          trackEvent("cta_hero_pill_changelog");
        } else if (target.closest(".hero__cta")) {
          if (rawHref === "#download") trackEvent("cta_hero_download");
          else if (rawHref === "#install") trackEvent("cta_hero_install");
          else if (rawHref.indexOf("changelog.html") !== -1) trackEvent("cta_hero_changelog");
        } else if (target.closest(".nav__actions") && rawHref.indexOf("#download") !== -1) {
          trackEvent("cta_nav_download");
        } else if (target.id === "teaserReleaseCount") {
          trackEvent("cta_teaser_all_changelog");
        } else if (target.classList.contains("version-pill")) {
          trackEvent("cta_teaser_version_pill");
        } else if (target.classList.contains("jump-pill")) {
          trackEvent("cl_jump_version");
        }
        return;
      }

      // 2. Mobile navigation menu toggle
      if (target.id === "navToggle") {
        trackEvent("nav_mobile_toggle");
        return;
      }

      // 3. 3-second firmware package picker
      if (target.dataset.pickFw) {
        const fw = sanitizeToken(target.dataset.pickFw);
        trackEvent("pick_fw_" + fw);
        setTag("picked_fw", fw);
        return;
      }

      // 4. Real-device showcase tabs & lightbox controls
      if (target.classList.contains("showcase__tab")) {
        const slideNo = Number(target.dataset.idx || 0) + 1;
        trackEvent("showcase_tab_" + slideNo);
        return;
      }
      if (target.id === "stageViewport") {
        trackEvent("showcase_lightbox_open");
        return;
      }
      if (target.id === "lbPrev" || target.id === "lbNext") {
        trackEvent("showcase_lightbox_nav");
        return;
      }
      if (target.id === "lbClose") {
        trackEvent("showcase_lightbox_close");
        return;
      }

      // 5. 4-step interactive visual installation walkthrough
      if (target.dataset.walkTab) {
        const step = sanitizeToken(target.dataset.walkTab);
        trackEvent("walk_tab_step_" + step);
        setTag("install_step", step);
        return;
      }
      if (target.dataset.walkGo) {
        const step = sanitizeToken(target.dataset.walkGo);
        trackEvent("walk_next_step_" + step);
        setTag("install_step", step);
        return;
      }
      if (target.dataset.unzipOs) {
        const os = sanitizeToken(target.dataset.unzipOs);
        trackEvent("unzip_os_" + os);
        setTag("unzip_os", os);
        return;
      }
      if (target.dataset.rootMode) {
        const mode = sanitizeToken(target.dataset.rootMode);
        trackEvent("root_" + mode);
        setTag("root_mode", target.dataset.rootMode);
        return;
      }
      if (target.dataset.copyMode) {
        const copyMode = sanitizeToken(target.dataset.copyMode);
        trackEvent("launch_mode_" + copyMode);
        setTag("launch_mode", copyMode);
        return;
      }
      if (target.dataset.symptom) {
        const sym = sanitizeToken(target.dataset.symptom);
        trackEvent("symptom_" + sym);
        setTag("symptom_checked", sym);
        return;
      }

      // 6. Right-vs-wrong directory visual inspector & local folder verifier
      if (target.dataset.case) {
        const c = sanitizeToken(target.dataset.case);
        trackEvent("case_" + c);
        setTag("inspector_case", c);
        return;
      }
      if (target.id === "autoVerifyBtn") {
        trackEvent("folder_verify_click");
        return;
      }

      // 7. Accordion summaries (FAQ & SHA-256 block)
      if (target.tagName === "SUMMARY") {
        const details = target.parentElement;
        if (!details || details.open) return;
        if (details.classList.contains("sha-details")) {
          trackEvent("cl_sha_expand");
        } else if (details.classList.contains("faq-advanced")) {
          trackEvent("faq_open_ssh_recover");
        } else if (details.classList.contains("faq-item")) {
          const allFaqs = Array.from(document.querySelectorAll(".faq-item"));
          const idx = allFaqs.indexOf(details);
          const keys = ["ota", "formats", "recover", "uninstall", "feedback"];
          const suffix = idx >= 0 && keys[idx] ? keys[idx] : String(idx + 1);
          trackEvent("faq_open_" + suffix);
        }
        return;
      }

      // 8. Changelog filter pills & copy SHA-256
      if (target.dataset.filterType) {
        trackEvent("cl_filter_" + sanitizeToken(target.dataset.filterType));
        return;
      }
      if (target.dataset.copySha) {
        trackEvent("cl_copy_sha");
        setTag("copied_sha_ver", target.dataset.copySha);
      }
    },
    true
  );

  // Track changelog search usage (debounced, without recording raw search text)
  const searchInput = document.getElementById("changelogSearch");
  if (searchInput) {
    let searchTracked = false;
    searchInput.addEventListener("input", function () {
      if (!searchTracked && searchInput.value && searchInput.value.trim().length >= 2) {
        searchTracked = true;
        trackEvent("cl_search_used");
      }
    });
  }

  global.AmberTrack = {
    event: trackEvent,
    set: setTag,
    verifyResult: function (level) {
      const cleanLevel = sanitizeToken(level);
      if (!cleanLevel) return;
      trackEvent("verify_result_" + cleanLevel);
      setTag("verify_result", cleanLevel);
    }
  };
})(window);
