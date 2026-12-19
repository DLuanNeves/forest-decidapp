function renderWizard() {
  const catalog = getCatalog();
  let cat = catalog.find(c => c.id === wizard.catId);
  if (!cat) { cat = catalog[0]; wizard.catId = cat.id; }

  const activeSubs = cat.subs.filter(s => !disabledMap[`${cat.id}:${s}`]);
  if (!activeSubs.includes(wizard.sub)) wizard.sub = activeSubs[0] || "";

  document.querySelectorAll("#wizardProgressSegments .wizard-seg").forEach((seg, i) => {
    const s = i + 1;
    seg.classList.remove("active", "done");
    if (s === wizard.step) seg.classList.add("active");
    else if (s < wizard.step) seg.classList.add("done");
  });

  const headline = document.getElementById("wizardHeadline");
  const subtitle = document.getElementById("wizardSubtitle");
  const hero = document.getElementById("wizardHeroGraphic");
  const optionsArea = document.getElementById("wizardOptionsArea");
  const bottomAction = document.getElementById("wizardBottomAction");

  const bowlSvg = `
    <svg class="wooden-bowl-svg" viewBox="0 0 160 80">
      <ellipse cx="80" cy="24" rx="68" ry="16" fill="#8b4a00"/>
      <path d="M12 24 Q18 74 80 76 Q142 74 148 24 Z" fill="#a65b00"/>
      <ellipse cx="80" cy="24" rx="58" ry="12" fill="#703b00"/>
    </svg>
  `;

  if (wizard.step === 1) {
    headline.textContent = "Boas-vindas ao Forest! Tudo certo para manter o foco? Plante uma muda!";
    subtitle.textContent = "Passo 1 de 4 • Escolha a Classe (14 ou 10 enxutas)";
    hero.innerHTML = `
      <div class="muda-aura">
        <svg width="78" height="78" viewBox="0 0 80 80">
          <path d="M40 62 Q40 38 22 28 Q38 24 42 44 Q46 24 62 28 Q44 38 40 62 Z" fill="#4ade80"/>
          <circle cx="25" cy="20" r="4" fill="#fef08a"/>
          <circle cx="60" cy="48" r="3.5" fill="#fef08a"/>
        </svg>
      </div>
      <div class="hero-arrow">↓</div>
      ${bowlSvg}
    `;
    optionsArea.innerHTML = `<div class="wizard-cat-grid" id="wizardCatGrid"></div>`;
    const grid = document.getElementById("wizardCatGrid");
    catalog.forEach(c => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wizard-cat-btn ${c.id === wizard.catId ? "selected" : ""}`;
      btn.innerHTML = `<span class="wizard-cat-dot" style="background:${c.color}"></span><span>${c.name}</span>`;
      btn.addEventListener("click", () => {
        wizard.catId = c.id;
        const subs = c.subs.filter(s => !disabledMap[`${c.id}:${s}`]);
        wizard.sub = subs[0] || "";
        renderWizard();
      });
      grid.appendChild(btn);
    });
    bottomAction.textContent = `Continuar: ${cat.name} → Passo 2 ↓`;
  }
  else if (wizard.step === 2) {
    headline.textContent = "Escolha a possibilidade / sub-ramificação";
    subtitle.textContent = `Classe: ${cat.name} • Ramificação (${activeSubs.length} opções)`;
    hero.innerHTML = `<div class="muda-aura"><span style="font-size:3rem;">🌿</span></div>`;
    optionsArea.innerHTML = `<div class="wizard-chips-wrap" id="wizardChipsWrap"></div>`;
    const wrap = document.getElementById("wizardChipsWrap");
    activeSubs.forEach(sub => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wizard-chip ${wizard.sub === sub ? "selected" : ""}`;
      btn.textContent = sub;
      btn.addEventListener("click", () => { wizard.sub = sub; renderWizard(); });
      wrap.appendChild(btn);
    });
    bottomAction.textContent = `Continuar: ${wizard.sub} → Passo 3 ↓`;
  }
  else if (wizard.step === 3) {
    headline.textContent = "Qual a qualidade / importância dessa escolha?";
    subtitle.textContent = `Ramo: ${cat.short} → ${wizard.sub}`;
    hero.innerHTML = `<div class="muda-aura"><span style="font-size:3rem;">🌳</span></div>`;
    const imps = [
      ["baixa", "🥀 Baixa", "Dispersão / seca"],
      ["variavel", "🍃 Variável", "Rotineira"],
      ["media", "🌿 Importante", "Necessária"],
      ["essencial", "🌳 Essencial", "Alto valor"],
      ["essencial-alta", "🌟 Essencial Alta", "Prioridade máx."]
    ];
    optionsArea.innerHTML = `<div class="wizard-imp-grid" id="wizardImpGrid"></div>`;
    const grid = document.getElementById("wizardImpGrid");
    imps.forEach(([key, label, small]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wizard-imp-btn ${wizard.imp === key ? "selected" : ""}`;
      btn.innerHTML = `${label}<small>${small}</small>`;
      btn.addEventListener("click", () => { wizard.imp = key; renderWizard(); });
      grid.appendChild(btn);
    });
    bottomAction.textContent = `Continuar: ${IMP_META[wizard.imp].short} → Passo 4 ↓`;
  }
  else {
    headline.textContent = "Deslize para baixo para plantar sua decisão!";
    subtitle.textContent = `Resumo: ${cat.name} → ${wizard.sub} (${IMP_META[wizard.imp].short})`;
    hero.innerHTML = `
      <div class="muda-aura"><span style="font-size:2.8rem;">${IMP_META[wizard.imp].label.split(" ")[0]}</span></div>
      <div class="hero-arrow">↓</div>
      ${bowlSvg}
    `;
    optionsArea.innerHTML = `
      <div class="wizard-time-fields">
        <div>
          <label for="wizardMinsInput">Duração (minutos)</label>
          <input type="number" id="wizardMinsInput" min="5" step="5" value="${wizard.mins}" />
        </div>
        <div>
          <label for="wizardNoteInput">Título / Observação da sessão</label>
          <input type="text" id="wizardNoteInput" placeholder="Ex.: estudo focado pela manhã" value="${wizard.note}" />
        </div>
      </div>
    `;
    document.getElementById("wizardMinsInput").addEventListener("input", e => {
      wizard.mins = Math.max(5, Number(e.target.value) || 30);
    });
    document.getElementById("wizardNoteInput").addEventListener("input", e => {
      wizard.note = e.target.value;
    });
    bottomAction.textContent = "🌱 Toque aqui para plantar na Árvore do Dia";
  }
}

function advanceWizardOrPlant() {
  if (wizard.step < 4) {
    wizard.step++;
    renderWizard();
  } else {
    const mins = Math.max(5, Number(wizard.mins) || 30);
    dayDecisions.push({
      id: String(Date.now()),
      hour: new Date().getHours(),
      catId: wizard.catId,
      sub: wizard.sub,
      imp: wizard.imp,
      mins,
      note: wizard.note.trim()
    });
    showToast(`🌱 Ramo plantado: ${wizard.sub}`);
    wizard.step = 1;
    wizard.note = "";
    wizard.mins = 30;
    renderAll();
    switchScreen("screen-focus");
  }
}

function updateTimerDisplay() {
  const m = Math.floor(focusSecondsRemaining / 60);
  const s = focusSecondsRemaining % 60;
  document.getElementById("focusTimerText").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function initWizardAndTimer() {
  document.getElementById("wizardBackBtn").addEventListener("click", () => {
    if (wizard.step > 1) { wizard.step--; renderWizard(); }
    else switchScreen("screen-focus");
  });

  document.getElementById("wizardBottomAction").addEventListener("click", advanceWizardOrPlant);

  document.getElementById("btnStartFocus").addEventListener("click", () => {
    if (!focusRunning) {
      focusRunning = true;
      document.getElementById("btnStartFocus").textContent = "Pausar foco";
      focusTimerInterval = setInterval(() => {
        if (focusSecondsRemaining > 0) {
          focusSecondsRemaining--;
          updateTimerDisplay();
        } else {
          clearInterval(focusTimerInterval);
          focusRunning = false;
          document.getElementById("btnStartFocus").textContent = "Iniciar foco";
          showToast("🌳 Sessão de foco concluída!");
        }
      }, 1000);
      showToast("Foco iniciado na bolha!");
    } else {
      focusRunning = false;
      clearInterval(focusTimerInterval);
      document.getElementById("btnStartFocus").textContent = "Iniciar foco";
      showToast("Foco pausado");
    }
  });

  updateTimerDisplay();
}
