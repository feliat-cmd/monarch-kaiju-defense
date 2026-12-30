/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v4.0) — Destructible Towers & Rebuild,
   Hero Evolution Curve (Lv1->Lv10, 4 Visual Tiers), Dual Selectable Hero Skills
   ========================================================================== */
(function (global) {
  'use strict';

  const MKD = (global.MKD = global.MKD || {});

  function haptic(ms) {
    try {
      if (global.AndroidBridge && typeof global.AndroidBridge.vibrate === 'function') {
        global.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  function loadProgress() {
    try {
      let raw = null;
      if (global.AndroidBridge && typeof global.AndroidBridge.loadData === 'function') {
        raw = global.AndroidBridge.loadData('mkd_save');
      } else {
        raw = localStorage.getItem('mkd_save');
      }
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestWave: parsed.bestWave || {},
          cleared: parsed.cleared || {},
          kills: parsed.kills || {},
        };
      }
    } catch (_) {}
    return { bestWave: {}, cleared: {}, kills: {} };
  }

  function saveProgress(data) {
    try {
      const s = JSON.stringify(data);
      if (global.AndroidBridge && typeof global.AndroidBridge.saveData === 'function') {
        global.AndroidBridge.saveData('mkd_save', s);
      } else {
        localStorage.setItem('mkd_save', s);
      }
    } catch (_) {}
  }

  function getTowerStats(t) {
    const def = MKD.TOWERS[t.type];
    if (t.level === 2 && t.branch && def.branches && def.branches[t.branch]) {
      return def.branches[t.branch];
    }
    return def.levels[Math.min(t.level, def.levels.length - 1)];
  }

  function getRebuildCost(t) {
    return Math.max(25, Math.round(t.totalSpent * 0.45));
  }

  function getRepairCost(t) {
    if (t.destroyed || t.hp >= t.maxHp) return 0;
    const missingRatio = (t.maxHp - t.hp) / t.maxHp;
    return Math.max(10, Math.round(t.totalSpent * 0.35 * missingRatio));
  }

  // ==================== GAME STATE ====================
  const state = {
    screen: 'menu',
    selectedHeroId: 'godzilla',
    selectedSkillKey: 'a', // 'a' | 'b'
    mapIndex: 0,
    mapDef: null,
    grid: null,
    mapCanvas: null,

    energy: 195,
    lives: 20,
    maxLives: 20,
    score: 0,
    wave: 0,
    endless: false,
    waveActive: false,
    spawnQueue: [],
    spawnTimer: 0,

    argoCharge: 100,
    argoMode: false,
    argoPlane: null,

    hero: null,
    heroMoveMode: false,
    mothraOverclockTimer: 0,

    speed: 1,
    paused: false,
    dossierOpen: false,
    dossierTab: 'heroes',
    wasPausedBeforeDossier: false,

    tick: 0,
    shake: 0,
    empFlash: 0,

    towers: [],
    enemies: [],
    projectiles: [],
    beams: [],
    particles: [],
    floats: [],

    selectedBuild: 'maser',
    selectedTower: null,
    hoverTile: null,

    bannerText: '',
    bannerSub: '',
    bannerTimer: 0,

    progress: loadProgress(),
  };

  let canvas, ctx;
  let lastTime = 0;

  const $ = (id) => document.getElementById(id);

  function showBanner(title, sub, dur) {
    state.bannerText = title;
    state.bannerSub = sub || '';
    state.bannerTimer = dur || 2.6;
  }

  // ==================== HERO CREATION & EVOLUTION ====================
  function createHero(heroId, skillKey, mapDef) {
    const def = MKD.HEROES[heroId] || MKD.HEROES.godzilla;
    const skill = def.skills[skillKey] || def.skills.a;
    const sp = mapDef.heroSpawn || mapDef.waypoints[Math.floor(mapDef.waypoints.length / 2)];
    const x = sp[0] * MKD.TILE + MKD.TILE / 2;
    const y = sp[1] * MKD.TILE + MKD.TILE / 2;
    return {
      id: def.id,
      def,
      skillKey: skillKey || 'a',
      skill,
      level: 1,
      tier: 0, // 0=Lv1-2, 1=Lv3-5, 2=Lv6-9, 3=Lv10 ULTIMATE
      xp: 0,
      xpNext: MKD.HERO_XP[1],
      x, y,
      rallyX: x, rallyY: y,
      hp: def.hp,
      maxHp: def.hp,
      dmg: def.dmg,
      alive: true,
      respawnTimer: 0,
      atkCd: 0,
      abilityCd: 0,
      furyTimer: 0, // Kong B.E.A.S.T Fury buff!
      fireAnim: 0,
      hitFlash: 0,
      outOfCombatTimer: 0,
      facing: 'left',
      moving: false,
    };
  }

  function refreshHeroHudIcon() {
    const hIcon = $('hero-hud-icon');
    const h = state.hero;
    if (!hIcon || !h) return;
    const sp = MKD.SPRITES[h.def.spriteKey][h.tier].right[0];
    hIcon.width = sp.width; hIcon.height = sp.height;
    const hctx = hIcon.getContext('2d');
    hctx.imageSmoothingEnabled = false;
    hctx.clearRect(0, 0, hIcon.width, hIcon.height);
    hctx.drawImage(sp, 0, 0);
  }

  function awardHeroXp(amount) {
    const h = state.hero;
    if (!h || h.level >= MKD.HERO_MAX_LVL) return;
    h.xp += amount;
    let leveled = false;
    let evolvedTier = -1;

    while (h.level < MKD.HERO_MAX_LVL && h.xp >= h.xpNext) {
      h.xp -= h.xpNext;
      h.level++;
      leveled = true;
      h.xpNext = h.level < MKD.HERO_MAX_LVL ? MKD.HERO_XP[h.level] : 0;

      // Scale stats up with level!
      const multHp = Math.pow(1.13, h.level - 1);
      const multDmg = Math.pow(1.14, h.level - 1);
      const oldMax = h.maxHp;
      h.maxHp = Math.round(h.def.hp * multHp);
      h.dmg = Math.round(h.def.dmg * multDmg);
      if (h.alive) {
        h.hp = Math.min(h.maxHp, h.hp + (h.maxHp - oldMax) + Math.round(h.maxHp * 0.22));
      }

      const newTier = MKD.getHeroTier(h.level);
      if (newTier > h.tier) {
        h.tier = newTier;
        evolvedTier = newTier;
      }
    }

    if (leveled) {
      MKD.Audio.play('levelup');
      haptic(evolvedTier >= 0 ? 90 : 35);
      refreshHeroHudIcon();
      if (h.alive) {
        spawnBurst(h.x, h.y, evolvedTier === 3 ? '#f97316' : '#fde047', evolvedTier >= 0 ? 30 : 14);
        state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: evolvedTier >= 0 ? 58 : 34, color: evolvedTier === 3 ? '#f97316' : h.def.color, life: 0.45, maxLife: 0.45 });
        addFloat(h.x, h.y - 18, evolvedTier === 3 ? '★ ULTIMATE NV.10!' : `NÍVEL ${h.level}!`, '#fde047');
      }
      if (evolvedTier >= 0) {
        const tierLabel = h.def.tierNames[evolvedTier];
        showBanner(
          evolvedTier === 3 ? `★ FORMA ULTIMATE: ${tierLabel}` : `EVOLUÇÃO NV.${h.level}: ${tierLabel}`,
          `${h.def.name} mudou de visual e ficou muito mais poderoso!`,
          3.0
        );
        state.shake = Math.max(state.shake, evolvedTier === 3 ? 12 : 6);
      }
      updateHUD();
    }
  }

  // ==================== 3-TAB MONARCH DOSSIER ====================
  function openDossier(defaultTab) {
    if (defaultTab) state.dossierTab = defaultTab;
    state.dossierOpen = true;
    if (state.screen === 'play') {
      state.wasPausedBeforeDossier = state.paused;
      state.paused = true;
    }
    $('dossier-overlay').classList.remove('hidden');
    renderDossier();
    MKD.Audio.play('place');
  }

  function closeDossier() {
    state.dossierOpen = false;
    $('dossier-overlay').classList.add('hidden');
    if (state.screen === 'play') state.paused = state.wasPausedBeforeDossier;
  }

  function renderDossier() {
    $('tab-heroes').classList.toggle('active', state.dossierTab === 'heroes');
    $('tab-towers').classList.toggle('active', state.dossierTab === 'towers');
    $('tab-enemies').classList.toggle('active', state.dossierTab === 'enemies');

    const list = $('dossier-grid');
    list.innerHTML = '';

    const totalKills = Object.values(state.progress.kills || {}).reduce((a, b) => a + b, 0);
    const seenTypes = Object.keys(state.progress.kills || {}).filter((k) => state.progress.kills[k] > 0).length;
    $('dossier-summary').textContent = `ARQUIVO MONARCH v4.0 • 4 TITÃS (16 FORMAS) • 6 TORRES (12 RAMOS) • 11 KAIJUS • ABATES: ${totalKills} (${seenTypes}/${MKD.ENEMY_ORDER.length})`;

    if (state.dossierTab === 'heroes') {
      for (const id of MKD.HERO_ORDER) {
        const h = MKD.HEROES[id];
        const card = document.createElement('div');
        card.className = 'dossier-card hero-card';

        const body = document.createElement('div');
        body.className = 'dossier-body';

        // 4-Stage Visual Evolution Strip (Lv1 -> Lv3 -> Lv6 -> Lv10 ULTIMATE!)
        const evoStrip = document.createElement('div');
        evoStrip.className = 'evo-strip';
        const labels = ['Nv.1', 'Nv.3', 'Nv.6', 'Nv.10★'];
        for (let t = 0; t < 4; t++) {
          const item = document.createElement('div');
          item.className = 'evo-cell' + (t === 3 ? ' evo-ult' : '');
          const sp = MKD.SPRITES[h.spriteKey][t].right[0];
          const cv = document.createElement('canvas');
          cv.width = sp.width; cv.height = sp.height; cv.className = 'evo-sprite';
          const sctx = cv.getContext('2d'); sctx.imageSmoothingEnabled = false; sctx.drawImage(sp, 0, 0);
          const lbl = document.createElement('span'); lbl.textContent = labels[t];
          item.appendChild(cv); item.appendChild(lbl);
          evoStrip.appendChild(item);
        }

        const headerHtml = document.createElement('div');
        headerHtml.innerHTML = `
          <div class="dossier-top">
            <span class="dossier-name">${h.name} — ${h.title}</span>
            <span class="dossier-badge" style="color:${h.color};border-color:${h.color}">NV.1 → NV.10</span>
          </div>
          <div class="dossier-code">${h.code} • RENASCE EM ${h.respawnCd}s</div>
        `;

        const infoHtml = document.createElement('div');
        infoHtml.innerHTML = `
          <div class="dossier-stats">
            <span>HP BASE ${h.hp}</span>
            <span>ATK BASE ${h.dmg}</span>
            <span>VEL ${h.speed}</span>
          </div>
          <div class="dossier-traits"><strong>Hab. A (${h.skills.a.cd}s): ${h.skills.a.name}</strong> — ${h.skills.a.desc}</div>
          <div class="dossier-weak"><strong>Hab. B (${h.skills.b.cd}s): ${h.skills.b.name}</strong> — ${h.skills.b.desc}</div>
          <p class="dossier-lore">${h.lore}</p>
        `;

        body.appendChild(headerHtml);
        body.appendChild(evoStrip);
        body.appendChild(infoHtml);
        card.appendChild(body);
        list.appendChild(card);
      }
    } else if (state.dossierTab === 'towers') {
      for (const id of MKD.TOWER_ORDER) {
        const def = MKD.TOWERS[id], d = def.dossier, lv1 = def.levels[0];
        const card = document.createElement('div'); card.className = 'dossier-card';
        const pw = document.createElement('div'); pw.className = 'dossier-portrait'; pw.style.borderColor = def.color;
        const sp = MKD.SPRITES[id][0], cv = document.createElement('canvas'); cv.width = sp.width; cv.height = sp.height; cv.className = 'dossier-sprite';
        const sctx = cv.getContext('2d'); sctx.imageSmoothingEnabled = false; sctx.drawImage(sp, 0, 0); pw.appendChild(cv);
        const body = document.createElement('div'); body.className = 'dossier-body';
        body.innerHTML = `
          <div class="dossier-top"><span class="dossier-name">${def.name}</span><span class="dossier-badge" style="color:${def.color};border-color:${def.color}">${def.cost}⚡</span></div>
          <div class="dossier-code">${d.code} • ${d.role}</div>
          <div class="dossier-stats"><span>HP ${lv1.hp}</span><span>DANO ${lv1.dmg}</span><span>ALC ${lv1.range}</span><span>${def.canAir ? 'TERRA+AR' : 'TERRA'}</span></div>
          <div class="dossier-traits"><strong>Nv.3A —</strong> ${d.branchA}</div>
          <div class="dossier-weak"><strong>Nv.3B —</strong> ${d.branchB}</div>
          <p class="dossier-lore">${d.lore}</p>
        `;
        card.appendChild(pw); card.appendChild(body); list.appendChild(card);
      }
    } else {
      for (const id of MKD.ENEMY_ORDER) {
        const def = MKD.ENEMIES[id], d = def.dossier, kills = state.progress.kills[id] || 0;
        const card = document.createElement('div'); card.className = 'dossier-card' + (def.boss ? ' boss-card' : '');
        const pw = document.createElement('div'); pw.className = 'dossier-portrait'; pw.style.borderColor = d.color;
        const sp = MKD.SPRITES[id].right[0], cv = document.createElement('canvas'); cv.width = sp.width; cv.height = sp.height; cv.className = 'dossier-sprite';
        const sctx = cv.getContext('2d'); sctx.imageSmoothingEnabled = false; sctx.drawImage(sp, 0, 0); pw.appendChild(cv);
        const body = document.createElement('div'); body.className = 'dossier-body';
        body.innerHTML = `
          <div class="dossier-top"><span class="dossier-name">${def.name}</span><span class="dossier-badge" style="color:${d.color};border-color:${d.color}">${d.threat}</span></div>
          <div class="dossier-code">${d.code} • ABATES: ${kills} • +${def.xp} XP</div>
          <div class="dossier-stats"><span>HP ${def.hp}</span><span>ATK TORRE ${def.towerDmg}</span><span>+${def.reward}⚡</span>${def.armor ? `<span>ARM ${Math.round(def.armor * 100)}%</span>` : ''}${def.flying ? '<span>VOADOR</span>' : '<span>TERRESTRE</span>'}</div>
          <div class="dossier-traits"><strong>Atributos:</strong> ${d.traits}</div>
          <div class="dossier-weak"><strong>Fraqueza:</strong> ${d.weakness}</div>
          <p class="dossier-lore">${d.lore}</p>
        `;
        card.appendChild(pw); card.appendChild(body); list.appendChild(card);
      }
    }
  }

  // ==================== HUD & TOWER INSPECTOR (WITH REPAIR & REBUILD!) ====================
  function updateHUD() {
    if (state.screen !== 'play') return;
    $('hud-energy').textContent = Math.floor(state.energy);
    $('hud-lives').textContent = state.lives;
    $('hud-wave').textContent = state.endless ? `∞ ${state.wave}` : `${Math.max(1, state.wave)}/${MKD.WAVES.length}`;
    $('hud-score').textContent = state.score;

    const h = state.hero;
    if (h) {
      const moveBtn = $('btn-hero-move');
      const skillBtn = $('btn-hero-skill');
      const hpBar = $('hero-hp-fill');
      const hpTxt = $('hero-hp-text');
      const xpBar = $('hero-xp-fill');
      const lvBadge = $('hero-lv-badge');

      lvBadge.textContent = h.level >= MKD.HERO_MAX_LVL ? 'NV.10★' : `NV.${h.level}`;
      lvBadge.classList.toggle('ult', h.tier === 3);
      const xpPct = h.level >= MKD.HERO_MAX_LVL ? 100 : Math.min(100, Math.round((h.xp / Math.max(1, h.xpNext)) * 100));
      xpBar.style.width = `${xpPct}%`;

      if (!h.alive) {
        const cd = Math.ceil(h.respawnTimer);
        hpBar.style.width = '0%';
        hpTxt.textContent = `☠ ${cd}s`;
        moveBtn.disabled = false;
        moveBtn.classList.toggle('armed', state.heroMoveMode);
        skillBtn.disabled = true;
        skillBtn.classList.remove('ready');
        skillBtn.textContent = `☠ ${cd}s`;
      } else {
        const pct = Math.max(0, Math.round((h.hp / h.maxHp) * 100));
        hpBar.style.width = `${pct}%`;
        hpTxt.textContent = `${Math.ceil(h.hp)}/${h.maxHp}`;
        moveBtn.disabled = false;
        moveBtn.classList.toggle('armed', state.heroMoveMode);
        if (h.abilityCd <= 0) {
          skillBtn.disabled = false;
          skillBtn.classList.add('ready');
          skillBtn.textContent = `★ ${h.skill.name}`;
        } else {
          skillBtn.disabled = true;
          skillBtn.classList.remove('ready');
          skillBtn.textContent = `⏳ ${Math.ceil(h.abilityCd)}s`;
        }
      }
    }

    const argoBtn = $('btn-argo');
    const apct = Math.min(100, Math.floor(state.argoCharge));
    $('argo-pct').textContent = state.argoMode ? 'TOQUE!' : `${apct}%`;
    argoBtn.disabled = apct < 100 && !state.argoMode;
    argoBtn.classList.toggle('ready', apct >= 100);
    argoBtn.classList.toggle('armed', state.argoMode);

    const waveBtn = $('btn-wave');
    if (!state.waveActive) {
      waveBtn.textContent = state.wave === 0 ? '▶ ONDA 1' : `▶ ONDA ${state.wave + 1}`;
      waveBtn.classList.add('pulse');
    } else {
      waveBtn.textContent = `ONDA ${state.wave}`;
      waveBtn.classList.remove('pulse');
    }

    for (const id of MKD.TOWER_ORDER) {
      const btn = $(`build-${id}`);
      if (!btn) continue;
      const def = MKD.TOWERS[id];
      btn.classList.toggle('active', state.selectedBuild === id && !state.argoMode && !state.heroMoveMode);
      btn.classList.toggle('poor', state.energy < def.cost);
    }

    const boss = state.enemies.find((e) => e.boss && !e.dead);
    const bossBar = $('boss-bar');
    if (boss) {
      bossBar.classList.remove('hidden');
      $('boss-name').textContent = boss.name;
      $('boss-hp-fill').style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      bossBar.classList.add('hidden');
    }

    updateInspector();
  }

  function updateInspector() {
    const panel = $('tower-inspector');
    const t = state.selectedTower;
    if (!t || state.screen !== 'play') {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const def = MKD.TOWERS[t.type];
    const st = getTowerStats(t);
    const effRange = Math.round(st.range + (t.rangeBonus || 0));

    const upSingle = $('btn-upgrade');
    const branchWrap = $('branch-choices');
    const repairBtn = $('btn-repair');
    const rebuildBtn = $('btn-rebuild');
    const targetBtn = $('btn-target');
    const sellBtn = $('btn-sell');

    if (t.destroyed) {
      // DESTROYED RUINS MODE!
      const rCost = getRebuildCost(t);
      const scrapVal = Math.floor(t.totalSpent * 0.25);
      $('insp-name').textContent = `🔥 RUÍNAS: ${st.title} (Nv.${t.level + 1}${t.branch ? t.branch.toUpperCase() : ''})`;
      $('insp-stats').textContent = 'ESTRUTURA DESTRUÍDA • Reconstrua mantendo todas as evoluções!';

      upSingle.classList.add('hidden');
      branchWrap.classList.add('hidden');
      repairBtn.classList.add('hidden');
      targetBtn.classList.add('hidden');

      rebuildBtn.classList.remove('hidden');
      rebuildBtn.disabled = state.energy < rCost;
      rebuildBtn.textContent = `🔧 RECONSTRUIR (${rCost}⚡)`;

      sellBtn.textContent = `LIMPAR (+${scrapVal}⚡)`;
      $('build-tip').textContent = `Torre destruída pelos Kaijus! Pague ${rCost}⚡ para reconstruir ou limpe os escombros.`;
      return;
    }

    // ACTIVE TOWER MODE
    rebuildBtn.classList.add('hidden');
    targetBtn.classList.remove('hidden');

    $('insp-name').textContent = `${st.title} (Nv.${t.level + 1}${t.branch ? t.branch.toUpperCase() : ''})`;
    $('insp-stats').textContent = `HP ${Math.ceil(t.hp)}/${t.maxHp} • DANO ${Math.round(st.dmg)} • ALC ${effRange}${t.buffed ? ' • ⚡RADAR' : ''}`;

    const repCost = getRepairCost(t);
    if (repCost > 0) {
      repairBtn.classList.remove('hidden');
      repairBtn.disabled = state.energy < repCost;
      repairBtn.textContent = `🔧 REPARAR (${repCost}⚡)`;
    } else {
      repairBtn.classList.add('hidden');
    }

    if (t.level === 0) {
      upSingle.classList.remove('hidden');
      branchWrap.classList.add('hidden');
      const cost = def.levels[0].upgradeCost;
      upSingle.disabled = state.energy < cost;
      upSingle.textContent = `▲ EVOLUIR NV.2 (${cost}⚡)`;
    } else if (t.level === 1) {
      upSingle.classList.add('hidden');
      branchWrap.classList.remove('hidden');
      const ba = def.branches.a, bb = def.branches.b;
      const btnA = $('btn-branch-a'), btnB = $('btn-branch-b');
      btnA.disabled = state.energy < ba.cost;
      btnB.disabled = state.energy < bb.cost;
      btnA.innerHTML = `<span class="br-title">★ ${ba.short} (${ba.cost}⚡)</span><span class="br-desc">${ba.desc}</span>`;
      btnB.innerHTML = `<span class="br-title">★ ${bb.short} (${bb.cost}⚡)</span><span class="br-desc">${bb.desc}</span>`;
    } else {
      upSingle.classList.remove('hidden');
      branchWrap.classList.add('hidden');
      upSingle.disabled = true;
      upSingle.textContent = '★ ESPECIALIZAÇÃO MÁXIMA';
    }

    const sellVal = Math.floor(t.totalSpent * 0.7);
    sellBtn.textContent = `VENDER (+${sellVal}⚡)`;
    const modes = { first: '1º', strong: 'FORTE', near: 'PERTO' };
    targetBtn.textContent = `ALVO: ${modes[t.targetMode]}`;
    $('build-tip').textContent = `Inspecionando ${st.title} — ${t.level === 1 ? 'Escolha sua especialização final (3A ou 3B)!' : def.desc}`;
  }

  // ==================== START / RESET MAP ====================
  function startMap(idx) {
    state.mapIndex = idx;
    state.mapDef = MKD.MAPS[idx];
    state.grid = MKD.buildMapGrid(state.mapDef);
    state.mapCanvas = MKD.renderMapCanvas(state.mapDef, state.grid);

    state.energy = state.mapDef.startEnergy;
    state.lives = state.mapDef.startLives;
    state.maxLives = state.mapDef.startLives;
    state.score = 0;
    state.wave = 0;
    state.endless = false;
    state.waveActive = false;
    state.spawnQueue = [];
    state.spawnTimer = 0;

    state.argoCharge = 100;
    state.argoMode = false;
    state.argoPlane = null;
    state.heroMoveMode = false;
    state.mothraOverclockTimer = 0;
    state.hero = createHero(state.selectedHeroId, state.selectedSkillKey, state.mapDef);

    state.speed = 1;
    state.paused = false;
    state.dossierOpen = false;
    state.shake = 0;
    state.empFlash = 0;

    state.towers = [];
    state.enemies = [];
    state.projectiles = [];
    state.beams = [];
    state.particles = [];
    state.floats = [];
    state.selectedBuild = 'maser';
    state.selectedTower = null;
    state.screen = 'play';

    refreshHeroHudIcon();

    $('menu-overlay').classList.add('hidden');
    $('result-overlay').classList.add('hidden');
    $('pause-overlay').classList.add('hidden');
    $('dossier-overlay').classList.add('hidden');
    $('game-shell').classList.remove('hidden');
    $('btn-speed').textContent = '1x';

    showBanner(state.mapDef.name.toUpperCase(), `${state.hero.def.name} (Nv.1) • ${state.hero.skill.name} • Proteja suas torres!`, 3.2);
    MKD.Audio.play('hero_up');
    updateHUD();
  }

  function returnToMenu() {
    state.screen = 'menu';
    state.paused = false;
    state.dossierOpen = false;
    $('game-shell').classList.add('hidden');
    $('result-overlay').classList.add('hidden');
    $('pause-overlay').classList.add('hidden');
    $('dossier-overlay').classList.add('hidden');
    $('menu-overlay').classList.remove('hidden');
    renderHeroSelector();
    renderMenuCards();
  }

  // ==================== WAVE SPAWNER ====================
  function startNextWave() {
    if (state.waveActive || state.screen !== 'play') return;
    state.wave++;
    state.waveActive = true;
    state.spawnQueue = [];

    let hpMult = 1 + (state.mapIndex * 0.14);

    if (state.wave <= MKD.WAVES.length) {
      const waveDef = MKD.WAVES[state.wave - 1];
      for (const group of waveDef.spawns) {
        for (let i = 0; i < group.n; i++) state.spawnQueue.push({ type: group.t, gap: group.gap, hpMult });
      }
      showBanner(`ONDA ${state.wave}`, waveDef.label, 2.8);
      if (waveDef.boss) {
        MKD.Audio.play(waveDef.boss === 'DESTOROYAH' ? 'destoroyah' : (waveDef.boss === 'GIGAN' ? 'gigan' : 'boss'));
        state.shake = 12; haptic(130);
      } else {
        MKD.Audio.play('place');
      }
    } else {
      const extra = state.wave - MKD.WAVES.length;
      hpMult *= Math.pow(1.2, extra);
      const pool = ['skullcrawler','warbat','muto_male','muto_female','rodan','skar_king','destoroyah_agg'];
      for (let i = 0; i < 14 + extra * 3; i++) state.spawnQueue.push({ type: pool[(i + state.wave) % pool.length], gap: Math.max(0.25, 0.68 - extra * 0.04), hpMult });
      if (state.wave % 2 === 0) {
        const bp = ['gigan','mechagodzilla','ghidorah','destoroyah'];
        const bt = bp[Math.floor(state.wave / 2) % bp.length];
        state.spawnQueue.push({ type: bt, gap: 1.5, hpMult });
        MKD.Audio.play(bt === 'destoroyah' ? 'destoroyah' : 'boss'); haptic(120);
      }
      showBanner(`MODO INFINITO • ONDA ${state.wave}`, 'Titãs Ômega rompem o véu!', 2.8);
    }

    state.spawnTimer = 0.2;
    updateHUD();
  }

  function spawnEnemy(type, hpMult, overridePos) {
    const def = MKD.ENEMIES[type];
    const wp0 = state.mapDef.waypoints[0];
    const T = MKD.TILE;
    const maxHp = Math.round(def.hp * hpMult);
    state.enemies.push({
      type, name: def.name,
      x: overridePos ? overridePos.x : wp0[0] * T + T / 2 - 12,
      y: overridePos ? overridePos.y : wp0[1] * T + T / 2,
      wpIndex: overridePos ? overridePos.wpIndex : 1,
      dist: overridePos ? overridePos.dist : 0,
      hp: maxHp, maxHp, hpMult,
      speed: def.speed, reward: def.reward, xp: def.xp || 20, damage: def.damage,
      heroDmg: Math.round((def.heroDmg || 16) * (0.9 + hpMult * 0.12)),
      towerDmg: Math.round((def.towerDmg || 18) * (0.9 + hpMult * 0.12)),
      towerRange: def.towerRange || 38,
      heroAtkCd: 0.6,
      towerAtkCd: 0.8 + Math.random() * 0.6,
      flying: !!def.flying, boss: !!def.boss,
      armor: def.armor || 0, regen: def.regen || 0,
      emp: !!def.emp, giganLaser: !!def.giganLaser, microOxygen: !!def.microOxygen,
      splitOnHalf: !!def.splitOnHalf, hasSplit: false, abilityCd: 4.2,
      fireTrail: !!def.fireTrail, size: def.size || 16, scale: def.scale || 1,
      slowFactor: 1, slowTimer: 0, freezeTimer: 0, stunTimer: 0,
      vulnMult: 1, vulnTimer: 0, antiRegenTimer: 0, hitFlash: 0, facing: 'right', dead: false,
    });
  }

  // ==================== PLACE / UPGRADE / REPAIR / REBUILD / SELL ====================
  function canPlace(c, r) {
    if (c < 0 || c >= MKD.COLS || r < 0 || r >= MKD.ROWS) return false;
    if (state.grid[r][c] !== 0) return false;
    return !state.towers.some((t) => t.c === c && t.r === r);
  }

  function handleCanvasTap(px, py) {
    if (state.screen !== 'play' || state.paused) return;
    const T = MKD.TILE, c = Math.floor(px / T), r = Math.floor(py / T);
    if (c < 0 || c >= MKD.COLS || r < 0 || r >= MKD.ROWS) return;

    if (state.argoMode) { triggerArgoStrike(px, py); return; }

    if (state.heroMoveMode && state.hero) {
      state.hero.rallyX = Math.max(14, Math.min(MKD.W - 14, px));
      state.hero.rallyY = Math.max(14, Math.min(MKD.H - 14, py));
      state.heroMoveMode = false;
      spawnBurst(state.hero.rallyX, state.hero.rallyY, state.hero.def.color, 10);
      addFloat(state.hero.rallyX, state.hero.rallyY - 10, `⚑ ${state.hero.def.name.toUpperCase()}`, state.hero.def.color);
      MKD.Audio.play('place'); haptic(20); updateHUD();
      return;
    }

    if (state.hero && state.hero.alive && Math.hypot(px - state.hero.x, py - state.hero.y) <= 20) {
      state.heroMoveMode = true; state.selectedTower = null;
      $('build-tip').textContent = `Toque no mapa para enviar ${state.hero.def.name} para a nova posição!`;
      MKD.Audio.play('place'); updateHUD();
      return;
    }

    const existing = state.towers.find((t) => t.c === c && t.r === r);
    if (existing) {
      state.selectedTower = existing;
      MKD.Audio.play('place');
      updateHUD();
      return;
    }

    if (state.selectedBuild && canPlace(c, r)) {
      const def = MKD.TOWERS[state.selectedBuild];
      const lv0 = def.levels[0];
      if (state.energy >= def.cost) {
        state.energy -= def.cost;
        const tower = {
          type: def.id, c, r,
          x: c * T + T / 2, y: r * T + T / 2,
          level: 0, branch: null,
          hp: lv0.hp, maxHp: lv0.hp, destroyed: false, hitFlash: 0,
          cd: 0, fireAnim: 0, stunTimer: 0,
          buffed: false, buffMult: 1, rangeBonus: 0,
          targetMode: 'first', totalSpent: def.cost, facing: 'right',
        };
        state.towers.push(tower);
        state.selectedTower = tower;
        spawnBurst(tower.x, tower.y, def.color, 12);
        MKD.Audio.play('place'); haptic(25);
        recomputeBuffs(); updateHUD();
      } else {
        addFloat(c * T + 12, r * T + 8, 'SEM ENERGIA!', '#ef4444');
        MKD.Audio.play('hurt');
      }
    } else {
      state.selectedTower = null;
      updateHUD();
    }
  }

  function recomputeBuffs() {
    for (const t of state.towers) { t.buffed = false; t.buffMult = 1; t.rangeBonus = 0; }
    for (const rad of state.towers) {
      if (rad.type !== 'radar' || rad.destroyed) continue;
      const st = getTowerStats(rad);
      for (const other of state.towers) {
        if (other === rad || other.destroyed) continue;
        if (Math.hypot(other.x - rad.x, other.y - rad.y) <= (st.buffRange || 64)) {
          other.buffed = true;
          other.buffMult = Math.max(other.buffMult, st.buffMult || 1.2);
          other.rangeBonus = Math.max(other.rangeBonus, st.rangeBonus || 0);
        }
      }
    }
  }

  function damageTower(t, amount) {
    if (!t || t.destroyed) return;
    t.hp -= amount;
    t.hitFlash = 0.14;
    spawnBurst(t.x, t.y, '#f97316', 4);
    if (t.hp <= 0) {
      t.hp = 0;
      t.destroyed = true;
      t.stunTimer = 0;
      state.shake = Math.max(state.shake, 9);
      haptic(95);
      MKD.Audio.play('tower_destroy');
      spawnBurst(t.x, t.y, '#f97316', 22);
      spawnBurst(t.x, t.y, '#64748b', 14);
      addFloat(t.x, t.y - 10, 'DESTRUÍDA!', '#ef4444');
      recomputeBuffs();
    }
    if (state.selectedTower === t) updateInspector();
  }

  function rebuildSelected() {
    const t = state.selectedTower;
    if (!t || !t.destroyed) return;
    const cost = getRebuildCost(t);
    if (state.energy < cost) return;
    state.energy -= cost;
    t.destroyed = false;
    t.hp = t.maxHp;
    t.stunTimer = 0;
    spawnBurst(t.x, t.y, '#4ade80', 18);
    addFloat(t.x, t.y - 10, 'RECONSTRUÍDA!', '#4ade80');
    MKD.Audio.play('rebuild');
    haptic(40);
    recomputeBuffs();
    updateHUD();
  }

  function repairSelected() {
    const t = state.selectedTower;
    if (!t || t.destroyed || t.hp >= t.maxHp) return;
    const cost = getRepairCost(t);
    if (state.energy < cost) return;
    state.energy -= cost;
    t.hp = t.maxHp;
    spawnBurst(t.x, t.y, '#4ade80', 12);
    addFloat(t.x, t.y - 10, 'REPARADA!', '#4ade80');
    MKD.Audio.play('rebuild');
    haptic(25);
    updateHUD();
  }

  function upgradeLv2() {
    const t = state.selectedTower;
    if (!t || t.destroyed || t.level !== 0) return;
    const def = MKD.TOWERS[t.type];
    const cost = def.levels[0].upgradeCost;
    if (state.energy < cost) return;
    state.energy -= cost; t.totalSpent += cost; t.level = 1;
    t.maxHp = def.levels[1].hp; t.hp = t.maxHp;
    spawnBurst(t.x, t.y, '#fde047', 16); addFloat(t.x, t.y - 10, 'NV.2!', '#fde047');
    MKD.Audio.play('upgrade'); haptic(35); recomputeBuffs(); updateHUD();
  }

  function upgradeBranch(branchKey) {
    const t = state.selectedTower;
    if (!t || t.destroyed || t.level !== 1) return;
    const def = MKD.TOWERS[t.type], br = def.branches && def.branches[branchKey];
    if (!br || state.energy < br.cost) return;
    state.energy -= br.cost; t.totalSpent += br.cost; t.level = 2; t.branch = branchKey;
    t.maxHp = br.hp; t.hp = t.maxHp;
    const col = branchKey === 'a' ? '#38bdf8' : '#f472b6';
    spawnBurst(t.x, t.y, col, 22); addFloat(t.x, t.y - 10, `${br.short}!`, col);
    MKD.Audio.play('upgrade'); haptic(50); recomputeBuffs(); updateHUD();
  }

  function sellSelected() {
    const t = state.selectedTower;
    if (!t) return;
    const refund = Math.floor(t.totalSpent * (t.destroyed ? 0.25 : 0.7));
    state.energy += refund;
    state.towers = state.towers.filter((x) => x !== t);
    state.selectedTower = null;
    spawnBurst(t.x, t.y, '#94a3b8', 10);
    addFloat(t.x, t.y - 6, `+${refund}⚡`, '#fde047');
    MKD.Audio.play('sell'); recomputeBuffs(); updateHUD();
  }

  function cycleTargetMode() {
    const t = state.selectedTower;
    if (!t || t.destroyed) return;
    const order = ['first', 'strong', 'near'];
    t.targetMode = order[(order.indexOf(t.targetMode) + 1) % order.length];
    updateHUD();
  }

  // ==================== 8 ACTIVE HERO SKILLS (2 PER TITAN!) ====================
  function triggerHeroAbility() {
    const h = state.hero;
    if (!h || !h.alive || h.abilityCd > 0 || state.screen !== 'play' || state.paused) return;
    h.abilityCd = h.skill.cd;
    h.fireAnim = 1.2;

    const lvlScale = 1 + (h.level - 1) * 0.16;
    let target = null, bestD = Infinity;
    for (const e of state.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.x - h.x, e.y - h.y);
      if (d < bestD) { bestD = d; target = e; }
    }

    const sid = h.skill.id;
    if (sid === 'atomic_breath') {
      const ang = target ? Math.atan2(target.y - h.y, target.x - h.x) : (h.facing === 'right' ? 0 : Math.PI);
      h.facing = Math.cos(ang) >= 0 ? 'right' : 'left';
      const ex = h.x + Math.cos(ang) * 185, ey = h.y + Math.sin(ang) * 185;
      const beamCol = h.tier === 3 ? '#f97316' : (h.tier === 2 ? '#f472b6' : '#38bdf8');
      state.beams.push({ kind: 'atomic', x1: h.x, y1: h.y - 4, x2: ex, y2: ey, color: beamCol, width: 8 + h.tier * 2, life: 0.55, maxLife: 0.55 });
      for (const e of state.enemies) {
        if (!e.dead && pointToSegmentDist(e.x, e.y, h.x, h.y, ex, ey) <= 22) {
          damageEnemy(e, Math.round(210 * lvlScale), { armorPierce: true, fromHero: true });
          spawnBurst(e.x, e.y, beamCol, 10);
        }
      }
      state.shake = 12; haptic(100); MKD.Audio.play('atomic');
      showBanner('GODZILLA: SOPRO ATÔMICO!', 'Feixe termonuclear perfurante!', 1.8);
    } else if (sid === 'thermo_pulse') {
      const col = h.tier === 3 ? '#f97316' : '#ef4444';
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 96, color: col, life: 0.55, maxLife: 0.55 });
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 62, color: '#fde047', life: 0.4, maxLife: 0.4 });
      spawnBurst(h.x, h.y, '#f97316', 36);
      for (const e of state.enemies) {
        if (!e.dead && Math.hypot(e.x - h.x, e.y - h.y) <= 98) {
          damageEnemy(e, Math.round(185 * lvlScale), { armorPierce: true, vuln: 0.35, vulnDur: 5.0, fromHero: true });
        }
      }
      state.shake = 14; haptic(110); MKD.Audio.play('atomic');
      showBanner('GODZILLA: PULSO TERMONUCLEAR!', 'Explosão 360° + Vulnerabilidade +35%!', 1.9);
    } else if (sid === 'seismic_slam') {
      if (target && bestD <= 145) { h.x = target.x; h.y = target.y; }
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 72, color: '#f59e0b', life: 0.45, maxLife: 0.45 });
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 46, color: '#38bdf8', life: 0.35, maxLife: 0.35 });
      spawnBurst(h.x, h.y, '#fde047', 28);
      for (const e of state.enemies) {
        if (!e.dead && Math.hypot(e.x - h.x, e.y - h.y) <= 74) {
          damageEnemy(e, Math.round(180 * lvlScale), { stunDur: e.boss ? 1.2 : 2.6, fromHero: true });
        }
      }
      state.shake = 13; haptic(100); MKD.Audio.play('kong');
      showBanner('KONG: IMPACTO SÍSMICO!', 'Onda de choque + Atordoamento!', 1.8);
    } else if (sid === 'beast_fury') {
      h.furyTimer = 6.5;
      const ang = target ? Math.atan2(target.y - h.y, target.x - h.x) : (h.facing === 'right' ? 0 : Math.PI);
      const ex = h.x + Math.cos(ang) * 155, ey = h.y + Math.sin(ang) * 155;
      state.beams.push({ kind: 'atomic', x1: h.x, y1: h.y - 3, x2: ex, y2: ey, color: '#fde047', width: 7, life: 0.4, maxLife: 0.4 });
      for (const e of state.enemies) {
        if (!e.dead && pointToSegmentDist(e.x, e.y, h.x, h.y, ex, ey) <= 20) {
          damageEnemy(e, Math.round(165 * lvlScale), { armorPierce: true, fromHero: true });
          spawnBurst(e.x, e.y, '#38bdf8', 8);
        }
      }
      state.shake = 9; haptic(90); MKD.Audio.play('kong');
      showBanner('KONG: FÚRIA B.E.A.S.T!', 'Machado perfurante + 6s Vel/Roubo de Vida!', 1.9);
    } else if (sid === 'ice_age_nova') {
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 94, color: '#a5f3fc', life: 0.55, maxLife: 0.55 });
      spawnBurst(h.x, h.y, '#e0f2fe', 34);
      for (const e of state.enemies) {
        if (!e.dead && Math.hypot(e.x - h.x, e.y - h.y) <= 96) {
          damageEnemy(e, Math.round(135 * lvlScale), { slow: 0.72, slowDur: 4.5, freezeDur: e.boss ? 1.4 : 3.4, fromHero: true });
        }
      }
      state.shake = 8; haptic(85); MKD.Audio.play('shimo');
      showBanner('SHIMO: ERA GLACIAL 360°!', 'Todos os Kaijus congelados!', 1.8);
    } else if (sid === 'frostbite_beam') {
      const ang = target ? Math.atan2(target.y - h.y, target.x - h.x) : (h.facing === 'right' ? 0 : Math.PI);
      h.facing = Math.cos(ang) >= 0 ? 'right' : 'left';
      const ex = h.x + Math.cos(ang) * 180, ey = h.y + Math.sin(ang) * 180;
      state.beams.push({ kind: 'atomic', x1: h.x, y1: h.y - 3, x2: ex, y2: ey, color: '#e0f2fe', width: 8, life: 0.5, maxLife: 0.5 });
      for (const e of state.enemies) {
        if (!e.dead && pointToSegmentDist(e.x, e.y, h.x, h.y, ex, ey) <= 22) {
          damageEnemy(e, Math.round(150 * lvlScale), { slow: 0.65, slowDur: 4.5, freezeDur: e.boss ? 1.2 : 2.6, vuln: 0.3, vulnDur: 5.0, fromHero: true });
          spawnBurst(e.x, e.y, '#a5f3fc', 8);
        }
      }
      state.shake = 8; haptic(85); MKD.Audio.play('shimo');
      showBanner('SHIMO: SOPRO GLACIAL!', 'Feixe congelante + Quebra-Gelo (+30% dano)!', 1.9);
    } else if (sid === 'divine_light') {
      const heal = Math.round(h.maxHp * 0.45);
      h.hp = Math.min(h.maxHp, h.hp + heal);
      state.mothraOverclockTimer = 6.5;
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 96, color: '#fde047', life: 0.55, maxLife: 0.55 });
      spawnBurst(h.x, h.y, '#fde047', 28);
      addFloat(h.x, h.y - 16, `+${heal} HP`, '#4ade80');
      for (const e of state.enemies) {
        if (!e.dead && Math.hypot(e.x - h.x, e.y - h.y) <= 98) {
          damageEnemy(e, Math.round(145 * lvlScale), { airBonus: 1.8, fromHero: true });
        }
      }
      haptic(70); MKD.Audio.play('mothra');
      showBanner('MOTHRA: LUZ DIVINA!', 'Cura + Sobrecarga nas Torres (+55% vel)!', 2.0);
    } else if (sid === 'silk_repair') {
      state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 96, color: '#f8fafc', life: 0.55, maxLife: 0.55 });
      spawnBurst(h.x, h.y, '#a5f3fc', 26);
      for (const e of state.enemies) {
        if (!e.dead && Math.hypot(e.x - h.x, e.y - h.y) <= 98) {
          damageEnemy(e, Math.round(105 * lvlScale), { stunDur: e.boss ? 1.2 : 2.8, slow: 0.5, slowDur: 4.0, fromHero: true });
        }
      }
      let repairedCount = 0;
      for (const t of state.towers) {
        if (t.destroyed) {
          t.destroyed = false;
          t.hp = Math.round(t.maxHp * 0.45);
          repairedCount++;
          spawnBurst(t.x, t.y, '#4ade80', 10);
          addFloat(t.x, t.y - 8, 'REERGUDA!', '#4ade80');
        } else if (t.hp < t.maxHp) {
          t.hp = Math.min(t.maxHp, t.hp + Math.round(t.maxHp * 0.45));
          repairedCount++;
          spawnBurst(t.x, t.y, '#4ade80', 6);
          addFloat(t.x, t.y - 8, '+HP!', '#4ade80');
        }
      }
      if (repairedCount > 0) recomputeBuffs();
      haptic(75); MKD.Audio.play('rebuild');
      showBanner('MOTHRA: TEIA & RECONSTRUÇÃO!', `Inimigos presos + ${repairedCount} torres reparadas!`, 2.0);
    }
    updateHUD();
  }

  function triggerArgoStrike(tx, ty) {
    state.argoMode = false; state.argoCharge = 0;
    state.argoPlane = { x: -40, y: Math.max(24, Math.min(MKD.H - 24, ty)), targetX: tx, dropped: false };
    MKD.Audio.play('argo'); haptic(80);
    showBanner('USS ARGO EM ROTA!', 'Ataque Termonuclear ORCA!', 1.8); updateHUD();
  }

  function spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, sp = 18 + Math.random() * 56;
      state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.25 + Math.random() * 0.35, maxLife: 0.6, color, size: Math.random() > 0.5 ? 3 : 2 });
    }
  }
  function addFloat(x, y, text, color) { state.floats.push({ x, y, text, color: color || '#ffffff', life: 0.9 }); }

  // ==================== DAMAGE & DEATH (+ HERO XP!) ====================
  function damageEnemy(e, rawDmg, opts) {
    if (e.dead) return;
    const arm = (opts && opts.armorPierce) ? 0 : (e.armor || 0);
    let dmg = rawDmg * (1 - arm) * (e.vulnMult || 1);
    if (opts && opts.airBonus && e.flying) dmg *= opts.airBonus;
    e.hp -= dmg;
    e.hitFlash = 0.1;

    if (opts && opts.fromHero && state.hero && state.hero.alive && state.hero.furyTimer > 0) {
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + dmg * 0.25);
    }

    if (opts && opts.freezeDur) e.freezeTimer = Math.max(e.freezeTimer, e.boss ? opts.freezeDur * 0.45 : opts.freezeDur);
    if (opts && opts.stunDur) e.stunTimer = Math.max(e.stunTimer, opts.stunDur);
    if (opts && opts.slow) {
      const mult = e.boss ? 0.45 : 1;
      e.slowFactor = Math.min(e.slowFactor, 1 - opts.slow * mult);
      e.slowTimer = Math.max(e.slowTimer, (opts.slowDur || 2.0) * (e.boss ? 0.65 : 1));
    }
    if (opts && opts.vuln) { e.vulnMult = Math.max(e.vulnMult, 1 + opts.vuln); e.vulnTimer = Math.max(e.vulnTimer, opts.vulnDur || 3.5); }
    if (opts && opts.antiRegenDur) e.antiRegenTimer = Math.max(e.antiRegenTimer, opts.antiRegenDur);

    if (e.splitOnHalf && !e.hasSplit && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
      e.hasSplit = true;
      showBanner('DIVISÃO MICRO-OXIGÊNIO!', 'Destoroyah liberou Agregados!', 2.2);
      spawnBurst(e.x, e.y, '#db2777', 26); MKD.Audio.play('destoroyah'); state.shake = 10;
      for (let i = 0; i < 3; i++) spawnEnemy('destoroyah_agg', e.hpMult, { x: e.x + (i - 1) * 10, y: e.y + (i - 1) * 6, wpIndex: e.wpIndex, dist: e.dist });
    }

    if (e.hp <= 0) {
      e.dead = true;
      state.energy += e.reward;
      state.score += e.reward * 10;
      state.argoCharge = Math.min(100, state.argoCharge + (e.boss ? 35 : 4.2));
      state.progress.kills[e.type] = (state.progress.kills[e.type] || 0) + 1;
      saveProgress(state.progress);

      // Award Hero XP (100% if Hero killed or nearby, 50% tactical assist XP otherwise)
      if (state.hero) {
        const nearHero = state.hero.alive && Math.hypot(e.x - state.hero.x, e.y - state.hero.y) <= 125;
        const xpGain = Math.round(e.xp * ((opts && opts.fromHero) || nearHero ? 1.0 : 0.55));
        awardHeroXp(xpGain);
      }

      spawnBurst(e.x, e.y, e.boss ? '#fde047' : '#f97316', e.boss ? 34 : 12);
      addFloat(e.x, e.y - 8, `+${e.reward}⚡`, '#fde047');
      MKD.Audio.play(e.boss ? 'argo' : 'kill');
      if (e.boss) { state.shake = 12; haptic(140); }
      updateHUD();
    }
  }

  function damageHero(amount) {
    const h = state.hero;
    if (!h || !h.alive) return;
    h.hp -= amount;
    h.hitFlash = 0.14;
    h.outOfCombatTimer = 0;
    spawnBurst(h.x, h.y, '#ef4444', 4);
    if (h.hp <= 0) {
      h.hp = 0; h.alive = false; h.respawnTimer = h.def.respawnCd; h.furyTimer = 0;
      state.shake = 10; haptic(110); MKD.Audio.play('hero_down');
      spawnBurst(h.x, h.y, h.def.color, 26);
      showBanner(`${h.def.name.toUpperCase()} ABATIDO!`, `Renascendo em ${h.def.respawnCd}s...`, 2.6);
      addFloat(h.x, h.y - 12, `RENASCE EM ${h.def.respawnCd}s`, '#f87171');
    }
    updateHUD();
  }

  // ==================== UPDATE SIMULATION ====================
  function update(dt) {
    if (state.screen !== 'play' || state.paused) return;
    dt *= state.speed;
    state.tick += dt;
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);
    if (state.empFlash > 0) state.empFlash = Math.max(0, state.empFlash - dt * 2);
    if (state.bannerTimer > 0) state.bannerTimer = Math.max(0, state.bannerTimer - dt);
    if (state.mothraOverclockTimer > 0) state.mothraOverclockTimer = Math.max(0, state.mothraOverclockTimer - dt);

    if (state.waveActive && state.spawnQueue.length > 0) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const next = state.spawnQueue.shift();
        spawnEnemy(next.type, next.hpMult);
        state.spawnTimer = next.gap;
      }
    }

    // Hero AI & Combat
    const h = state.hero;
    if (h) {
      if (!h.alive) {
        h.respawnTimer -= dt;
        if (h.respawnTimer <= 0) {
          h.alive = true; h.hp = h.maxHp; h.x = h.rallyX; h.y = h.rallyY;
          h.abilityCd = Math.min(h.abilityCd, 3);
          state.beams.push({ kind: 'nova', x: h.x, y: h.y, r: 42, color: h.def.color, life: 0.4, maxLife: 0.4 });
          spawnBurst(h.x, h.y, h.def.color, 22);
          addFloat(h.x, h.y - 16, `${h.def.name.toUpperCase()} RETORNOU!`, '#4ade80');
          MKD.Audio.play('hero_up'); haptic(60);
        }
        if (Math.floor(state.tick * 4) !== Math.floor((state.tick - dt) * 4)) updateHUD();
      } else {
        if (h.fireAnim > 0) h.fireAnim = Math.max(0, h.fireAnim - dt * 3.5);
        if (h.hitFlash > 0) h.hitFlash = Math.max(0, h.hitFlash - dt);
        if (h.furyTimer > 0) h.furyTimer = Math.max(0, h.furyTimer - dt);
        if (h.abilityCd > 0) {
          h.abilityCd = Math.max(0, h.abilityCd - dt);
          if (Math.floor(state.tick * 4) !== Math.floor((state.tick - dt) * 4)) updateHUD();
        }
        if (h.atkCd > 0) h.atkCd -= dt * (h.furyTimer > 0 ? 1.75 : 1.0);
        h.outOfCombatTimer += dt;
        if (h.outOfCombatTimer >= 4.0 && h.hp < h.maxHp) {
          h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.065 * dt);
          if (Math.random() < dt * 4) state.particles.push({ x: h.x + (Math.random() - 0.5) * 18, y: h.y - 4, vx: 0, vy: -14, life: 0.4, maxLife: 0.4, color: '#4ade80', size: 2 });
          if (Math.floor(state.tick * 3) !== Math.floor((state.tick - dt) * 3)) updateHUD();
        }

        let target = null, bestD = Infinity;
        for (const e of state.enemies) {
          if (e.dead) continue;
          const dRally = Math.hypot(e.x - h.rallyX, e.y - h.rallyY);
          const dHero = Math.hypot(e.x - h.x, e.y - h.y);
          if (dRally <= h.def.aggroRange || dHero <= h.def.range + 22) {
            if (dHero < bestD) { bestD = dHero; target = e; }
          }
        }

        h.moving = false;
        if (target) {
          if (bestD > h.def.range - 4) {
            const dx = target.x - h.x, dy = target.y - h.y, step = h.def.speed * dt;
            h.x += (dx / bestD) * step; h.y += (dy / bestD) * step;
            h.facing = dx >= 0 ? 'right' : 'left'; h.moving = true;
          } else {
            h.facing = target.x >= h.x ? 'right' : 'left';
            if (h.atkCd <= 0) {
              h.atkCd = h.def.rate; h.fireAnim = 1;
              if (h.id === 'mothra') {
                state.projectiles.push({ kind: 'mothra', x: h.x, y: h.y - 6, tx: target.x, ty: target.y, target, speed: 220, dmg: h.dmg, airBonus: h.def.airBonus, color: h.tier === 3 ? '#ffffff' : '#fde047', fromHero: true });
                MKD.Audio.play('mothra');
              } else if (h.id === 'kong') {
                const rad = (h.def.splash || 26) + h.tier * 4;
                state.beams.push({ kind: 'nova', x: target.x, y: target.y, r: rad, color: h.tier === 3 ? '#fde047' : '#f59e0b', life: 0.2, maxLife: 0.2 });
                for (const e of state.enemies) if (!e.dead && Math.hypot(e.x - target.x, e.y - target.y) <= rad) damageEnemy(e, h.dmg, { fromHero: true });
                spawnBurst(target.x, target.y, '#38bdf8', 7); MKD.Audio.play('kong');
              } else if (h.id === 'shimo') {
                state.beams.push({ kind: 'line', x1: h.x, y1: h.y - 2, x2: target.x, y2: target.y, color: h.tier === 3 ? '#ffffff' : '#bae6fd', width: 3 + h.tier, life: 0.18, maxLife: 0.18 });
                damageEnemy(target, h.dmg, { slow: h.def.slow + h.tier * 0.06, slowDur: h.def.slowDur, fromHero: true });
                spawnBurst(target.x, target.y, '#e0f2fe', 7); MKD.Audio.play('cryo');
              } else {
                const bCol = h.tier === 3 ? '#f97316' : (h.tier === 2 ? '#f472b6' : '#38bdf8');
                state.beams.push({ kind: 'line', x1: h.x, y1: h.y - 2, x2: target.x, y2: target.y, color: bCol, width: 3 + h.tier, life: 0.16, maxLife: 0.16 });
                damageEnemy(target, h.dmg, { armorPierce: h.tier >= 2, fromHero: true });
                spawnBurst(target.x, target.y, bCol, 8); MKD.Audio.play('kong');
              }
            }
          }
        } else {
          const dx = h.rallyX - h.x, dy = h.rallyY - h.y, d = Math.hypot(dx, dy);
          if (d > 2) {
            const step = Math.min(d, h.def.speed * dt);
            h.x += (dx / d) * step; h.y += (dy / d) * step;
            if (Math.abs(dx) > 1) h.facing = dx >= 0 ? 'right' : 'left';
            h.moving = true;
          }
        }
      }
    }

    if (state.argoPlane) {
      const p = state.argoPlane; p.x += 230 * dt;
      if (Math.random() < 0.7) state.particles.push({ x: p.x - 10, y: p.y + 4, vx: -30, vy: (Math.random() - 0.5) * 14, life: 0.3, maxLife: 0.3, color: '#38bdf8', size: 2 });
      if (!p.dropped && p.x >= p.targetX) {
        p.dropped = true; state.shake = 14; haptic(100);
        spawnBurst(p.targetX, p.y, '#38bdf8', 36); spawnBurst(p.targetX, p.y, '#fde047', 24);
        state.beams.push({ kind: 'nova', x: p.targetX, y: p.y, r: 84, color: '#38bdf8', life: 0.45, maxLife: 0.45 });
        for (const e of state.enemies) if (!e.dead && Math.hypot(e.x - p.targetX, e.y - p.y) <= 88) damageEnemy(e, 340 + state.wave * 32, {});
      }
      if (p.x > MKD.W + 60) state.argoPlane = null;
    }

    // Enemies movement + ATTACKING TOWERS & HERO!
    const wps = state.mapDef.waypoints, T = MKD.TILE;
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.vulnTimer > 0) { e.vulnTimer -= dt; if (e.vulnTimer <= 0) e.vulnMult = 1; }
      if (e.antiRegenTimer > 0) e.antiRegenTimer -= dt;
      if (e.freezeTimer > 0) { e.freezeTimer = Math.max(0, e.freezeTimer - dt); continue; }
      if (e.stunTimer > 0) { e.stunTimer = Math.max(0, e.stunTimer - dt); continue; }
      if (e.slowTimer > 0) { e.slowTimer -= dt; if (e.slowTimer <= 0) e.slowFactor = 1; }
      if (e.regen && e.antiRegenTimer <= 0 && e.hp < e.maxHp) e.hp = Math.min(e.maxHp, e.hp + e.regen * dt);
      if (e.fireTrail && Math.random() < dt * 12) state.particles.push({ x: e.x, y: e.y + 4, vx: (Math.random() - 0.5) * 10, vy: 8, life: 0.35, maxLife: 0.35, color: '#f97316', size: 2 });
      if (e.microOxygen && Math.random() < dt * 10) state.particles.push({ x: e.x + (Math.random() - 0.5) * 20, y: e.y + (Math.random() - 0.5) * 18, vx: 0, vy: -12, life: 0.4, maxLife: 0.4, color: '#db2777', size: 2 });

      // 1) Attack Hero Titan when close
      let engagedHero = false;
      if (h && h.alive) {
        const dHero = Math.hypot(e.x - h.x, e.y - h.y);
        if (dHero <= (e.boss ? 44 : 32)) {
          if (!e.flying && !h.def.flying) engagedHero = true;
          e.heroAtkCd -= dt;
          if (e.heroAtkCd <= 0) {
            e.heroAtkCd = e.boss ? 1.15 : 1.05;
            state.beams.push({ kind: 'line', x1: e.x, y1: e.y - 2, x2: h.x, y2: h.y - 2, color: '#ef4444', width: e.boss ? 3 : 2, life: 0.14, maxLife: 0.14 });
            damageHero(e.heroDmg);
          }
        }
      }

      // 2) KAIJU DESTRUCTION: Enemies attack nearby active Human Towers as they march!
      e.towerAtkCd -= dt;
      if (e.towerAtkCd <= 0) {
        let nearTower = null, bestTD = e.towerRange;
        for (const t of state.towers) {
          if (t.destroyed) continue;
          const td = Math.hypot(t.x - e.x, t.y - e.y);
          if (td <= bestTD) { bestTD = td; nearTower = t; }
        }
        if (nearTower) {
          e.towerAtkCd = e.boss ? 1.55 : 1.85;
          const atkCol = e.type === 'ghidorah' ? '#fde047' : (e.type === 'destoroyah' ? '#f43f5e' : (e.fireTrail ? '#f97316' : '#ef4444'));
          state.beams.push({ kind: 'line', x1: e.x, y1: e.y - 3, x2: nearTower.x, y2: nearTower.y - 2, color: atkCol, width: e.boss ? 4 : 2, life: 0.18, maxLife: 0.18 });
          damageTower(nearTower, e.towerDmg);
        } else {
          e.towerAtkCd = 0.4;
        }
      }

      // 3) Boss / EMP special disruption (also damages towers!)
      if (e.emp || e.giganLaser || e.microOxygen) {
        e.abilityCd -= dt;
        if (e.abilityCd <= 0) {
          e.abilityCd = e.microOxygen ? 4.8 : (e.giganLaser ? 4.5 : (e.boss ? 5.0 : 6.5));
          if (e.microOxygen) {
            state.beams.push({ kind: 'nova', x: e.x, y: e.y, r: 80, color: '#db2777', life: 0.35, maxLife: 0.35 });
            let hitAny = false;
            for (const t of state.towers) {
              if (!t.destroyed && Math.hypot(t.x - e.x, t.y - e.y) <= 80) {
                t.stunTimer = Math.max(t.stunTimer, 1.5);
                damageTower(t, 45);
                addFloat(t.x, t.y - 10, 'MICRO-O₂!', '#f472b6');
                hitAny = true;
              }
            }
            if (hitAny) state.empFlash = 0.5;
          } else {
            let nearest = null, bestD = e.giganLaser ? 85 : 70;
            for (const t of state.towers) {
              if (t.destroyed) continue;
              const d = Math.hypot(t.x - e.x, t.y - e.y);
              if (d < bestD) { bestD = d; nearest = t; }
            }
            if (nearest) {
              nearest.stunTimer = e.giganLaser ? 1.8 : (e.boss ? 2.0 : 1.2);
              damageTower(nearest, e.boss ? 35 : 14);
              state.beams.push({ kind: 'line', x1: e.x, y1: e.y - 4, x2: nearest.x, y2: nearest.y, color: e.giganLaser ? '#f43f5e' : '#ef4444', width: 3, life: 0.25, maxLife: 0.25 });
              addFloat(nearest.x, nearest.y - 10, e.giganLaser ? 'VISOR LASER!' : 'EMP!', '#ef4444');
              if (e.giganLaser) MKD.Audio.play('gigan');
              state.empFlash = 0.4;
            }
          }
        }
      }

      const targetWp = wps[e.wpIndex];
      if (!targetWp) continue;
      const tx = targetWp[0] * T + T / 2, ty = targetWp[1] * T + T / 2, dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
      const engageSlow = engagedHero ? (e.boss ? 0.55 : 0.28) : 1;
      const step = e.speed * e.slowFactor * engageSlow * dt;
      if (Math.abs(dx) > 1) e.facing = dx >= 0 ? 'right' : 'left';
      if (d <= step) {
        e.x = tx; e.y = ty; e.dist += d; e.wpIndex++;
        if (e.wpIndex >= wps.length) {
          e.dead = true; state.lives = Math.max(0, state.lives - e.damage); state.shake = 10; haptic(90); MKD.Audio.play('hurt');
          addFloat(e.x - 16, e.y - 10, `-${e.damage} BASE`, '#ef4444'); updateHUD();
          if (state.lives <= 0) { triggerEnd(false); return; }
        }
      } else { e.x += (dx / d) * step; e.y += (dy / d) * step; e.dist += step; }
    }

    // Human Towers firing (skip destroyed ruins!)
    const globalBuff = state.mothraOverclockTimer > 0 ? 1.55 : 1.0;
    for (const t of state.towers) {
      if (t.hitFlash > 0) t.hitFlash = Math.max(0, t.hitFlash - dt);
      if (t.destroyed) {
        if (Math.random() < dt * 4) state.particles.push({ x: t.x + (Math.random() - 0.5) * 10, y: t.y - 4, vx: (Math.random() - 0.5) * 6, vy: -14, life: 0.55, maxLife: 0.55, color: Math.random() > 0.35 ? '#64748b' : '#f97316', size: 2 });
        continue;
      }
      if (t.fireAnim > 0) t.fireAnim = Math.max(0, t.fireAnim - dt * 4);
      if (t.stunTimer > 0) { t.stunTimer = Math.max(0, t.stunTimer - dt); continue; }
      if (t.cd > 0) { t.cd -= dt * t.buffMult * globalBuff; continue; }

      const def = MKD.TOWERS[t.type], st = getTowerStats(t), effRange = st.range + (t.rangeBonus || 0);
      const inRange = [];
      for (const e of state.enemies) {
        if (e.dead || (e.flying && !def.canAir)) continue;
        const d = Math.hypot(e.x - t.x, e.y - t.y);
        if (d > effRange) continue;
        let sc = t.targetMode === 'first' ? e.dist : (t.targetMode === 'strong' ? e.hp : -d);
        if (t.type === 'sam' && e.flying) sc += 50000;
        inRange.push({ e, d, sc });
      }
      if (inRange.length === 0) continue;
      inRange.sort((a, b) => b.sc - a.sc);
      const target = inRange[0].e;
      t.cd = st.rate; t.fireAnim = 1; t.facing = target.x >= t.x ? 'right' : 'left';

      if (t.type === 'maser') {
        if (st.chain) {
          let cur = target; const hitSet = new Set([cur]);
          state.beams.push({ kind: 'line', x1: t.x, y1: t.y - 4, x2: cur.x, y2: cur.y, color: '#a5f3fc', width: 3, life: 0.16, maxLife: 0.16 });
          damageEnemy(cur, st.dmg, {}); spawnBurst(cur.x, cur.y, '#38bdf8', 4);
          for (let j = 1; j < st.chain; j++) {
            let nextE = null, bd = st.chainRange || 44;
            for (const cand of state.enemies) { if (cand.dead || hitSet.has(cand)) continue; const dd = Math.hypot(cand.x - cur.x, cand.y - cur.y); if (dd < bd) { bd = dd; nextE = cand; } }
            if (!nextE) break;
            hitSet.add(nextE); state.beams.push({ kind: 'line', x1: cur.x, y1: cur.y, x2: nextE.x, y2: nextE.y, color: '#fde047', width: 2, life: 0.16, maxLife: 0.16 });
            damageEnemy(nextE, Math.round(st.dmg * 0.8), {}); cur = nextE;
          }
        } else {
          state.beams.push({ kind: 'line', x1: t.x, y1: t.y - 4, x2: target.x, y2: target.y, color: t.branch === 'b' ? '#fde047' : '#38bdf8', width: t.branch === 'b' ? 3 : 2, life: 0.13, maxLife: 0.13 });
          damageEnemy(target, st.dmg, {}); spawnBurst(target.x, target.y, '#38bdf8', 4);
        }
        MKD.Audio.play('maser');
      } else if (t.type === 'cryo') {
        state.projectiles.push({ kind: 'cryo', x: t.x, y: t.y - 4, tx: target.x, ty: target.y, target, speed: 195, dmg: st.dmg, splash: st.splash, slow: st.slow, slowDur: st.slowDur, freezeDur: st.freezeDur || 0, vuln: st.vuln || 0, vulnDur: st.vulnDur || 0, color: t.branch === 'b' ? '#c084fc' : '#7dd3fc' });
        MKD.Audio.play('cryo');
      } else if (t.type === 'orca') {
        const shots = st.multiShot || 1;
        for (let s = 0; s < shots; s++) {
          const tgt = inRange[s % inRange.length].e, ox = shots > 1 ? (s === 0 ? -5 : 5) : 0;
          state.projectiles.push({ kind: st.heavyShell ? 'orca_heavy' : 'orca', x: t.x + ox, y: t.y - 5, tx: tgt.x, ty: tgt.y, target: tgt, speed: st.heavyShell ? 125 : 165, dmg: st.dmg, splash: st.splash, color: st.heavyShell ? '#f472b6' : '#f97316' });
        }
        MKD.Audio.play('orca');
      } else if (t.type === 'railgun') {
        if (st.pierceLine) {
          const ang = Math.atan2(target.y - t.y, target.x - t.x), ex = t.x + Math.cos(ang) * (effRange + 24), ey = t.y + Math.sin(ang) * (effRange + 24);
          state.beams.push({ kind: 'atomic', x1: t.x, y1: t.y - 4, x2: ex, y2: ey, color: '#a5f3fc', width: 5, life: 0.25, maxLife: 0.25 });
          for (const e of state.enemies) if (!e.dead && pointToSegmentDist(e.x, e.y, t.x, t.y, ex, ey) <= 13) { damageEnemy(e, st.dmg, { armorPierce: true }); spawnBurst(e.x, e.y, '#a5f3fc', 6); }
          state.shake = Math.max(state.shake, 2.5);
        } else if (st.burst) {
          for (let b = 0; b < st.burst; b++) {
            const tgt = inRange[b % inRange.length].e;
            state.beams.push({ kind: 'line', x1: t.x + (b - 1) * 3, y1: t.y - 4, x2: tgt.x, y2: tgt.y, color: '#fde047', width: 2, life: 0.14, maxLife: 0.14 });
            damageEnemy(tgt, st.dmg, { armorPierce: true }); spawnBurst(tgt.x, tgt.y, '#fde047', 4);
          }
        } else {
          state.beams.push({ kind: 'line', x1: t.x, y1: t.y - 4, x2: target.x, y2: target.y, color: '#a5f3fc', width: 3, life: 0.18, maxLife: 0.18 });
          damageEnemy(target, st.dmg, { armorPierce: true }); spawnBurst(target.x, target.y, '#a5f3fc', 6);
        }
        MKD.Audio.play('railgun');
      } else if (t.type === 'sam') {
        const shots = st.multiShot || 1;
        for (let s = 0; s < shots; s++) {
          const tgt = inRange[s % inRange.length].e;
          state.projectiles.push({ kind: t.branch === 'b' ? 'sam_heavy' : 'sam', x: t.x + (s - (shots - 1) / 2) * 4, y: t.y - 5, tx: tgt.x, ty: tgt.y, target: tgt, speed: t.branch === 'b' ? 210 : 240, dmg: st.dmg, airBonus: st.airBonus, antiRegenDur: st.antiRegenDur || 0, slow: st.slow || 0, slowDur: st.slowDur || 0, color: t.branch === 'b' ? '#38bdf8' : '#22c55e' });
        }
        MKD.Audio.play('sam');
      } else if (t.type === 'radar') {
        state.beams.push({ kind: 'line', x1: t.x, y1: t.y - 6, x2: target.x, y2: target.y, color: t.branch === 'b' ? '#f472b6' : '#fde047', width: t.branch === 'b' ? 3 : 2, life: 0.16, maxLife: 0.16 });
        damageEnemy(target, st.dmg, { vuln: st.vuln || 0, vulnDur: st.vulnDur || 0 }); spawnBurst(target.x, target.y, t.branch === 'b' ? '#f472b6' : '#fde047', 4);
        MKD.Audio.play('radar');
      }
    }

    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      if (p.target && !p.target.dead) { p.tx = p.target.x; p.ty = p.target.y; }
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), step = p.speed * dt;
      if (d <= step + 3) {
        if (p.splash) {
          spawnBurst(p.tx, p.ty, p.color, p.kind === 'orca_heavy' ? 24 : 11);
          state.beams.push({ kind: 'nova', x: p.tx, y: p.ty, r: p.splash, color: p.color, life: p.kind === 'orca_heavy' ? 0.34 : 0.22, maxLife: p.kind === 'orca_heavy' ? 0.34 : 0.22 });
          if (p.kind === 'orca_heavy') state.shake = Math.max(state.shake, 4.5);
          for (const e of state.enemies) if (!e.dead && Math.hypot(e.x - p.tx, e.y - p.ty) <= p.splash) {
            if ((p.kind === 'orca' || p.kind === 'orca_heavy') && e.flying) continue;
            damageEnemy(e, p.dmg, { slow: p.slow, slowDur: p.slowDur, freezeDur: p.freezeDur, vuln: p.vuln, vulnDur: p.vulnDur, fromHero: p.fromHero });
          }
        } else if (p.target && !p.target.dead) {
          spawnBurst(p.tx, p.ty, p.color, 6);
          damageEnemy(p.target, p.dmg, { airBonus: p.airBonus, antiRegenDur: p.antiRegenDur, slow: p.slow, slowDur: p.slowDur, fromHero: p.fromHero });
        }
        state.projectiles.splice(i, 1);
      } else { p.x += (dx / d) * step; p.y += (dy / d) * step; }
    }

    state.enemies = state.enemies.filter((e) => !e.dead);
    if (state.waveActive && state.spawnQueue.length === 0 && state.enemies.length === 0) {
      state.waveActive = false;
      let radarIncome = 0;
      for (const t of state.towers) {
        if (t.type === 'radar' && !t.destroyed) {
          const inc = getTowerStats(t).waveIncome || 0;
          radarIncome += inc;
          if (inc > 0) addFloat(t.x, t.y - 10, `+${inc}⚡`, '#fde047');
        }
      }
      const bonus = 30 + state.wave * 10 + radarIncome;
      state.energy += bonus; state.score += bonus * 5;
      addFloat(MKD.W / 2, 46, `ONDA ${state.wave} LIMPA! +${bonus}⚡`, '#22c55e');
      const mapId = state.mapDef.id; state.progress.bestWave[mapId] = Math.max(state.progress.bestWave[mapId] || 0, state.wave); saveProgress(state.progress);
      if (!state.endless && state.wave >= MKD.WAVES.length) { state.progress.cleared[mapId] = true; saveProgress(state.progress); triggerEnd(true); return; }
      updateHUD();
    }

    for (let i = state.beams.length - 1; i >= 0; i--) { state.beams[i].life -= dt; if (state.beams[i].life <= 0) state.beams.splice(i, 1); }
    for (let i = state.particles.length - 1; i >= 0; i--) { const pt = state.particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt; if (pt.life <= 0) state.particles.splice(i, 1); }
    for (let i = state.floats.length - 1; i >= 0; i--) { const fl = state.floats[i]; fl.y -= 16 * dt; fl.life -= dt; if (fl.life <= 0) state.floats.splice(i, 1); }
  }

  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1, wx = px - x1, wy = py - y1, c1 = vx * wx + vy * wy;
    if (c1 <= 0) return Math.hypot(px - x1, py - y1);
    const c2 = vx * vx + vy * vy; if (c2 <= c1) return Math.hypot(px - x2, py - y2);
    const b = c1 / c2; return Math.hypot(px - (x1 + b * vx), py - (y1 + b * vy));
  }

  function triggerEnd(victory) {
    state.screen = victory ? 'victory' : 'gameover';
    MKD.Audio.play(victory ? 'win' : 'destoroyah');
    $('result-title').textContent = victory ? 'VITÓRIA DA MONARCH!' : 'BASE DESTRUÍDA!';
    $('result-title').style.color = victory ? '#fde047' : '#ef4444';
    $('result-sub').textContent = victory
      ? `Você e ${state.hero.def.name} (Nv.${state.hero.level}) derrotaram Destoroyah em ${state.mapDef.name}! Pontuação: ${state.score}`
      : `Os Titãs romperam as defesas na Onda ${state.wave}. Pontuação: ${state.score}`;
    $('btn-endless').classList.toggle('hidden', !victory);
    $('result-overlay').classList.remove('hidden');
  }

  // ==================== RENDER PIXEL ART CANVAS ====================
  function render() {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    if (state.screen === 'menu') { ctx.fillStyle = '#090b12'; ctx.fillRect(0, 0, MKD.W, MKD.H); return; }

    ctx.save();
    if (state.shake > 0.3) ctx.translate(Math.round((Math.random() - 0.5) * state.shake), Math.round((Math.random() - 0.5) * state.shake));
    ctx.drawImage(state.mapCanvas, 0, 0);

    const sh = Math.floor(state.tick * 4) % 4;
    ctx.fillStyle = state.mapDef.id === 'hollow' ? 'rgba(165,243,252,0.32)' : 'rgba(255,255,255,0.20)';
    for (const [wc, wr] of state.mapDef.waterTiles || []) { ctx.fillRect(wc * MKD.TILE + 3 + sh * 2, wr * MKD.TILE + 9, 6, 1); ctx.fillRect(wc * MKD.TILE + 14 - sh * 2, wr * MKD.TILE + 17, 5, 1); }

    const wp0 = state.mapDef.waypoints[0];
    ctx.fillStyle = `rgba(239,68,68,${(0.25 + 0.22 * Math.sin(state.tick * 5)).toFixed(2)})`;
    ctx.fillRect(wp0[0] * MKD.TILE, wp0[1] * MKD.TILE, MKD.TILE, MKD.TILE);
    ctx.fillStyle = '#fde047'; ctx.fillRect(wp0[0] * MKD.TILE + 2, wp0[1] * MKD.TILE + 4 + (Math.floor(state.tick * 12) % 14), 2, 3);

    const blink = Math.floor(state.tick * 3) % 2 === 0;
    for (const d of state.mapDef.decor || []) {
      const dx = d.c * MKD.TILE, dy = d.r * MKD.TILE;
      if (state.mapDef.id === 'tokyo' && (d.type === 'building' || d.type === 'tokyo_tower')) { if (blink) { ctx.fillStyle = '#ef4444'; ctx.fillRect(dx + (d.type === 'tokyo_tower' ? 11 : 17), dy + (d.type === 'tokyo_tower' ? 0 : 2), 2, 2); } }
      else if (state.mapDef.id === 'skull' && d.type === 'totem') { ctx.fillStyle = blink ? '#fde047' : '#f97316'; ctx.fillRect(dx + 10, dy + (blink ? 0 : 1), 4, 3); }
      else if (state.mapDef.id === 'hollow' && (d.type === 'crystal' || d.type === 'crystal_pink' || d.type === 'monolith')) { const gA = (0.12 + 0.1 * Math.sin(state.tick * 3.5 + d.c)).toFixed(2); ctx.fillStyle = d.type === 'crystal_pink' ? `rgba(244,114,182,${gA})` : `rgba(56,189,248,${gA})`; ctx.fillRect(dx + 2, dy + 2, 20, 20); }
    }

    const lastWp = state.mapDef.waypoints[state.mapDef.waypoints.length - 1];
    if (MKD.SPRITES.base) { const bx = lastWp[0] * MKD.TILE - 4, by = lastWp[1] * MKD.TILE - 2; ctx.drawImage(MKD.SPRITES.base, bx, by); ctx.fillStyle = blink ? '#a5f3fc' : '#38bdf8'; ctx.fillRect(bx + 14, by, 2, 2); }

    if (state.selectedTower) {
      const st = state.selectedTower, stats = getTowerStats(st), effR = stats.range + (st.rangeBonus || 0);
      if (!st.destroyed) {
        drawPixelCircle(st.x, st.y, effR, 'rgba(56,189,248,0.16)', '#38bdf8');
        if (st.type === 'radar') drawPixelCircle(st.x, st.y, stats.buffRange || 62, 'rgba(253,224,71,0.10)', '#fde047');
      }
      ctx.strokeStyle = st.destroyed ? '#f97316' : '#fde047'; ctx.lineWidth = 1;
      ctx.strokeRect(st.c * MKD.TILE + 0.5, st.r * MKD.TILE + 0.5, MKD.TILE - 1, MKD.TILE - 1);
    }

    if (state.hoverTile && state.selectedBuild && !state.argoMode && !state.heroMoveMode) {
      const { c, r } = state.hoverTile, def = MKD.TOWERS[state.selectedBuild], ok = canPlace(c, r) && state.energy >= def.cost;
      drawPixelCircle(c * MKD.TILE + 12, r * MKD.TILE + 12, def.levels[0].range, ok ? 'rgba(34,197,94,0.14)' : 'rgba(239,68,68,0.14)', ok ? '#22c55e' : '#ef4444');
      ctx.fillStyle = ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.35)'; ctx.fillRect(c * MKD.TILE + 1, r * MKD.TILE + 1, MKD.TILE - 2, MKD.TILE - 2);
    }

    // Human Towers + Smoking Ruins + Tower HP Bars!
    const animFrame = Math.floor(state.tick * 4) % 2;
    for (const t of state.towers) {
      if (t.destroyed) {
        // Smoking destroyed ruin sprite + blinking amber rebuild signal!
        ctx.fillStyle = 'rgba(239,68,68,0.22)'; ctx.fillRect(t.c * MKD.TILE + 1, t.r * MKD.TILE + 1, MKD.TILE - 2, MKD.TILE - 2);
        const rSp = MKD.SPRITES.ruin[animFrame];
        ctx.drawImage(rSp, Math.round(t.x - 8), Math.round(t.y - 8));
        if (blink) {
          ctx.fillStyle = '#090b12'; ctx.fillRect(t.x - 6, t.y - 12, 12, 7);
          ctx.fillStyle = '#f97316'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center';
          ctx.fillText('FIX', Math.round(t.x), Math.round(t.y - 6));
        }
        continue;
      }

      ctx.fillStyle = '#090b12'; ctx.fillRect(t.c * MKD.TILE + 2, t.r * MKD.TILE + 17, 20, 5);
      ctx.fillStyle = t.level === 2 ? (t.branch === 'a' ? '#0ea5e9' : '#db2777') : (t.level === 1 ? '#eab308' : '#334155');
      ctx.fillRect(t.c * MKD.TILE + 3, t.r * MKD.TILE + 18, 18, 3);
      if (t.buffed || state.mothraOverclockTimer > 0) {
        ctx.fillStyle = state.mothraOverclockTimer > 0 ? 'rgba(253,224,71,0.55)' : 'rgba(253,224,71,0.30)';
        ctx.fillRect(t.c * MKD.TILE + 3, t.r * MKD.TILE + 20, 18, 2);
      }

      let spKey = t.type;
      if (t.level === 2 && t.branch && MKD.SPRITES[`${t.type}_${t.branch}`]) spKey = `${t.type}_${t.branch}`;
      const sp = MKD.SPRITES[spKey][t.fireAnim > 0.3 ? 1 : 0];
      const tx = Math.round(t.x - sp.width / 2), ty = Math.round(t.y - sp.height / 2 - 2);
      ctx.drawImage(sp, tx, ty);

      if (t.hitFlash > 0) { ctx.fillStyle = 'rgba(239,68,68,0.48)'; ctx.fillRect(tx + 2, ty + 2, sp.width - 4, sp.height - 4); }

      for (let lv = 0; lv <= t.level; lv++) {
        ctx.fillStyle = t.level === 2 ? (t.branch === 'a' ? '#38bdf8' : '#f472b6') : '#fde047';
        ctx.fillRect(t.c * MKD.TILE + 4 + lv * 5, t.r * MKD.TILE + 1, 3, 3);
      }

      // Show Tower HP bar whenever damaged!
      if (t.hp < t.maxHp) {
        const bw = 18, bx = Math.round(t.x - bw / 2), by = t.r * MKD.TILE + 21;
        ctx.fillStyle = '#090b12'; ctx.fillRect(bx - 1, by - 1, bw + 2, 4);
        const hr = Math.max(0, t.hp / t.maxHp);
        ctx.fillStyle = hr > 0.5 ? '#22c55e' : (hr > 0.25 ? '#eab308' : '#ef4444');
        ctx.fillRect(bx, by, Math.ceil(bw * hr), 2);
      }

      if (t.stunTimer > 0) { ctx.fillStyle = animFrame ? '#ef4444' : '#fde047'; ctx.fillRect(t.x - 4, t.y - 10, 8, 2); ctx.fillRect(t.x - 1, t.y - 13, 2, 8); }
    }

    // EVOLVING HERO TITAN!
    const h = state.hero;
    if (h) {
      ctx.fillStyle = h.def.color;
      ctx.fillRect(Math.round(h.rallyX) - 1, Math.round(h.rallyY) - 8, 2, 9);
      ctx.fillRect(Math.round(h.rallyX) + 1, Math.round(h.rallyY) - 8, 5, 3);

      if (!h.alive) {
        drawPixelCircle(h.rallyX, h.rallyY, 13, 'rgba(9,11,18,0.65)', '#f87171');
        ctx.font = 'bold 8px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#fde047';
        ctx.fillText(`${Math.ceil(h.respawnTimer)}s`, Math.round(h.rallyX), Math.round(h.rallyY) + 3);
      } else {
        const tierPair = MKD.SPRITES[h.def.spriteKey][h.tier];
        const frameIdx = (h.fireAnim > 0.25 || (h.moving && animFrame === 1) || (h.def.flying && animFrame === 1)) ? 1 : 0;
        const sp = tierPair[h.facing][frameIdx];
        const sc = MKD.HERO_TIER_SCALES[h.tier] || 1.1;
        const drawW = Math.round(sp.width * sc), drawH = Math.round(sp.height * sc);
        const flyOff = h.def.flying ? -9 + Math.round(Math.sin(state.tick * 6) * 2) : -5;

        // Evolution Aura Ring (grows brighter & more dramatic at Lv6 and Lv10 ULTIMATE!)
        const auraCol = h.tier === 3 ? (h.id === 'godzilla' ? '#f97316' : '#fde047') : (h.tier === 2 && h.id === 'godzilla' ? '#f472b6' : h.def.color);
        const auraFill = h.tier === 3 ? 'rgba(249,115,22,0.22)' : 'rgba(56,189,248,0.16)';
        drawPixelCircle(h.x, h.y + 4, Math.round(drawW * 0.42 + (h.tier === 3 ? Math.sin(state.tick * 8) * 2 : 0)), auraFill, auraCol);
        if (h.furyTimer > 0) drawPixelCircle(h.x, h.y + 4, Math.round(drawW * 0.54), 'rgba(253,224,71,0.14)', '#fde047');
        if (state.heroMoveMode) drawPixelCircle(h.x, h.y + 4, Math.round(drawW * 0.56), null, '#fde047');

        ctx.fillStyle = 'rgba(0,0,0,0.52)';
        ctx.fillRect(Math.round(h.x - drawW * 0.34), Math.round(h.y + 5), Math.round(drawW * 0.68), 6);

        const hx = Math.round(h.x - drawW / 2), hy = Math.round(h.y - drawH / 2 + flyOff);
        ctx.drawImage(sp, hx, hy, drawW, drawH);

        if (h.hitFlash > 0) { ctx.fillStyle = 'rgba(239,68,68,0.42)'; ctx.fillRect(hx + 2, hy + 2, drawW - 4, drawH - 4); }

        // Tier 2 / Tier 3 Ultimate Live Aura Particles
        if (h.tier >= 2 && Math.random() < (h.tier === 3 ? 0.55 : 0.28)) {
          ctx.fillStyle = auraCol;
          ctx.fillRect(Math.round(h.x + (Math.random() - 0.5) * drawW * 0.8), Math.round(hy + Math.random() * drawH * 0.7), 2, 2);
        }

        // Hero HP Bar + Level Tag
        const barW = 32, bx = Math.round(h.x - barW / 2), by = Math.max(2, hy - 7);
        ctx.fillStyle = '#090b12'; ctx.fillRect(bx - 1, by - 1, barW + 2, 5);
        const hRatio = Math.max(0, h.hp / h.maxHp);
        ctx.fillStyle = hRatio > 0.45 ? '#38bdf8' : (hRatio > 0.2 ? '#fde047' : '#ef4444');
        ctx.fillRect(bx, by, Math.ceil(barW * hRatio), 3);
        ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = '#090b12'; ctx.fillText(`Nv.${h.level}`, Math.round(h.x) + 1, by - 2);
        ctx.fillStyle = h.tier === 3 ? '#fde047' : '#ffffff'; ctx.fillText(`Nv.${h.level}`, Math.round(h.x), by - 3);
      }
    }

    // Enemies & Colossal Bosses
    const sorted = state.enemies.slice().sort((a, b) => (a.flying - b.flying) || (a.boss - b.boss) || (a.y - b.y));
    const walkFrame = Math.floor(state.tick * 6) % 2;
    for (const e of sorted) {
      const sp = MKD.SPRITES[e.type][e.facing][(e.freezeTimer > 0 || e.stunTimer > 0) ? 0 : walkFrame];
      const sc = e.scale || 1, drawW = Math.round(sp.width * sc), drawH = Math.round(sp.height * sc);
      const flyOff = e.flying ? (e.boss ? -11 : -7) + Math.round(Math.sin(state.tick * 7 + e.dist * 0.1) * 2) : (e.boss ? -6 : 0);

      if (e.boss) {
        const auraR = Math.round(drawW * 0.45 + Math.sin(state.tick * 6) * 3);
        if (e.type === 'ghidorah') drawPixelCircle(e.x, e.y + 4, auraR, 'rgba(245,158,11,0.14)', 'rgba(253,224,71,0.55)');
        else if (e.type === 'destoroyah') drawPixelCircle(e.x, e.y + 4, auraR, 'rgba(219,39,119,0.18)', 'rgba(244,63,94,0.65)');
        else if (e.type === 'mechagodzilla') drawPixelCircle(e.x, e.y + 4, auraR - 4, 'rgba(239,68,68,0.12)', 'rgba(239,68,68,0.45)');
        else if (e.type === 'gigan') drawPixelCircle(e.x, e.y + 4, auraR - 4, 'rgba(20,184,166,0.14)', 'rgba(244,63,94,0.5)');
      }

      ctx.fillStyle = e.boss ? 'rgba(0,0,0,0.56)' : 'rgba(0,0,0,0.42)';
      const shW = Math.round(drawW * 0.68); ctx.fillRect(Math.round(e.x - shW / 2), Math.round(e.y + 5), shW, e.boss ? 7 : 4);
      const dx = Math.round(e.x - drawW / 2), dy = Math.round(e.y - drawH / 2 + flyOff);
      ctx.drawImage(sp, dx, dy, drawW, drawH);

      if (e.freezeTimer > 0) { ctx.fillStyle = 'rgba(186,230,253,0.52)'; ctx.fillRect(dx, dy, drawW, drawH); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1); }
      else if (e.slowTimer > 0) { ctx.fillStyle = 'rgba(125,211,252,0.36)'; ctx.fillRect(dx + 2, dy + 2, drawW - 4, drawH - 4); }
      if (e.vulnTimer > 0) { ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 1; ctx.strokeRect(dx + 1.5, dy + 1.5, drawW - 3, drawH - 3); }
      if (e.stunTimer > 0) { ctx.fillStyle = '#fde047'; ctx.fillRect(Math.round(e.x - 5), dy - 2, 10, 2); }
      if (e.hitFlash > 0) { ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.fillRect(dx + 2, dy + 2, drawW - 4, drawH - 4); }

      if (e.type === 'ghidorah' && Math.random() < 0.55) { ctx.fillStyle = Math.random() > 0.35 ? '#fde047' : '#a855f7'; const lx = Math.round(e.x + (Math.random() - 0.5) * drawW), ly = Math.round(e.y - 10 + (Math.random() - 0.5) * drawH * 0.7); ctx.fillRect(lx, ly, 2, 7); ctx.fillRect(lx + 2, ly + 4, 3, 2); }
      else if (e.type === 'destoroyah' && Math.random() < 0.5) { ctx.fillStyle = Math.random() > 0.4 ? '#f472b6' : '#fde047'; ctx.fillRect(Math.round(e.x + (Math.random() - 0.5) * drawW * 0.8), Math.round(dy + Math.random() * drawH), 2, 2); }
      else if (e.type === 'gigan' && Math.random() < 0.45) { ctx.fillStyle = '#fde047'; ctx.fillRect(Math.round(e.x + (e.facing === 'right' ? 4 : -6)), Math.round(e.y - 2 + (Math.random() - 0.5) * 6), 2, 2); }

      const barW = e.boss ? Math.max(36, Math.round(drawW * 0.78)) : 14, barH = e.boss ? 4 : 2;
      const bx = Math.round(e.x - barW / 2), by = Math.max(2, dy - (e.boss ? 7 : 4));
      ctx.fillStyle = '#090b12'; ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      const ratio = Math.max(0, e.hp / e.maxHp);
      ctx.fillStyle = e.boss ? (e.type === 'destoroyah' ? '#f43f5e' : (e.type === 'gigan' ? '#14b8a6' : '#f59e0b')) : (ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#eab308' : '#ef4444'));
      ctx.fillRect(bx, by, Math.ceil(barW * ratio), barH);
    }

    if (state.mapDef.id === 'tokyo') { ctx.fillStyle = 'rgba(148,163,184,0.16)'; for (let i = 0; i < 18; i++) ctx.fillRect(((i * 97 + Math.floor(state.tick * 70)) % MKD.W), ((i * 53 + Math.floor(state.tick * 150)) % MKD.H), 1, 5); }
    else if (state.mapDef.id === 'skull') { for (let i = 0; i < 12; i++) { const fx = Math.round((i * 43 + Math.sin(state.tick * 1.2 + i) * 18 + MKD.W) % MKD.W), fy = Math.round((i * 29 + Math.cos(state.tick * 0.9 + i * 2) * 12 + MKD.H) % MKD.H); ctx.fillStyle = `rgba(253,224,71,${(0.28 + 0.35 * Math.abs(Math.sin(state.tick * 2.5 + i))).toFixed(2)})`; ctx.fillRect(fx, fy, 2, 2); } }
    else if (state.mapDef.id === 'hollow') { for (let i = 0; i < 16; i++) { const mx = Math.round((i * 37 + Math.sin(state.tick + i) * 8 + MKD.W) % MKD.W), my = Math.round((MKD.H - ((i * 41 + state.tick * 24) % MKD.H))); ctx.fillStyle = i % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(244,114,182,0.45)'; ctx.fillRect(mx, my, 2, 2); } }

    for (const b of state.beams) {
      const alpha = Math.max(0, b.life / b.maxLife); ctx.save(); ctx.globalAlpha = alpha;
      if (b.kind === 'atomic') { ctx.strokeStyle = b.color; ctx.lineWidth = b.width + 3; ctx.beginPath(); ctx.moveTo(Math.round(b.x1), Math.round(b.y1)); ctx.lineTo(Math.round(b.x2), Math.round(b.y2)); ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, b.width - 3); ctx.beginPath(); ctx.moveTo(Math.round(b.x1), Math.round(b.y1)); ctx.lineTo(Math.round(b.x2), Math.round(b.y2)); ctx.stroke(); }
      else if (b.kind === 'line') { ctx.strokeStyle = b.color; ctx.lineWidth = b.width; ctx.beginPath(); ctx.moveTo(Math.round(b.x1), Math.round(b.y1)); ctx.lineTo(Math.round(b.x2), Math.round(b.y2)); ctx.stroke(); }
      else if (b.kind === 'nova') drawPixelCircle(b.x, b.y, b.r * (1.2 - alpha * 0.6), null, b.color);
      ctx.restore();
    }

    for (const p of state.projectiles) {
      const px = Math.round(p.x), py = Math.round(p.y), sz = (p.kind === 'orca_heavy' || p.kind === 'sam_heavy') ? 7 : 4;
      ctx.fillStyle = '#090b12'; ctx.fillRect(px - Math.floor(sz / 2) - 1, py - Math.floor(sz / 2) - 1, sz + 2, sz + 2);
      ctx.fillStyle = p.color; ctx.fillRect(px - Math.floor(sz / 2), py - Math.floor(sz / 2), sz, sz);
      if (p.kind === 'orca_heavy') { ctx.fillStyle = '#ffffff'; ctx.fillRect(px - 1, py - 1, 3, 3); }
    }

    if (state.argoPlane && MKD.SPRITES.argo) { const p = state.argoPlane; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(Math.round(p.x - 10), Math.round(p.y + 16), 24, 6); ctx.drawImage(MKD.SPRITES.argo, Math.round(p.x - 13), Math.round(p.y - 7)); }
    for (const pt of state.particles) { ctx.fillStyle = pt.color; ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size); }
    ctx.font = 'bold 8px monospace'; ctx.textAlign = 'center';
    for (const fl of state.floats) { ctx.fillStyle = '#090b12'; ctx.fillText(fl.text, Math.round(fl.x) + 1, Math.round(fl.y) + 1); ctx.fillStyle = fl.color; ctx.fillText(fl.text, Math.round(fl.x), Math.round(fl.y)); }

    if (state.argoMode) { ctx.fillStyle = 'rgba(14,165,233,0.12)'; ctx.fillRect(0, 0, MKD.W, MKD.H); ctx.font = 'bold 10px monospace'; ctx.fillStyle = '#38bdf8'; ctx.fillText('TOQUE NO MAPA PARA CHAMAR O USS ARGO', MKD.W / 2, 18); }
    else if (state.heroMoveMode && state.hero) { ctx.fillStyle = 'rgba(253,224,71,0.08)'; ctx.fillRect(0, 0, MKD.W, MKD.H); ctx.font = 'bold 10px monospace'; ctx.fillStyle = '#fde047'; ctx.fillText(`TOQUE NO MAPA PARA MOVER ${state.hero.def.name.toUpperCase()}`, MKD.W / 2, 18); }

    if (state.bannerTimer > 0) {
      ctx.save(); ctx.globalAlpha = Math.min(1, state.bannerTimer * 1.5);
      ctx.fillStyle = 'rgba(9,11,18,0.86)'; ctx.fillRect(44, 8, MKD.W - 88, 32);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1; ctx.strokeRect(44.5, 8.5, MKD.W - 89, 31);
      ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#fde047'; ctx.fillText(state.bannerText, MKD.W / 2, 22);
      ctx.font = '8px monospace'; ctx.fillStyle = '#e2e8f0'; ctx.fillText(state.bannerSub, MKD.W / 2, 34); ctx.restore();
    }
    if (state.empFlash > 0) { ctx.fillStyle = `rgba(239,68,68,${state.empFlash * 0.25})`; ctx.fillRect(0, 0, MKD.W, MKD.H); }
    ctx.restore();
  }

  function drawPixelCircle(cx, cy, r, fill, stroke) {
    ctx.beginPath(); ctx.arc(Math.round(cx), Math.round(cy), Math.round(r), 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }

  // ==================== MENU HERO + DUAL SKILL SELECTOR ====================
  function buildTowerBar() {
    const bar = $('tower-bar'); bar.innerHTML = '';
    for (const id of MKD.TOWER_ORDER) {
      const def = MKD.TOWERS[id], btn = document.createElement('button');
      btn.id = `build-${id}`; btn.className = 'tower-btn'; btn.type = 'button';
      const icon = document.createElement('canvas'); icon.width = 16; icon.height = 16; icon.className = 'tower-icon';
      const ictx = icon.getContext('2d'); ictx.imageSmoothingEnabled = false; ictx.drawImage(MKD.SPRITES[id][0], 0, 0);
      const n = document.createElement('span'); n.className = 'tower-name'; n.textContent = def.short;
      const c = document.createElement('span'); c.className = 'tower-cost'; c.textContent = `${def.cost}⚡`;
      btn.appendChild(icon); btn.appendChild(n); btn.appendChild(c);
      btn.addEventListener('click', () => { state.argoMode = false; state.heroMoveMode = false; state.selectedTower = null; state.selectedBuild = id; $('build-tip').textContent = `${def.name}: ${def.desc}`; MKD.Audio.play('place'); updateHUD(); });
      bar.appendChild(btn);
    }
  }

  function renderHeroSelector() {
    const row = $('hero-select-grid');
    if (!row) return;
    row.innerHTML = '';
    for (const id of MKD.HERO_ORDER) {
      const h = MKD.HEROES[id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-pick' + (state.selectedHeroId === id ? ' active' : '');
      btn.style.setProperty('--hc', h.color);

      // Show Tier 2 (evolved preview) on menu card so each Titan looks iconic!
      const sp = MKD.SPRITES[h.spriteKey][2].right[0];
      const cv = document.createElement('canvas');
      cv.width = sp.width; cv.height = sp.height; cv.className = 'hero-pick-sprite';
      const hctx = cv.getContext('2d'); hctx.imageSmoothingEnabled = false; hctx.drawImage(sp, 0, 0);

      const info = document.createElement('div');
      info.className = 'hero-pick-info';
      info.innerHTML = `
        <div class="hero-pick-name" style="color:${h.color}">${h.name}</div>
        <div class="hero-pick-role">HP ${h.hp} • ATK ${h.dmg}</div>
        <div class="hero-pick-skill">Evolui Nv.1 → Nv.10★</div>
      `;
      btn.appendChild(cv); btn.appendChild(info);
      btn.addEventListener('click', () => {
        state.selectedHeroId = id;
        MKD.Audio.play('place');
        renderHeroSelector();
      });
      row.appendChild(btn);
    }
    renderSkillSelector();
  }

  function renderSkillSelector() {
    const wrap = $('hero-skill-picker');
    if (!wrap) return;
    const h = MKD.HEROES[state.selectedHeroId] || MKD.HEROES.godzilla;
    $('skill-picker-label').textContent = `2. ESCOLHA A HABILIDADE ESPECIAL DE ${h.name.toUpperCase()} (2 OPÇÕES)`;
    wrap.innerHTML = '';
    for (const key of ['a', 'b']) {
      const sk = h.skills[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skill-pick' + (state.selectedSkillKey === key ? ' active' : '');
      btn.style.setProperty('--hc', h.color);
      btn.innerHTML = `
        <div class="skill-pick-top">
          <span class="skill-pick-name">★ ${sk.name}</span>
          <span class="skill-pick-cd">CD ${sk.cd}s</span>
        </div>
        <div class="skill-pick-desc">${sk.desc}</div>
      `;
      btn.addEventListener('click', () => {
        state.selectedSkillKey = key;
        MKD.Audio.play('place');
        renderSkillSelector();
      });
      wrap.appendChild(btn);
    }
  }

  function renderMenuCards() {
    const grid = $('map-cards'); grid.innerHTML = '';
    MKD.MAPS.forEach((m, idx) => {
      const card = document.createElement('button'); card.type = 'button'; card.className = 'map-card';
      const best = state.progress.bestWave[m.id] || 0, cleared = !!state.progress.cleared[m.id];
      const mini = document.createElement('canvas'); mini.width = MKD.W; mini.height = MKD.H; mini.className = 'map-thumb';
      const mctx = mini.getContext('2d'); mctx.imageSmoothingEnabled = false;
      mctx.drawImage(MKD.renderMapCanvas(m, MKD.buildMapGrid(m)), 0, 0);
      const meta = document.createElement('div'); meta.className = 'map-meta';
      meta.innerHTML = `<div class="map-title">${m.name} ${cleared ? '★' : ''}</div><div class="map-sub">${m.subtitle}</div><div class="map-best">${best > 0 ? `Recorde: Onda ${best}/${MKD.WAVES.length}` : 'Novo Setor Monarch'}</div>`;
      card.appendChild(mini); card.appendChild(meta);
      card.addEventListener('click', () => startMap(idx));
      grid.appendChild(card);
    });
  }

  function canvasCoords(ev) {
    const rect = canvas.getBoundingClientRect(), cx = ev.touches ? ev.touches[0].clientX : ev.clientX, cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return { x: ((cx - rect.left) / rect.width) * MKD.W, y: ((cy - rect.top) / rect.height) * MKD.H };
  }

  function loop(ts) { if (!lastTime) lastTime = ts; const dt = Math.min(0.05, (ts - lastTime) / 1000); lastTime = ts; update(dt); render(); requestAnimationFrame(loop); }

  global.handleAndroidBack = function () {
    if (state.dossierOpen) { closeDossier(); return true; }
    if (state.screen === 'play') {
      if (state.argoMode || state.heroMoveMode) { state.argoMode = false; state.heroMoveMode = false; updateHUD(); return true; }
      if (state.selectedTower) { state.selectedTower = null; updateHUD(); return true; }
      state.paused = !state.paused; $('pause-overlay').classList.toggle('hidden', !state.paused); return true;
    }
    if (state.screen === 'victory' || state.screen === 'gameover') { returnToMenu(); return true; }
    return false;
  };

  function init() {
    MKD.initSprites();
    canvas = $('game-canvas'); canvas.width = MKD.W; canvas.height = MKD.H;
    ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
    buildTowerBar(); renderHeroSelector(); renderMenuCards();

    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); const pt = canvasCoords(e); state.hoverTile = { c: Math.floor(pt.x / MKD.TILE), r: Math.floor(pt.y / MKD.TILE) }; handleCanvasTap(pt.x, pt.y); });
    canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const pt = canvasCoords(e); state.hoverTile = { c: Math.floor(pt.x / MKD.TILE), r: Math.floor(pt.y / MKD.TILE) }; } });
    canvas.addEventListener('pointerleave', () => { state.hoverTile = null; });

    $('btn-wave').addEventListener('click', startNextWave);
    $('btn-argo').addEventListener('click', () => { if (state.argoCharge < 100 && !state.argoMode) return; state.argoMode = !state.argoMode; state.heroMoveMode = false; state.selectedTower = null; MKD.Audio.play('place'); updateHUD(); });
    $('btn-hero-move').addEventListener('click', () => { if (!state.hero) return; state.heroMoveMode = !state.heroMoveMode; state.argoMode = false; state.selectedTower = null; if (state.heroMoveMode) $('build-tip').textContent = `Toque em qualquer ponto do mapa para mover ${state.hero.def.name}!`; MKD.Audio.play('place'); updateHUD(); });
    $('btn-hero-skill').addEventListener('click', triggerHeroAbility);
    $('btn-speed').addEventListener('click', () => { state.speed = state.speed === 1 ? 2 : 1; $('btn-speed').textContent = `${state.speed}x`; MKD.Audio.play('place'); });
    $('btn-mute').addEventListener('click', () => { MKD.Audio.setMuted(!MKD.Audio.isMuted()); $('btn-mute').textContent = MKD.Audio.isMuted() ? '🔇' : '🔊'; });
    $('btn-pause').addEventListener('click', () => { state.paused = !state.paused; $('pause-overlay').classList.toggle('hidden', !state.paused); });
    $('btn-resume').addEventListener('click', () => { state.paused = false; $('pause-overlay').classList.add('hidden'); });
    $('btn-restart').addEventListener('click', () => startMap(state.mapIndex));
    $('btn-menu').addEventListener('click', returnToMenu);

    $('btn-menu-dossier').addEventListener('click', () => openDossier('heroes'));
    $('btn-hud-dossier').addEventListener('click', () => openDossier('heroes'));
    $('btn-pause-dossier').addEventListener('click', () => { $('pause-overlay').classList.add('hidden'); openDossier('heroes'); });
    $('btn-close-dossier').addEventListener('click', closeDossier);
    $('tab-heroes').addEventListener('click', () => { state.dossierTab = 'heroes'; renderDossier(); });
    $('tab-towers').addEventListener('click', () => { state.dossierTab = 'towers'; renderDossier(); });
    $('tab-enemies').addEventListener('click', () => { state.dossierTab = 'enemies'; renderDossier(); });

    $('btn-upgrade').addEventListener('click', upgradeLv2);
    $('btn-branch-a').addEventListener('click', () => upgradeBranch('a'));
    $('btn-branch-b').addEventListener('click', () => upgradeBranch('b'));
    $('btn-repair').addEventListener('click', repairSelected);
    $('btn-rebuild').addEventListener('click', rebuildSelected);
    $('btn-sell').addEventListener('click', sellSelected);
    $('btn-target').addEventListener('click', cycleTargetMode);
    $('btn-close-insp').addEventListener('click', () => { state.selectedTower = null; updateHUD(); });

    $('btn-endless').addEventListener('click', () => { state.endless = true; state.screen = 'play'; $('result-overlay').classList.add('hidden'); showBanner('MODO INFINITO ATIVADO!', 'Sobreviva aos Titãs Ômega!', 2.6); updateHUD(); });
    $('btn-retry').addEventListener('click', () => startMap(state.mapIndex));
    $('btn-result-menu').addEventListener('click', returnToMenu);

    $('build-tip').textContent = `${MKD.TOWERS.maser.name}: ${MKD.TOWERS.maser.desc}`;
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
