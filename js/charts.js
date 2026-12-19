function renderOverviewTimeChart() {
  const svg = document.getElementById("overviewTimeChartSvg");
  if (!svg) return;

  const totalTodayMins = dayDecisions.reduce((acc, d) => acc + d.mins, 0);
  document.getElementById("ovTotalMinsLabel").textContent = `${totalTodayMins} min`;

  const hours = new Array(24).fill(0);
  dayDecisions.forEach(d => {
    const h = Math.max(0, Math.min(23, d.hour || 12));
    hours[h] += d.mins;
  });

  const buckets = [];
  for (let i = 0; i < 12; i++) buckets.push(hours[i * 2] + hours[i * 2 + 1]);

  const maxVal = Math.max(25, ...buckets);
  const W = 380, H = 160, padL = 34, padR = 12, padT = 14, padB = 28;
  const chartW = W - padL - padR, chartH = H - padT - padB;

  let html = "";
  [0, 5, 10, 15, 20, 25].forEach((t, i) => {
    const y = padT + chartH - (i / 5) * chartH;
    html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e8eeea" stroke-width="1"/>
             <text x="${padL - 6}" y="${y + 3}" text-anchor="end" fill="#8b9a92" font-size="9">${t === 0 ? "0 M" : t}</text>`;
  });

  if (totalTodayMins === 0) {
    html += `<line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="#439a72" stroke-width="3.5" stroke-dasharray="7 7" stroke-linecap="round"/>
             <text x="${padL + chartW / 2}" y="${padT + chartH / 2 + 4}" text-anchor="middle" fill="#b0bdb6" font-size="15" font-weight="700">Sem dados</text>`;
  } else {
    const slotW = chartW / 12;
    const barW = Math.min(16, slotW * 0.56);
    buckets.forEach((val, idx) => {
      const barH = Math.max(3, Math.min(1, val / maxVal) * chartH);
      const x = padL + idx * slotW + (slotW - barW) / 2;
      const y = padT + chartH - barH;
      html += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="3" fill="#439a72"/>`;
    });
  }

  [{ pos: 0, text: "00:00" }, { pos: 0.26, text: "06:00" }, { pos: 0.52, text: "12:00" }, { pos: 0.78, text: "18:00" }, { pos: 1, text: "23:00" }].forEach(xl => {
    html += `<text x="${padL + xl.pos * chartW}" y="${H - 8}" text-anchor="middle" fill="#8b9a92" font-size="9">${xl.text}</text>`;
  });

  svg.innerHTML = html;
}

function renderDailyTreeCard() {
  const svg = document.getElementById("dailyTreeVisualSvg");
  const pill = document.getElementById("ovVitalityPill");
  const listEl = document.getElementById("ovBranchFlowList");
  if (!svg) return;

  const vitality = computeVitality();
  pill.textContent = dayDecisions.length === 0 ? "Vitalidade 0% • Muda" : `Vitalidade ${vitality}%`;
  pill.classList.remove("mid", "low");
  if (vitality > 0 && vitality < 45) pill.classList.add("low");
  else if (vitality >= 45 && vitality < 72) pill.classList.add("mid");

  const cx = 210, groundY = 166, n = dayDecisions.length;
  const trunkH = n === 0 ? 18 : Math.min(105, 34 + n * 14 + Math.round(vitality * 0.25));
  const trunkTopY = groundY - trunkH;
  const trunkColor = (vitality < 38 && n > 0) ? "#7c5a3c" : "#6b4423";

  let html = `
    <ellipse cx="${cx}" cy="${groundY + 6}" rx="135" ry="16" fill="#dff0e5" stroke="#c5e0d0" stroke-width="1"/>
    <ellipse cx="${cx}" cy="${groundY + 6}" rx="76" ry="8" fill="rgba(0,0,0,0.08)"/>
  `;

  if (n === 0) {
    html += `<path d="M ${cx - 12} ${groundY + 2} Q ${cx} ${groundY - 16} ${cx + 12} ${groundY + 2} Z" fill="#8b5a33"/>
             <text x="${cx}" y="${groundY - 26}" text-anchor="middle" fill="#6e7c74" font-size="11" font-weight="700">Plante uma decisão sequencial ou use o Tree View</text>`;
  } else {
    const tw = 12 + Math.min(10, n * 1.4);
    html += `<path d="M ${cx - tw / 2} ${groundY + 2} Q ${cx - tw / 2 + 2} ${groundY - trunkH / 2} ${cx - tw / 3} ${trunkTopY} L ${cx + tw / 3} ${trunkTopY} Q ${cx + tw / 2 - 2} ${groundY - trunkH / 2} ${cx + tw / 2} ${groundY + 2} Z" fill="${trunkColor}"/>`;

    const startY = groundY - trunkH * 0.38;
    const stepY = (trunkH * 0.52) / Math.max(1, n);

    dayDecisions.forEach((dec, idx) => {
      const meta = IMP_META[dec.imp] || IMP_META.media;
      const side = idx % 2 === 0 ? -1 : 1;
      const tier = Math.floor(idx / 2);
      const anchorY = Math.max(trunkTopY + 8, Math.min(groundY - 20, startY - tier * (stepY * 1.65)));
      const len = dec.imp === "baixa" ? 34 : dec.imp === "essencial-alta" ? 76 : 56;
      const endX = cx + side * len;
      const endY = anchorY - (dec.imp === "baixa" ? 4 : 18 + (idx % 2) * 8);
      const sw = dec.imp === "essencial-alta" ? 5.5 : dec.imp === "essencial" ? 4.5 : dec.imp === "media" ? 3.5 : 2.5;
      const isDry = dec.imp === "baixa";

      html += `<path d="M ${cx + side * 3} ${anchorY} Q ${cx + side * (len * 0.45)} ${anchorY - 5} ${endX} ${endY}" stroke="${isDry ? "#8b6f4e" : trunkColor}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;

      if (isDry) {
        html += `<path d="M ${endX} ${endY} L ${endX + side * 10} ${endY - 8} M ${endX} ${endY} L ${endX + side * 7} ${endY + 7}" stroke="#8b6f4e" stroke-width="1.8" stroke-linecap="round"/>`;
      } else {
        const r = dec.imp === "essencial-alta" ? 21 : dec.imp === "essencial" ? 17 : dec.imp === "media" ? 14 : 11;
        const catColor = getCategory(dec.catId)?.color || meta.leaf;
        html += `<circle cx="${endX}" cy="${endY}" r="${r}" fill="${meta.leaf}" opacity="0.92"/>
                 <circle cx="${endX - r * 0.42}" cy="${endY + r * 0.22}" r="${r * 0.7}" fill="${catColor}" opacity="0.8"/>
                 <circle cx="${endX + r * 0.42}" cy="${endY - r * 0.12}" r="${r * 0.62}" fill="${meta.leaf}" opacity="0.88"/>`;
      }

      html += `<circle cx="${endX + side * 9}" cy="${endY - 12}" r="8" fill="#fff" stroke="#cfd6d2" stroke-width="1"/>
               <text x="${endX + side * 9}" y="${endY - 9}" text-anchor="middle" fill="#26332d" font-size="8.5" font-weight="800">${idx + 1}</text>`;
    });

    const topR = 13 + Math.min(14, vitality * 0.12);
    const topCol = vitality < 40 ? "#8b6f4e" : (vitality >= 70 ? "#22c55e" : "#2e8b57");
    html += `<circle cx="${cx}" cy="${trunkTopY - 6}" r="${topR}" fill="${topCol}" opacity="0.92"/>`;
  }

  svg.innerHTML = html;

  listEl.innerHTML = "";
  if (dayDecisions.length === 0) {
    listEl.innerHTML = `<div style="text-align:center;color:var(--text-muted);font-size:0.78rem;padding:6px;">Nenhuma decisão hoje. Abra o Tree View para escolher.</div>`;
    return;
  }

  dayDecisions.forEach((dec, idx) => {
    const cat = getCategory(dec.catId);
    const meta = IMP_META[dec.imp] || IMP_META.media;
    const row = document.createElement("div");
    row.className = `branch-item imp-${dec.imp}`;
    row.innerHTML = `
      <div class="branch-meta">
        <strong>Ramo #${idx + 1} • ${cat ? cat.short : dec.catId} → ${dec.sub}</strong>
        <span>${meta.label} • ${dec.mins} min ${dec.note ? `— "${dec.note}"` : ""}</span>
      </div>
      <button class="branch-del" title="Remover ramo">✕</button>
    `;
    row.querySelector(".branch-del").addEventListener("click", () => {
      dayDecisions = dayDecisions.filter(x => x.id !== dec.id);
      renderAll();
      showToast(`Ramo #${idx + 1} removido`);
    });
    listEl.appendChild(row);
  });
}

function renderOverviewDonut() {
  const svg = document.getElementById("overviewDonutSvg");
  const legend = document.getElementById("ovCategoryLegend");
  const mainLabel = document.getElementById("ovDonutMain");
  const subLabel = document.getElementById("ovDonutSub");
  if (!svg) return;

  svg.innerHTML = "";
  legend.innerHTML = "";

  const map = {};
  dayDecisions.forEach(d => { map[d.catId] = (map[d.catId] || 0) + d.mins; });

  const items = Object.keys(map).map(id => {
    const cat = getCategory(id);
    return { id, name: cat ? cat.short : id, color: cat ? cat.color : "#439a72", mins: map[id] };
  }).sort((a, b) => b.mins - a.mins);

  const total = items.reduce((a, b) => a + b.mins, 0);
  mainLabel.textContent = items.length > 0 ? `${items.length}` : "0";
  subLabel.textContent = items.length === 1 ? "classe" : "classes";

  if (total === 0) {
    svg.innerHTML = `<circle cx="70" cy="70" r="46" fill="none" stroke="#e2e8e4" stroke-width="20"/>`;
    legend.innerHTML = `<div style="font-size:0.76rem;color:var(--text-muted);">Sem decisões hoje.</div>`;
    return;
  }

  const cx = 70, cy = 70, r = 46, circ = 2 * Math.PI * r;
  let acc = 0;

  items.forEach(it => {
    const frac = it.mins / total;
    const dash = frac * circ;
    const rot = acc * 360 - 90;
    acc += frac;

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", cx);
    circle.setAttribute("cy", cy);
    circle.setAttribute("r", r);
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", it.color);
    circle.setAttribute("stroke-width", "20");
    circle.setAttribute("stroke-dasharray", `${dash} ${circ}`);
    circle.setAttribute("transform", `rotate(${rot} ${cx} ${cy})`);
    svg.appendChild(circle);

    const row = document.createElement("div");
    row.className = "legend-row";
    row.innerHTML = `
      <div class="legend-left">
        <span class="legend-dot" style="background:${it.color}"></span>
        <span class="legend-name">${it.name}</span>
      </div>
      <div class="legend-val">${Math.round(frac * 100)}% • ${it.mins}m</div>
    `;
    legend.appendChild(row);
  });
}

function renderFocusBubble() {
  const svg = document.getElementById("bubbleTreeSvg");
  if (!svg) return;

  const vitality = computeVitality();
  const n = dayDecisions.length;
  const lastDec = dayDecisions[dayDecisions.length - 1];
  const cat = lastDec ? getCategory(lastDec.catId) : null;
  document.getElementById("focusCurrentCatName").textContent = cat ? cat.short : "Trabalho";

  let html = `
    <defs>
      <linearGradient id="bubbleGrass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#80d655"/><stop offset="100%" stop-color="#55a832"/>
      </linearGradient>
      <linearGradient id="bubbleDirt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9b6a3a"/><stop offset="100%" stop-color="#5f3c1d"/>
      </linearGradient>
    </defs>
    <ellipse cx="120" cy="155" rx="88" ry="34" fill="url(#bubbleDirt)"/>
    <ellipse cx="120" cy="140" rx="92" ry="34" fill="url(#bubbleGrass)" stroke="#b7f08a" stroke-width="2"/>
  `;

  if (n === 0) {
    html += `
      <ellipse cx="120" cy="142" rx="30" ry="11" fill="rgba(0,0,0,0.12)"/>
      <rect x="115" y="114" width="10" height="28" fill="#7c4b20"/>
      <polygon points="120,46 88,88 152,88" fill="#2d6e36"/>
      <polygon points="120,62 82,108 158,108" fill="#398343"/>
      <polygon points="120,82 76,128 164,128" fill="#45944e"/>
      <circle cx="74" cy="136" r="6" fill="#8c5527"/>
      <circle cx="164" cy="132" r="6.5" fill="#a3652e"/>
    `;
  } else {
    const trunkH = Math.min(74, 26 + n * 9);
    const topY = 142 - trunkH;
    html += `<ellipse cx="120" cy="142" rx="34" ry="12" fill="rgba(0,0,0,0.13)"/>
             <rect x="113" y="${topY}" width="14" height="${trunkH}" rx="3" fill="#6b4423"/>`;

    dayDecisions.forEach((dec, idx) => {
      const meta = IMP_META[dec.imp] || IMP_META.media;
      const isDry = dec.imp === "baixa";
      const side = idx % 2 === 0 ? -1 : 1;
      const anchorY = 136 - (idx % 4) * 14;
      const bx = 120 + side * (34 + (idx % 2) * 14);
      const by = anchorY - 16 - (idx % 2) * 8;
      html += `<line x1="120" y1="${anchorY}" x2="${bx}" y2="${by}" stroke="${isDry ? "#7c5a3c" : "#5c391d"}" stroke-width="${isDry ? 2 : 4}" stroke-linecap="round"/>`;
      if (isDry) {
        html += `<line x1="${bx}" y1="${by}" x2="${bx + side * 10}" y2="${by - 8}" stroke="#7c5a3c" stroke-width="2"/>`;
      } else {
        const r = dec.imp === "essencial-alta" ? 20 : dec.imp === "essencial" ? 17 : 13;
        const catColor = getCategory(dec.catId)?.color || meta.leaf;
        html += `<circle cx="${bx}" cy="${by}" r="${r}" fill="${meta.leaf}" opacity="0.92"/>
                 <circle cx="${bx - 5}" cy="${by + 4}" r="${r * 0.68}" fill="${catColor}" opacity="0.78"/>
                 <circle cx="${bx + 5}" cy="${by - 3}" r="${r * 0.6}" fill="${meta.leaf}" opacity="0.88"/>`;
      }
    });

    const crownColor = vitality < 40 ? "#8b6f4e" : "#2d8a4e";
    html += `<circle cx="120" cy="${topY - 6}" r="${14 + Math.min(10, vitality * 0.08)}" fill="${crownColor}"/>`;
  }
  svg.innerHTML = html;
}

function renderAnnualTerrain() {
  const svg = document.getElementById("annualTerrainSvg");
  if (!svg) return;

  const planted = annualDays.filter(d => d.planted).length;
  document.getElementById("terrainPlantedKpi").textContent = `${planted} / 365`;

  const cols = 19, tileW = 20, tileH = 10, originX = 230, originY = 42;
  let html = `
    <defs>
      <linearGradient id="annGrass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#69b843"/><stop offset="100%" stop-color="#4b8f2d"/>
      </linearGradient>
    </defs>
  `;

  const topC = { x: originX, y: originY - 10 };
  const rightC = { x: originX + (cols * tileW) / 2, y: originY + (cols * tileH) / 2 - 10 };
  const bottomC = { x: originX + ((cols - 20) * tileW) / 2, y: originY + ((cols + 20) * tileH) / 2 - 10 };
  const leftC = { x: originX - (20 * tileW) / 2, y: originY + (20 * tileH) / 2 - 10 };
  const depth = 16;

  html += `
    <polygon points="${leftC.x},${leftC.y} ${bottomC.x},${bottomC.y} ${bottomC.x},${bottomC.y + depth} ${leftC.x},${leftC.y + depth}" fill="#7c4d26"/>
    <polygon points="${bottomC.x},${bottomC.y} ${rightC.x},${rightC.y} ${rightC.x},${rightC.y + depth} ${bottomC.x},${bottomC.y + depth}" fill="#5f3a1b"/>
    <polygon points="${topC.x},${topC.y} ${rightC.x},${rightC.y} ${bottomC.x},${bottomC.y} ${leftC.x},${leftC.y}" fill="url(#annGrass)" stroke="#3b7520" stroke-width="1.5"/>
  `;

  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const idx = d - 1;
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const isoX = originX + (c - r) * (tileW / 2);
    const isoY = originY + (c + r) * (tileH / 2) - 10;
    const obj = annualDays[d - 1];
    const dimmed = selectedMonthFilter !== "all" && String(obj.month) !== selectedMonthFilter;

    let fill = (r + c) % 2 === 0 ? "#5ca637" : "#529830";
    if (obj.planted) fill = (r + c) % 2 === 0 ? "#3f8f46" : "#35823d";
    if (obj.isToday) fill = "#facc15";

    html += `<g opacity="${dimmed ? 0.2 : 0.95}">
      <polygon points="${isoX},${isoY - tileH / 2} ${isoX + tileW / 2},${isoY} ${isoX},${isoY + tileH / 2} ${isoX - tileW / 2},${isoY}"
               fill="${fill}" stroke="${obj.isToday ? "#ffffff" : "#2d5e1c"}" stroke-width="${obj.isToday ? 1.5 : 0.5}"/>`;

    if (obj.planted) {
      if (obj.treeType === "pine") html += `<polygon points="${isoX},${isoY - 10} ${isoX + 4},${isoY - 1} ${isoX - 4},${isoY - 1}" fill="#166534"/>`;
      else if (obj.treeType === "sunflower") html += `<line x1="${isoX}" y1="${isoY + 1}" x2="${isoX}" y2="${isoY - 5}" stroke="#166534" stroke-width="1"/><circle cx="${isoX}" cy="${isoY - 6}" r="3" fill="#facc15"/>`;
      else if (obj.treeType === "blossom") html += `<circle cx="${isoX}" cy="${isoY - 5}" r="4" fill="#f472b6"/>`;
      else html += `<circle cx="${isoX}" cy="${isoY - 5}" r="4" fill="#38bdf8"/>`;
    }
    html += `</g>`;
  }
  svg.innerHTML = html;
}

function renderEvaluations() {
  const pieSvg = document.getElementById("evalPieSvg");
  const legendEl = document.getElementById("evalLegendList");
  const barSvg = document.getElementById("evalBarSvg");
  if (!pieSvg) return;

  const map = {};
  dayDecisions.forEach(d => { map[d.catId] = (map[d.catId] || 0) + d.mins; });

  const items = Object.keys(map).map(id => {
    const c = getCategory(id);
    return { name: c ? c.short : id, color: c ? c.color : "#439a72", mins: map[id] };
  }).sort((a, b) => b.mins - a.mins);

  const total = items.reduce((a, b) => a + b.mins, 0);
  pieSvg.innerHTML = "";
  legendEl.innerHTML = "";

  if (total === 0) {
    pieSvg.innerHTML = `<circle cx="80" cy="80" r="52" fill="none" stroke="#e2e8e4" stroke-width="22"/>`;
    legendEl.innerHTML = `<div style="font-size:0.8rem;color:var(--text-muted);">Nenhum dado hoje.</div>`;
  } else {
    const cx = 80, cy = 80, r = 52, circ = 2 * Math.PI * r;
    let acc = 0;
    items.forEach(it => {
      const frac = it.mins / total;
      const dash = frac * circ;
      const rot = acc * 360 - 90;
      acc += frac;
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", cx);
      circle.setAttribute("cy", cy);
      circle.setAttribute("r", r);
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", it.color);
      circle.setAttribute("stroke-width", "24");
      circle.setAttribute("stroke-dasharray", `${dash} ${circ}`);
      circle.setAttribute("transform", `rotate(${rot} ${cx} ${cy})`);
      pieSvg.appendChild(circle);

      const row = document.createElement("div");
      row.className = "legend-row";
      row.innerHTML = `
        <div class="legend-left">
          <span class="legend-dot" style="background:${it.color}"></span>
          <span class="legend-name">${it.name}</span>
        </div>
        <div class="legend-val">${Math.round(frac * 100)}% • ${formatMins(it.mins)}</div>
      `;
      legendEl.appendChild(row);
    });
  }

  const labels = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const values = [140, 210, 185, 240, 195, 110, 95];
  const maxV = 260, W = 350, H = 160, padL = 30, padB = 24, padT = 10;
  const cW = W - padL - 10, cH = H - padT - padB;
  let bHtml = "";
  values.forEach((v, i) => {
    const slot = cW / values.length;
    const bw = slot * 0.5;
    const bh = (v / maxV) * cH;
    const x = padL + i * slot + (slot - bw) / 2;
    const y = padT + cH - bh;
    bHtml += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="4" fill="#439a72"/>
              <text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle" fill="#7b8b83" font-size="9">${labels[i]}</text>`;
  });
  barSvg.innerHTML = bHtml;
}
