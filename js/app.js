const drawerMenu = document.getElementById("drawerMenu");
const drawerOverlay = document.getElementById("drawerOverlay");

function openDrawer() {
  drawerMenu.classList.add("open");
  drawerOverlay.classList.add("open");
}

function closeDrawer() {
  drawerMenu.classList.remove("open");
  drawerOverlay.classList.remove("open");
}

document.getElementById("ovMenuBtn").addEventListener("click", openDrawer);
document.getElementById("focusMenuBtn").addEventListener("click", openDrawer);
document.getElementById("drawerOverlay").addEventListener("click", closeDrawer);

function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  const target = document.getElementById(screenId);
  if (target) target.classList.remove("hidden");
  closeDrawer();

  if (screenId === "screen-overview") renderOverview();
  if (screenId === "screen-focus") renderFocusBubble();
  if (screenId === "screen-wizard") renderWizard();
  if (screenId === "screen-terrain") renderAnnualTerrain();
  if (screenId === "screen-evals") renderEvaluations();
  if (screenId === "screen-treeview") renderDecidTree();
}

document.querySelectorAll(".drawer-item").forEach(btn => {
  btn.addEventListener("click", () => {
    const act = btn.dataset.action;
    if (act === "go-treeview") switchScreen("screen-treeview");
    else if (act === "go-overview") switchScreen("screen-overview");
    else if (act === "go-wizard") switchScreen("screen-wizard");
    else if (act === "go-focus") switchScreen("screen-focus");
    else if (act === "go-terrain") switchScreen("screen-terrain");
    else if (act === "go-evals") switchScreen("screen-evals");
    else if (act === "toggle-mode") {
      compactMode = !compactMode;
      showToast(compactMode ? "Modo 10 classes enxutas ativado" : "Modo 14 classes completo ativado");
      renderAll();
    } else if (act === "reset-day") {
      dayDecisions = [];
      showToast("Árvore do dia resetada para muda");
      renderAll();
    } else if (act === "open-filters") {
      showToast("Configurações: alterne 14/10 classes ou use o Tree View");
    }
  });
});

document.getElementById("drawerPlusBtn").addEventListener("click", () => {
  closeDrawer();
  showToast("Seja Plus — recurso simulado");
});

document.getElementById("ovPeriodTabs").addEventListener("click", e => {
  const btn = e.target.closest(".ov-period-tab");
  if (!btn) return;
  document.querySelectorAll(".ov-period-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentPeriod = btn.dataset.period;
  renderOverview();
});

document.getElementById("ovPrevDay").addEventListener("click", () => showToast("Dia anterior — simulado"));
document.getElementById("ovNextDay").addEventListener("click", () => showToast("Próximo dia — simulado"));
document.getElementById("promoBannerBtn").addEventListener("click", () => switchScreen("screen-evals"));

document.getElementById("btnOpenTreeViewFromOverview").addEventListener("click", () => switchScreen("screen-treeview"));
document.getElementById("btnOpenTreeViewFromFocus").addEventListener("click", () => switchScreen("screen-treeview"));

document.getElementById("btnOpenWizardFromFocus").addEventListener("click", () => {
  wizard.step = 1;
  switchScreen("screen-wizard");
});

document.getElementById("btnBackOverviewFromFocus").addEventListener("click", () => switchScreen("screen-overview"));
document.getElementById("focusCatBtn").addEventListener("click", () => switchScreen("screen-wizard"));
document.getElementById("focusAvatarBtn").addEventListener("click", () => switchScreen("screen-overview"));
document.getElementById("terrainBackBtn").addEventListener("click", () => switchScreen("screen-overview"));
document.getElementById("evalsBackBtn").addEventListener("click", () => switchScreen("screen-overview"));

document.getElementById("monthFilterBar").addEventListener("click", e => {
  const btn = e.target.closest(".month-filter-btn");
  if (!btn) return;
  document.querySelectorAll(".month-filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selectedMonthFilter = btn.dataset.month;
  renderAnnualTerrain();
});

document.getElementById("ovShareBtn").addEventListener("click", () => {
  const vit = computeVitality();
  showToast(`Floresta hoje: ${dayDecisions.length} ramos, vitalidade ${vit}%`);
});

function renderOverview() {
  renderOverviewIsland();
  renderOverviewTimeChart();
  renderDailyTreeCard();
  renderOverviewDonut();
}

function renderAll() {
  renderOverview();
  renderFocusBubble();
  renderWizard();
  renderDecidTree();
  renderAnnualTerrain();
  renderEvaluations();
}

initWizardAndTimer();
initTreeView();
renderAll();
