(() => {
  "use strict";

  const fallbackChampions = window.LOL_CHAMPION_DATA?.champions || [];
  const content = document.querySelector("#championDetailContent");
  const notFound = document.querySelector("#championDetailNotFound");
  const relatedGrid = document.querySelector("#championRelatedGrid");
  const skillGrid = document.querySelector("#championDetailSkillGrid");

  if (!content) {
    return;
  }

  const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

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

  const getStringValue = (...values) => {
    for (const value of values) {
      const text = String(value ?? "").trim();

      if (text) {
        return text;
      }
    }

    return "";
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

  const createChampionId = (champion, index = 0) => {
    const base = champion?.engName || champion?.englishName || champion?.name || champion?.id || `champion-${index + 1}`;

    return normalizeText(base)
      .replace(/[^a-z0-9가-힣]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const getLookupKeys = (champion, index) =>
    uniqueList([
      champion?.id,
      createChampionId(champion, index),
      champion?.name,
      champion?.korName,
      champion?.koreanName,
      champion?.engName,
      champion?.englishName,
      champion?.enName,
      champion?.slug,
    ].map(normalizeText));

  const fallbackByKey = new Map();

  fallbackChampions.forEach((champion, index) => {
    getLookupKeys(champion, index).forEach((key) => {
      if (key) {
        fallbackByKey.set(key, { ...champion, id: createChampionId(champion, index) });
      }
    });
  });

  const findFallback = (rawChampion, index) => {
    const matchedKey = getLookupKeys(rawChampion, index).find((key) => fallbackByKey.has(key));

    return matchedKey ? fallbackByKey.get(matchedKey) : fallbackChampions[index % Math.max(fallbackChampions.length, 1)];
  };

  const normalizeChampion = (rawChampion = {}, index = 0) => {
    const fallback = findFallback(rawChampion, index) || {};
    const role = getStringValue(rawChampion.role, rawChampion.roles, rawChampion.className, rawChampion.type, fallback.role, "챔피언");
    const lane = getStringValue(rawChampion.lane, rawChampion.lanes, rawChampion.position, rawChampion.positions, fallback.lane, "추천 라인");
    const tags = uniqueList([
      ...toList(rawChampion.tags ?? rawChampion.tag),
      ...toList(fallback.tags),
      ...toList(role),
      ...toList(lane),
    ]);
    const champion = {
      id: createChampionId(rawChampion.engName || rawChampion.englishName || rawChampion.name ? rawChampion : fallback, index),
      name: getStringValue(rawChampion.name, rawChampion.korName, rawChampion.koreanName, fallback.name, "챔피언"),
      engName: getStringValue(rawChampion.engName, rawChampion.englishName, rawChampion.enName, rawChampion.slug, fallback.engName, "Champion"),
      role,
      lane,
      difficulty: getStringValue(rawChampion.difficulty, rawChampion.level, fallback.difficulty, "보통"),
      img: getStringValue(rawChampion.img, rawChampion.image, rawChampion.imageUrl, rawChampion.imagePath, fallback.img),
      splash: getStringValue(rawChampion.splash, rawChampion.splashImage, rawChampion.bg, rawChampion.background, fallback.splash, fallback.img),
      desc: getStringValue(rawChampion.desc, rawChampion.description, rawChampion.blurb, rawChampion.summary, fallback.desc),
      quote: getStringValue(rawChampion.quote, rawChampion.subtitle, rawChampion.title, fallback.quote),
      recommendedLane: getStringValue(rawChampion.recommendedLane, rawChampion.recommendLane, fallback.recommendedLane, lane),
      playStyle: getStringValue(rawChampion.playStyle, rawChampion.style, fallback.playStyle, `${role} 역할에 맞춰 ${lane}에서 강점을 발휘합니다.`),
      tags,
      skills: Array.isArray(rawChampion.skills) && rawChampion.skills.length >= 4 ? rawChampion.skills : fallback.skills,
    };

    return {
      ...champion,
      skills: normalizeSkills(champion.skills, champion),
    };
  };

  function normalizeSkills(skills, champion) {
    const safeSkills = Array.isArray(skills) ? skills : [];
    const defaultSkills = [
      { key: "Q", name: "주력 공격", desc: `${champion.name}의 기본 전투 흐름을 만드는 핵심 스킬입니다.` },
      { key: "W", name: "보조 기술", desc: "생존, 견제, 진입을 보조해 전투 선택지를 넓힙니다." },
      { key: "E", name: "전투 연계", desc: "위치 조정이나 추가 피해로 교전 완성도를 높입니다." },
      { key: "R", name: "궁극기", desc: "전투 흐름을 크게 바꾸는 강력한 마무리 기술입니다." },
    ];

    return defaultSkills.map((defaultSkill, index) => ({
      key: getStringValue(safeSkills[index]?.key, defaultSkill.key),
      name: getStringValue(safeSkills[index]?.name, defaultSkill.name),
      desc: getStringValue(safeSkills[index]?.desc, safeSkills[index]?.description, defaultSkill.desc),
    }));
  }

  const getApiChampionArray = (data) => {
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
  };

  async function loadChampions() {
    try {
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
      const apiChampions = getApiChampionArray(data).map(normalizeChampion);

      if (apiChampions.length > 0) {
        return apiChampions;
      }
    } catch {
      // Fallback data keeps the detail page usable when the API is not ready.
    }

    return fallbackChampions.map(normalizeChampion);
  }

  const getRequestedChampionKey = () => {
    const params = new URLSearchParams(window.location.search);

    return normalizeText(params.get("id") || params.get("name"));
  };

  const findChampionByQuery = (champions, queryKey) =>
    champions.find((champion, index) => getLookupKeys(champion, index).includes(queryKey));

  const setText = (selector, value) => {
    const element = document.querySelector(selector);

    if (element) {
      element.textContent = value;
    }
  };

  const renderMeta = (champion) => {
    const meta = document.querySelector("#championDetailMeta");

    if (!meta) {
      return;
    }

    meta.innerHTML = [champion.role, champion.lane, `난이도 ${champion.difficulty}`]
      .map((item) => `<span>${escapeHtml(item)}</span>`)
      .join("");
  };

  const renderTags = (champion) => {
    const tags = document.querySelector("#championDetailTags");

    if (!tags) {
      return;
    }

    tags.innerHTML = champion.tags.slice(0, 6).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  };

  const renderSkills = (champion) => {
    if (!skillGrid) {
      return;
    }

    skillGrid.innerHTML = champion.skills
      .map(
        (skill) => `
          <article class="champion-detail-skill-card">
            <span>${escapeHtml(skill.key)}</span>
            <h3>${escapeHtml(skill.name)}</h3>
            <p>${escapeHtml(skill.desc)}</p>
          </article>
        `,
      )
      .join("");
  };

  const renderRelated = (champions, currentChampion) => {
    if (!relatedGrid) {
      return;
    }

    const currentTags = currentChampion.tags.map(normalizeText);
    const related = champions
      .filter((champion) => champion.id !== currentChampion.id)
      .map((champion) => ({
        champion,
        score: champion.tags.filter((tag) => currentTags.includes(normalizeText(tag))).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ champion }) => champion);

    relatedGrid.innerHTML = related
      .map(
        (champion) => `
          <a class="champion-detail-related-card" href="champion.html?id=${encodeURIComponent(champion.engName)}">
            <img src="${escapeHtml(getAssetPath(champion.img))}" alt="${escapeHtml(champion.name)} 챔피언 이미지" />
            <span>${escapeHtml(champion.role)} · ${escapeHtml(champion.lane)}</span>
            <strong>${escapeHtml(champion.name)}</strong>
            <small>${escapeHtml(champion.engName)}</small>
          </a>
        `,
      )
      .join("");
  };

  const renderChampion = (champion, champions) => {
    const heroImage = document.querySelector("#championDetailHeroImage");

    document.title = `${champion.name} | 챔피언 상세`;

    if (heroImage) {
      heroImage.setAttribute("src", getAssetPath(champion.splash || champion.img));
      heroImage.setAttribute("alt", `${champion.name} 챔피언 배경 이미지`);
    }

    setText("#championDetailRoleLane", `${champion.role} · ${champion.lane}`);
    setText("#championDetailPageName", champion.name);
    setText("#championDetailPageEnglish", champion.engName);
    setText("#championDetailQuote", champion.quote);
    setText("#championDetailDescription", champion.desc);
    setText("#championDetailLane", champion.recommendedLane);
    setText("#championDetailPlayStyle", champion.playStyle);
    renderMeta(champion);
    renderTags(champion);
    renderSkills(champion);
    renderRelated(champions, champion);
  };

  const showNotFound = () => {
    content.hidden = true;
    document.querySelectorAll(".champion-detail-section").forEach((section) => {
      section.hidden = true;
    });

    if (notFound) {
      notFound.hidden = false;
    }
  };

  loadChampions().then((champions) => {
    const queryKey = getRequestedChampionKey();

    if (!queryKey) {
      showNotFound();
      return;
    }

    const selectedChampion = findChampionByQuery(champions, queryKey);

    if (!selectedChampion) {
      showNotFound();
      return;
    }

    renderChampion(selectedChampion, champions);
  });
})();
