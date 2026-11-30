(function () {
  "use strict";

  // サブフォルダ(hepatizon-survival/)からでも読み込めるよう相対パスで指定
  const DATA_URL = "../data.json";
  
  // トップページ(index.html)から呼ばれた場合は 同じ階層の data.json
  const CURRENT_PATH = window.location.pathname;
  const isSubPage = CURRENT_PATH.includes("hepatizon-survival");
  const jsonPath = isSubPage ? "../data.json" : "./data.json";

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "href") node.setAttribute("href", v);
      else node.setAttribute(k, v);
    });
    children.forEach((c) => {
      if (typeof c === "string") node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((n) => {
      n.textContent = text;
    });
  }

  function renderProfile(profile) {
    setText("[data-profile-name]", profile.name);
    setText("[data-profile-tagline]", profile.tagline);

    const bio = document.querySelector("[data-profile-bio]");
    if (bio && Array.isArray(profile.bio)) {
      bio.replaceChildren(...profile.bio.map((p) => el("p", { text: p })));
    }

    const meta = document.querySelector("[data-profile-meta]");
    if (meta && Array.isArray(profile.meta)) {
      meta.replaceChildren(
        ...profile.meta.map((item) => {
          const value = item.href
            ? el("a", { href: item.href, text: item.value })
            : document.createTextNode(item.value);
          return el("div", {}, [
            el("dt", { text: item.label }),
            el("dd", {}, [value]),
          ]);
        })
      );
    }

    const tags = document.querySelector("[data-profile-interests]");
    if (tags && Array.isArray(profile.interests)) {
      tags.replaceChildren(
        ...profile.interests.map((t) => el("li", { class: "tag", text: t }))
      );
    }
  }

  function renderWorks(works) {
    const list = document.querySelector("[data-works]");
    if (!list || !Array.isArray(works)) return;
    list.replaceChildren(
      ...works.map((w) =>
        el("li", { class: "work-item" }, [
          el("div", { class: "work-main" }, [
            el("h3", { class: "work-title" }, [
              el("a", { href: w.href, text: w.title }),
            ]),
            el("p", { class: "work-desc", text: w.description }),
          ]),
          el("span", { class: "work-tag", text: w.tag }),
        ])
      )
    );
  }

  function renderLinks(links) {
    const list = document.querySelector("[data-links]");
    if (!list || !Array.isArray(links)) return;
    list.replaceChildren(
      ...links.map((l) => {
        const isExternal = /^https?:/.test(l.href);
        return el("li", {}, [
          el("a", {
            href: l.href,
            text: l.label,
            ...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {}),
          }),
        ]);
      })
    );
  }

  function renderNews(items) {
    const list = document.querySelector("[data-news]");
    const status = document.querySelector("[data-news-status]");
    if (!list || !Array.isArray(items)) {
      throw new Error("news.json はニュース項目の配列である必要があります");
    }

    if (items.length === 0) {
      status.textContent = "現在お知らせはありません。";
      return;
    }

    list.replaceChildren(
      ...items.map((item) => {
        const title = item.href
          ? el("a", { href: item.href, text: item.title })
          : document.createTextNode(item.title);
        return el("li", { class: "news-item" }, [
          el("time", { class: "news-date", datetime: item.date, text: item.date }),
          el("h3", { class: "news-title" }, [title]),
          el("p", { class: "news-content", text: item.content }),
        ]);
      })
    );
    status.textContent = "";
  }

  async function loadNews() {
    if (!document.querySelector("[data-news]")) return;
    const status = document.querySelector("[data-news-status]");
    try {
      const res = await fetch("./news.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      renderNews(await res.json());
    } catch (err) {
      status.textContent = "ニュースを読み込めませんでした。";
      console.error("news.json の読み込みに失敗しました:", err);
    }
  }

  function renderSite(site) {
    setText("[data-site-name]", site.name);
    if (site.title) document.title = site.title;
  }

  function setupCopy() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.getAttribute("data-copy"));
        if (!target) return;
        navigator.clipboard.writeText(target.textContent.trim()).then(() => {
          const original = btn.textContent;
          btn.textContent = "コピー済み";
          setTimeout(() => (btn.textContent = original), 1500);
        });
      });
    });
  }

  function setupYear() {
    setText("[data-year]", String(new Date().getFullYear()));
  }

  async function init() {
    setupYear();
    setupCopy();
    loadNews();

    try {
      const res = await fetch(jsonPath, { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.site) renderSite(data.site);
      if (data.profile) renderProfile(data.profile);
      if (data.works) renderWorks(data.works);
      if (data.links) renderLinks(data.links);
    } catch (err) {
      console.warn("data.json の読み込みに失敗しました:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();