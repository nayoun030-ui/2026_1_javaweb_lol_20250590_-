(() => {
  "use strict";

  const newsDetailView = document.querySelector("#newsDetailView");
  const newsDetailNotFound = document.querySelector("#newsDetailNotFound");
  const newsDetailImage = document.querySelector("#newsDetailImage");
  const newsDetailCategory = document.querySelector("#newsDetailCategory");
  const newsDetailTitle = document.querySelector("#newsDetailTitle");
  const newsDetailDate = document.querySelector("#newsDetailDate");
  const newsDetailDesc = document.querySelector("#newsDetailDesc");
  const newsDetailBody = document.querySelector("#newsDetailBody");
  const newsDetailTags = document.querySelector("#newsDetailTags");
  const newsRelatedGrid = document.querySelector("#newsRelatedGrid");

  if (!newsDetailView) {
    return;
  }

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

  const newsNormalizeItem = (item, index) => {
    const tags = Array.isArray(item?.tags) ? item.tags : [];

    return {
      id: item?.id || `news-${index + 1}`,
      title: item?.title || "새소식",
      category: item?.category || "게임 업데이트",
      date: item?.date || "",
      desc: item?.desc || "",
      content: item?.content || item?.desc || "",
      img: newsGetAssetPath(item?.img),
      tags,
      featured: Boolean(item?.featured),
    };
  };

  const newsItems = Array.isArray(window.LOL_NEWS)
    ? window.LOL_NEWS.map(newsNormalizeItem)
    : [];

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

  const newsRenderTags = (tags) =>
    tags
      .map((tag) => `<span>${newsEscapeHtml(tag)}</span>`)
      .join("");

  const newsRenderBody = (content) => {
    const paragraphs = String(content || "")
      .split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) {
      return "<p>상세 내용이 준비 중입니다.</p>";
    }

    return paragraphs.map((paragraph) => `<p>${newsEscapeHtml(paragraph)}</p>`).join("");
  };

  const newsShowNotFound = () => {
    newsDetailView.hidden = true;

    if (newsDetailNotFound) {
      newsDetailNotFound.hidden = false;
    }
  };

  const newsGetRelatedItems = (currentNews) => {
    const currentTags = new Set(currentNews.tags);

    return newsItems
      .filter((item) => item.id !== currentNews.id)
      .map((item) => {
        const sameCategory = item.category === currentNews.category ? 2 : 0;
        const tagScore = item.tags.filter((tag) => currentTags.has(tag)).length;

        return {
          item,
          score: sameCategory + tagScore,
        };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || new Date(b.item.date) - new Date(a.item.date))
      .slice(0, 3)
      .map(({ item }) => item);
  };

  const newsRenderRelated = (currentNews) => {
    if (!newsRelatedGrid) {
      return;
    }

    const relatedItems = newsGetRelatedItems(currentNews);

    if (relatedItems.length === 0) {
      newsRelatedGrid.innerHTML = `
        <div class="news-detail-related-empty">
          관련 뉴스가 아직 없습니다.
        </div>
      `;
      return;
    }

    newsRelatedGrid.innerHTML = relatedItems
      .map(
        (item) => `
          <a class="news-detail-related-card" href="${newsEscapeHtml(newsGetDetailUrl(item.id))}">
            <img src="${newsEscapeHtml(item.img)}" alt="${newsEscapeHtml(item.title)} 이미지" loading="lazy" />
            <span class="news-category-badge ${newsEscapeHtml(newsGetCategoryClass(item.category))}">
              ${newsEscapeHtml(item.category)}
            </span>
            <strong>${newsEscapeHtml(item.title)}</strong>
            <time datetime="${newsEscapeHtml(item.date)}">${newsEscapeHtml(newsFormatDate(item.date))}</time>
          </a>
        `,
      )
      .join("");
  };

  const newsRenderDetail = (news) => {
    document.title = `${news.title} | League of Legends`;

    if (newsDetailImage) {
      newsDetailImage.src = news.img;
      newsDetailImage.alt = `${news.title} 이미지`;
    }

    if (newsDetailCategory) {
      newsDetailCategory.textContent = news.category;
      newsDetailCategory.className = `news-detail-category news-category-badge ${newsGetCategoryClass(news.category)}`;
    }

    if (newsDetailTitle) {
      newsDetailTitle.textContent = news.title;
    }

    if (newsDetailDate) {
      newsDetailDate.textContent = newsFormatDate(news.date);
      newsDetailDate.setAttribute("datetime", news.date);
    }

    if (newsDetailDesc) {
      newsDetailDesc.textContent = news.desc;
    }

    if (newsDetailBody) {
      newsDetailBody.innerHTML = newsRenderBody(news.content);
    }

    if (newsDetailTags) {
      newsDetailTags.innerHTML = newsRenderTags(news.tags);
    }

    newsRenderRelated(news);
  };

  const params = new URLSearchParams(window.location.search);
  const newsId = params.get("id");
  const selectedNews = newsItems.find((item) => item.id === newsId);

  if (!selectedNews) {
    newsShowNotFound();
    return;
  }

  newsRenderDetail(selectedNews);
})();
