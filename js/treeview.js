function renderDecidTree() {
  const svg = document.getElementById("decidTreeSvg");
  if (!svg) return;

  const rootNodes = treeNodes.filter(n => n.parentId === "root");

  let bestNode = rootNodes[0] || null;
  rootNodes.forEach(n => {
    if ((n.score || 0) > (bestNode?.score || 0)) bestNode = n;
  });
  if (bestNode) tvActiveChanceNodeId = bestNode.id;

  let cursorY = 92;
  const layout = [];

  rootNodes.forEach((node, idx) => {
    let y, h, w;
    if (idx === 0) { y = 92; h = 50; w = 84; }
    else if (idx === 1) { y = 150; h = 54; w = 130; }
    else if (idx === 2) { y = 222; h = 30; w = 98; }
    else if (idx === 3) { y = 268; h = 30; w = 86; }
    else {
      y = cursorY;
      h = node.showBadge && node.score > 0 ? 48 : 30;
      w = Math.max(84, Math.min(138, 22 + node.name.length * 6.6));
    }

    const childCount = (node.children || []).length;
    const extraChildH = childCount > 0 ? childCount * 26 + 8 : 0;

    layout.push({ node, idx, x: 212, y, w, h, extraChildH });
    cursorY = y + h + extraChildH + (idx === 1 ? 18 : 12);
  });

  const svgHeight = Math.max(540, cursorY + 90);
  svg.setAttribute("viewBox", `0 0 450 ${svgHeight}`);

  const rootCenterX = 186;
  const rootCenterY = 176;
  let html = "";

  layout.forEach(item => {
    const { node, x, y, h } = item;
    const targetX = x;
    const targetY = y + h / 2;
    const isBest = bestNode && node.id === bestNode.id;

    if (isBest) {
      html += `<line x1="${rootCenterX}" y1="${rootCenterY}" x2="${targetX}" y2="${targetY}" stroke="#16a34a" stroke-width="3.6" stroke-linecap="round"/>`;
    } else {
      html += `<line x1="${rootCenterX}" y1="${rootCenterY}" x2="${targetX}" y2="${targetY}" stroke="#4b5563" stroke-width="1.1"/>`;
    }

    if (node.showBadge && node.score > 0) {
      const labelY = isBest ? targetY - 12 : targetY - 10;
      html += `<text x="${rootCenterX + 8}" y="${labelY}" fill="#2dd4bf" font-size="13" font-weight="700">${node.score}</text>`;
    }
  });

  html += `
    <g class="tv-root-date" style="cursor:pointer;">
      <rect x="4" y="148" width="152" height="26" rx="2" fill="#4f4f4f"/>
      <text x="16" y="165" fill="#2dd4bf" font-size="11" font-weight="800" data-date-nav="-1">‹</text>
      <text x="80" y="165" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${tvDate}</text>
      <text x="140" y="165" fill="#2dd4bf" font-size="11" font-weight="800" data-date-nav="1">›</text>
    </g>
  `;

  const bestName = bestNode ? bestNode.name : "—";
  html += `
    <g>
      <rect x="0" y="196" width="160" height="40" rx="2" fill="#4f4f4f"/>
      <text x="80" y="210" text-anchor="middle" fill="#f3f4f6" font-size="10" font-weight="700">Best alternative:</text>
      <text x="80" y="225" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">"${bestName}"</text>
    </g>
  `;

  html += `
    <g class="tv-root-plus" style="cursor:pointer;" data-add-parent="root">
      <rect x="162" y="164" width="24" height="24" rx="2" fill="#c2660e"/>
      <text x="174" y="181" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">+</text>
    </g>
  `;

  layout.forEach(item => {
    const { node, x, y, w, h } = item;
    const isBest = bestNode && node.id === bestNode.id;

    html += `
      <g class="tv-node-card" data-node-id="${node.id}" style="cursor:pointer;">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#424242" stroke="${isBest ? "#52525b" : "#3f3f46"}" stroke-width="1.2"/>
        <text x="${x + 6}" y="${y + 18}" fill="#ffffff" font-size="${node.name.length > 15 ? 10 : 11.2}" font-weight="700">
          ${node.name.length > 21 ? node.name.slice(0, 20) + "…" : node.name}
        </text>
    `;

    if (node.showBadge && node.score > 0) {
      const badgeW = String(node.score).length >= 3 ? 36 : 28;
      const badgeY = y + h - 24;
      html += `<rect x="${x + 6}" y="${badgeY}" width="${badgeW}" height="19" rx="4" fill="#26a69a"/>
               <text x="${x + 6 + badgeW / 2}" y="${badgeY + 14}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">${node.score}</text>`;
    }
    html += `</g>`;

    const rightEdgeX = x + w;
    const midY = y + h / 2;
    const plusX = 362;
    const plusSize = 20;

    if (node.id === tvActiveChanceNodeId) {
      html += `
        <path d="M ${rightEdgeX} ${midY} L 356 ${midY} L 356 ${midY - 16} L 366 ${midY - 16}" stroke="#475569" stroke-width="1.1" fill="none"/>
        <path d="M 356 ${midY} L 356 ${midY + 20} L ${plusX} ${midY + 20}" stroke="#475569" stroke-width="1.1" fill="none"/>
        <g class="tv-chance-pill" data-chance-node="${node.id}" style="cursor:pointer;">
          <rect x="366" y="${midY - 28}" width="56" height="24" rx="5" fill="#52525b"/>
          <text x="394" y="${midY - 12}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Chance</text>
        </g>
        <g class="tv-chance-plus" data-add-parent="${node.id}" style="cursor:pointer;">
          <circle cx="432" cy="${midY - 16}" r="10" fill="#f97316"/>
          <text x="432" y="${midY - 12}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">+</text>
        </g>
        <g class="tv-plus-btn" data-add-parent="${node.id}" style="cursor:pointer;">
          <rect x="${plusX}" y="${midY + 10}" width="${plusSize}" height="${plusSize}" rx="2" fill="#0b132b" stroke="#1e3a8a" stroke-width="1.2"/>
          <text x="${plusX + 10}" y="${midY + 25}" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">+</text>
        </g>
      `;
    } else {
      html += `
        <line x1="${rightEdgeX}" y1="${midY}" x2="${plusX}" y2="${midY}" stroke="#475569" stroke-width="1.1"/>
        <g class="tv-plus-btn" data-add-parent="${node.id}" style="cursor:pointer;">
          <rect x="${plusX}" y="${midY - 10}" width="${plusSize}" height="${plusSize}" rx="2" fill="#0b132b" stroke="#1e3a8a" stroke-width="1.2"/>
          <text x="${plusX + 10}" y="${midY + 5}" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">+</text>
        </g>
      `;
    }

    if (node.children && node.children.length > 0) {
      node.children.forEach((child, cIdx) => {
        const cy = y + h + 14 + cIdx * 25;
        const childW = Math.max(86, child.name.length * 6.5 + 20);
        html += `<path d="M ${x + 14} ${y + h} L ${x + 14} ${cy + 10} L ${x + 28} ${cy + 10}" stroke="#2dd4bf" stroke-width="1.2" fill="none"/>
                 <rect x="${x + 28}" y="${cy}" width="${childW}" height="21" rx="4" fill="#273532" stroke="#2dd4bf" stroke-width="1"/>
                 <text x="${x + 34}" y="${cy + 14}" fill="#e2f7f2" font-size="10" font-weight="700">${child.name}</text>`;
        if (child.score > 0) {
          html += `<rect x="${x + 28 + childW + 4}" y="${cy + 2}" width="28" height="17" rx="4" fill="#26a69a"/>
                   <text x="${x + 28 + childW + 18}" y="${cy + 14.5}" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">${child.score}</text>`;
        }
      });
    }
  });

  svg.innerHTML = html;

  svg.querySelectorAll("[data-date-nav]").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      shiftTreeDate(Number(el.dataset.dateNav));
    });
  });

  svg.querySelectorAll("[data-add-parent]").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      openTreeAddModal(el.dataset.addParent);
    });
  });

  svg.querySelectorAll("[data-chance-node]").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      plantAlternativeInForest(el.dataset.chanceNode);
    });
  });

  svg.querySelectorAll(".tv-node-card").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      const nodeId = el.dataset.nodeId;
      const node = treeNodes.find(n => n.id === nodeId);
      if (!node) return;
      if (tvEditMode) {
        const newName = prompt("Editar nome da possibilidade:", node.name);
        if (newName !== null && newName.trim()) node.name = newName.trim();
        const newScoreRaw = prompt("Editar pontuação (0–100):", node.score);
        if (newScoreRaw !== null) {
          node.score = Math.max(0, Math.min(100, Number(newScoreRaw) || 0));
          node.showBadge = node.score > 0;
        }
        renderDecidTree();
        showToast("Nó atualizado no Tree View");
      } else {
        if (node.score > 0) plantAlternativeInForest(node.id);
        else openTreeAddModal(node.id);
      }
    });
  });
}

function shiftTreeDate(delta) {
  const parts = tvDate.split("/");
  const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
  d.setDate(d.getDate() + delta);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  tvDate = `${dd}/${mm}/${d.getFullYear()}`;
  renderDecidTree();
  showToast(`Data do nó raiz: ${tvDate}`);
}

function plantAlternativeInForest(nodeId) {
  const node = treeNodes.find(n => n.id === nodeId);
  if (!node) return;

  const imp = scoreToImp(node.score || 50);
  const catId = node.catId || guessCategoryForName(node.name);
  const mins = Math.max(20, Math.round((node.score || 50) * 0.7));

  dayDecisions.push({
    id: String(Date.now()),
    hour: new Date().getHours(),
    catId,
    sub: node.name,
    imp,
    mins,
    note: `Tree View ${tvDate} (nota ${node.score || 50})`
  });

  renderAll();
  showToast(`🌱 "${node.name}" (${node.score || 50}) plantada como ${IMP_META[imp].short}!`);
}

const treeAddModal = document.getElementById("treeAddModal");
const tvPoolContainer = document.getElementById("tvPoolContainer");
const treeModalTitle = document.getElementById("treeModalTitle");

function openTreeAddModal(parentId = "root") {
  tvAddTargetParent = parentId;
  const parentNode = treeNodes.find(n => n.id === parentId);
  treeModalTitle.textContent = parentNode
    ? `Adicionar possibilidade em "${parentNode.name}"`
    : `Adicionar possibilidade em "${tvDate}"`;
  populateTreePool();
  treeAddModal.classList.add("open");
}

function closeTreeAddModal() {
  treeAddModal.classList.remove("open");
}

function addPossibilityToTree(name, score = 50, catId = null, showBadge = true) {
  const clean = name.trim();
  if (!clean) return;

  const newNode = {
    id: "tv_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
    parentId: tvAddTargetParent,
    name: clean,
    score: Math.max(0, Math.min(100, Number(score) || 0)),
    showBadge,
    hasChance: false,
    catId: catId || guessCategoryForName(clean),
    children: []
  };

  if (tvAddTargetParent === "root") {
    treeNodes.push(newNode);
  } else {
    const parent = treeNodes.find(n => n.id === tvAddTargetParent);
    if (parent) {
      parent.children = parent.children || [];
      parent.children.push({ id: newNode.id, name: newNode.name, score: newNode.score });
    }
    treeNodes.push(newNode);
  }

  closeTreeAddModal();
  renderDecidTree();
  showToast(`Ramo "${clean}" (${newNode.score}) adicionado ao Tree View`);
}

function populateTreePool() {
  tvPoolContainer.innerHTML = "";
  const catalog = getCatalog();

  const createdNames = new Set();
  const createdList = [];

  treeNodes.forEach(n => {
    if (!createdNames.has(n.name.toLowerCase())) {
      createdNames.add(n.name.toLowerCase());
      createdList.push({ name: n.name, score: n.score || 50, catId: n.catId });
    }
  });

  dayDecisions.forEach(d => {
    if (!createdNames.has(d.sub.toLowerCase())) {
      createdNames.add(d.sub.toLowerCase());
      const sc = d.imp === "essencial-alta" ? 100 : d.imp === "essencial" ? 85 : d.imp === "media" ? 60 : d.imp === "variavel" ? 40 : 20;
      createdList.push({ name: d.sub, score: sc, catId: d.catId });
    }
  });

  if (createdList.length > 0) {
    const catLabel = document.createElement("div");
    catLabel.className = "tv-pool-cat";
    catLabel.textContent = "Já criadas / ativas hoje";
    tvPoolContainer.appendChild(catLabel);

    const chips = document.createElement("div");
    chips.className = "tv-pool-chips";
    createdList.forEach(item => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tv-pool-chip";
      chip.textContent = `${item.name} (${item.score})`;
      chip.addEventListener("click", () => addPossibilityToTree(item.name, item.score, item.catId, true));
      chips.appendChild(chip);
    });
    tvPoolContainer.appendChild(chips);
  }

  catalog.forEach(cat => {
    const activeSubs = cat.subs.filter(s => !disabledMap[`${cat.id}:${s}`]);
    if (activeSubs.length === 0) return;

    const catLabel = document.createElement("div");
    catLabel.className = "tv-pool-cat";
    catLabel.textContent = `${cat.name}`;
    tvPoolContainer.appendChild(catLabel);

    const chips = document.createElement("div");
    chips.className = "tv-pool-chips";
    activeSubs.forEach(sub => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tv-pool-chip";
      chip.textContent = sub;
      chip.addEventListener("click", () => {
        const scoreInput = document.getElementById("tvCustomScoreInput");
        const sc = Math.max(0, Math.min(100, Number(scoreInput.value) || 50));
        addPossibilityToTree(sub, sc, cat.id, true);
      });
      chips.appendChild(chip);
    });
    tvPoolContainer.appendChild(chips);
  });
}

function initTreeView() {
  document.getElementById("tvBackBtn").addEventListener("click", () => switchScreen("screen-overview"));
  document.getElementById("tvBarBack").addEventListener("click", () => switchScreen("screen-overview"));
  document.getElementById("tvBarAddAll").addEventListener("click", () => openTreeAddModal("root"));

  document.getElementById("tvBarPlantBest").addEventListener("click", () => {
    const rootNodes = treeNodes.filter(n => n.parentId === "root");
    let best = rootNodes[0];
    rootNodes.forEach(n => { if ((n.score || 0) > (best?.score || 0)) best = n; });
    if (best) plantAlternativeInForest(best.id);
    else showToast("Nenhuma possibilidade no Tree View");
  });

  document.getElementById("tvEditBtn").addEventListener("click", e => {
    tvEditMode = !tvEditMode;
    e.currentTarget.classList.toggle("active", tvEditMode);
    showToast(tvEditMode ? "Modo edição ativo: toque em um nó para alterar nome/nota" : "Modo edição desativado");
    renderDecidTree();
  });

  document.getElementById("treeModalClose").addEventListener("click", closeTreeAddModal);
  treeAddModal.addEventListener("click", e => {
    if (e.target === treeAddModal) closeTreeAddModal();
  });

  document.getElementById("tvCustomAddBtn").addEventListener("click", () => {
    const nameInput = document.getElementById("tvCustomNameInput");
    const scoreInput = document.getElementById("tvCustomScoreInput");
    const name = nameInput.value.trim();
    if (!name) {
      showToast("Digite o nome da possibilidade");
      return;
    }
    const score = Math.max(0, Math.min(100, Number(scoreInput.value) || 50));
    addPossibilityToTree(name, score, guessCategoryForName(name), true);
    nameInput.value = "";
  });
}
