const STORAGE_KEY = "idea-greenhouse:v1";

const STATUS = {
  spark: { label: "灵光", icon: "sparkles" },
  grow: { label: "归档", icon: "archive" },
  project: { label: "废案", icon: "trash-2" },
};

const COLORS = {
  coral: "#ff7a59",
  gold: "#f4bd50",
  mint: "#2fbf9f",
  blue: "#5795ff",
  violet: "#9d72ff",
};

const STAR_COLORS = {
  dust: "#c7898e",
  spark: "#8fc7ef",
  archive: "#62d8c8",
  core: "#f4bd50",
};

const DAILY_PRINCIPLES = [
  ["静处观万象，", "深处见微光。"],
  ["疑中生新问，", "静里见真章。"],
  ["拆繁归一线，", "积微成万端。"],
  ["留白藏余地，", "未竟有回声。"],
  ["冷眼观其变，", "热心守其真。"],
  ["因果藏暗处，", "线索起微尘。"],
  ["念起如星火，", "字落有回声。"],
  ["不急求定论，", "且慢看流形。"],
  ["以疑为灯火，", "以证作舟梁。"],
  ["少言留余地，", "深想见远山。"],
  ["乱中藏结构，", "静里见星图。"],
  ["先存一寸惑，", "再开万重门。"],
  ["粗稿留野火，", "旧念照新途。"],
  ["真知非骤至，", "微光自久看。"],
  ["观念如潮汐，", "秩序似星河。"],
  ["把偶然存档，", "让必然现身。"],
  ["不向热闹借力，", "只向问题取光。"],
  ["万象皆可拆，", "一念亦成图。"],
  ["结论宜暂放，", "问题可长留。"],
  ["心有冷火，", "字有暗锋。"],
  ["见微知其变，", "守静待其成。"],
  ["浅处留痕迹，", "深处起波澜。"],
  ["一问穿迷雾，", "半句照荒原。"],
  ["先让念头落地，", "再听逻辑回声。"],
  ["以简驭繁局，", "以静察暗流。"],
  ["旧稿非废纸，", "新知有来途。"],
  ["虚处容万象，", "实处见一心。"],
  ["不畏思路远，", "只怕问题浅。"],
  ["意在言前立，", "光从纸上生。"],
  ["星尘皆可拾，", "暗线自相连。"],
  ["先辨事之骨，", "再观理之纹。"],
  ["锋芒藏静气，", "格局见深心。"],
  ["万念归一页，", "千端入寸心。"],
  ["不为答案停步，", "只为问题开门。"],
  ["把未知留住，", "让清晰自来。"],
  ["孤念成星火，", "群思化星河。"],
  ["沉默非空白，", "未言有深声。"],
  ["眼底存疑雾，", "心中有北辰。"],
  ["一念开边界，", "万象入秩序。"],
  ["慢处藏锋刃，", "静中起雷声。"],
  ["不求字字成玉，", "只求念念有根。"],
  ["让混沌入库，", "使锋芒成形。"],
  ["昨日余灰里，", "明日有星火。"],
  ["思路随风起，", "证据向地生。"],
  ["不被情绪牵走，", "只随问题下潜。"],
  ["旧念逢新境，", "微光照远途。"],
  ["行于未定处，", "坐看众念生。"],
  ["纸上留星火，", "心中有坐标。"],
];

const ICONS = {
  "archive": '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  "bar-chart-3": '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "copy": '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  "edit-3": '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  "git-merge": '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
  "layout-grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "refresh-cw": '<path d="M3 12a9 9 0 0 1 15.1-6.6L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.1 6.6L3 16"/><path d="M3 21v-5h5"/>',
  "rocket": '<path d="M4.5 16.5c-1 1.2-1.3 3.3-.8 3.8s2.6.2 3.8-.8"/><path d="M9 15 15 9"/><path d="M15 9h4.5c.5-1.8.5-3.6 0-5.5-1.9-.5-3.7-.5-5.5 0V8"/><path d="M9 15H5l-2 2 4 4 2-2Z"/><path d="M14 4c2.3.8 4.2 2.7 5 5"/>',
  "save": '<path d="M15.2 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.8Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
  "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  "shuffle": '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.6l8.6-10.8C16.1 4.6 17.3 4 18.6 4H22"/><path d="m18 2 4 2-4 2"/><path d="M2 6h1.4c1.3 0 2.5.6 3.3 1.6l1.5 1.9"/><path d="m18 20 4-2-4-2"/><path d="M22 18h-3.4c-1.3 0-2.5-.6-3.3-1.6l-1.6-2"/>',
  "sparkles": '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>',
  "sprout": '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M14 10c.4-3.2 3.3-5.2 6-5-1.3 2.7-3.3 4.1-6 5Z"/><path d="M9.6 9.4C6.8 8.9 5.1 6.8 5 4c2.8-.1 5 1.9 5.2 4.8"/>',
  "star": '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
  "trash-2": '<path d="M3 6h18"/><path d="M8 6V4c0-.6.4-1 1-1h6c.6 0 1 .4 1 1v2"/><path d="M19 6l-1 14c-.1.6-.5 1-1.1 1H7.1c-.6 0-1-.4-1.1-1L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
};

const state = {
  ideas: loadIdeas(),
  view: initialView(),
  sort: "updated",
  query: "",
  tag: "",
  comboIds: [],
  editingId: null,
};

let starMapRuntime = null;

const el = {
  workspace: document.querySelector("#board"),
  todayLabel: document.querySelector("#todayLabel"),
  principles: document.querySelector(".principles"),
  searchInput: document.querySelector("#searchInput"),
  viewTabs: document.querySelectorAll(".view-tab"),
  viewTitle: document.querySelector("#viewTitle"),
  statTotal: document.querySelector("#statTotal"),
  statGrowing: document.querySelector("#statGrowing"),
  statProjects: document.querySelector("#statProjects"),
  statStars: document.querySelector("#statStars"),
  ideaForm: document.querySelector("#ideaForm"),
  ideaTitle: document.querySelector("#ideaTitle"),
  ideaBody: document.querySelector("#ideaBody"),
  ideaTags: document.querySelector("#ideaTags"),
  ideaEnergy: document.querySelector("#ideaEnergy"),
  ideaBoard: document.querySelector("#ideaBoard"),
  archiveView: document.querySelector("#archiveView"),
  statsView: document.querySelector("#statsView"),
  trashView: document.querySelector("#trashView"),
  resultCount: document.querySelector("#resultCount"),
  sortButtons: document.querySelectorAll(".sort-button"),
  copyComboButton: document.querySelector("#copyComboButton"),
  comboCard: document.querySelector("#comboCard"),
  dailySeeds: document.querySelector("#dailySeeds"),
  editDialog: document.querySelector("#editDialog"),
  editForm: document.querySelector("#editForm"),
  editTitle: document.querySelector("#editTitle"),
  editBody: document.querySelector("#editBody"),
  editTags: document.querySelector("#editTags"),
  editEnergy: document.querySelector("#editEnergy"),
};

hydrateIcons();
setTodayLabel();
setDailyPrinciple();
ensureLabSelections();
bindEvents();
render();

function bindEvents() {
  el.ideaForm.addEventListener("submit", addIdea);

  el.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    if (state.query) state.tag = "";
    render();
  });

  el.viewTabs.forEach((button) => {
    button.addEventListener("click", (event) => {
      if (!window.matchMedia("(max-width: 720px)").matches) {
        event.preventDefault();
      }
      if (state.view !== button.dataset.view) state.tag = "";
      if (state.query) {
        state.query = "";
        el.searchInput.value = "";
      }
      state.view = button.dataset.view;
      render();
      jumpToBoard();
    });
  });

  el.sortButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.sort = button.dataset.sort;
      render();
    });
  });

  el.ideaBoard.addEventListener("click", (event) => {
    const tag = event.target.closest("[data-card-tag]");
    if (tag) {
      state.tag = tag.dataset.cardTag;
      render();
      return;
    }

    const button = event.target.closest("[data-action]");
    if (!button) return;
    const card = button.closest("[data-id]");
    if (!card) return;
    handleCardAction(button.dataset.action, card.dataset.id);
  });

  el.trashView.addEventListener("click", (event) => {
    const button = event.target.closest("[data-trash-action]");
    if (!button) return;
    const row = button.closest("[data-id]");
    if (!row) return;
    handleTrashAction(button.dataset.trashAction, row.dataset.id);
  });

  el.archiveView.addEventListener("click", (event) => {
    const tag = event.target.closest("[data-archive-tag]");
    if (tag) {
      state.tag = tag.dataset.archiveTag === state.tag ? "" : tag.dataset.archiveTag;
      render();
      return;
    }

    const button = event.target.closest("[data-archive-action]");
    if (!button) return;
    const row = button.closest("[data-id]");
    if (!row) return;
    handleArchiveAction(button.dataset.archiveAction, row.dataset.id);
  });

  el.copyComboButton.addEventListener("click", copyCombo);

  el.editForm.addEventListener("submit", (event) => {
    if (event.submitter?.value === "cancel") return;
    event.preventDefault();
    saveEdit();
  });
}

function addIdea(event) {
  event.preventDefault();

  const title = el.ideaTitle.value.trim();
  const body = el.ideaBody.value.trim();
  if (!title && !body) {
    el.ideaBody.focus();
    return;
  }

  const now = new Date().toISOString();
  const form = new FormData(el.ideaForm);
  const idea = {
    id: createId(),
    title,
    body,
    status: form.get("status") || "spark",
    color: form.get("color") || "coral",
    tags: parseTags(el.ideaTags.value),
    energy: Number(el.ideaEnergy.value || 3),
    starred: false,
    createdAt: now,
    updatedAt: now,
    abandonedAt: null,
    archivedAt: null,
  };

  state.ideas = [idea, ...state.ideas];
  saveIdeas();
  el.ideaForm.reset();
  el.ideaEnergy.value = "3";
  render();
}

function handleCardAction(action, id) {
  if (action === "star") {
    updateIdea(id, (idea) => ({ starred: !idea.starred }));
    return;
  }

  if (action === "edit") {
    openEdit(id);
    return;
  }

  if (action === "advance") {
    const now = new Date().toISOString();
    updateIdea(id, () => ({ status: "grow", archivedAt: now, abandonedAt: null }));
    return;
  }

  const idea = state.ideas.find((item) => item.id === id);
  if (action === "delete" && idea?.status === "project" && confirm("永久删除这个废案？")) {
    state.ideas = state.ideas.filter((idea) => idea.id !== id);
    state.comboIds = state.comboIds.filter((comboId) => comboId !== id);
    saveIdeas();
    ensureLabSelections();
    render();
    return;
  }

  if (action === "delete" && idea && confirm("移入废案？")) {
    const now = new Date().toISOString();
    updateIdea(id, () => ({ status: "project", abandonedAt: now }));
  }
}

function handleTrashAction(action, id) {
  if (action === "restore") {
    updateIdea(id, () => ({ status: "spark", abandonedAt: null, archivedAt: null }));
    return;
  }

  if (action === "delete" && confirm("永久删除这个废案？")) {
    state.ideas = state.ideas.filter((idea) => idea.id !== id);
    state.comboIds = state.comboIds.filter((comboId) => comboId !== id);
    saveIdeas();
    ensureLabSelections();
    render();
  }
}

function handleArchiveAction(action, id) {
  if (action === "restore") {
    updateIdea(id, () => ({ status: "spark", archivedAt: null, abandonedAt: null }));
    return;
  }

  if (action === "edit") {
    openEdit(id);
    return;
  }

  if (action === "delete" && confirm("移入废案？")) {
    const now = new Date().toISOString();
    updateIdea(id, () => ({ status: "project", abandonedAt: now }));
  }
}

function openEdit(id) {
  const idea = state.ideas.find((item) => item.id === id);
  if (!idea) return;
  state.editingId = id;
  el.editTitle.value = idea.title;
  el.editBody.value = idea.body;
  el.editTags.value = idea.tags.join(", ");
  el.editEnergy.value = String(idea.energy);
  el.editDialog.showModal();
}

function saveEdit() {
  const id = state.editingId;
  if (!id) return;

  updateIdea(id, () => ({
    title: el.editTitle.value.trim(),
    body: el.editBody.value.trim(),
    tags: parseTags(el.editTags.value),
    energy: Number(el.editEnergy.value || 3),
  }));

  state.editingId = null;
  el.editDialog.close();
}

function updateIdea(id, patcher) {
  const now = new Date().toISOString();
  state.ideas = state.ideas.map((idea) => {
    if (idea.id !== id) return idea;
    return { ...idea, ...patcher(idea), updatedAt: now };
  });
  saveIdeas();
  render();
}

function render() {
  const isSearching = Boolean(state.query);
  el.workspace.dataset.mode = isSearching ? "search" : state.view;
  renderStats();
  renderTabs();
  if (isSearching) {
    stopStarMap();
    renderSearchResults();
  } else if (state.view === "stats") {
    renderAnalytics();
  } else if (state.view === "grow") {
    stopStarMap();
    renderArchive();
  } else if (state.view === "project") {
    stopStarMap();
    renderTrash();
  } else {
    stopStarMap();
    renderBoard();
  }
  renderLab();
}

function jumpToBoard() {
  const hash = state.view === "stats" ? "#statsView" : state.view === "project" ? "#trashView" : state.view === "grow" ? "#archiveView" : "#board";
  const target = state.view === "stats" ? el.statsView : state.view === "project" ? el.trashView : state.view === "grow" ? el.archiveView : el.workspace;
  window.history.replaceState(null, "", hash);

  const shouldJump = window.matchMedia("(max-width: 720px)").matches;
  if (!shouldJump) return;

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior });
}

function renderStats() {
  el.statTotal.textContent = state.ideas.length;
  el.statGrowing.textContent = state.ideas.filter((idea) => idea.status === "grow").length;
  el.statProjects.textContent = state.ideas.filter((idea) => idea.status === "project").length;
  el.statStars.textContent = state.ideas.filter((idea) => idea.starred).length;
}

function renderTabs() {
  el.viewTabs.forEach((button) => {
    button.classList.toggle("is-active", !state.query && button.dataset.view === state.view);
  });

  el.sortButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.sort === state.sort);
  });

  const baseTitle = {
    spark: "灵光",
    grow: "归档",
    project: "废案",
    stats: "灵感档案",
  }[state.view];

  el.viewTitle.textContent = state.query ? `搜索 / ${state.query}` : state.tag ? `${baseTitle} / #${state.tag}` : baseTitle;
}

function renderBoard() {
  const ideas = getVisibleIdeas();
  el.resultCount.textContent = `${ideas.length} 个想法`;

  if (!ideas.length) {
    el.ideaBoard.innerHTML = '<div class="empty-state">这里暂时是空的</div>';
    return;
  }

  el.ideaBoard.innerHTML = ideas.map(cardTemplate).join("");
}

function renderSearchResults() {
  const ideas = getSearchResults();
  el.resultCount.textContent = `${ideas.length} 个匹配`;

  if (!ideas.length) {
    el.ideaBoard.innerHTML = `<div class="empty-state">没有找到「${escapeHtml(state.query)}」</div>`;
    return;
  }

  el.ideaBoard.innerHTML = ideas.map(cardTemplate).join("");
}

function renderArchive() {
  const archived = state.ideas
    .filter((idea) => idea.status === "grow")
    .sort((a, b) => dateValue(b.archivedAt || b.updatedAt) - dateValue(a.archivedAt || a.updatedAt));
  const tags = archiveTagCounts(archived);
  const ideas = archived
    .filter((idea) => matchesArchiveTag(idea, state.tag))
    .filter(matchesSearch);
  const groups = archiveGroups(ideas);

  el.archiveView.innerHTML = `
    <section class="archive-hero">
      <div>
        <p class="eyebrow">ARCHIVE</p>
        <h3>可执行 / 已执行的想法</h3>
        <p>归档保存已经决定执行或已经完成的想法；用标签按主题整理。</p>
      </div>
      <dl>
        <div>
          <dt>归档</dt>
          <dd>${archived.length}</dd>
        </div>
        <div>
          <dt>有标签</dt>
          <dd>${archived.filter((idea) => idea.tags.length).length}</dd>
        </div>
      </dl>
    </section>

    ${tags.length ? `
      <section class="archive-tags" aria-label="归档标签">
        ${tags.map(archiveTagTemplate).join("")}
      </section>
    ` : ""}

    <section class="archive-groups">
      ${groups.length ? groups.map(archiveGroupTemplate).join("") : '<div class="archive-empty">还没有归档内容</div>'}
    </section>
  `;
}

function archiveTagTemplate(item) {
  const active = state.tag === item.tag;
  return `
    <button class="archive-tag ${active ? "is-active" : ""}" type="button" data-archive-tag="${escapeAttr(item.tag)}">
      <span>#${escapeHtml(item.tag)}</span>
      <strong>${item.count}</strong>
    </button>
  `;
}

function archiveGroupTemplate(group) {
  return `
    <article class="archive-group">
      <header>
        <div>
          <p class="eyebrow">TAG</p>
          <h3>#${escapeHtml(group.tag)}</h3>
        </div>
        <span>${group.ideas.length}</span>
      </header>
      <div class="archive-list">
        ${group.ideas.map(archiveItemTemplate).join("")}
      </div>
    </article>
  `;
}

function archiveItemTemplate(idea) {
  return `
    <article class="archive-item" data-id="${idea.id}">
      <div class="archive-item-copy">
        <h3>${escapeHtml(titleFor(idea))}</h3>
        <p>${escapeHtml(bodyFor(idea))}</p>
        <div class="archive-item-tags">
          ${idea.tags.length ? idea.tags.map((tag) => `<button class="tag-pill" type="button" data-archive-tag="${escapeAttr(tag)}">#${escapeHtml(tag)}</button>`).join("") : '<span class="tag-pill">未分类</span>'}
        </div>
      </div>
      <dl>
        <div>
          <dt>诞生</dt>
          <dd>${formatDateTime(idea.createdAt)}</dd>
        </div>
        <div>
          <dt>归档</dt>
          <dd>${formatDateTime(idea.archivedAt || idea.updatedAt)}</dd>
        </div>
        <div>
          <dt>优先级</dt>
          <dd>${idea.energy}</dd>
        </div>
      </dl>
      <div class="archive-actions">
        <button class="archive-action" type="button" data-archive-action="restore">
          ${icon("refresh-cw")}
          移回灵光
        </button>
        <button class="archive-action" type="button" data-archive-action="edit">
          ${icon("edit-3")}
          编辑标签
        </button>
        <button class="archive-action danger" type="button" data-archive-action="delete">
          ${icon("trash-2")}
          废案
        </button>
      </div>
    </article>
  `;
}

function renderTrash() {
  const ideas = state.ideas
    .filter((idea) => idea.status === "project")
    .filter((idea) => !state.tag || idea.tags.includes(state.tag))
    .sort((a, b) => dateValue(b.abandonedAt || b.updatedAt) - dateValue(a.abandonedAt || a.updatedAt));

  el.trashView.innerHTML = `
    <section class="trash-hero">
      <div>
        <p class="eyebrow">DELETED IDEAS</p>
        <h3>废案只来自删除</h3>
        <p>删除后的想法保留在这里。撤销会回到灵光，永久删除不可恢复。</p>
      </div>
      <strong>${ideas.length}</strong>
    </section>
    <section class="trash-list">
      ${ideas.length ? ideas.map(trashTemplate).join("") : '<div class="trash-empty">还没有废案</div>'}
    </section>
  `;
}

function trashTemplate(idea) {
  const abandonedAt = idea.abandonedAt || idea.updatedAt;

  return `
    <article class="trash-item" data-id="${idea.id}">
      <div class="trash-item-main">
        <div>
          <h3>${escapeHtml(titleFor(idea))}</h3>
          <p>${escapeHtml(bodyFor(idea))}</p>
        </div>
        <dl>
          <div>
            <dt>诞生</dt>
            <dd>${formatDateTime(idea.createdAt)}</dd>
          </div>
          <div>
            <dt>删除</dt>
            <dd>${formatDateTime(abandonedAt)}</dd>
          </div>
          <div>
            <dt>存活</dt>
            <dd>${lifeSpanText(idea)}</dd>
          </div>
        </dl>
      </div>
      <div class="trash-actions">
        <button class="trash-action restore" type="button" data-trash-action="restore">
          ${icon("refresh-cw")}
          撤销
        </button>
        <button class="trash-action danger" type="button" data-trash-action="delete">
          ${icon("trash-2")}
          永久删除
        </button>
      </div>
    </article>
  `;
}

function renderAnalytics() {
  const series = dailySeries(14);
  const statusCounts = analyticsStatusCounts();
  const abandonedCount = statusCounts.project;
  const abandonedIdeas = state.ideas.filter((idea) => idea.abandonedAt);
  const averageLife = averageDuration(abandonedIdeas);
  const maxDaily = Math.max(1, ...series.flatMap((item) => [item.born, item.abandoned]));
  const last7 = series.slice(-7).reduce((sum, item) => {
    sum.born += item.born;
    sum.abandoned += item.abandoned;
    return sum;
  }, { born: 0, abandoned: 0 });
  const total = state.ideas.length;
  const abandonRate = total ? Math.round((abandonedCount / total) * 100) : 0;
  const archiveRate = total ? Math.round((statusCounts.grow / total) * 100) : 0;
  const recentIdea = latestIdea();
  const topTags = analyticsTopTags(4);
  const starMap = starMapData();

  stopStarMap();
  el.statsView.innerHTML = `
    <section class="analytics-hero dossier-hero" aria-label="灵感档案概览">
      <div class="analytics-hero-copy">
        <p class="eyebrow">IDEA DOSSIER</p>
        <h3>${total ? `你已经留下 ${total} 个想法` : "先留下第一条想法"}</h3>
        <p>${dossierSummary(total, statusCounts, last7)}</p>
        ${recentIdea ? `<blockquote>最近留下的一句：${escapeHtml(titleFor(recentIdea))}</blockquote>` : ""}
      </div>
      <div class="hero-stats">
        <article>
          <span>近 7 天诞生</span>
          <strong>${last7.born}</strong>
        </article>
        <article>
          <span>归档率</span>
          <strong>${archiveRate}%</strong>
        </article>
        <article>
          <span>废案平均寿命</span>
          <strong>${averageLife}</strong>
        </article>
      </div>
    </section>

    <section class="analytics-panel star-map-panel" aria-label="灵感星图">
      <div class="panel-head">
        <div>
          <p class="eyebrow">INSPIRATION STAR MAP</p>
          <h3>灵感星图</h3>
        </div>
        <div class="star-map-meta">
          <p class="star-map-status">${starMapStatusText(starMap)}</p>
          <div class="star-map-legend" aria-label="星图图例">
            <span class="archive"><i></i>归档星</span>
            <span class="spark"><i></i>灵光星</span>
            <span class="dust"><i></i>星尘</span>
          </div>
        </div>
      </div>
      <div class="star-map-layout">
        <div class="star-map-stage">
          <canvas id="starMapCanvas" aria-label="想法标签形成的灵感星图"></canvas>
          <div class="star-map-tools" aria-label="星图缩放">
            <button type="button" data-star-zoom="out" aria-label="缩小星图">-</button>
            <span id="starZoomLabel">100%</span>
            <button type="button" data-star-zoom="in" aria-label="放大星图">+</button>
            <button type="button" data-star-zoom="reset" aria-label="复位星图">复位</button>
          </div>
          ${starMap.nodes.length ? "" : '<p class="star-map-empty">留下灵光后，这里会出现第一颗星。归档会让它变亮，废案会沉成星尘。</p>'}
        </div>
        <aside id="starMapInspector" class="star-map-inspector"></aside>
      </div>
    </section>

    <section class="stats-focus-grid" aria-label="档案分析">
      <article class="analytics-panel insight-panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">PATTERN</p>
            <h3>你的灵感倾向</h3>
          </div>
        </div>
        <div class="insight-list">
          <p>${creativePatternText(statusCounts, last7, abandonRate)}</p>
          ${topTags.length ? `
            <div class="tag-rank">
              ${topTags.map((item) => `
                <span><em>${escapeHtml(item.tag)}</em><small>${item.count} 条</small></span>
              `).join("")}
            </div>
          ` : '<p class="muted-line">标签积累起来后，这里会显示你的高频主题。</p>'}
        </div>
      </article>

      <article class="analytics-panel composition-panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">COMPOSITION</p>
            <h3>当前结构</h3>
          </div>
        </div>
        ${statusCompositionTemplate(statusCounts)}
      </article>
    </section>

    <article class="analytics-panel flow-panel">
      <div class="panel-head">
        <div>
          <p class="eyebrow">DAILY FLOW</p>
          <h3>最近 14 天的灵感流</h3>
        </div>
        <div class="chart-legend" aria-label="图例">
          <span><i class="legend-born"></i>诞生</span>
          <span><i class="legend-abandoned"></i>废案</span>
        </div>
      </div>
      <div class="flow-chart" aria-label="近 14 天想法变化">
        ${dailyFlowSvg(series, maxDaily)}
      </div>
    </article>

    <details class="analytics-panel lifecycle-panel">
      <summary class="lifecycle-summary">
        <div>
          <p class="eyebrow">BIRTH / ABANDON</p>
          <h3>想法履历</h3>
        </div>
        <span>${total} 条记录</span>
      </summary>
      <div class="lifecycle-list">
        ${lifecycleRows()}
      </div>
    </details>
  `;

  initStarMap(starMap);
}

function starMapData() {
  const ideas = [...state.ideas]
    .sort((a, b) => dateValue(b.archivedAt || b.abandonedAt || b.updatedAt) - dateValue(a.archivedAt || a.abandonedAt || a.updatedAt));
  const nodeMap = new Map();
  const linkMap = new Map();
  const statusCounts = { spark: 0, grow: 0, project: 0 };

  ideas.forEach((idea) => {
    const status = STATUS[idea.status] ? idea.status : "spark";
    statusCounts[status] += 1;
    const tags = starIdeaTags(idea);
    tags.forEach((tag) => {
      if (!nodeMap.has(tag)) {
        nodeMap.set(tag, {
          id: tag,
          label: tag,
          weight: 0,
          ideaIds: [],
          counts: { spark: 0, grow: 0, project: 0 },
        });
      }
      const node = nodeMap.get(tag);
      node.counts[status] += 1;
      node.weight += starIdeaMass(status);
      node.ideaIds.push(idea.id);
    });

    const sortedTags = [...tags].sort((a, b) => a.localeCompare(b, "zh-CN"));
    sortedTags.forEach((source, sourceIndex) => {
      sortedTags.slice(sourceIndex + 1).forEach((target) => {
        const key = `${source}\u0000${target}`;
        if (!linkMap.has(key)) {
          linkMap.set(key, { source, target, strength: 0, ideaIds: [] });
        }
        const link = linkMap.get(key);
        link.strength += starLinkMass(status);
        link.ideaIds.push(idea.id);
      });
    });
  });

  const nodes = [...nodeMap.values()]
    .map((node) => ({ ...node, tier: starTier(node) }))
    .sort((a, b) => b.weight - a.weight || a.label.localeCompare(b.label, "zh-CN"));
  const links = [...linkMap.values()]
    .sort((a, b) => b.strength - a.strength || a.source.localeCompare(b.source, "zh-CN"));
  const dust = ideas
    .filter((idea) => idea.status === "project")
    .map((idea) => ({
      id: idea.id,
      tags: starIdeaTags(idea),
      title: titleFor(idea),
      seed: seededScore(idea.id, "dust"),
    }));

  return {
    nodes,
    links,
    dust,
    ideas,
    statusCounts,
    archivedIdeas: statusCounts.grow,
    strongestLink: links[0] || null,
  };
}

function starIdeaTags(idea) {
  const tags = idea.tags.length ? idea.tags : ["未分类"];
  return [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))];
}

function starIdeaMass(status) {
  if (status === "grow") return 3.2;
  if (status === "project") return 0.32;
  return 1.2;
}

function starLinkMass(status) {
  if (status === "grow") return 1.4;
  if (status === "project") return 0.24;
  return 0.75;
}

function starTier(node) {
  if (node.counts.grow >= 8 || node.weight >= 24) return "core";
  if (node.counts.grow) return "archive";
  if (node.counts.spark) return "spark";
  return "dust";
}

function starMapStatusText(graph) {
  const total = graph.statusCounts.spark + graph.statusCounts.grow + graph.statusCounts.project;
  if (!total) return "留下第一条灵光后开始成图";
  if (!graph.archivedIdeas) return `灵光 ${graph.statusCounts.spark} / 星尘 ${graph.statusCounts.project}`;
  if (!graph.links.length) return `归档 ${graph.statusCounts.grow} / 灵光 ${graph.statusCounts.spark} / 星尘 ${graph.statusCounts.project}`;
  const core = graph.nodes.find((node) => node.tier === "core");
  if (core) return `核心节点：${core.label}`;
  return `${graph.nodes.length} 个星点 / ${graph.links.length} 条引力线`;
}

function initStarMap(graph) {
  const canvas = document.querySelector("#starMapCanvas");
  const inspector = document.querySelector("#starMapInspector");
  const zoomLabel = document.querySelector("#starZoomLabel");
  const zoomControls = document.querySelectorAll("[data-star-zoom]");
  if (!canvas || !inspector) return;
  const context = canvas.getContext("2d");
  if (!context) {
    inspector.innerHTML = '<div class="star-inspector-card"><span>不可用</span><h4>画布无法加载</h4><p>当前浏览器不支持 Canvas，星图暂时不能显示。</p></div>';
    return;
  }

  const runtime = {
    canvas,
    inspector,
    context,
    graph,
    nodes: [],
    links: [],
    dust: [],
    zoomLabel,
    zoom: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    dragMoved: false,
    draggedNode: null,
    dragTargetX: 0,
    dragTargetY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    suppressClick: false,
    hoveredId: null,
    lastPointerX: 0,
    lastPointerY: 0,
    selectedId: graph.strongestLink?.source || graph.nodes.find((node) => node.tier === "archive" || node.tier === "core")?.id || graph.nodes[0]?.id || null,
    frame: 0,
    animationId: null,
    cleanup: null,
  };

  starMapRuntime = runtime;

  const resize = () => {
    layoutStarMap(runtime);
    renderStarMapInspector(runtime);
  };
  const click = (event) => {
    if (runtime.suppressClick) {
      runtime.suppressClick = false;
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const hit = starMapHitNode(runtime, x, y);
    if (!hit) {
      runtime.selectedId = null;
      renderStarMapInspector(runtime);
      return;
    }
    openStarNode(hit);
  };
  const wheel = (event) => {
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const factor = Math.exp(-event.deltaY * 0.0015);
    setStarZoom(runtime, runtime.zoom * factor, point);
  };
  const pointerDown = (event) => {
    if (event.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    const hit = starMapHitNode(runtime, event.clientX - rect.left, event.clientY - rect.top);
    if (!hit) return;
    const world = starScreenToWorld(runtime, event.clientX - rect.left, event.clientY - rect.top);
    runtime.dragging = true;
    runtime.dragMoved = false;
    runtime.draggedNode = hit;
    runtime.dragOffsetX = hit.x - world.x;
    runtime.dragOffsetY = hit.y - world.y;
    runtime.dragTargetX = hit.x;
    runtime.dragTargetY = hit.y;
    runtime.hoveredId = hit.id;
    runtime.selectedId = hit.id;
    runtime.lastPointerX = event.clientX;
    runtime.lastPointerY = event.clientY;
    hit.vx *= 0.18;
    hit.vy *= 0.18;
    renderStarMapInspector(runtime);
    canvas.classList.add("is-hovering");
    canvas.classList.add("is-dragging");
    canvas.setPointerCapture?.(event.pointerId);
  };
  const pointerMove = (event) => {
    if (!runtime.dragging) {
      const rect = canvas.getBoundingClientRect();
      const hit = starMapHitNode(runtime, event.clientX - rect.left, event.clientY - rect.top);
      const nextHoveredId = hit ? hit.id : null;
      if (nextHoveredId !== runtime.hoveredId) {
        runtime.hoveredId = nextHoveredId;
        canvas.classList.toggle("is-hovering", Boolean(hit));
        renderStarMapInspector(runtime);
      }
      return;
    }
    const dx = event.clientX - runtime.lastPointerX;
    const dy = event.clientY - runtime.lastPointerY;
    if (Math.hypot(dx, dy) > 1) runtime.dragMoved = true;
    const rect = canvas.getBoundingClientRect();
    const world = starScreenToWorld(runtime, event.clientX - rect.left, event.clientY - rect.top);
    const bounds = starWorldBounds(runtime);
    runtime.dragTargetX = clamp(world.x + runtime.dragOffsetX, bounds.minX, bounds.maxX);
    runtime.dragTargetY = clamp(world.y + runtime.dragOffsetY, bounds.minY, bounds.maxY);
    runtime.lastPointerX = event.clientX;
    runtime.lastPointerY = event.clientY;
    applyStarForces(runtime, 2);
    updateStarDust(runtime);
  };
  const pointerUp = (event) => {
    if (!runtime.dragging) return;
    runtime.dragging = false;
    runtime.suppressClick = runtime.dragMoved;
    runtime.draggedNode = null;
    applyStarForces(runtime, 12);
    updateStarDust(runtime);
    canvas.classList.remove("is-dragging");
    canvas.releasePointerCapture?.(event.pointerId);
  };
  const pointerLeave = () => {
    if (runtime.dragging) return;
    runtime.hoveredId = null;
    canvas.classList.remove("is-hovering");
    renderStarMapInspector(runtime);
  };
  const doubleClick = (event) => {
    event.preventDefault();
    resetStarZoom(runtime);
  };
  const zoomClick = (event) => {
    const action = event.currentTarget.dataset.starZoom;
    const center = { x: runtime.width / 2, y: runtime.height / 2 };
    if (action === "in") setStarZoom(runtime, runtime.zoom * 1.55, center);
    if (action === "out") setStarZoom(runtime, runtime.zoom / 1.55, center);
    if (action === "reset") resetStarZoom(runtime);
  };

  canvas.addEventListener("click", click);
  canvas.addEventListener("wheel", wheel, { passive: false });
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointercancel", pointerUp);
  canvas.addEventListener("pointerleave", pointerLeave);
  canvas.addEventListener("dblclick", doubleClick);
  zoomControls.forEach((button) => button.addEventListener("click", zoomClick));
  window.addEventListener("resize", resize);
  runtime.cleanup = () => {
    canvas.removeEventListener("click", click);
    canvas.removeEventListener("wheel", wheel);
    canvas.removeEventListener("pointerdown", pointerDown);
    canvas.removeEventListener("pointermove", pointerMove);
    canvas.removeEventListener("pointerup", pointerUp);
    canvas.removeEventListener("pointercancel", pointerUp);
    canvas.removeEventListener("pointerleave", pointerLeave);
    canvas.removeEventListener("dblclick", doubleClick);
    zoomControls.forEach((button) => button.removeEventListener("click", zoomClick));
    window.removeEventListener("resize", resize);
  };

  resize();
  animateStarMap(runtime);
}

function stopStarMap() {
  if (!starMapRuntime) return;
  if (starMapRuntime.animationId) cancelAnimationFrame(starMapRuntime.animationId);
  if (starMapRuntime.cleanup) starMapRuntime.cleanup();
  starMapRuntime = null;
}

function layoutStarMap(runtime) {
  const rect = runtime.canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width));
  const height = Math.max(260, Math.round(rect.height));
  const ratio = Math.min(2, window.devicePixelRatio || 1);

  runtime.width = width;
  runtime.height = height;
  runtime.canvas.width = Math.round(width * ratio);
  runtime.canvas.height = Math.round(height * ratio);
  runtime.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  runtime.nodes = runtime.graph.nodes.map((node, index) => starNodeLayout(node, index, width, height));
  runtime.links = runtime.graph.links
    .map((link) => ({
      ...link,
      sourceNode: runtime.nodes.find((node) => node.id === link.source),
      targetNode: runtime.nodes.find((node) => node.id === link.target),
    }))
    .filter((link) => link.sourceNode && link.targetNode);

  settleStarMap(runtime);
  runtime.dust = runtime.graph.dust.map((dust, index) => starDustLayout(dust, index, width, height, runtime.nodes));
  clampStarPan(runtime);
  updateStarZoomLabel(runtime);
}

function starNodeLayout(node, index, width, height) {
  const angle = seededScore(node.id, "star-angle") * Math.PI * 2 + index * 0.27;
  const spreadBase = node.tier === "core" || node.tier === "archive" ? 0.16 : node.tier === "spark" ? 0.32 : 0.52;
  const spreadRange = node.tier === "core" || node.tier === "archive" ? 0.2 : node.tier === "spark" ? 0.28 : 0.18;
  const spread = spreadBase + seededScore(node.id, "star-spread") * spreadRange;
  const radius = Math.min(width, height) * spread;
  const centerX = width / 2;
  const centerY = height / 2;
  const size = starNodeRadius(node);

  return {
    ...node,
    radius: size,
    color: STAR_COLORS[node.tier] || STAR_COLORS.spark,
    x: centerX + Math.cos(angle) * radius,
    y: centerY + Math.sin(angle) * radius * 0.72,
    drawX: centerX,
    drawY: centerY,
    vx: 0,
    vy: 0,
    seed: seededScore(node.id, "star-drift"),
  };
}

function starNodeRadius(node) {
  if (node.tier === "core") return clamp(16 + Math.sqrt(node.weight) * 3.6, 18, 32);
  if (node.tier === "archive") return clamp(11 + Math.sqrt(node.counts.grow) * 5.2 + node.counts.spark * 0.6, 13, 26);
  if (node.tier === "spark") return clamp(6 + Math.sqrt(node.counts.spark) * 3.4, 8, 16);
  return clamp(3.2 + Math.sqrt(node.counts.project) * 1.2, 3.6, 7);
}

function starDustLayout(dust, index, width, height, nodes) {
  const anchor = nodes.find((node) => dust.tags.includes(node.label));
  const seed = dust.seed;
  const angle = (seed + index * 0.37) * Math.PI * 2;
  const centerX = width / 2;
  const centerY = height / 2;
  const baseX = anchor ? anchor.x : centerX;
  const baseY = anchor ? anchor.y : centerY;
  const spread = anchor ? 42 + seededScore(dust.id, "dust-spread") * 62 : Math.min(width, height) * (0.34 + seed * 0.34);

  return {
    ...dust,
    x: clamp(baseX + Math.cos(angle) * spread, 12, width - 12),
    y: clamp(baseY + Math.sin(angle) * spread * 0.7, 12, height - 12),
    drawX: baseX,
    drawY: baseY,
    radius: 1.3 + seededScore(dust.id, "dust-radius") * 1.6,
  };
}

function updateStarDust(runtime) {
  runtime.dust = runtime.dust.map((dust, index) => starDustLayout(dust, index, runtime.width, runtime.height, runtime.nodes));
}

function starMapHitNode(runtime, x, y) {
  return [...runtime.nodes]
    .sort((a, b) => (b.drawRadius || b.radius) - (a.drawRadius || a.radius))
    .find((node) => {
      const dx = node.drawX - x;
      const dy = node.drawY - y;
      return Math.hypot(dx, dy) <= (node.drawRadius || node.radius) + 12;
    }) || null;
}

function openStarNode(node) {
  state.query = "";
  state.tag = node.id;
  if (el.searchInput) el.searchInput.value = "";
  if (node.counts.grow) {
    state.view = "grow";
  } else if (node.counts.spark) {
    state.view = "spark";
  } else {
    state.view = "project";
  }
  render();
  jumpToBoard();
}

function starWorldToScreen(runtime, x, y) {
  const centerX = runtime.width / 2;
  const centerY = runtime.height / 2;
  return {
    x: centerX + (x - centerX) * runtime.zoom + runtime.panX,
    y: centerY + (y - centerY) * runtime.zoom + runtime.panY,
  };
}

function starScreenToWorld(runtime, x, y) {
  const centerX = runtime.width / 2;
  const centerY = runtime.height / 2;
  return {
    x: centerX + (x - centerX - runtime.panX) / runtime.zoom,
    y: centerY + (y - centerY - runtime.panY) / runtime.zoom,
  };
}

function setStarZoom(runtime, zoom, point) {
  const nextZoom = clamp(zoom, 0.08, 24);
  if (Math.abs(nextZoom - runtime.zoom) < 0.005) return;
  const anchor = starScreenToWorld(runtime, point.x, point.y);
  runtime.zoom = nextZoom;
  runtime.panX = point.x - runtime.width / 2 - (anchor.x - runtime.width / 2) * runtime.zoom;
  runtime.panY = point.y - runtime.height / 2 - (anchor.y - runtime.height / 2) * runtime.zoom;
  clampStarPan(runtime);
  updateStarZoomLabel(runtime);
}

function resetStarZoom(runtime) {
  runtime.zoom = 1;
  runtime.panX = 0;
  runtime.panY = 0;
  updateStarZoomLabel(runtime);
}

function clampStarPan(runtime) {
  const maxX = runtime.width * Math.max(0.35, runtime.zoom) * 1.6;
  const maxY = runtime.height * Math.max(0.35, runtime.zoom) * 1.6;
  runtime.panX = clamp(runtime.panX, -maxX, maxX);
  runtime.panY = clamp(runtime.panY, -maxY, maxY);
}

function updateStarZoomLabel(runtime) {
  if (!runtime.zoomLabel) return;
  runtime.zoomLabel.textContent = `${Math.round(runtime.zoom * 100)}%`;
}

function starWorldBounds(runtime) {
  return {
    minX: -runtime.width * 4,
    maxX: runtime.width * 5,
    minY: -runtime.height * 4,
    maxY: runtime.height * 5,
  };
}

function settleStarMap(runtime) {
  applyStarForces(runtime, 180);
}

function applyStarForces(runtime, iterations = 1) {
  const { width, height, nodes, links } = runtime;
  const centerX = width / 2;
  const centerY = height / 2;
  const bounds = starWorldBounds(runtime);

  for (let tick = 0; tick < iterations; tick += 1) {
    links.forEach((link) => {
      const source = link.sourceNode;
      const target = link.targetNode;
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const distance = Math.max(1, Math.hypot(dx, dy));
      const targetDistance = clamp(190 - link.strength * 22, 70, 190);
      const pull = (distance - targetDistance) * (0.004 + Math.min(link.strength, 8) * 0.002);
      const fx = (dx / distance) * pull;
      const fy = (dy / distance) * pull;
      pushStarNode(runtime, source, fx, fy);
      pushStarNode(runtime, target, -fx, -fy);
    });

    nodes.forEach((node, index) => {
      for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
        const other = nodes[otherIndex];
        const dx = other.x - node.x || 0.01;
        const dy = other.y - node.y || 0.01;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const force = (node.radius + other.radius + 18) / (distance * distance);
        const multiplier = runtime.draggedNode && (runtime.draggedNode === node || runtime.draggedNode === other) ? 30 : 16;
        const fx = (dx / distance) * force * multiplier;
        const fy = (dy / distance) * force * multiplier;
        pushStarNode(runtime, node, -fx, -fy);
        pushStarNode(runtime, other, fx, fy);
      }
    });

    nodes.forEach((node) => {
      if (node === runtime.draggedNode) {
        node.vx += (runtime.dragTargetX - node.x) * 0.105;
        node.vy += (runtime.dragTargetY - node.y) * 0.105;
        node.vx *= 0.74;
        node.vy *= 0.74;
        node.x = clamp(node.x + node.vx, bounds.minX, bounds.maxX);
        node.y = clamp(node.y + node.vy, bounds.minY, bounds.maxY);
        return;
      }
      const linked = links.some((link) => link.source === node.id || link.target === node.id);
      const centerForce = node.tier === "core" || node.tier === "archive" ? 0.008 : linked ? 0.0045 : 0.0018;
      node.vx += (centerX - node.x) * centerForce;
      node.vy += (centerY - node.y) * centerForce;
      node.vx *= 0.82;
      node.vy *= 0.82;
      node.x = clamp(node.x + node.vx, bounds.minX, bounds.maxX);
      node.y = clamp(node.y + node.vy, bounds.minY, bounds.maxY);
    });
  }
}

function pushStarNode(runtime, node, vx, vy) {
  if (node === runtime.draggedNode) return;
  node.vx += vx;
  node.vy += vy;
}

function animateStarMap(runtime) {
  if (starMapRuntime !== runtime) return;
  runtime.frame += 1;
  applyStarForces(runtime, runtime.dragging ? 2 : 1);
  updateStarDust(runtime);
  updateStarFocus(runtime);
  drawStarMap(runtime);
  runtime.animationId = requestAnimationFrame(() => animateStarMap(runtime));
}

function updateStarFocus(runtime) {
  runtime.nodes.forEach((node) => {
    const target = isStarNodeActive(runtime, node.id) ? 1 : 0;
    node.focusMix = easeStarValue(node.focusMix ?? 1, target, 0.09);
  });
  runtime.links.forEach((link) => {
    const target = isStarLinkActive(runtime, link) ? 1 : 0;
    link.focusMix = easeStarValue(link.focusMix ?? 1, target, 0.09);
  });
  runtime.dust.forEach((particle) => {
    const target = isStarDustActive(runtime, particle) ? 1 : 0;
    particle.focusMix = easeStarValue(particle.focusMix ?? 1, target, 0.09);
  });
}

function easeStarValue(current, target, amount) {
  const next = current + (target - current) * amount;
  return Math.abs(next - target) < 0.01 ? target : next;
}

function drawStarMap(runtime) {
  const { context, width, height, nodes, links, dust } = runtime;
  context.clearRect(0, 0, width, height);

  drawStarGrid(context, width, height);
  dust.forEach((particle) => {
    const phase = particle.seed * Math.PI * 2;
    const point = starWorldToScreen(
      runtime,
      particle.x + Math.sin(runtime.frame * 0.009 + phase) * 1.4,
      particle.y + Math.cos(runtime.frame * 0.011 + phase) * 1.1,
    );
    particle.drawX = point.x;
    particle.drawY = point.y;
    particle.drawRadius = particle.radius * clamp(Math.sqrt(runtime.zoom), 0.72, 1.45);
  });
  nodes.forEach((node) => {
    const phase = node.seed * Math.PI * 2;
    const point = starWorldToScreen(
      runtime,
      node.x + Math.sin(runtime.frame * 0.018 + phase) * 2.2,
      node.y + Math.cos(runtime.frame * 0.014 + phase) * 1.6,
    );
    node.drawX = point.x;
    node.drawY = point.y;
    node.drawRadius = node.radius * clamp(Math.sqrt(runtime.zoom), 0.72, 1.55);
  });
  dust.forEach((particle) => drawStarDust(context, runtime, particle));
  links.forEach((link) => drawStarLink(context, runtime, link));
  drawStarDragTether(context, runtime);
  nodes
    .slice()
    .sort((a, b) => a.radius - b.radius)
    .forEach((node) => drawStarNode(context, runtime, node));
}

function drawStarDragTether(context, runtime) {
  const node = runtime.draggedNode;
  if (!runtime.dragging || !node) return;
  const target = starWorldToScreen(runtime, runtime.dragTargetX, runtime.dragTargetY);
  const distance = Math.hypot(target.x - node.drawX, target.y - node.drawY);
  if (distance < 5) return;

  context.save();
  context.globalAlpha = clamp(distance / 120, 0.12, 0.36);
  context.strokeStyle = "rgba(158, 229, 219, 0.78)";
  context.lineWidth = 1.2;
  context.setLineDash([4, 10]);
  context.lineDashOffset = -runtime.frame * 0.22;
  context.beginPath();
  context.moveTo(node.drawX, node.drawY);
  context.quadraticCurveTo(
    (node.drawX + target.x) / 2,
    (node.drawY + target.y) / 2 + Math.sin(runtime.frame * 0.08) * 5,
    target.x,
    target.y,
  );
  context.stroke();
  context.setLineDash([]);
  context.globalAlpha = 0.22;
  context.fillStyle = "rgba(158, 229, 219, 0.62)";
  context.beginPath();
  context.arc(target.x, target.y, 3.5, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawStarGrid(context, width, height) {
  context.save();
  context.globalAlpha = 0.32;
  context.strokeStyle = "rgba(180, 220, 225, 0.12)";
  context.lineWidth = 1;
  for (let x = 24; x < width; x += 54) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 24; y < height; y += 54) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  context.restore();
}

function drawStarDust(context, runtime, particle) {
  const focus = particle.focusMix ?? (isStarDustActive(runtime, particle) ? 1 : 0);
  context.save();
  context.globalAlpha = lerp(0.16, 0.46, focus);
  context.shadowColor = "rgba(255, 160, 145, 0.6)";
  context.shadowBlur = lerp(3, 9, focus);
  context.fillStyle = "rgba(214, 134, 129, 0.72)";
  context.beginPath();
  context.arc(particle.drawX, particle.drawY, particle.drawRadius, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = lerp(0.05, 0.14, focus);
  context.shadowBlur = 0;
  context.beginPath();
  context.arc(particle.drawX, particle.drawY, particle.drawRadius * 4.4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawStarLink(context, runtime, link) {
  const focus = link.focusMix ?? (isStarLinkActive(runtime, link) ? 1 : 0);
  const alpha = lerp(0.07, 0.18 + Math.min(0.42, link.strength * 0.1), focus);
  const lineScale = clamp(Math.sqrt(runtime.zoom), 0.78, 1.35);
  const activeWidth = clamp(1 + link.strength * 0.45, 1, 5);
  context.save();
  context.strokeStyle = `rgba(158, 229, 219, ${alpha})`;
  context.lineWidth = lerp(1, activeWidth, focus) * lineScale;
  context.beginPath();
  context.moveTo(link.sourceNode.drawX, link.sourceNode.drawY);
  context.lineTo(link.targetNode.drawX, link.targetNode.drawY);
  context.stroke();

  if (focus > 0.68 && link.strength >= 5) {
    const phase = ((runtime.frame * 0.012) + seededScore(`${link.source}:${link.target}`, "link")) % 1;
    const start = Math.max(0, phase - 0.12);
    const end = Math.min(1, phase + 0.12);
    context.strokeStyle = `rgba(244, 189, 80, ${0.82 * focus})`;
    context.lineWidth += 1;
    context.beginPath();
    context.moveTo(lerp(link.sourceNode.drawX, link.targetNode.drawX, start), lerp(link.sourceNode.drawY, link.targetNode.drawY, start));
    context.lineTo(lerp(link.sourceNode.drawX, link.targetNode.drawX, end), lerp(link.sourceNode.drawY, link.targetNode.drawY, end));
    context.stroke();
  }

  context.restore();
}

function drawStarNode(context, runtime, node) {
  const focus = node.focusMix ?? (isStarNodeActive(runtime, node.id) ? 1 : 0);
  const glow = lerp(node.tier === "dust" ? 0.1 : 0.26, 0.86, focus);
  const baseAlpha = lerp(node.tier === "dust" ? 0.24 : 0.42, 1, focus);
  const radius = node.drawRadius || node.radius;

  context.save();
  context.globalAlpha = baseAlpha;
  context.shadowColor = node.color;
  context.shadowBlur = node.tier === "core" ? 34 * glow : node.tier === "archive" ? 26 * glow : 16 * glow;
  context.fillStyle = node.color;
  context.beginPath();
  context.arc(node.drawX, node.drawY, radius, 0, Math.PI * 2);
  context.fill();

  if (node.tier === "archive" || node.tier === "core") {
    context.globalAlpha = lerp(0.08, 0.18, focus);
    context.strokeStyle = node.color;
    context.lineWidth = 1;
    context.beginPath();
    context.arc(node.drawX, node.drawY, radius * 2.15, 0, Math.PI * 2);
    context.stroke();
  }

  context.shadowBlur = 0;
  context.globalAlpha = lerp(node.tier === "dust" ? 0.05 : 0.08, 0.18, focus);
  context.beginPath();
  context.arc(node.drawX, node.drawY, radius * (node.tier === "core" ? 3.1 : node.tier === "archive" ? 2.65 : 2.25), 0, Math.PI * 2);
  context.fill();

  if (node.tier !== "dust" && (focus > 0.58 || runtime.zoom >= 0.92) && (node.counts.grow || node.weight >= 2.2)) {
    context.globalAlpha = lerp(0.48, 0.92, focus);
    context.fillStyle = "rgba(241, 247, 242, 0.92)";
    context.font = '700 13px IdeaKai, "仓耳今楷", KaiTi, serif';
    context.textAlign = "center";
    context.textBaseline = "top";
    context.fillText(node.label, node.drawX, node.drawY + radius + 9);
  }
  context.restore();
}

function isStarDustActive(runtime, particle) {
  const focusId = starMapFocusId(runtime);
  return !focusId || particle.tags.includes(focusId);
}

function isStarNodeActive(runtime, id) {
  if (runtime.hoveredId) return runtime.hoveredId === id;
  if (!runtime.selectedId) return true;
  if (runtime.selectedId === id) return true;
  return runtime.links.some((link) => {
    return (link.source === runtime.selectedId && link.target === id) || (link.target === runtime.selectedId && link.source === id);
  });
}

function isStarLinkActive(runtime, link) {
  if (runtime.hoveredId) return link.source === runtime.hoveredId || link.target === runtime.hoveredId;
  if (!runtime.selectedId) return true;
  return link.source === runtime.selectedId || link.target === runtime.selectedId;
}

function starMapFocusId(runtime) {
  return runtime.hoveredId || runtime.selectedId;
}

function renderStarMapInspector(runtime) {
  const { inspector, graph, selectedId } = runtime;
  if (!graph.nodes.length) {
    inspector.innerHTML = `
      <div class="star-inspector-card">
        <span>混沌期</span>
        <h4>还没有星点</h4>
        <p>灵光、归档、废案都会进入星图。灵光是小星，归档会变成更亮的主星，废案会沉成低亮度星尘。</p>
      </div>
    `;
    return;
  }

  const focusId = runtime.hoveredId || selectedId;
  const node = graph.nodes.find((item) => item.id === focusId) || graph.nodes[0];
  if (!runtime.hoveredId && !runtime.selectedId) runtime.selectedId = node.id;
  const links = graph.links
    .filter((link) => link.source === node.id || link.target === node.id)
    .sort((a, b) => b.strength - a.strength);
  const sample = starMapSampleIdea(graph, node.id, links[0]);
  const tierLabel = starTierLabel(node);

  inspector.innerHTML = `
      <div class="star-inspector-card">
        <span>${tierLabel}</span>
      <h4>${escapeHtml(node.label)}</h4>
      <div class="star-counts">
        <span class="spark">灵光 ${node.counts.spark}</span>
        <span class="archive">归档 ${node.counts.grow}</span>
        <span class="dust">星尘 ${node.counts.project}</span>
      </div>
      <p>${starMapNodeCopy(node, links)}</p>
      ${links.length ? `
        <div class="star-neighbor-list" aria-label="关联标签">
          ${links.slice(0, 6).map((link) => {
            const neighbor = link.source === node.id ? link.target : link.source;
            return `<button type="button" data-star-neighbor="${escapeAttr(neighbor)}">${escapeHtml(neighbor)} <b>${formatStarStrength(link.strength)}</b></button>`;
          }).join("")}
        </div>
      ` : ""}
      ${sample ? `
        <blockquote>
          <strong>${escapeHtml(titleFor(sample))}</strong>
          <small>${escapeHtml((STATUS[sample.status] || STATUS.spark).label)}</small>
          <span>${escapeHtml(bodyFor(sample))}</span>
        </blockquote>
      ` : '<p class="muted-line">继续给想法贴标签后，这里会浮出相关旧想法。</p>'}
    </div>
  `;

  inspector.querySelectorAll("[data-star-neighbor]").forEach((button) => {
    button.addEventListener("click", () => {
      runtime.selectedId = button.dataset.starNeighbor;
      renderStarMapInspector(runtime);
    });
  });
}

function starMapNodeCopy(node, links) {
  if (node.tier === "dust") {
    return `这个主题目前只留下了 ${node.counts.project} 个废案。它不会撑大星图，但会作为星尘提醒你：哪些方向已经被筛掉。`;
  }
  if (!links.length) {
    if (node.counts.grow) {
      return `这个主题已经有 ${node.counts.grow} 个归档想法。给同一条想法再贴一个标签，它会长出第一条引力线。`;
    }
    return `这个主题现在主要由 ${node.counts.spark} 个灵光构成。归档后它会变亮，也会更靠近星图中心。`;
  }
  const strongest = links[0];
  const neighbor = strongest.source === node.id ? strongest.target : strongest.source;
  if (strongest.strength >= 5) {
    return `「${node.label}」和「${neighbor}」已经多次共同出现，说明这里开始形成稳定的跨界主题。`;
  }
  return `「${node.label}」正在和「${neighbor}」产生引力。重复出现得越多，这条线会越亮。`;
}

function starTierLabel(node) {
  if (node.tier === "core") return "星系核心";
  if (node.tier === "archive") return "归档星";
  if (node.tier === "spark") return "灵光星";
  return "星尘";
}

function formatStarStrength(strength) {
  return strength >= 1 ? Math.round(strength) : strength.toFixed(1);
}

function starMapSampleIdea(graph, tag, link) {
  const target = link ? (link.source === tag ? link.target : link.source) : "";
  const matches = graph.ideas.filter((idea) => {
    const tags = starIdeaTags(idea);
    return tags.includes(tag) && (!target || tags.includes(target));
  });
  return matches.sort(starSampleSort)[0] || graph.ideas.find((idea) => starIdeaTags(idea).includes(tag)) || null;
}

function starSampleSort(a, b) {
  const priority = { grow: 0, spark: 1, project: 2 };
  const priorityDiff = (priority[a.status] ?? 1) - (priority[b.status] ?? 1);
  if (priorityDiff) return priorityDiff;
  return dateValue(b.archivedAt || b.abandonedAt || b.updatedAt) - dateValue(a.archivedAt || a.abandonedAt || a.updatedAt);
}

function lerp(start, end, progress) {
  return start + (end - start) * progress;
}

function dossierSummary(total, counts, last7) {
  if (!total) return "这里不会催你完成什么。先把第一个念头留下来，后面再整理。";
  if (counts.grow) return `其中 ${counts.grow} 个已经进入归档。想法没有停在草稿里，它们正在变成可执行资产。`;
  if (last7.born) return `近 7 天新增 ${last7.born} 个。现在先积累原料，归档会在它们变清楚时发生。`;
  return `当前保留 ${counts.spark} 个灵光。旧想法会继续在回看和组合里重新出现。`;
}

function creativePatternText(counts, last7, abandonRate) {
  const total = counts.spark + counts.grow + counts.project;
  if (!total) return "你的档案还没开始。这个页面以后会记录你怎么积累、筛选、归档想法。";
  if (counts.grow && counts.grow >= counts.spark) return "你最近更像是在做收束：把想法从灵光推进到归档，开始形成可执行方向。";
  if (last7.born >= 3) return "你最近处在高产期。先不要急着筛选，把粗糙草稿继续留下来。";
  if (abandonRate >= 35) return "你筛选得比较果断。废案不是浪费，它让留下来的想法更清楚。";
  return "你现在处在稳定积累期。灵光先留下，归档负责把真正值得执行的想法沉淀出来。";
}

function latestIdea() {
  return [...state.ideas]
    .filter((idea) => idea.status !== "project")
    .sort((a, b) => dateValue(b.createdAt) - dateValue(a.createdAt))[0] || null;
}

function analyticsTopTags(limit) {
  const counts = new Map();
  state.ideas
    .filter((idea) => idea.status !== "project")
    .forEach((idea) => idea.tags.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1)));

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-CN"))
    .slice(0, limit);
}

function dailyFlowSvg(series, maxDaily) {
  const width = 720;
  const height = 260;
  const left = 44;
  const right = 28;
  const top = 28;
  const bottom = 44;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;
  const x = (index) => left + (index * chartWidth) / Math.max(1, series.length - 1);
  const y = (value) => top + chartHeight - (value / maxDaily) * chartHeight;
  const bornPoints = series.map((item, index) => `${x(index)},${y(item.born)}`).join(" ");
  const abandonedPoints = series.map((item, index) => `${x(index)},${y(item.abandoned)}`).join(" ");
  const shownGridValues = new Set();
  const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const lineY = top + chartHeight - chartHeight * ratio;
    const value = Math.round(maxDaily * ratio);
    const showValue = !shownGridValues.has(value);
    shownGridValues.add(value);
    return `
      <g class="flow-grid-line">
        <line x1="${left}" x2="${width - right}" y1="${lineY}" y2="${lineY}"></line>
        ${showValue ? `<text x="12" y="${lineY + 4}">${value}</text>` : ""}
      </g>
    `;
  }).join("");
  const labels = series.map((item, index) => {
    return `<text class="flow-axis-label" x="${x(index)}" y="${height - 14}">${item.shortLabel}</text>`;
  }).join("");
  const bornDots = series.map((item, index) => flowDot(item, index, x(index), y(item.born), "born")).join("");
  const abandonedDots = series.map((item, index) => flowDot(item, index, x(index), y(item.abandoned), "abandoned")).join("");

  return `
    <svg class="flow-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="近 14 天诞生与废案趋势">
      ${grid}
      <polyline class="flow-line abandoned" points="${abandonedPoints}"></polyline>
      <polyline class="flow-line born" points="${bornPoints}"></polyline>
      ${abandonedDots}
      ${bornDots}
      ${labels}
    </svg>
  `;
}

function flowDot(item, index, cx, cy, type) {
  const value = type === "born" ? item.born : item.abandoned;
  const label = type === "born" ? "生" : "废";
  const hasData = value > 0;

  return `
    <g class="flow-dot ${type} ${hasData ? "has-data" : ""}">
      <circle cx="${cx}" cy="${cy}" r="${hasData ? 7 : 3}"></circle>
      ${hasData ? `<text x="${cx}" y="${cy - 13}">${label}${value}</text>` : ""}
    </g>
  `;
}

function statusCompositionTemplate(counts) {
  const total = counts.spark + counts.grow + counts.project;
  const safeTotal = total || 1;
  const sparkEnd = (counts.spark / safeTotal) * 100;
  const growEnd = sparkEnd + (counts.grow / safeTotal) * 100;

  return `
    <div class="status-composition">
      <div class="status-donut" style="--spark-end: ${sparkEnd}%; --grow-end: ${growEnd}%">
        <span>${total}</span>
        <small>总数</small>
      </div>
      <div class="status-rows">
        ${statusRowTemplate("灵光", counts.spark, safeTotal, "spark")}
        ${statusRowTemplate("归档", counts.grow, safeTotal, "archive")}
        ${statusRowTemplate("废案", counts.project, safeTotal, "trash")}
      </div>
    </div>
  `;
}

function statusRowTemplate(label, count, total, type) {
  const width = Math.max(0, (count / total) * 100);

  return `
    <div class="status-row ${type}">
      <div>
        <span>${label}</span>
        <strong>${count}</strong>
      </div>
      <i style="width: ${width}%"></i>
    </div>
  `;
}

function analyticsStatusCounts() {
  return state.ideas.reduce((counts, idea) => {
    const status = STATUS[idea.status] ? idea.status : "spark";
    counts[status] += 1;
    return counts;
  }, { spark: 0, grow: 0, project: 0 });
}

function lifecycleRows() {
  const rows = [...state.ideas]
    .sort((a, b) => dateValue(b.createdAt) - dateValue(a.createdAt));

  if (!rows.length) {
    return '<p class="empty-state">暂无统计数据</p>';
  }

  return rows.map((idea) => {
    const isAbandoned = Boolean(idea.abandonedAt);
    return `
      <article class="lifecycle-row">
        <div>
          <h4>${escapeHtml(titleFor(idea))}</h4>
          <p>${escapeHtml(bodyFor(idea))}</p>
        </div>
        <dl>
          <div>
            <dt>诞生</dt>
            <dd>${formatDateTime(idea.createdAt)}</dd>
          </div>
          <div>
            <dt>${isAbandoned ? "废案" : "状态"}</dt>
            <dd>${isAbandoned ? formatDateTime(idea.abandonedAt) : (STATUS[idea.status] || STATUS.spark).label}</dd>
          </div>
          <div>
            <dt>存活</dt>
            <dd>${lifeSpanText(idea)}</dd>
          </div>
        </dl>
      </article>
    `;
  }).join("");
}

function dailySeries(days) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - days + 1);

  const series = Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return {
      key: dateKey(date),
      label: formatDate(date),
      shortLabel: formatShortDate(date),
      born: 0,
      abandoned: 0,
    };
  });
  const byKey = new Map(series.map((item) => [item.key, item]));

  state.ideas.forEach((idea) => {
    const birth = byKey.get(dateKey(idea.createdAt));
    if (birth) birth.born += 1;
    if (idea.abandonedAt) {
      const abandoned = byKey.get(dateKey(idea.abandonedAt));
      if (abandoned) abandoned.abandoned += 1;
    }
  });

  return series;
}

function renderLab() {
  const liveIdeas = activeIdeas();
  if (!liveIdeas.length) {
    el.comboCard.innerHTML = '<p class="empty-state">需要两个想法</p>';
    el.dailySeeds.innerHTML = '<p class="empty-state">暂无回看内容</p>';
    return;
  }

  if (liveIdeas.length < 2) {
    el.comboCard.innerHTML = '<p class="empty-state">需要两个想法</p>';
  } else {
    if (state.comboIds.length !== 2 || !state.comboIds.every((id) => liveIdeas.some((idea) => idea.id === id))) {
      pickCombo();
    }
    const pair = state.comboIds.map((id) => liveIdeas.find((idea) => idea.id === id)).filter(Boolean);
    el.comboCard.innerHTML = pair.length === 2 ? comboTemplate(pair[0], pair[1]) : '<p class="empty-state">需要两个想法</p>';
  }

  renderDailySeeds();
}

function renderDailySeeds() {
  const ideas = dailyIdeas();
  el.dailySeeds.innerHTML = ideas.length
    ? ideas.map((idea) => {
        return `
          <button class="daily-item" type="button" data-action="focus-daily" data-id="${idea.id}">
            <strong>${escapeHtml(titleFor(idea))}</strong>
            <span class="daily-date">${relativeTime(idea.updatedAt)}</span>
          </button>
        `;
      }).join("")
    : '<p class="empty-state">暂无回看内容</p>';

  el.dailySeeds.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.view = "spark";
      state.tag = "";
      render();
    });
  });
}

function getVisibleIdeas() {
  if (state.view === "stats" || state.view === "grow" || state.view === "project") return [];
  return state.ideas
    .filter((idea) => idea.status !== "project")
    .filter((idea) => idea.status !== "grow")
    .filter((idea) => idea.status === state.view)
    .filter((idea) => !state.tag || idea.tags.includes(state.tag))
    .filter(matchesSearch)
    .sort((a, b) => {
      if (state.sort === "energy") return b.energy - a.energy || dateValue(b.updatedAt) - dateValue(a.updatedAt);
      if (state.sort === "created") return dateValue(b.createdAt) - dateValue(a.createdAt);
      return dateValue(b.updatedAt) - dateValue(a.updatedAt);
    });
}

function getSearchResults() {
  if (!state.query) return [];
  return state.ideas
    .filter(matchesSearch)
    .sort((a, b) => {
      if (state.sort === "energy") return b.energy - a.energy || dateValue(b.updatedAt) - dateValue(a.updatedAt);
      if (state.sort === "created") return dateValue(b.createdAt) - dateValue(a.createdAt);
      return dateValue(b.updatedAt || b.createdAt) - dateValue(a.updatedAt || a.createdAt);
    });
}

function matchesSearch(idea) {
  if (!state.query) return true;
  const status = (STATUS[idea.status] || STATUS.spark).label;
  const haystack = `${idea.title} ${idea.body} ${idea.tags.join(" ")} ${status}`.toLowerCase();
  return haystack.includes(state.query);
}

function archiveTagCounts(ideas) {
  const counts = new Map();
  ideas.forEach((idea) => {
    const tags = idea.tags.length ? idea.tags : ["未分类"];
    tags.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
  });

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-CN"));
}

function matchesArchiveTag(idea, tag) {
  if (!tag) return true;
  if (tag === "未分类") return idea.tags.length === 0;
  return idea.tags.includes(tag);
}

function archiveGroups(ideas) {
  const groups = new Map();
  ideas.forEach((idea) => {
    const key = state.tag || idea.tags[0] || "未分类";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(idea);
  });

  return [...groups.entries()]
    .map(([tag, groupIdeas]) => ({ tag, ideas: groupIdeas }))
    .sort((a, b) => b.ideas.length - a.ideas.length || a.tag.localeCompare(b.tag, "zh-CN"));
}

function cardTemplate(idea) {
  const status = STATUS[idea.status] || STATUS.spark;
  const color = COLORS[idea.color] || COLORS.coral;
  const deleteTitle = idea.status === "project" ? "永久删除" : "移入废案";
  return `
    <article class="idea-card" data-id="${idea.id}" style="--card-color: ${color}">
      <div class="card-head">
        <div class="card-title">
          <h3>${escapeHtml(titleFor(idea))}</h3>
          <p class="card-meta">${relativeTime(idea.updatedAt)} / ${status.label}</p>
        </div>
        <div class="card-menu" aria-label="操作">
          <button class="card-action ${idea.starred ? "is-starred" : ""}" type="button" data-action="star" title="星标">
            ${icon("star")}
          </button>
          <button class="card-action" type="button" data-action="edit" title="编辑">
            ${icon("edit-3")}
          </button>
          <button class="card-action danger" type="button" data-action="delete" title="${deleteTitle}">
            ${icon("trash-2")}
          </button>
        </div>
      </div>

      <p class="card-body">${escapeHtml(bodyFor(idea))}</p>

      <div class="card-tags">
        ${idea.tags.length ? idea.tags.map((tag) => `<button class="tag-pill" type="button" data-card-tag="${escapeAttr(tag)}">#${escapeHtml(tag)}</button>`).join("") : '<span class="tag-pill">未分类</span>'}
      </div>

      <div class="card-footer">
        <button class="status-chip" type="button" data-action="advance" title="移入归档">
          ${icon("archive")}
          归档
        </button>
        <span class="energy-dots" aria-label="优先级 ${idea.energy}">
          ${energyDots(idea.energy)}
        </span>
      </div>
    </article>
  `;
}

function comboTemplate(first, second) {
  const prompt = comboText(first, second);
  return `
    <div class="combo-pair">
      <span>${escapeHtml(titleFor(first))}</span>
      <span>${escapeHtml(titleFor(second))}</span>
    </div>
    <p>${escapeHtml(prompt)}</p>
  `;
}

function energyDots(value) {
  const level = Number(value || 1);
  return Array.from({ length: 5 }, (_, index) => {
    return `<span class="energy-dot ${index < level ? "is-on" : ""}"></span>`;
  }).join("");
}

function pickCombo() {
  const ideas = activeIdeas();
  if (ideas.length < 2) {
    state.comboIds = [];
    return;
  }

  const first = randomItem(ideas);
  const secondPool = ideas.filter((idea) => idea.id !== first.id);
  const second = randomItem(secondPool);
  state.comboIds = [first.id, second.id];
}

function ensureLabSelections() {
  if (!state.comboIds.length) pickCombo();
}

function activeIdeas() {
  return state.ideas.filter((idea) => idea.status === "spark");
}

function comboText(first, second) {
  const templates = [
    (a, b) => `把「${titleFor(a)}」和「${titleFor(b)}」合成一个更小的可执行版本。`,
    (a, b) => `找出「${titleFor(a)}」和「${titleFor(b)}」共同解决的问题，写成一句话。`,
    (a, b) => `保留「${titleFor(a)}」的核心，再用「${titleFor(b)}」补一个使用场景。`,
    (a, b) => `如果只能做 30 分钟，先做两者重叠的部分。`,
  ];
  return randomItem(templates)(first, second);
}

async function copyCombo() {
  if (state.comboIds.length !== 2) return;
  const pair = state.comboIds.map((id) => state.ideas.find((idea) => idea.id === id)).filter(Boolean);
  if (pair.length !== 2) return;

  const text = comboText(pair[0], pair[1]);
  try {
    await navigator.clipboard.writeText(text);
    const previous = el.copyComboButton.title;
    el.copyComboButton.title = "已复制";
    setTimeout(() => {
      el.copyComboButton.title = previous;
    }, 1100);
  } catch {
    window.prompt("复制这段", text);
  }
}

function dailyIdeas() {
  const salt = new Date().toISOString().slice(0, 10);
  return activeIdeas()
    .sort((a, b) => seededScore(b.id, salt) - seededScore(a.id, salt))
    .slice(0, 3);
}

function initialView() {
  if (location.hash === "#statsView") return "stats";
  if (location.hash === "#archiveView") return "grow";
  if (location.hash === "#trashView") return "project";
  return "spark";
}

function setTodayLabel() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short",
  });
  el.todayLabel.textContent = formatter.format(new Date());
}

function setDailyPrinciple() {
  if (!el.principles) return;
  const index = dailyPrincipleIndex(new Date());
  const lines = DAILY_PRINCIPLES[index] || DAILY_PRINCIPLES[0];
  el.principles.innerHTML = lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("");
}

function dailyPrincipleIndex(date) {
  const key = dateKey(date);
  const [year, month, day] = key.split("-").map(Number);
  const daySerial = Math.floor(Date.UTC(year, month - 1, day) / (24 * 60 * 60 * 1000));
  const length = DAILY_PRINCIPLES.length;
  let step = Math.max(1, Math.floor(length * 0.37));
  while (greatestCommonDivisor(step, length) !== 1) step += 1;
  const offset = Math.floor(seededScore("daily-principle-offset", String(length)) * length);
  return (daySerial * step + offset) % length;
}

function greatestCommonDivisor(first, second) {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b) {
    const rest = a % b;
    a = b;
    b = rest;
  }
  return a || 1;
}

function loadIdeas() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(parsed)) {
      const normalized = normalizeIdeas(parsed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  const seeded = seedIdeas();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveIdeas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ideas));
}

function normalizeIdeas(ideas) {
  return ideas.map((idea) => {
    const migrated = migrateDefaultIdeaCopy(idea);
    const status = normalizedStatus(migrated.status);
    const now = new Date().toISOString();
    const createdAt = migrated.createdAt || now;
    const updatedAt = migrated.updatedAt || createdAt;
    return {
      id: migrated.id || createId(),
      title: migrated.title || "",
      body: migrated.body || "",
      status,
      color: COLORS[migrated.color] ? migrated.color : "coral",
      tags: Array.isArray(migrated.tags) ? migrated.tags : [],
      energy: clamp(Number(migrated.energy || 3), 1, 5),
      starred: Boolean(migrated.starred),
      createdAt,
      updatedAt,
      abandonedAt: migrated.abandonedAt || (status === "project" ? updatedAt : null),
      archivedAt: migrated.archivedAt || (status === "grow" ? updatedAt : null),
    };
  });
}

function normalizedStatus(status) {
  if (status === "rest") return "grow";
  return STATUS[status] ? status : "spark";
}

function migrateDefaultIdeaCopy(idea) {
  const replacements = {
    "旧想法抽卡机": {
      title: "随机回看旧想法",
      body: "每天随机显示几条旧想法，判断它们是否还值得继续。",
      tags: ["产品", "回看"],
      status: "spark",
    },
    "随机回看旧想法": {
      status: "spark",
    },
    "半成品也有漂亮容器": {
      title: "粗糙草稿入口",
      body: "允许没有标题、没有结构，先把想法保存下来。",
      tags: ["灵光", "界面"],
      status: "spark",
    },
    "粗糙草稿入口": {
      tags: ["灵光", "界面"],
      status: "spark",
    },
    "把两个不相关的点硬接一下": {
      title: "组合两个想法",
      body: "随机选择两个想法，生成一个合并提示。",
      tags: ["brainstorm"],
      status: "spark",
    },
    "组合两个想法": {
      status: "spark",
    },
    "项目候选架": {
      title: "可执行想法",
      body: "把值得执行的想法从灵光中分出来。",
      tags: ["执行"],
      status: "spark",
    },
    "项目候选": {
      title: "可执行想法",
      body: "把值得执行的想法从灵光中分出来。",
      tags: ["执行"],
      status: "spark",
    },
    "可执行想法": {
      status: "spark",
    },
    "先放着也算一种状态": {
      title: "归档",
      body: "暂时不处理，但保留记录。",
      tags: ["状态"],
      status: "grow",
    },
    "归档": {
      status: "grow",
    },
  };

  const replacement = replacements[idea.title];
  return replacement ? { ...idea, ...replacement } : idea;
}

function seedIdeas() {
  const now = Date.now();
  const hour = 60 * 60 * 1000;
  const items = [
    {
      title: "随机回看旧想法",
      body: "每天随机显示几条旧想法，判断它们是否还值得继续。",
      status: "spark",
      color: "mint",
      tags: ["产品", "回看"],
      energy: 4,
      offset: 6,
    },
    {
      title: "粗糙草稿入口",
      body: "允许没有标题、没有结构，先把想法保存下来。",
      status: "spark",
      color: "coral",
      tags: ["写作", "界面"],
      energy: 5,
      offset: 18,
    },
    {
      title: "组合两个想法",
      body: "随机选择两个想法，生成一个合并提示。",
      status: "spark",
      color: "gold",
      tags: ["brainstorm"],
      energy: 3,
      offset: 31,
    },
    {
      title: "可执行想法",
      body: "把值得执行的想法从灵光中分出来。",
      status: "spark",
      color: "blue",
      tags: ["执行"],
      energy: 4,
      offset: 54,
    },
    {
      title: "归档",
      body: "暂时不处理，但保留记录。",
      status: "grow",
      color: "violet",
      tags: ["状态"],
      energy: 2,
      offset: 80,
    },
  ];

  return items.map((item) => {
    const date = new Date(now - item.offset * hour).toISOString();
    return {
      id: createId(),
      title: item.title,
      body: item.body,
      status: item.status,
      color: item.color,
      tags: item.tags,
      energy: item.energy,
      starred: false,
      createdAt: date,
      updatedAt: date,
      abandonedAt: null,
    };
  });
}

function parseTags(input) {
  const seen = new Set();
  return input
    .split(/[,，#]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .filter((tag) => {
      const key = tag.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 8);
}

function titleFor(idea) {
  if (idea.title.trim()) return trimBody(idea.title.trim(), 42);
  const firstLine = idea.body.trim().split(/\n/)[0] || "";
  return trimBody(firstLine, 42) || "未命名想法";
}

function bodyFor(idea) {
  return idea.body.trim() || "暂无正文。";
}

function trimBody(text, max) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function relativeTime(value) {
  const diff = Date.now() - dateValue(value);
  const minutes = Math.max(1, Math.floor(diff / 60000));
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} 天前`;
  return new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" }).format(new Date(value));
}

function averageDuration(ideas) {
  if (!ideas.length) return "暂无";
  const total = ideas.reduce((sum, idea) => {
    return sum + Math.max(0, dateValue(idea.abandonedAt) - dateValue(idea.createdAt));
  }, 0);
  return formatDuration(total / ideas.length);
}

function lifeSpanText(idea) {
  const end = idea.abandonedAt ? dateValue(idea.abandonedAt) : Date.now();
  return formatDuration(Math.max(0, end - dateValue(idea.createdAt)));
}

function formatDuration(ms) {
  const minutes = Math.max(1, Math.round(ms / 60000));
  if (minutes < 60) return `${minutes} 分钟`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} 小时`;
  return `${Math.round(hours / 24)} 天`;
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
  }).format(new Date(value));
}

function formatShortDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    day: "numeric",
  }).format(new Date(value));
}

function dateKey(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateValue(value) {
  return new Date(value).getTime() || 0;
}

function seededScore(id, salt) {
  let hash = 0;
  const text = `${id}:${salt}`;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(Math.sin(hash) * 10000) % 1;
}

function randomItem(items) {
  if (!items.length) return null;
  return items[Math.floor(Math.random() * items.length)];
}

function createId() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((target) => {
    target.innerHTML = icon(target.dataset.icon);
  });
}

function icon(name) {
  const paths = ICONS[name] || ICONS.sparkles;
  return `
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      ${paths}
    </svg>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}
