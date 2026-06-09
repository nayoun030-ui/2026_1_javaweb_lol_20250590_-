(() => {
  "use strict";

  const newsFeatured = document.querySelector("#newsFeatured");
  const newsGrid = document.querySelector("#newsGrid");
  const newsNoResult = document.querySelector("#newsNoResult");
  const newsResultCount = document.querySelector("#newsResultCount");
  const newsSearchInput = document.querySelector("#newsSearchInput");
  const newsSearchClear = document.querySelector("#newsSearchClear");
  const newsFilterGroup = document.querySelector("#newsFilterGroup");
  const newsLoadStatus = document.querySelector("#newsLoadStatus");
  const newsRetryButton = document.querySelector("#newsRetryButton");

  if (!newsGrid) {
    return;
  }

  const newsState = {
    category: "all",
    query: "",
  };
  let newsErrorNotified = false;

  const newsNormalizeText = (value) => String(value ?? "").trim().toLowerCase();

  const newsEscapeHtml = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const newsGetAssetPath = (path) => {
    const value = String(path ?? "").trim();

    if (!value) {
      return "../img/home/news1.jpg";
    }

    if (
      value.startsWith("../") ||
      value.startsWith("/") ||
      value.startsWith("http://") ||
      value.startsWith("https://")
    ) {
      return value;
    }

    return `../${value}`;
  };

  const newsGetDetailUrl = (id) => `news-view.html?id=${encodeURIComponent(id)}`;

  const newsGetCategoryClass = (category) => {
    const value = String(category ?? "").toLowerCase();

    if (value.includes("패치")) {
      return "news-category-patch";
    }

    if (value.includes("이벤트")) {
      return "news-category-event";
    }

    if (value.includes("e스포츠") || value.includes("esports")) {
      return "news-category-esports";
    }

    if (value.includes("개발자")) {
      return "news-category-dev";
    }

    return "news-category-update";
  };

  const newsNormalizeItem = (item, index) => {
    const tags = Array.isArray(item?.tags) ? item.tags : [];

    return {
      id: item?.id || `news-${index + 1}`,
      title: item?.title || "새소식",
      category: item?.category || "게임 업데이트",
      date: item?.date || "",
      desc: item?.desc || "",
      content: item?.content || "",
      img: newsGetAssetPath(item?.img),
      tags,
      featured: Boolean(item?.featured),
    };
  };

  let newsItems = Array.isArray(window.LOL_NEWS)
    ? window.LOL_NEWS.map(newsNormalizeItem)
    : [];

  const newsShowToast = (message, state = "error") => {
    if (typeof window.showSiteToast === "function") {
      window.showSiteToast(message, state);
    }
  };

  const newsSetLoadStatus = (message, state = "warning") => {
    if (!newsLoadStatus) {
      return;
    }

    const title = newsLoadStatus.querySelector("strong");
    const copy = newsLoadStatus.querySelector("p");

    newsLoadStatus.hidden = false;
    newsLoadStatus.dataset.state = state;

    if (title) {
      title.textContent = state === "loading" ? "뉴스를 불러오는 중입니다." : "뉴스 데이터를 불러오지 못했습니다.";
    }

    if (copy) {
      copy.textContent = message;
    }
  };

  const newsHideLoadStatus = () => {
    if (newsLoadStatus) {
      newsLoadStatus.hidden = true;
    }
  };

  const newsRenderSkeletons = () => {
    if (newsFeatured) {
      newsFeatured.innerHTML = `
        <article class="skeleton-card news-featured-skeleton" aria-hidden="true">
          <span class="skeleton-media"></span>
          <span class="skeleton-line skeleton-line-strong"></span>
          <span class="skeleton-line"></span>
          <span class="skeleton-line skeleton-line-short"></span>
        </article>
      `;
    }

    newsGrid.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
          <article class="skeleton-card news-card-skeleton" aria-hidden="true">
            <span class="skeleton-media"></span>
            <span class="skeleton-line skeleton-line-strong"></span>
            <span class="skeleton-line"></span>
            <span class="skeleton-line skeleton-line-short"></span>
          </article>
        `,
      )
      .join("");
  };

  const newsFormatDate = (value) => {
    if (!value) {
      return "";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  };

  const newsRenderTags = (tags) =>
    tags
      .slice(0, 4)
      .map((tag) => `<span class="news-page-tag">${newsEscapeHtml(tag)}</span>`)
      .join("");

  const newsCreateSearchText = (item) =>
    newsNormalizeText([item.title, item.desc, item.category, ...item.tags].join(" "));

  const newsRenderFeatured = () => {
    if (!newsFeatured) {
      return;
    }

    const featuredItems = newsItems.filter((item) => item.featured);
    const [primary, ...secondaryItems] = featuredItems.length > 0 ? featuredItems : newsItems;

    if (!primary) {
      newsFeatured.innerHTML = "";
      return;
    }

    const secondaryMarkup = secondaryItems
      .slice(0, 2)
      .map(
        (item) => `
          <article
            class="news-page-featured-side"
            data-news-id="${newsEscapeHtml(item.id)}"
            role="link"
            tabindex="0"
            aria-label="${newsEscapeHtml(item.title)} 자세히 보기"
          >
            <span class="news-category-badge ${newsEscapeHtml(newsGetCategoryClass(item.category))}">
              ${newsEscapeHtml(item.category)}
            </span>
            <h3>${newsEscapeHtml(item.title)}</h3>
            <time datetime="${newsEscapeHtml(item.date)}">${newsEscapeHtml(newsFormatDate(item.date))}</time>
            <p>${newsEscapeHtml(item.desc)}</p>
          </article>
        `,
      )
      .join("");

    newsFeatured.innerHTML = `
      <article
        class="news-page-featured-card"
        data-news-id="${newsEscapeHtml(primary.id)}"
        role="link"
        tabindex="0"
        aria-label="${newsEscapeHtml(primary.title)} 자세히 보기"
      >
        <div class="news-page-featured-media">
          <img src="${newsEscapeHtml(primary.img)}" alt="${newsEscapeHtml(primary.title)} 이미지" loading="lazy" />
        </div>
        <div class="news-page-featured-copy">
          <span class="news-page-category news-category-badge ${newsEscapeHtml(newsGetCategoryClass(primary.category))}">
            ${newsEscapeHtml(primary.category)}
          </span>
          <h3>${newsEscapeHtml(primary.title)}</h3>
          <time datetime="${newsEscapeHtml(primary.date)}">${newsEscapeHtml(newsFormatDate(primary.date))}</time>
          <p>${newsEscapeHtml(primary.content || primary.desc)}</p>
          <div class="news-page-card-tags">${newsRenderTags(primary.tags)}</div>
          <a class="news-page-detail-link" href="${newsEscapeHtml(newsGetDetailUrl(primary.id))}">
            자세히 보기
          </a>
        </div>
      </article>
      <div class="news-page-featured-list">
        ${secondaryMarkup}
      </div>
    `;
  };

  const newsGetFilteredItems = () => {
    const query = newsNormalizeText(newsState.query);

    return newsItems.filter((item) => {
      const matchesCategory = newsState.category === "all" || item.category === newsState.category;
      const matchesQuery = !query || newsCreateSearchText(item).includes(query);

      return matchesCategory && matchesQuery;
    });
  };

  const newsShowNoResult = () => {
    if (newsNoResult) {
      newsNoResult.hidden = false;
    }
  };

  const newsHideNoResult = () => {
    if (newsNoResult) {
      newsNoResult.hidden = true;
    }
  };

  const newsUpdateResultCount = (count) => {
    if (!newsResultCount) {
      return;
    }

    newsResultCount.textContent = `총 ${newsItems.length}개 중 ${count}개 소식 표시`;
  };

  const newsRenderCards = (list) => {
    newsGrid.innerHTML = list
      .map((item, index) => {
        const detailUrl = newsGetDetailUrl(item.id);

        return `
          <article
            class="news-page-card"
            data-card-index="${index}"
            data-news-id="${newsEscapeHtml(item.id)}"
            role="link"
            tabindex="0"
            aria-label="${newsEscapeHtml(item.title)} 자세히 보기"
          >
            <div class="news-page-card-image">
              <img src="${newsEscapeHtml(item.img)}" alt="${newsEscapeHtml(item.title)} 이미지" loading="lazy" />
            </div>
            <div class="news-page-card-body">
              <div class="news-page-card-topline">
                <span class="news-page-category news-category-badge ${newsEscapeHtml(newsGetCategoryClass(item.category))}">
                  ${newsEscapeHtml(item.category)}
                </span>
                <time datetime="${newsEscapeHtml(item.date)}">${newsEscapeHtml(newsFormatDate(item.date))}</time>
              </div>
              <h3>${newsEscapeHtml(item.title)}</h3>
              <p>${newsEscapeHtml(item.desc)}</p>
              <div class="news-page-card-tags">${newsRenderTags(item.tags)}</div>
              <a class="news-page-detail-link" href="${newsEscapeHtml(detailUrl)}">
                자세히 보기
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    if (list.length === 0) {
      newsShowNoResult();
    } else {
      newsHideNoResult();
    }

    newsUpdateResultCount(list.length);
  };

  const newsUpdateFilterButtons = () => {
    if (!newsFilterGroup) {
      return;
    }

    newsFilterGroup.querySelectorAll("[data-news-filter]").forEach((button) => {
      const isActive = button.dataset.newsFilter === newsState.category;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  const newsUpdateSearchClear = () => {
    if (newsSearchClear) {
      newsSearchClear.hidden = !newsState.query;
    }
  };

  const newsRender = () => {
    if (newsItems.length === 0) {
      newsSetLoadStatus("뉴스 데이터 파일이 비어 있거나 로드되지 않았습니다.", "error");
      if (!newsErrorNotified) {
        newsShowToast("뉴스 데이터를 불러오지 못했습니다.");
        newsErrorNotified = true;
      }
    } else {
      newsErrorNotified = false;
      newsHideLoadStatus();
    }

    const filteredItems = newsGetFilteredItems();
    newsUpdateFilterButtons();
    newsUpdateSearchClear();
    newsRenderCards(filteredItems);
  };

  const newsMoveToDetail = (id) => {
    if (!id) {
      return;
    }

    window.location.href = newsGetDetailUrl(id);
  };

  const newsHandleCardClick = (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    if (event.target.closest("a, button")) {
      return;
    }

    const card = event.target.closest("[data-news-id]");

    if (card) {
      newsMoveToDetail(card.dataset.newsId);
    }
  };

  const newsHandleCardKeydown = (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    if (!(event.target instanceof Element)) {
      return;
    }

    if (event.target.closest("a, button")) {
      return;
    }

    const card = event.target.closest("[data-news-id]");

    if (card) {
      event.preventDefault();
      newsMoveToDetail(card.dataset.newsId);
    }
  };

  if (newsFilterGroup) {
    newsFilterGroup.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const button = event.target.closest("[data-news-filter]");

      if (!button) {
        return;
      }

      newsState.category = button.dataset.newsFilter || "all";
      newsRender();
    });
  }

  if (newsSearchInput) {
    newsSearchInput.addEventListener("input", () => {
      newsState.query = newsSearchInput.value;
      newsRender();
    });

    newsSearchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && newsSearchInput.value) {
        newsSearchInput.value = "";
        newsState.query = "";
        newsRender();
      }
    });
  }

  if (newsSearchClear && newsSearchInput) {
    newsSearchClear.addEventListener("click", () => {
      newsSearchInput.value = "";
      newsState.query = "";
      newsSearchInput.focus();
      newsRender();
    });
  }

  newsGrid.addEventListener("click", newsHandleCardClick);
  newsGrid.addEventListener("keydown", newsHandleCardKeydown);

  if (newsFeatured) {
    newsFeatured.addEventListener("click", newsHandleCardClick);
    newsFeatured.addEventListener("keydown", newsHandleCardKeydown);
  }

  newsRetryButton?.addEventListener("click", () => {
    newsShowToast("뉴스 데이터를 다시 불러옵니다.", "success");
    window.location.reload();
  });

  newsRenderSkeletons();
  newsSetLoadStatus("최신 소식을 준비하고 있습니다.", "loading");

  window.setTimeout(() => {
    newsRenderFeatured();
    newsRender();
  }, 120);
})();
