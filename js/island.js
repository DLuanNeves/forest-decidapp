function drawPineTree(x, y, s, variant = "pine", isToday = false) {
  let out = `<ellipse cx="${x}" cy="${y + 3 * s}" rx="${11 * s}" ry="${5 * s}" fill="rgba(0,0,0,0.22)"/>`;
  if (isToday) out += `<circle cx="${x}" cy="${y - 18 * s}" r="${21 * s}" fill="rgba(250,204,21,0.22)"/>`;

  if (variant === "blossom") {
    out += `<rect x="${x - 2.2 * s}" y="${y - 14 * s}" width="${4.4 * s}" height="${16 * s}" fill="#6b4423"/>
            <circle cx="${x}" cy="${y - 20 * s}" r="${11 * s}" fill="#f472b6"/>
            <circle cx="${x - 5 * s}" cy="${y - 17 * s}" r="${7 * s}" fill="#fb7185"/>`;
  } else if (variant === "sunflower") {
    out += `<rect x="${x - 1.6 * s}" y="${y - 15 * s}" width="${3.2 * s}" height="${17 * s}" fill="#4d7c0f"/>
            <circle cx="${x}" cy="${y - 19 * s}" r="${7 * s}" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>`;
  } else if (variant === "round") {
    out += `<rect x="${x - 2.2 * s}" y="${y - 13 * s}" width="${4.4 * s}" height="${15 * s}" fill="#6b4423"/>
            <circle cx="${x}" cy="${y - 20 * s}" r="${11 * s}" fill="#16a34a"/>
            <circle cx="${x - 5 * s}" cy="${y - 17 * s}" r="${7 * s}" fill="#4ade80"/>`;
  } else {
    out += `<rect x="${x - 2.3 * s}" y="${y - 11 * s}" width="${4.6 * s}" height="${14 * s}" fill="#6b4423"/>
            <polygon points="${x},${y - 40 * s} ${x - 11 * s},${y - 20 * s} ${x + 11 * s},${y - 20 * s}" fill="#2d8a4e"/>
            <polygon points="${x},${y - 31 * s} ${x - 13 * s},${y - 11 * s} ${x + 13 * s},${y - 11 * s}" fill="#3cb371"/>
            <polygon points="${x},${y - 21 * s} ${x - 15 * s},${y - 2 * s} ${x + 15 * s},${y - 2 * s}" fill="#52b788"/>`;
  }
  if (isToday) out += `<circle cx="${x}" cy="${y - 39 * s}" r="${3.5 * s}" fill="#fef08a"/>`;
  return out;
}

function drawDesmatada(x, y, s) {
  return `
    <ellipse cx="${x}" cy="${y}" rx="${10 * s}" ry="${5 * s}" fill="rgba(90,55,20,0.32)"/>
    <path d="M ${x - 2 * s} ${y} L ${x - 5 * s} ${y - 8 * s} M ${x + 2 * s} ${y} L ${x + 6 * s} ${y - 6 * s}"
          stroke="#7c5a3c" stroke-width="${2 * s}" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y - 1}" r="${2.2 * s}" fill="#8b5a33"/>
  `;
}

function drawIsoBlock({ cx, cy, cols, rows, tileW, tileH, depth, tiles, labelTop = "", labelSub = "" }) {
  const originX = cx;
  const originY = cy - ((cols + rows) * tileH) / 3.2;

  function iso(gx, gy) {
    return { x: originX + (gx - gy) * (tileW / 2), y: originY + (gx + gy) * (tileH / 2) };
  }

  const topP = iso(0, 0), rightP = iso(cols, 0), bottomP = iso(cols, rows), leftP = iso(0, rows);

  let html = `
    <polygon points="${leftP.x},${leftP.y} ${bottomP.x},${bottomP.y} ${bottomP.x},${bottomP.y + depth} ${leftP.x},${leftP.y + depth}" fill="#7c4d26" stroke="#5a3518" stroke-width="1"/>
    <polygon points="${bottomP.x},${bottomP.y} ${rightP.x},${rightP.y} ${rightP.x},${rightP.y + depth} ${bottomP.x},${bottomP.y + depth}" fill="#5f3a1b" stroke="#472810" stroke-width="1"/>
    <polygon points="${topP.x},${topP.y} ${rightP.x},${rightP.y} ${bottomP.x},${bottomP.y} ${leftP.x},${leftP.y}" fill="#69bf3c" stroke="#3e8521" stroke-width="1.6"/>
  `;

  for (let gx = 0; gx < cols; gx++) {
    for (let gy = 0; gy < rows; gy++) {
      const a = iso(gx, gy), b = iso(gx + 1, gy), c = iso(gx + 1, gy + 1), d = iso(gx, gy + 1);
      const alt = (gx + gy) % 2 === 0 ? "#75ca44" : "#64b336";
      html += `<polygon points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}" fill="${alt}" stroke="#4a8f26" stroke-width="0.8"/>`;
    }
  }

  const sorted = [...tiles].sort((t1, t2) => (t1.gx + t1.gy) - (t2.gx + t2.gy));
  const scaleFactor = Math.min(1.15, tileW / 34);

  sorted.forEach(t => {
    const pos = iso(t.gx + 0.5, t.gy + 0.5);
    if (t.planted) html += drawPineTree(pos.x, pos.y - 2, scaleFactor * (t.scale || 1), t.treeType || "pine", t.isToday);
    else html += drawDesmatada(pos.x, pos.y, scaleFactor);
  });

  if (labelTop) html += `<text x="${cx}" y="${cy + (rows * tileH) / 2 + depth + 18}" text-anchor="middle" fill="#e7fff6" font-size="11" font-weight="800">${labelTop}</text>`;
  if (labelSub) html += `<text x="${cx}" y="${cy + (rows * tileH) / 2 + depth + 31}" text-anchor="middle" fill="#b8d9c9" font-size="9">${labelSub}</text>`;
  return html;
}

function renderOverviewIsland() {
  const svg = document.getElementById("overviewIslandSvg");
  if (!svg) return;

  const todayPlanted = dayDecisions.length > 0;
  const todayTreeType = todayPlanted ? (dayDecisions[0].imp === "essencial-alta" ? "round" : "pine") : "pine";

  let html = "";
  let healthy = 0;
  let desmatadas = 0;

  if (currentPeriod === "day") {
    const tiles = [];
    for (let gy = 0; gy < 2; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const isTodaySlot = (gx === 1 && gy === 0);
        if (isTodaySlot) {
          tiles.push({ gx, gy, planted: todayPlanted, treeType: todayTreeType, isToday: true, scale: 1.25 });
          if (todayPlanted) healthy++;
        } else {
          tiles.push({ gx, gy, planted: false });
          desmatadas++;
        }
      }
    }
    html += `<text x="230" y="26" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba Dia • 1 Árvore Hoje + 7 Espaços Desmatados</text>`;
    html += drawIsoBlock({ cx: 230, cy: 185, cols: 4, rows: 2, tileW: 44, tileH: 22, depth: 18, tiles, labelSub: "Próximos 7 dias aguardando plantio" });
  }
  else if (currentPeriod === "3days") {
    const tiles = [
      { gx: 0, gy: 0, planted: true, treeType: "pine", scale: 1.15 },
      { gx: 1, gy: 0, planted: todayPlanted, treeType: todayTreeType, isToday: true, scale: 1.25 },
      { gx: 2, gy: 0, planted: false }
    ];
    healthy = 1 + (todayPlanted ? 1 : 0);
    desmatadas = 1;
    html += `<text x="230" y="32" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba 3 Dias • 3 Árvores / Espaços</text>`;
    html += drawIsoBlock({ cx: 230, cy: 190, cols: 3, rows: 1, tileW: 62, tileH: 31, depth: 20, tiles, labelSub: "Ontem • Hoje • Amanhã (desmatado)" });
  }
  else if (currentPeriod === "week") {
    html += `<text x="230" y="22" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba Semana • 4 Semanas</text>`;
    const weeks = [
      { cx: 125, cy: 115, label: "Semana 1", pattern: [1, 1, 1, 1] },
      { cx: 335, cy: 115, label: "Semana 2", pattern: [1, 1, 1, 0] },
      { cx: 125, cy: 280, label: "Semana 3", pattern: [1, 1, 0, 0] },
      { cx: 335, cy: 280, label: "Semana 4 (Atual)", pattern: [todayPlanted ? 1 : 0, 0, 0, 0], isCurrent: true }
    ];
    weeks.forEach((w, idx) => {
      const tiles = [];
      let k = 0;
      for (let gy = 0; gy < 2; gy++) {
        for (let gx = 0; gx < 2; gx++) {
          const planted = !!w.pattern[k++];
          tiles.push({ gx, gy, planted, treeType: idx % 2 === 0 ? "pine" : "round", isToday: w.isCurrent && gx === 0 && gy === 0 });
          if (planted) healthy++; else desmatadas++;
        }
      }
      html += drawIsoBlock({ cx: w.cx, cy: w.cy, cols: 2, rows: 2, tileW: 28, tileH: 14, depth: 12, tiles, labelTop: w.label });
    });
  }
  else if (currentPeriod === "month") {
    html += `<text x="230" y="22" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba Mês • 3 Meses</text>`;
    const months = [
      { cx: 115, cy: 115, label: "Mês Anterior", pattern: [1, 1, 1, 1] },
      { cx: 230, cy: 275, label: "Mês Atual (Dez)", pattern: [1, 1, todayPlanted ? 1 : 0, 0], isCurrent: true },
      { cx: 345, cy: 115, label: "Próximo Mês", pattern: [0, 0, 0, 0] }
    ];
    months.forEach((m, idx) => {
      const tiles = [];
      let k = 0;
      for (let gy = 0; gy < 2; gy++) {
        for (let gx = 0; gx < 2; gx++) {
          const planted = !!m.pattern[k++];
          tiles.push({ gx, gy, planted, treeType: idx === 0 ? "pine" : idx === 1 ? "round" : "pine", isToday: m.isCurrent && gx === 1 && gy === 0 });
          if (planted) healthy++; else desmatadas++;
        }
      }
      html += drawIsoBlock({ cx: m.cx, cy: m.cy, cols: 2, rows: 2, tileW: 30, tileH: 15, depth: 13, tiles, labelTop: m.label });
    });
  }
  else if (currentPeriod === "quarter") {
    html += `<text x="230" y="24" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba Trimestre • 1 Trimestre (3 Meses)</text>`;
    const tiles = [];
    for (let gy = 0; gy < 3; gy++) {
      for (let gx = 0; gx < 3; gx++) {
        const isFuture = (gy < 2) ? (gx === 2 && gy === 0) : (gx > 0);
        const isToday = (gy === 2 && gx === 0);
        const planted = !isFuture && (isToday ? todayPlanted : true);
        tiles.push({ gx, gy, planted, treeType: "pine", isToday, scale: isToday ? 1.15 : 0.95 });
        if (planted) healthy++; else desmatadas++;
      }
    }
    html += drawIsoBlock({ cx: 230, cy: 185, cols: 3, rows: 3, tileW: 38, tileH: 19, depth: 16, tiles, labelSub: "Out • Nov • Dez (futuro desmatado)" });
  }
  else {
    html += `<text x="230" y="22" text-anchor="middle" fill="#e7fff6" font-size="12" font-weight="800">Aba Ano • 4 Trimestres (365 dias)</text>`;
    const quarters = [
      { cx: 125, cy: 115, label: "T1", pattern: [1, 1, 1, 1], types: ["pine", "round", "pine", "blossom"] },
      { cx: 335, cy: 115, label: "T2", pattern: [1, 1, 1, 1], types: ["round", "pine", "blossom", "pine"] },
      { cx: 125, cy: 280, label: "T3", pattern: [1, 1, 1, 0], types: ["pine", "round", "sunflower", "pine"] },
      { cx: 335, cy: 280, label: "T4 (Atual)", pattern: [1, todayPlanted ? 1 : 0, 0, 0], types: ["pine", "round", "pine", "blossom"], isCurrent: true }
    ];
    quarters.forEach(q => {
      const tiles = [];
      let k = 0;
      for (let gy = 0; gy < 2; gy++) {
        for (let gx = 0; gx < 2; gx++) {
          const planted = !!q.pattern[k];
          const treeType = q.types[k % q.types.length];
          k++;
          tiles.push({ gx, gy, planted, treeType, isToday: q.isCurrent && gx === 1 && gy === 0 });
          if (planted) healthy++; else desmatadas++;
        }
      }
      html += drawIsoBlock({ cx: q.cx, cy: q.cy, cols: 2, rows: 2, tileW: 30, tileH: 15, depth: 13, tiles, labelTop: q.label });
    });
  }

  document.getElementById("ovHealthyCount").textContent = healthy;
  document.getElementById("ovWitheredCount").textContent = desmatadas;
  svg.innerHTML = html;
}
