(() => {
  "use strict";

  const searchInput = document.querySelector("#championPageSearch");
  const filterGroup = document.querySelector("#championFilterGroup");
  const championGrid = document.querySelector("#championPageGrid");
  const noResult = document.querySelector("#championNoResult");
  const resultCount = document.querySelector("#championResultCount");
  const searchClearButton = document.querySelector("#championSearchClear");
  const detailModalElement = document.querySelector("#championDetailModal");
  const loadStatus = document.querySelector("#championLoadStatus");
  const retryButton = document.querySelector("#championRetryButton");

  if (!championGrid) {
    return;
  }

  const FALLBACK_CHAMPIONS = window.LOL_CHAMPION_DATA?.champions || [
    {
      name: "아칼리",
      engName: "Akali",
      role: "암살자",
      lane: "미드",
      difficulty: "높음",
      img: "img/champions/akali.png",
      desc: "연막과 기동력을 활용해 전장을 흔드는 암살자입니다. 빠른 진입과 이탈로 핵심 대상을 압박합니다.",
      tags: ["암살자", "미드", "기동력"],
      quote: "그림자 속에서도 균형은 흔들리지 않습니다.",
    },
    {
      name: "야스오",
      engName: "Yasuo",
      role: "전사",
      lane: "탑",
      difficulty: "높음",
      img: "img/champions/yasuo.png",
      desc: "질풍검과 바람 장막으로 공격과 방어를 전환하며, 연계 전투에서 강력한 존재감을 보입니다.",
      tags: ["전사", "암살자", "탑", "미드"],
      quote: "바람을 따라 움직이는 근접 전투형 챔피언입니다.",
    },
    {
      name: "럭스",
      engName: "Lux",
      role: "마법사",
      lane: "미드",
      difficulty: "보통",
      img: "img/champions/lux.png",
      desc: "긴 사거리의 속박과 광역 마법으로 아군을 지원하고 안전한 거리에서 전투를 설계합니다.",
      tags: ["마법사", "미드", "서포터", "포킹"],
      quote: "빛으로 전장을 밝히는 원거리 마법사입니다.",
    },
    {
      name: "징크스",
      engName: "Jinx",
      role: "원거리딜러",
      lane: "원딜",
      difficulty: "보통",
      img: "img/champions/jinx.png",
      desc: "로켓과 미니건을 오가며 후반 전투에서 폭발적인 화력을 담당하는 원거리 딜러입니다.",
      tags: ["원거리딜러", "원딜", "후반", "화력"],
      quote: "전투가 길어질수록 더 강해지는 캐리형 챔피언입니다.",
    },
    {
      name: "쓰레쉬",
      engName: "Thresh",
      role: "서포터",
      lane: "서포터",
      difficulty: "높음",
      img: "img/champions/thresh.png",
      desc: "사슬과 랜턴으로 전투를 열거나 아군을 구출하는 플레이메이킹 서포터입니다.",
      tags: ["서포터", "그랩", "플레이메이킹"],
      quote: "한 번의 사슬로 전투 흐름을 바꿀 수 있습니다.",
    },
    {
      name: "레오나",
      engName: "Leona",
      role: "전사",
      lane: "서포터",
      difficulty: "쉬움",
      img: "img/champions/leona.png",
      desc: "강력한 군중 제어와 단단한 방어력으로 전투의 시작점을 만드는 챔피언입니다.",
      tags: ["전사", "서포터", "탱커", "이니시에이팅"],
      quote: "태양의 힘으로 아군의 진입 각을 열어줍니다.",
    },
    {
      name: "가렌",
      engName: "Garen",
      role: "전사",
      lane: "탑",
      difficulty: "쉬움",
      img: "img/champions/leona.png",
      desc: "단순하고 강력한 근접 전투 능력으로 탑 라인에서 안정적으로 성장하는 전사입니다.",
      tags: ["전사", "탑", "입문", "탱커"],
      quote: "정면 교전에 강한 기본형 탑 챔피언입니다.",
    },
    {
      name: "리 신",
      engName: "Lee Sin",
      role: "전사",
      lane: "정글",
      difficulty: "높음",
      img: "img/champions/yasuo.png",
      desc: "빠른 이동과 강력한 초반 교전으로 라인을 지원하는 고난도 정글 챔피언입니다.",
      tags: ["전사", "정글", "기동력", "초반"],
      quote: "정확한 판단과 손맛이 중요한 정글러입니다.",
    },
    {
      name: "아리",
      engName: "Ahri",
      role: "마법사",
      lane: "미드",
      difficulty: "보통",
      img: "img/champions/lux.png",
      desc: "매혹과 기동력을 바탕으로 적의 빈틈을 노리는 미드 라인 마법사입니다.",
      tags: ["마법사", "암살자", "미드", "기동력"],
      quote: "거리 조절과 스킬 연계가 중요한 챔피언입니다.",
    },
    {
      name: "케이틀린",
      engName: "Caitlyn",
      role: "원거리딜러",
      lane: "원딜",
      difficulty: "보통",
      img: "img/champions/jinx.png",
      desc: "긴 기본 공격 사거리와 덫을 활용해 라인전 주도권을 잡는 원거리 딜러입니다.",
      tags: ["원거리딜러", "원딜", "라인전", "견제"],
      quote: "먼 거리에서 안정적으로 압박하는 챔피언입니다.",
    },
    {
      name: "모르가나",
      engName: "Morgana",
      role: "마법사",
      lane: "서포터",
      difficulty: "보통",
      img: "img/champions/thresh.png",
      desc: "속박과 마법 보호막으로 적의 진입을 막고 아군의 전투를 안정적으로 보조합니다.",
      tags: ["마법사", "서포터", "속박", "보호막"],
      quote: "상대의 군중 제어를 받아치는 방어형 서포터입니다.",
    },
    {
      name: "제드",
      engName: "Zed",
      role: "암살자",
      lane: "미드",
      difficulty: "높음",
      img: "img/champions/akali.png",
      desc: "그림자와 표식을 이용해 순간적으로 핵심 딜러를 제거하는 고난도 암살자입니다.",
      tags: ["암살자", "미드", "폭딜", "기동력"],
      quote: "짧은 시간 안에 승부를 결정하는 챔피언입니다.",
    },
  ];

  let champions = [];
  let activeFilter = "all";

  const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

  const FILTER_KEYWORDS = {
    top: ["top", "탑"],
    jungle: ["jungle", "jg", "정글"],
    mid: ["mid", "middle", "미드"],
    adc: ["adc", "bottom", "bot", "원딜", "바텀"],
    support: ["support", "sup", "서포터"],
    fighter: ["fighter", "warrior", "전사"],
    mage: ["mage", "magician", "마법사"],
    assassin: ["assassin", "암살자"],
    marksman: ["marksman", "ranged dealer", "원거리딜러"],
    tank: ["tank", "탱커"],
  };

  const LANE_LABELS = {
    top: "탑",
    jungle: "정글",
    jg: "정글",
    mid: "미드",
    middle: "미드",
    adc: "원딜",
    bottom: "원딜",
    bot: "원딜",
    support: "서포터",
    sup: "서포터",
  };

  const ROLE_LABELS = {
    fighter: "전사",
    warrior: "전사",
    mage: "마법사",
    magician: "마법사",
    assassin: "암살자",
    marksman: "원거리딜러",
    "ranged dealer": "원거리딜러",
    tank: "탱커",
    support: "서포터",
  };

  const DIFFICULTY_LABELS = {
    1: "쉬움",
    easy: "쉬움",
    low: "쉬움",
    beginner: "쉬움",
    2: "보통",
    normal: "보통",
    medium: "보통",
    intermediate: "보통",
    3: "높음",
    hard: "높음",
    high: "높음",
    expert: "높음",
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const uniqueList = (items) => [...new Set(items.map((item) => String(item ?? "").trim()).filter(Boolean))];

  const toList = (value) => {
    if (Array.isArray(value)) {
      return uniqueList(value);
    }

    return uniqueList(String(value ?? "").split(/[,/|·]/));
  };

  const getFirstValue = (...values) => {
    for (const value of values) {
      const list = toList(value);

      if (list.length > 0) {
        return list[0];
      }
    }

    return "";
  };

  const getStringValue = (...values) => {
    for (const value of values) {
      const text = String(value ?? "").trim();

      if (text) {
        return text;
      }
    }

    return "";
  };

  const translateList = (value, labelMap) =>
    uniqueList(toList(value).map((item) => labelMap[normalizeText(item)] || item));

  const normalizeDifficulty = (...values) => {
    const rawDifficulty = getStringValue(...values);

    return DIFFICULTY_LABELS[normalizeText(rawDifficulty)] || rawDifficulty;
  };

  const getAssetPath = (path) => {
    const value = String(path ?? "").trim();

    if (!value) {
      return "../img/champions/akali.png";
    }

    if (value.startsWith("../") || value.startsWith("/") || value.startsWith("http")) {
      return value;
    }

    return `../${value}`;
  };

  const createChampionId = (champion, index) => {
    const base = champion.engName || champion.name || `champion-${index + 1}`;

    return normalizeText(base)
      .replace(/[^a-z0-9가-힣]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const getChampionLookupKeys = (champion) =>
    uniqueList([
      champion?.name,
      champion?.korName,
      champion?.koreanName,
      champion?.koName,
      champion?.engName,
      champion?.englishName,
      champion?.enName,
      champion?.slug,
      typeof champion?.id === "string" ? champion.id : "",
    ].map(normalizeText));

  const FALLBACK_BY_KEY = new Map();

  FALLBACK_CHAMPIONS.forEach((champion, index) => {
    const normalizedFallback = {
      id: createChampionId(champion, index),
      ...champion,
    };

    getChampionLookupKeys(normalizedFallback).forEach((key) => {
      if (key) {
        FALLBACK_BY_KEY.set(key, normalizedFallback);
      }
    });
  });

  const findFallbackChampion = (rawChampion, index) => {
    const matchedKey = getChampionLookupKeys(rawChampion).find((key) => FALLBACK_BY_KEY.has(key));

    return matchedKey ? FALLBACK_BY_KEY.get(matchedKey) : FALLBACK_CHAMPIONS[index % FALLBACK_CHAMPIONS.length];
  };

  const getFilterKeys = (...values) => {
    const sourceWords = values.flatMap(toList).map(normalizeText);

    return uniqueList(
      Object.entries(FILTER_KEYWORDS)
        .filter(([, keywords]) =>
          keywords.some((keyword) =>
            sourceWords.some((word) => word === keyword || word.includes(keyword)),
          ),
        )
        .map(([filterKey]) => filterKey),
    );
  };

  function normalizeChampionData(rawChampion = {}, index = 0) {
    const raw = rawChampion && typeof rawChampion === "object" ? rawChampion : {};
    const fallback = findFallbackChampion(raw, index);
    const roleList = translateList(raw.role ?? raw.roles ?? raw.className ?? raw.type ?? fallback.role, ROLE_LABELS);
    const laneList = translateList(raw.lane ?? raw.lanes ?? raw.position ?? raw.positions ?? fallback.lane, LANE_LABELS);
    const rawTagList = uniqueList([
      ...translateList(raw.tags ?? raw.tag, { ...LANE_LABELS, ...ROLE_LABELS }),
      ...translateList(raw.keywords ?? raw.keyword, { ...LANE_LABELS, ...ROLE_LABELS }),
    ]);
    const tagList = uniqueList([
      ...rawTagList,
      ...roleList,
      ...laneList,
    ]);
    const filterKeys = getFilterKeys(
      raw.filterKeys,
      raw.filter,
      raw.role,
      raw.roles,
      raw.lane,
      raw.lanes,
      raw.position,
      raw.positions,
      rawTagList,
      roleList,
      laneList,
      tagList,
    );
    const champion = {
      name: getFirstValue(raw.name, raw.korName, raw.koreanName, raw.koName, fallback.name),
      engName: getFirstValue(raw.engName, raw.englishName, raw.enName, raw.slug, fallback.engName),
      role: roleList.join(" / ") || fallback.role,
      lane: laneList.join(" / ") || fallback.lane,
      difficulty: normalizeDifficulty(raw.difficulty, raw.level, raw.difficultyLabel, fallback.difficulty),
      img: getStringValue(raw.img, raw.image, raw.imageUrl, raw.imagePath, raw.thumbnail, raw.splash, fallback.img),
      desc: String(raw.desc ?? raw.description ?? raw.blurb ?? raw.summary ?? raw.content ?? fallback.desc).trim(),
      tags: tagList.length > 0 ? tagList : fallback.tags,
      quote: String(raw.quote ?? raw.subtitle ?? raw.title ?? fallback.quote).trim(),
      filterKeys,
    };

    return {
      id: createChampionId(champion, index),
      ...champion,
    };
  }

  function getApiChampionArray(data) {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.champions)) {
      return data.champions;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (data?.data && typeof data.data === "object") {
      return Object.values(data.data);
    }

    if (Array.isArray(data?.items)) {
      return data.items;
    }

    if (Array.isArray(data?.content)) {
      return data.content;
    }

    return [];
  }

  function setDataSource(source) {
    championGrid.dataset.source = source;
    document.body.dataset.championDataSource = source;
  }

  const showChampionStatus = (message, state = "warning") => {
    if (!loadStatus) {
      return;
    }

    const title = loadStatus.querySelector("strong");
    const copy = loadStatus.querySelector("p");

    loadStatus.hidden = false;
    loadStatus.dataset.state = state;

    if (title) {
      title.textContent = state === "loading" ? "챔피언 데이터를 불러오는 중입니다." : "챔피언 API를 불러오지 못했습니다.";
    }

    if (copy) {
      copy.textContent = message;
    }

    if (retryButton) {
      retryButton.hidden = state === "loading";
    }
  };

  const hideChampionStatus = () => {
    if (loadStatus) {
      loadStatus.hidden = true;
    }
  };

  const showChampionToast = (message, state = "error") => {
    if (typeof window.showSiteToast === "function") {
      window.showSiteToast(message, state);
    }
  };

  const renderChampionSkeletons = () => {
    championGrid.innerHTML = Array.from({ length: 8 })
      .map(
        () => `
          <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <article class="skeleton-card champion-page-skeleton" aria-hidden="true">
              <span class="skeleton-media"></span>
              <span class="skeleton-line skeleton-line-strong"></span>
              <span class="skeleton-line"></span>
              <span class="skeleton-line skeleton-line-short"></span>
            </article>
          </div>
        `,
      )
      .join("");
  };

  async function loadChampions() {
    try {
      showChampionStatus("잠시만 기다려 주세요. 챔피언 목록을 준비하고 있습니다.", "loading");
      const response = await fetch("/champions", {
        headers: {
          Accept: "application/json",
        },
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Champion API is not available.");
      }

      const data = await response.json();
      const apiChampions = getApiChampionArray(data).map(normalizeChampionData);

      if (apiChampions.length === 0) {
        throw new Error("Champion API returned empty data.");
      }

      setDataSource("api");
      hideChampionStatus();
      return apiChampions;
    } catch {
      setDataSource("fallback");
      showChampionStatus("서버 데이터 대신 내장 챔피언 데이터로 도감을 표시합니다.", "warning");
      showChampionToast("챔피언 API 연결에 실패해 임시 데이터를 사용합니다.");
      return FALLBACK_CHAMPIONS.map(normalizeChampionData);
    }
  }

  const createTag = (label) => `<span>${escapeHtml(label)}</span>`;

  const getSearchKeyword = () => normalizeText(searchInput?.value);

  const updateResultCount = (visibleCount) => {
    if (!resultCount) {
      return;
    }

    const totalCount = champions.length;
    const hasCondition = activeFilter !== "all" || getSearchKeyword().length > 0;

    resultCount.textContent = hasCondition
      ? `전체 ${totalCount}명 중 ${visibleCount}명 표시`
      : `총 ${totalCount}명의 챔피언`;
  };

  const updateSearchClearState = () => {
    if (searchClearButton) {
      searchClearButton.hidden = !searchInput?.value;
    }
  };

  function createChampionCard(champion) {
    const tags = champion.tags.slice(0, 4).map(createTag).join("");
    const detailUrl = `champion.html?id=${encodeURIComponent(champion.engName || champion.id)}`;

    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <article class="champion-page-card" data-champion-id="${escapeHtml(champion.id)}" data-champion-url="${escapeHtml(detailUrl)}">
          <div class="champion-page-card-media">
            <img src="${escapeHtml(getAssetPath(champion.img))}" alt="${escapeHtml(champion.name)} 챔피언 이미지" loading="lazy" />
          </div>
          <div class="champion-page-card-body">
            <span class="champion-page-card-role">${escapeHtml(champion.role)}</span>
            <h3>${escapeHtml(champion.name)}</h3>
            <small>${escapeHtml(champion.engName)}</small>
            <p class="champion-page-card-meta">
              <span>${escapeHtml(champion.lane)}</span>
              <span class="champion-page-difficulty-badge">난이도 ${escapeHtml(champion.difficulty)}</span>
            </p>
            <div class="champion-page-card-tags">${tags}</div>
            <div class="champion-page-card-actions">
              <a class="button button-primary lol-btn-primary champion-page-card-action" href="${escapeHtml(detailUrl)}" aria-label="${escapeHtml(champion.name)} 상세 페이지로 이동">
                자세히 보기
              </a>
              <button class="button button-secondary champion-page-card-action" type="button" data-champion-detail="${escapeHtml(champion.id)}" aria-label="${escapeHtml(champion.name)} 모달로 빠른 보기">
                빠른 보기
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderChampionCards(list) {
    if (!championGrid) {
      return;
    }

    const safeList = Array.isArray(list) ? list : [];

    updateResultCount(safeList.length);

    if (safeList.length === 0) {
      championGrid.innerHTML = "";
      showNoResult();
      return;
    }

    hideNoResult();
    championGrid.innerHTML = safeList.map(createChampionCard).join("");
  }

  function showNoResult() {
    if (noResult) {
      noResult.hidden = false;
    }
  }

  function hideNoResult() {
    if (noResult) {
      noResult.hidden = true;
    }
  }

  const matchesFilter = (champion) => {
    if (activeFilter === "all") {
      return true;
    }

    const filter = normalizeText(activeFilter);

    return champion.filterKeys.includes(filter);
  };

  const matchesSearch = (champion) => {
    const keyword = getSearchKeyword();

    if (!keyword) {
      return true;
    }

    return [
      champion.name,
      champion.engName,
      champion.role,
      champion.lane,
      champion.difficulty,
      champion.desc,
      champion.quote,
      ...champion.tags,
    ].some((value) => normalizeText(value).includes(keyword));
  };

  const getVisibleChampions = () => champions.filter((champion) => matchesFilter(champion) && matchesSearch(champion));

  const renderVisibleChampions = () => {
    renderChampionCards(getVisibleChampions());
  };

  const setActiveFilter = (filter) => {
    activeFilter = filter || "all";

    filterGroup?.querySelectorAll("[data-filter]").forEach((button) => {
      const selected = button.dataset.filter === activeFilter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });

    renderVisibleChampions();
  };

  const setText = (selector, value) => {
    const element = document.querySelector(selector);

    if (element) {
      element.textContent = value;
    }
  };

  const setDetailTags = (champion) => {
    const detailTags = document.querySelector("#championDetailTags");

    if (!detailTags) {
      return;
    }

    detailTags.innerHTML = champion.tags.map(createTag).join("");
  };

  function openChampionDetail(champion) {
    const selectedChampion =
      typeof champion === "string"
        ? champions.find((item) => item.id === champion)
        : champion;

    if (!selectedChampion || !detailModalElement) {
      return;
    }

    const detailImage = document.querySelector("#championDetailImage");

    if (detailImage) {
      detailImage.setAttribute("src", getAssetPath(selectedChampion.img));
      detailImage.setAttribute("alt", selectedChampion.name);
    }

    setText("#championDetailRole", `${selectedChampion.role} · ${selectedChampion.lane}`);
    setText("#championDetailName", selectedChampion.name);
    setText("#championDetailSubtitle", selectedChampion.quote);
    setText("#championDetailDescription", selectedChampion.desc);
    setText("#championDetailEnglish", selectedChampion.engName);
    setText("#championDetailDifficulty", selectedChampion.difficulty);
    setDetailTags(selectedChampion);

    if (window.bootstrap?.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(detailModalElement).show();
      return;
    }

    detailModalElement.classList.add("show");
    detailModalElement.removeAttribute("aria-hidden");
    detailModalElement.style.display = "block";
  }

  const closeFallbackModal = () => {
    if (!detailModalElement || window.bootstrap?.Modal) {
      return;
    }

    detailModalElement.classList.remove("show");
    detailModalElement.setAttribute("aria-hidden", "true");
    detailModalElement.style.display = "none";
  };

  filterGroup?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");

    if (!button) {
      return;
    }

    setActiveFilter(button.dataset.filter);
  });

  const clearChampionSearch = () => {
    if (!searchInput || !searchInput.value) {
      return;
    }

    searchInput.value = "";
    updateSearchClearState();
    renderVisibleChampions();
    searchInput.focus();
  };

  searchInput?.addEventListener("input", () => {
    updateSearchClearState();
    renderVisibleChampions();
  });

  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      clearChampionSearch();
    }
  });

  searchClearButton?.addEventListener("click", clearChampionSearch);

  championGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-champion-detail]");

    if (button) {
      openChampionDetail(button.dataset.championDetail);
      return;
    }

    if (event.target.closest("a[href]")) {
      return;
    }

    const card = event.target.closest("[data-champion-url]");

    if (card?.dataset.championUrl) {
      window.location.href = card.dataset.championUrl;
    }
  });

  detailModalElement?.querySelectorAll("[data-bs-dismiss='modal']").forEach((button) => {
    button.addEventListener("click", closeFallbackModal);
  });

  const initializeChampionPage = async () => {
    renderChampionSkeletons();
    const items = await loadChampions();
    champions = items;
    updateSearchClearState();
    renderVisibleChampions();
  };

  retryButton?.addEventListener("click", () => {
    showChampionToast("챔피언 데이터를 다시 불러옵니다.", "success");
    initializeChampionPage();
  });

  initializeChampionPage();
})();
