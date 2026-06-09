const navToggle = document.querySelector("[data-nav-toggle]");
const primaryNav = document.querySelector("[data-primary-nav]");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      primaryNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const escapeRegExp = (value) =>
  String(value ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightText = (value, keyword) => {
  const text = String(value ?? "");
  const query = String(keyword ?? "").trim();

  if (!query) {
    return escapeHtml(text);
  }

  const matcher = new RegExp(escapeRegExp(query), "gi");
  let highlighted = "";
  let lastIndex = 0;
  let match = matcher.exec(text);

  while (match) {
    highlighted += escapeHtml(text.slice(lastIndex, match.index));
    highlighted += `<mark class="search-highlight">${escapeHtml(match[0])}</mark>`;
    lastIndex = match.index + match[0].length;
    match = matcher.exec(text);
  }

  highlighted += escapeHtml(text.slice(lastIndex));
  return highlighted;
};

const FALLBACK_CHAMPIONS = [
  {
    name: "아칼리",
    englishName: "Akali",
    role: "암살자",
    lane: "미드 / 탑",
    difficulty: "높음",
    subtitle: "섬기는 이 없는 암살자",
    description: "기동성과 은신으로 후방을 파고드는 폭발형 챔피언입니다.",
    image: "img/champions/akali.png",
    target: "#champions",
  },
  {
    name: "야스오",
    englishName: "Yasuo",
    role: "전사",
    lane: "미드 / 탑",
    difficulty: "높음",
    subtitle: "용서받지 못한 자",
    description: "이동기와 회오리 연계로 전투를 주도하는 고숙련 전사입니다.",
    image: "img/champions/yasuo.png",
    target: "#champions",
  },
  {
    name: "럭스",
    englishName: "Lux",
    role: "마법사",
    lane: "미드 / 서포터",
    difficulty: "보통",
    subtitle: "광명의 소녀",
    description: "긴 사거리의 속박과 광역 마법으로 전투를 지원합니다.",
    image: "img/champions/lux.png",
    target: "#champions",
  },
  {
    name: "징크스",
    englishName: "Jinx",
    role: "원거리 딜러",
    lane: "바텀",
    difficulty: "보통",
    subtitle: "난폭한 말괄량이",
    description: "긴 사거리와 폭발적인 화력으로 후반 전투를 책임집니다.",
    image: "img/champions/jinx.png",
    target: "#champions",
  },
  {
    name: "쓰레쉬",
    englishName: "Thresh",
    role: "서포터",
    lane: "서포터",
    difficulty: "높음",
    subtitle: "지옥의 간수",
    description: "사슬과 랜턴으로 교전 시작과 아군 구출을 모두 담당합니다.",
    image: "img/champions/thresh.png",
    target: "#champions",
  },
  {
    name: "레오나",
    englishName: "Leona",
    role: "탱커",
    lane: "서포터",
    difficulty: "쉬움",
    subtitle: "여명의 빛",
    description: "강력한 군중 제어와 단단함으로 팀 전투를 시작합니다.",
    image: "img/champions/leona.png",
    target: "#champions",
  },
];

const normalizeChampionItem = (champion) => {
  const englishName = champion.englishName ?? champion.engName ?? champion.id ?? "";
  const id = champion.id ?? englishName.toLowerCase();

  return {
    id,
    name: champion.name ?? "",
    englishName,
    role: champion.role ?? "",
    lane: champion.lane ?? "",
    difficulty: champion.difficulty ?? "",
    subtitle: champion.subtitle ?? champion.quote ?? "",
    description: champion.description ?? champion.desc ?? champion.quote ?? "",
    desc: champion.desc ?? champion.description ?? "",
    image: champion.image ?? champion.img ?? "img/champions/akali.png",
    img: champion.img ?? champion.image ?? "img/champions/akali.png",
    tags: Array.isArray(champion.tags) ? champion.tags : [],
    target: champion.target ?? `pages/champion.html?id=${encodeURIComponent(id)}`,
  };
};

const CHAMPION_SOURCE_ITEMS = (
  Array.isArray(window.CHAMPIONS) && window.CHAMPIONS.length > 0
    ? window.CHAMPIONS
    : Array.isArray(window.LOL_CHAMPION_DATA?.champions) && window.LOL_CHAMPION_DATA.champions.length > 0
      ? window.LOL_CHAMPION_DATA.champions
      : FALLBACK_CHAMPIONS
);

const CHAMPIONS = CHAMPION_SOURCE_ITEMS.map(normalizeChampionItem);

window.CHAMPIONS = CHAMPIONS;

const FALLBACK_NEWS_ITEMS = [
  {
    id: "patch-26-11-shop",
    title: "26.11 패치 상점 소식",
    category: "패치 노트",
    date: "2026-05-29",
    desc: "새로운 상품과 업데이트된 상점 소식을 확인하세요.",
    content: "26.11 패치 기간 동안 상점 구성과 추천 상품이 갱신됩니다.",
    img: "img/home/news1.jpg",
    tags: ["패치", "상점", "업데이트"],
    featured: true,
  },
  {
    id: "pc-room-june-benefit",
    title: "6월 PC방 혜택",
    category: "이벤트",
    date: "2026-05-29",
    desc: "PC방에서 다양한 스킨과 보상을 체험해 보세요.",
    content: "6월 한 달 동안 PC방 접속 보상과 챔피언 체험 혜택이 제공됩니다.",
    img: "img/home/news2.jpg",
    tags: ["이벤트", "PC방", "보상"],
    featured: true,
  },
  {
    id: "pride-2026",
    title: "2026년 자부심 기념하기",
    category: "이벤트",
    date: "2026-05-28",
    desc: "함께 자부심과 커뮤니티를 기념해 주세요.",
    content: "커뮤니티와 함께하는 기념 이벤트가 진행됩니다.",
    img: "img/home/news3.png",
    tags: ["커뮤니티", "이벤트", "기념"],
    featured: false,
  },
];

const normalizeNewsItem = (news) => ({
  id: news.id ?? normalizeText(news.title).replace(/\s+/g, "-"),
  title: news.title ?? "",
  category: news.category ?? "게임 업데이트",
  date: news.date ?? "",
  description: news.description ?? news.desc ?? "",
  desc: news.desc ?? news.description ?? "",
  content: news.content ?? news.description ?? news.desc ?? "",
  image: news.image ?? news.img ?? "img/home/news1.jpg",
  img: news.img ?? news.image ?? "img/home/news1.jpg",
  tags: Array.isArray(news.tags) ? news.tags : [],
  featured: Boolean(news.featured),
  target: news.target ?? `pages/news-view.html?id=${encodeURIComponent(news.id ?? normalizeText(news.title).replace(/\s+/g, "-"))}`,
});

const NEWS_SOURCE_ITEMS = (
  Array.isArray(window.LOL_NEWS) && window.LOL_NEWS.length > 0
    ? window.LOL_NEWS
    : Array.isArray(window.NEWS_ITEMS) && window.NEWS_ITEMS.length > 0
      ? window.NEWS_ITEMS
      : FALLBACK_NEWS_ITEMS
);

const NEWS_ITEMS = NEWS_SOURCE_ITEMS.map(normalizeNewsItem);

window.LOL_NEWS = Array.isArray(window.LOL_NEWS) && window.LOL_NEWS.length > 0
  ? window.LOL_NEWS
  : NEWS_SOURCE_ITEMS;
window.NEWS_ITEMS = NEWS_ITEMS;

const filterItemsByKeyword = (input) => {
  const targetSelector = input.dataset.filterTarget;
  const target = targetSelector ? document.querySelector(targetSelector) : document;
  const items = Array.from(target?.querySelectorAll("[data-search-item]") ?? []);
  const keyword = normalizeText(input.value);

  items.forEach((item) => {
    const title = normalizeText(item.dataset.title);
    const category = normalizeText(item.dataset.category);
    item.hidden = keyword.length > 0 && !`${title} ${category}`.includes(keyword);
  });
};

const legacyNewsSearchInput = document.querySelector("#newsSearch");
const legacySearchableItems = Array.from(document.querySelectorAll("[data-search-item]"));

if (legacyNewsSearchInput && legacySearchableItems.length > 0) {
  legacyNewsSearchInput.addEventListener("input", () => {
    const keyword = normalizeText(legacyNewsSearchInput.value);

    legacySearchableItems.forEach((item) => {
      const title = normalizeText(item.dataset.title);
      const category = normalizeText(item.dataset.category);
      item.hidden = keyword.length > 0 && !`${title} ${category}`.includes(keyword);
    });
  });
}

document.querySelectorAll("[data-filter-input]").forEach((input) => {
  input.addEventListener("input", () => {
    filterItemsByKeyword(input);
  });
});

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const searchResults = document.querySelector("#searchResults");
const searchKeyword = document.querySelector("#searchKeywordDisplay")
  ?? document.querySelector("#searchKeyword");
const championResultList = document.querySelector("#championResultList");
const newsResultList = document.querySelector("#newsResultList");
const champCount = document.querySelector("#champCount");
const newsCount = document.querySelector("#newsCount");
const searchCloseButtons = document.querySelectorAll("[data-search-close]");
const searchCategoryTabs = document.querySelectorAll("[data-search-category]");
const searchPanels = document.querySelectorAll("[data-search-panel]");
const emptyStates = document.querySelectorAll("[data-empty-state]");
const reduceMotionQuery = typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;

const previousSwitchCategory = window.switchCategory;
const previousPerformSearch = window.performSearch;
let searchToastTimer = 0;

const setText = (element, value) => {
  if (element) {
    element.textContent = value;
  }
};

const shouldReduceMotion = () => reduceMotionQuery?.matches ?? false;

const nextFrame = (callback) => {
  if (typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(callback);
    return;
  }

  callback();
};

const getSearchToast = () => {
  let toast = document.querySelector("#searchToast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "searchToast";
    toast.className = "lol-toast search-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.hidden = true;
    document.body.append(toast);
  }

  return toast;
};

const showSearchNotice = (message, state = "error") => {
  const toast = getSearchToast();

  window.clearTimeout(searchToastTimer);
  toast.textContent = message;
  toast.classList.toggle("is-error", state === "error");
  toast.classList.toggle("is-success", state === "success");
  toast.hidden = false;

  searchToastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
};

window.showSiteToast = (message, state = "error") => {
  showSearchNotice(message, state);
};

const matchesKeyword = (item, keyword) =>
  [
    item.name,
    item.englishName,
    item.role,
    item.lane,
    item.difficulty,
    item.subtitle,
    item.title,
    item.category,
    item.description,
    item.desc,
    item.content,
    item.date,
    ...(Array.isArray(item.tags) ? item.tags : []),
  ]
    .map(normalizeText)
    .some((value) => value.includes(keyword));

const getAssetPath = (path) => {
  if (!path || path.startsWith("../") || path.startsWith("/") || path.startsWith("http")) {
    return path;
  }

  return window.location.pathname.includes("/login/")
    || window.location.pathname.includes("/champions/")
    || window.location.pathname.includes("/download/")
    || window.location.pathname.includes("/pages/")
    || window.location.pathname.includes("/modals/")
    ? `../${path}`
    : path;
};

const getNavigationPath = (path) => {
  if (!path || path.startsWith("../") || path.startsWith("/") || path.startsWith("http") || path.startsWith("#")) {
    return path;
  }

  return window.location.pathname.includes("/login/")
    || window.location.pathname.includes("/champions/")
    || window.location.pathname.includes("/download/")
    || window.location.pathname.includes("/pages/")
    || window.location.pathname.includes("/modals/")
    ? `../${path}`
    : path;
};

const getImageFallbackPath = (image) => {
  const src = image.getAttribute("src")?.toLowerCase() ?? "";

  if (src.includes("/home/") || src.includes("news-card")) {
    return getAssetPath("img/home/news1.jpg");
  }

  if (src.includes("/download/") || src.includes("play-")) {
    return getAssetPath("img/download/rift-thumb.png");
  }

  return getAssetPath("img/champions/akali.png");
};

document.addEventListener("error", (event) => {
  if (!(event.target instanceof HTMLImageElement)) {
    return;
  }

  const image = event.target;

  if (image.dataset.fallbackApplied === "true") {
    return;
  }

  image.dataset.fallbackApplied = "true";
  image.src = image.dataset.fallbackSrc || getImageFallbackPath(image);

  if (!image.alt) {
    image.alt = "대체 이미지";
  }
}, true);

const createChampionResultCard = (champion, index = 0, keyword = "") => `
  <a class="search-result-card champion-search-card is-entering" href="${escapeHtml(getNavigationPath(champion.target))}" data-result-index="${index}">
    <img src="${escapeHtml(getAssetPath(champion.image))}" alt="${escapeHtml(champion.name)}" />
    <div>
      <span class="search-result-meta">${highlightText(champion.role, keyword)} · ${highlightText(champion.lane, keyword)}</span>
      <h4>${highlightText(champion.name, keyword)}</h4>
      <small>${highlightText(champion.englishName, keyword)} · 난이도 ${highlightText(champion.difficulty, keyword)}</small>
      <p>${highlightText(champion.description, keyword)}</p>
    </div>
  </a>
`;

const createNewsResultCard = (news, index = 0, keyword = "") => `
  <a class="search-result-card news-search-card is-entering" href="${escapeHtml(getNavigationPath(news.target))}" data-result-index="${index}">
    <img src="${escapeHtml(getAssetPath(news.image))}" alt="${escapeHtml(news.title)}" />
    <div>
      <span class="search-result-meta">${highlightText(news.category, keyword)} · ${escapeHtml(news.date)}</span>
      <h4>${highlightText(news.title, keyword)}</h4>
      <p>${highlightText(news.description, keyword)}</p>
    </div>
  </a>
`;

const createSearchSkeletonCards = () =>
  Array.from({ length: 4 })
    .map(
      () => `
        <article class="skeleton-card search-skeleton-card" aria-hidden="true">
          <span class="skeleton-media"></span>
          <span class="skeleton-line skeleton-line-strong"></span>
          <span class="skeleton-line"></span>
          <span class="skeleton-line skeleton-line-short"></span>
        </article>
      `,
    )
    .join("");

const updateEmptyState = (category, isEmpty) => {
  const state = Array.from(emptyStates).find(
    (item) => item.dataset.emptyState === category,
  );

  if (state) {
    state.hidden = !isEmpty;
    state.setAttribute("aria-hidden", String(!isEmpty));

    const panel = state.closest("[data-search-panel]");
    if (panel) {
      panel.classList.toggle("is-empty", isEmpty);
    }
  }
};

const getSearchPanel = (category) =>
  Array.from(searchPanels).find((panel) => panel.dataset.searchPanel === category);

const replayResultAnimations = (category) => {
  if (shouldReduceMotion()) {
    return;
  }

  const activePanel = getSearchPanel(category);
  const cards = Array.from(activePanel?.querySelectorAll(".search-result-card") ?? []);

  if (cards.length === 0) {
    return;
  }

  cards.forEach((card, index) => {
    card.dataset.resultIndex = String(index);
    card.classList.remove("is-entering");
  });

  nextFrame(() => {
    cards.forEach((card) => {
      card.classList.add("is-entering");
    });
  });
};

const selectSearchCategory = (category, { replayAnimation = true } = {}) => {
  const targetCategory = category === "news" ? "news" : "champions";

  searchCategoryTabs.forEach((tab) => {
    const selected = tab.dataset.searchCategory === targetCategory;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });

  searchPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.searchPanel === targetCategory);
  });

  if (replayAnimation) {
    replayResultAnimations(targetCategory);
  }

  return searchPanels.length > 0;
};

window.switchCategory = (category) => {
  const handled = selectSearchCategory(category);

  if (!handled && typeof previousSwitchCategory === "function") {
    previousSwitchCategory(category);
  }
};

const closeSearchResults = ({ keepFocus = false } = {}) => {
  if (searchResults) {
    searchResults.hidden = true;
    searchResults.classList.remove("is-visible");
    searchResults.classList.remove("has-no-results");
  }

  document.body.classList.remove("search-active");

  if (championResultList) {
    championResultList.innerHTML = "";
  }

  if (newsResultList) {
    newsResultList.innerHTML = "";
  }

  setText(champCount, "0");
  setText(newsCount, "0");
  emptyStates.forEach((state) => {
    state.hidden = true;
    state.setAttribute("aria-hidden", "true");
    state.closest("[data-search-panel]")?.classList.remove("is-empty");
  });

  if (legacyNewsSearchInput) {
    legacyNewsSearchInput.value = "";
  }

  document.querySelectorAll("[data-search-item]").forEach((item) => {
    item.hidden = false;
  });

  selectSearchCategory("champions", { replayAnimation: false });

  if (keepFocus && searchInput) {
    searchInput.focus();
  }
};

const showSearchResults = () => {
  if (!searchResults) {
    return;
  }

  const wasHidden = searchResults.hidden;
  searchResults.hidden = false;

  if (wasHidden && !shouldReduceMotion()) {
    searchResults.classList.remove("is-visible");
    nextFrame(() => {
      searchResults.classList.add("is-visible");
    });
    return;
  }

  searchResults.classList.add("is-visible");
};

const clearSearch = () => {
  if (searchInput) {
    searchInput.value = "";
  }

  closeSearchResults({ keepFocus: true });
};

const renderSearchLoading = (value) => {
  if (!searchResults || !searchInput) {
    return;
  }

  const keyword = String(value ?? "").trim();

  if (!keyword) {
    return;
  }

  if (searchKeyword) {
    searchKeyword.textContent = `"${keyword}"`;
  }

  if (championResultList) {
    championResultList.innerHTML = createSearchSkeletonCards();
  }

  if (newsResultList) {
    newsResultList.innerHTML = createSearchSkeletonCards();
  }

  setText(champCount, "...");
  setText(newsCount, "...");
  emptyStates.forEach((state) => {
    state.hidden = true;
    state.setAttribute("aria-hidden", "true");
  });
  showSearchResults();
  document.body.classList.add("search-active");
};

const renderSearchResults = (value, { notifyEmpty = false } = {}) => {
  if (!searchResults || !searchInput) {
    return;
  }

  const keyword = normalizeText(value);

  if (!keyword) {
    closeSearchResults({ keepFocus: notifyEmpty });

    if (notifyEmpty) {
      showSearchNotice("검색어를 입력해 주세요.");
    }

    return;
  }

  const championMatches = CHAMPIONS.filter((champion) => matchesKeyword(champion, keyword));
  const newsMatches = NEWS_ITEMS.filter((news) => matchesKeyword(news, keyword));
  const displayKeyword = value.trim();

  if (searchKeyword) {
    searchKeyword.textContent = `"${displayKeyword}"`;
  }

  if (championResultList) {
    championResultList.innerHTML = championMatches
      .map((champion, index) => createChampionResultCard(champion, index, displayKeyword))
      .join("");
  }

  if (newsResultList) {
    newsResultList.innerHTML = newsMatches
      .map((news, index) => createNewsResultCard(news, index, displayKeyword))
      .join("");
  }

  setText(champCount, String(championMatches.length));
  setText(newsCount, String(newsMatches.length));
  updateEmptyState("champions", championMatches.length === 0);
  updateEmptyState("news", newsMatches.length === 0);
  searchResults.classList.toggle("has-no-results", championMatches.length + newsMatches.length === 0);

  showSearchResults();
  document.body.classList.add("search-active");
  selectSearchCategory(
    championMatches.length > 0 || newsMatches.length === 0 ? "champions" : "news",
    { replayAnimation: false },
  );
};

const performSearch = (value = searchInput?.value ?? "", options = {}) => {
  if (!searchResults || !searchInput) {
    if (typeof previousPerformSearch === "function") {
      previousPerformSearch(value);
    }

    return;
  }

  renderSearchResults(value, options);
};

window.performSearch = performSearch;

if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submittedValue = searchInput.value;
    const shouldShowSkeleton = normalizeText(submittedValue) && !shouldReduceMotion();

    if (shouldShowSkeleton) {
      renderSearchLoading(submittedValue);
      window.setTimeout(() => {
        performSearch(submittedValue, { notifyEmpty: true });

        if (searchResults && !searchResults.hidden) {
          searchResults.scrollIntoView({
            behavior: shouldReduceMotion() ? "auto" : "smooth",
            block: "start",
          });
        }
      }, 120);
      return;
    }

    performSearch(submittedValue, { notifyEmpty: true });

    if (searchResults && !searchResults.hidden) {
      searchResults.scrollIntoView({
        behavior: shouldReduceMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  });

  searchInput.addEventListener("input", () => {
    performSearch(searchInput.value);
  });
}

searchCategoryTabs.forEach((button) => {
  button.addEventListener("click", () => {
    selectSearchCategory(button.dataset.searchCategory);
  });
});

searchCloseButtons.forEach((button) => {
  button.addEventListener("click", clearSearch);
});

const roleTabs = Array.from(document.querySelectorAll("[data-role-tab]"));
const championImage = document.querySelector("[data-champion-image]");
const championBg = document.querySelector("[data-champion-bg]");
const championName = document.querySelector("[data-champion-name]");
const championSubtitle = document.querySelector("[data-champion-subtitle]");

roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    roleTabs.forEach((button) => {
      const selected = button === tab;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });

    if (championImage && tab.dataset.image) {
      championImage.setAttribute("src", tab.dataset.image);
      championImage.setAttribute("alt", tab.dataset.name ?? "");
    }

    if (championBg && tab.dataset.bg) {
      championBg.setAttribute("src", tab.dataset.bg);
      championBg.setAttribute("alt", `${tab.dataset.name ?? "챔피언"} 배경 이미지`);
    }

    if (championName) {
      championName.textContent = tab.dataset.name ?? "";
    }

    if (championSubtitle) {
      championSubtitle.textContent = tab.dataset.subtitle ?? "";
    }
  });
});

const modeTabs = Array.from(document.querySelectorAll("[data-mode-tab]"));
const modeBg = document.querySelector("[data-mode-bg]");
const modeTitle = document.querySelector("[data-mode-title]");
const modeCopy = document.querySelector("[data-mode-copy]");

modeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    modeTabs.forEach((button) => {
      const selected = button === tab;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });

    if (modeBg && tab.dataset.bg) {
      modeBg.setAttribute("src", tab.dataset.bg);
      modeBg.setAttribute("alt", `${tab.dataset.title ?? "게임 모드"} 배경 이미지`);
    }

    if (modeTitle) {
      modeTitle.textContent = tab.dataset.title ?? "";
    }

    if (modeCopy) {
      modeCopy.textContent = tab.dataset.copy ?? "";
    }
  });
});

const requirementsTabs = Array.from(document.querySelectorAll("[data-requirements-tab]"));
const requirementsPanels = Array.from(document.querySelectorAll("[data-requirements-panel]"));

requirementsTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.requirementsTab;

    requirementsTabs.forEach((button) => {
      const selected = button === tab;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });

    requirementsPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.requirementsPanel === target);
    });
  });
});

const downloadStatusMessage = document.querySelector("#downloadStatusMessage");
const downloadRetryButton = document.querySelector("#downloadRetryButton");
let lastDownloadHref = "../login/register.html";

const showDownloadStatus = (message) => {
  if (!downloadStatusMessage) {
    return;
  }

  const copy = downloadStatusMessage.querySelector("p");

  downloadStatusMessage.hidden = false;
  downloadStatusMessage.dataset.state = "warning";

  if (copy) {
    copy.textContent = message;
  }
};

document.querySelectorAll("[data-download-platform]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href) {
      event.preventDefault();
      showDownloadStatus("다운로드 링크가 준비되지 않았습니다. 잠시 후 다시 시도해 주세요.");
      showSearchNotice("다운로드 링크가 준비되지 않았습니다.");
      return;
    }

    lastDownloadHref = href;
    event.preventDefault();
    showDownloadStatus("과제용 페이지에서는 회원가입/로그인 화면으로 이동해 다운로드 절차를 대신 확인합니다.");
    showSearchNotice("다운로드 안내 페이지로 이동합니다.", "success");

    window.setTimeout(() => {
      window.location.href = href;
    }, shouldReduceMotion() ? 0 : 650);
  });
});

downloadRetryButton?.addEventListener("click", () => {
  showDownloadStatus("다운로드 경로를 다시 확인합니다.");
  showSearchNotice("다운로드 경로를 다시 확인합니다.", "success");
  window.location.href = lastDownloadHref;
});

const championCatalog = document.querySelector("[data-champion-catalog]");
const championCatalogSearch = document.querySelector("[data-champion-search]");
const championCatalogCount = document.querySelector("[data-champion-count]");
const championCatalogEmpty = document.querySelector("[data-champion-empty]");
const championFilterButtons = Array.from(document.querySelectorAll("[data-champion-filter]"));
let activeChampionFilter = "all";

const createChampionCatalogCard = (champion) => {
  const title = [
    champion.name,
    champion.englishName,
    champion.role,
    champion.lane,
    champion.difficulty,
    champion.subtitle,
  ].join(" ");
  const image = getAssetPath(champion.image);
  const meta = `${champion.lane} · 난이도 ${champion.difficulty}`;

  return `
    <article
      class="champion-card champion-catalog-card"
      data-champion-card
      data-title="${escapeHtml(title)}"
      data-role="${escapeHtml(champion.role)}"
    >
      <img src="${escapeHtml(image)}" alt="${escapeHtml(champion.name)}" />
      <div>
        <span>${escapeHtml(champion.role)}</span>
        <h3>${escapeHtml(champion.name)}</h3>
        <small>${escapeHtml(champion.englishName)}</small>
        <p>${escapeHtml(champion.subtitle)}</p>
        <div class="champion-card-meta">
          <span><b>라인</b><em>${escapeHtml(champion.lane)}</em></span>
          <span><b>난이도</b><em>${escapeHtml(champion.difficulty)}</em></span>
        </div>
        <button
          class="button button-secondary"
          type="button"
          data-modal-open
          data-name="${escapeHtml(champion.name)}"
          data-role="${escapeHtml(champion.role)}"
          data-subtitle="${escapeHtml(champion.subtitle)}"
          data-image="${escapeHtml(image)}"
          data-meta="${escapeHtml(meta)}"
          data-copy="${escapeHtml(champion.description)}"
        >
          상세 보기
        </button>
      </div>
    </article>
  `;
};

const filterChampionCatalog = () => {
  if (!championCatalog) {
    return;
  }

  const keyword = normalizeText(championCatalogSearch?.value);
  let visibleCount = 0;

  championCatalog.querySelectorAll("[data-champion-card]").forEach((card) => {
    const matchesRole = activeChampionFilter === "all" || card.dataset.role === activeChampionFilter;
    const matchesSearch = !keyword || normalizeText(card.dataset.title).includes(keyword);
    const isVisible = matchesRole && matchesSearch;

    card.hidden = !isVisible;

    if (isVisible) {
      visibleCount += 1;
    }
  });

  setText(championCatalogCount, String(visibleCount));

  if (championCatalogEmpty) {
    championCatalogEmpty.hidden = visibleCount > 0;
  }
};

if (championCatalog) {
  championCatalog.innerHTML = CHAMPIONS.map(createChampionCatalogCard).join("");
  filterChampionCatalog();

  if (championCatalogSearch) {
    championCatalogSearch.addEventListener("input", filterChampionCatalog);
  }

  championFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeChampionFilter = button.dataset.championFilter ?? "all";

      championFilterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });

      filterChampionCatalog();
    });
  });
}

const modal = document.querySelector("[data-modal]");
const modalImage = document.querySelector("[data-modal-image]");
const modalName = document.querySelector("[data-modal-name]");
const modalRole = document.querySelector("[data-modal-role]");
const modalSubtitle = document.querySelector("[data-modal-subtitle]");
const modalCopy = document.querySelector("[data-modal-copy]");
const modalMeta = document.querySelector("[data-modal-meta]");

const closeModal = () => {
  if (!modal) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove("nav-open");
};

document.querySelectorAll("[data-modal-open]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!modal) {
      return;
    }

    if (modalImage && button.dataset.image) {
      modalImage.setAttribute("src", button.dataset.image);
      modalImage.setAttribute("alt", button.dataset.name ?? "");
    }

    if (modalName) {
      modalName.textContent = button.dataset.name ?? "";
    }

    if (modalRole) {
      modalRole.textContent = button.dataset.role ?? "";
    }

    if (modalSubtitle) {
      modalSubtitle.textContent = button.dataset.subtitle ?? "";
    }

    if (modalCopy) {
      modalCopy.textContent = button.dataset.copy ?? "";
    }

    if (modalMeta) {
      modalMeta.textContent = button.dataset.meta ?? "";
      modalMeta.hidden = !button.dataset.meta;
    }

    modal.hidden = false;
    document.body.classList.add("nav-open");
  });
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (searchResults && !searchResults.hidden) {
    clearSearch();
    return;
  }

  closeModal();
});
