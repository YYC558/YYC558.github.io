/* 折线之间 · 交互脚本
   - 固定导航滚动态 / 移动端菜单
   - 滚动出现动画
   - 文章阅读进度 / 回到顶部
   - 归档页分类与关键词筛选
   - 复制文章链接
   无第三方依赖。 */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  /* 当前年份 */
  $all("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* 提示条 */
  var toastTimer = null;
  function showToast(message) {
    var toast = $(".toast");
    if (!toast) {
      toast = doc.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      doc.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* 固定导航：滚动后收紧背景 */
  var header = $(".site-header");
  var toTop = $("[data-to-top]");
  var readingBar = $(".reading-progress");
  var articleSheet = $("[data-article]");

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle("is-scrolled", y > 26);
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", y > 560);
    }

    if (readingBar && articleSheet) {
      var rect = articleSheet.getBoundingClientRect();
      var start = window.innerHeight * 0.1;
      var end = window.innerHeight * 0.9 - rect.height;
      var progress = clamp((start - rect.top) / Math.max(start - end, 1), 0, 1);
      readingBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
      readingBar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    }
  }

  var scrollTicking = false;
  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateScrollUI();
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  window.addEventListener("pageshow", updateScrollUI);
  updateScrollUI();

  /* 回到顶部 */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      var brand = $(".site-header .brand");
      if (brand) {
        window.setTimeout(function () {
          brand.focus({ preventScroll: true });
        }, reduceMotion ? 0 : 450);
      }
    });
  }

  /* 移动端菜单 */
  var nav = $(".nav");
  var navToggle = $(".nav-toggle");
  var navLinks = $(".nav-links");

  function closeNav(restoreFocus) {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    doc.body.classList.remove("nav-open");
    if (restoreFocus) navToggle.focus();
  }

  if (nav && navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var willOpen = navToggle.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("is-open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
      doc.body.classList.toggle("nav-open", willOpen);
    });

    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav(false);
    });

    doc.addEventListener("pointerdown", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) closeNav(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav(true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && nav.classList.contains("is-open")) closeNav(false);
    });
  }

  /* 滚动出现动画：内容默认可见，仅在支持且允许动效时启用 */
  var revealItems = $all("[data-reveal]");
  if (revealItems.length && "IntersectionObserver" in window && !reduceMotion) {
    revealItems.forEach(function (item) {
      item.classList.add("reveal");
      var siblings = Array.prototype.filter.call(item.parentElement.children, function (node) {
        return node.hasAttribute && node.hasAttribute("data-reveal");
      });
      var order = Math.max(siblings.indexOf(item), 0);
      item.style.setProperty("--delay", Math.min(order, 4) * 85 + "ms");
    });

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    /* 保证打印或快速跳转时不会留下隐藏内容 */
    window.addEventListener("beforeprint", function () {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    });
  }

  /* 归档页：分类筛选 + 关键词搜索 */
  var archiveList = $("[data-archive-list]");
  if (archiveList) {
    var archiveItems = $all(".archive-item", archiveList);
    var filterButtons = $all("[data-filter]");
    var searchInput = $("[data-archive-search]");
    var status = $("[data-archive-status]");
    var empty = $("[data-archive-empty]");
    var resetButton = $("[data-archive-reset]");
    var total = archiveItems.length;
    var activeFilter = "all";

    var applyFilters = function () {
      var rawQuery = searchInput ? searchInput.value.trim() : "";
      var query = rawQuery.toLowerCase();
      var terms = query.split(/\s+/).filter(Boolean);
      var visible = 0;

      archiveItems.forEach(function (item) {
        var inCategory = activeFilter === "all" || item.getAttribute("data-category") === activeFilter;
        var haystack = (item.getAttribute("data-search") || "").toLowerCase();
        var inSearch = terms.every(function (term) {
          return haystack.indexOf(term) !== -1;
        });
        var show = inCategory && inSearch;
        var hideTarget = item.closest ? item.closest(".torn-frame") || item : item;
        hideTarget.hidden = !show;
        if (show) visible += 1;
      });

      if (status) {
        if (rawQuery) {
          status.textContent = visible
            ? "找到 " + visible + " 篇与「" + rawQuery + "」相关的文章"
            : "没有找到匹配「" + rawQuery + "」的文章";
        } else if (activeFilter === "all") {
          status.textContent = "共 " + total + " 篇文章，慢慢读。";
        } else {
          var activeButton = filterButtons.filter(function (button) {
            return button.getAttribute("data-filter") === activeFilter;
          })[0];
          var categoryName = activeButton ? activeButton.getAttribute("data-label") : "";
          status.textContent = "「" + categoryName + "」分类下有 " + visible + " 篇文章";
        }
      }

      if (empty) empty.hidden = visible !== 0;
    };

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
      var initialQuery = new URLSearchParams(window.location.search).get("q");
      if (initialQuery) searchInput.value = initialQuery;
    }

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        activeFilter = "all";
        filterButtons.forEach(function (button) {
          button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === "all"));
        });
        if (searchInput) searchInput.value = "";
        applyFilters();
        if (searchInput) searchInput.focus();
      });
    }

    applyFilters();
  }

  /* 复制文章链接 */
  function legacyCopy(text) {
    var area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    var succeeded = false;
    try {
      succeeded = doc.execCommand("copy");
    } catch (error) {
      succeeded = false;
    }
    area.remove();
    return succeeded;
  }

  $all("[data-copy-url]").forEach(function (button) {
    var label = $("[data-copy-label]", button);
    var defaultLabel = label ? label.textContent : "复制文章链接";
    var resetTimer = null;

    button.addEventListener("click", function () {
      var url = button.getAttribute("data-copy-url") || window.location.href;
      var onSuccess = function () {
        if (label) label.textContent = "链接已复制";
        showToast("文章链接已复制，去分享给朋友吧。");
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          if (label) label.textContent = defaultLabel;
        }, 2600);
      };
      var onFailure = function () {
        showToast("复制失败，请手动复制浏览器地址栏中的链接。");
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(onSuccess).catch(function () {
          if (legacyCopy(url)) onSuccess();
          else onFailure();
        });
      } else if (legacyCopy(url)) {
        onSuccess();
      } else {
        onFailure();
      }
    });
  });
})();
