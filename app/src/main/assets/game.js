/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v2.0) — Core Game Loop, New Titan Abilities & Dossier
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

  // ==================== GAME STATE ====================
  const state = {
    screen: 'menu', // 'menu' | 'play' | 'victory' | 'gameover'
    mapIndex: 0,
    mapDef: null,
    grid: null,
    mapCanvas: null,

    energy: 185,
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

    speed: 1,
    paused: false,
    dossierOpen: false,
    dossierTab: 'enemies', // 'enemies' | 'towers'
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

  // ==================== MONARCH DOSSIER / BESTIARY ====================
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
    if (state.screen === 'play') {
      state.paused = state.wasPausedBeforeDossier;
    }
  }

  function renderDossier() {
    const isEnemies = state.dossierTab === 'enemies';
    $('tab-enemies').classList.toggle('active', isEnemies);
    $('tab-towers').classList.toggle('active', !isEnemies);

    const list = $('dossier-grid');
    list.innerHTML = '';

    const totalKills = Object.values(state.progress.kills || {}).reduce((a, b) => a + b, 0);
    const seenTypes = Object.keys(state.progress.kills || {}).filter((k) => state.progress.kills[k] > 0).length;
    $('dossier-summary').textContent = `ARQUIVO MONARCH • ${MKD.TOWER_ORDER.length} DEFESAS • ${MKD.ENEMY_ORDER.length} KAIJUS • ABATES REGISTRADOS: ${totalKills} (${seenTypes}/${MKD.ENEMY_ORDER.length} ESPÉCIES)`;

    if (isEnemies) {
      for (const id of MKD.ENEMY_ORDER) {
        const def = MKD.ENEMIES[id];
        const d = def.dossier;
        const kills = state.progress.kills[id] || 0;

        const card = document.createElement('div');
        card.className = 'dossier-card' + (def.boss ? ' boss-card' : '');

        const portraitWrap = document.createElement('div');
        portraitWrap.className = 'dossier-portrait';
        portraitWrap.style.borderColor = d.color;

        const sp = MKD.SPRITES[id].right[0];
        const cv = document.createElement('canvas');
        cv.width = sp.width;
        cv.height = sp.height;
        cv.className = 'dossier-sprite';
        const sctx = cv.getContext('2d');
        sctx.imageSmoothingEnabled = false;
        sctx.drawImage(sp, 0, 0);
        portraitWrap.appendChild(cv);

        const body = document.createElement('div');
        body.className = 'dossier-body';
        body.innerHTML = `
          <div class="dossier-top">
            <span class="dossier-name">${def.name}</span>
            <span class="dossier-badge" style="color:${d.color};border-color:${d.color}">${d.threat}</span>
          </div>
          <div class="dossier-code">${d.code} • ABATES: ${kills}</div>
          <div class="dossier-stats">
            <span>HP ${def.hp}</span>
            <span>VEL ${def.speed}</span>
            <span>+${def.reward}⚡</span>
            ${def.armor ? `<span>ARM ${Math.round(def.armor * 100)}%</span>` : ''}
            ${def.flying ? '<span>VOADOR</span>' : '<span>TERRESTRE</span>'}
          </div>
          <div class="dossier-traits"><strong>Atributos:</strong> ${d.traits}</div>
          <div class="dossier-weak"><strong>Fraqueza:</strong> ${d.weakness}</div>
          <p class="dossier-lore">${d.lore}</p>
        `;

        card.appendChild(portraitWrap);
        card.appendChild(body);
        list.appendChild(card);
      }
    } else {
      for (const id of MKD.TOWER_ORDER) {
        const def = MKD.TOWERS[id];
        const d = def.dossier;
        const lv1 = def.levels[0];
        const lv3 = def.levels[2];

        const card = document.createElement('div');
        card.className = 'dossier-card';

        const portraitWrap = document.createElement('div');
        portraitWrap.className = 'dossier-portrait';
        portraitWrap.style.borderColor = def.color;

        const sp = MKD.SPRITES[id][0];
        const cv = document.createElement('canvas');
        cv.width = sp.width;
        cv.height = sp.height;
        cv.className = 'dossier-sprite';
        const sctx = cv.getContext('2d');
        sctx.imageSmoothingEnabled = false;
        sctx.drawImage(sp, 0, 0);
        portraitWrap.appendChild(cv);

        const body = document.createElement('div');
        body.className = 'dossier-body';
        body.innerHTML = `
          <div class="dossier-top">
            <span class="dossier-name">${def.name}</span>
            <span class="dossier-badge" style="color:${def.color};border-color:${def.color}">${def.cost}⚡</span>
          </div>
          <div class="dossier-code">${d.code} • ${d.role}</div>
          <div class="dossier-stats">
            <span>DANO ${lv1.dmg}→${lv3.dmg}</span>
            <span>ALC ${lv1.range}→${lv3.range}</span>
            <span>${def.canAir ? 'TERRA+AR' : 'TERRA'}</span>
          </div>
          <div class="dossier-traits"><strong>Evolução Máx:</strong> ${d.evoNote}</div>
          <p class="dossier-lore">${d.lore}</p>
        `;

        card.appendChild(portraitWrap);
        card.appendChild(body);
        list.appendChild(card);
      }
    }
  }

  // ==================== HUD & INSPECTOR ====================
  function updateHUD() {
    if (state.screen !== 'play') return;
    $('hud-energy').textContent = Math.floor(state.energy);
    $('hud-lives').textContent = state.lives;
    const waveLabel = state.endless
      ? `∞ ${state.wave}`
      : `${Math.max(1, state.wave)}/${MKD.WAVES.length}`;
    $('hud-wave').textContent = waveLabel;
    $('hud-score').textContent = state.score;

    const argoBtn = $('btn-argo');
    const pct = Math.min(100, Math.floor(state.argoCharge));
    $('argo-pct').textContent = state.argoMode ? 'TOQUE MAPA!' : `${pct}%`;
    argoBtn.disabled = pct < 100 && !state.argoMode;
    argoBtn.classList.toggle('ready', pct >= 100);
    argoBtn.classList.toggle('armed', state.argoMode);

    const waveBtn = $('btn-wave');
    if (!state.waveActive) {
      waveBtn.textContent = state.wave === 0 ? '▶ INICIAR ONDA 1' : `▶ ONDA ${state.wave + 1}`;
      waveBtn.classList.add('pulse');
    } else {
      waveBtn.textContent = `ONDA ${state.wave} ATIVA`;
      waveBtn.classList.remove('pulse');
    }

    for (const id of MKD.TOWER_ORDER) {
      const btn = $(`build-${id}`);
      if (!btn) continue;
      const def = MKD.TOWERS[id];
      btn.classList.toggle('active', state.selectedBuild === id && !state.argoMode);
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
    const lvl = def.levels[t.level];
    const next = def.levels[t.level + 1];
    $('insp-name').textContent = `${lvl.title} (Nv.${t.level + 1})`;
    $('insp-stats').textContent = `DANO ${Math.round(lvl.dmg)} • ALC ${lvl.range} • ${def.canAir ? 'TERRA+AR' : 'TERRA'}${t.buffed ? ' • ⚡MOTHRA' : ''}`;

    const upBtn = $('btn-upgrade');
    if (next) {
      upBtn.disabled = state.energy < lvl.upgradeCost;
      upBtn.textContent = `▲ EVOLUIR (${lvl.upgradeCost}⚡)`;
    } else {
      upBtn.disabled = true;
      upBtn.textContent = '★ NÍVEL MÁXIMO';
    }

    const sellVal = Math.floor(t.totalSpent * 0.7);
    $('btn-sell').textContent = `VENDER (+${sellVal}⚡)`;
    const modes = { first: '1º', strong: 'FORTE', near: 'PERTO' };
    $('btn-target').textContent = `ALVO: ${modes[t.targetMode]}`;
    $('build-tip').textContent = `Inspecionando ${def.name} — ${def.desc}`;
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

    $('menu-overlay').classList.add('hidden');
    $('result-overlay').classList.add('hidden');
    $('pause-overlay').classList.add('hidden');
    $('dossier-overlay').classList.add('hidden');
    $('game-shell').classList.remove('hidden');
    $('btn-speed').textContent = '1x';

    showBanner(state.mapDef.name.toUpperCase(), 'Posicione defesas e inicie a Onda 1!', 3.0);
    MKD.Audio.play('place');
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
        for (let i = 0; i < group.n; i++) {
          state.spawnQueue.push({ type: group.t, gap: group.gap, hpMult });
        }
      }
      showBanner(`ONDA ${state.wave}`, waveDef.label, 2.8);
      if (waveDef.boss) {
        MKD.Audio.play(waveDef.boss === 'DESTOROYAH' ? 'destoroyah' : (waveDef.boss === 'GIGAN' ? 'gigan' : 'boss'));
        state.shake = 12;
        haptic(130);
      } else {
        MKD.Audio.play('place');
      }
    } else {
      const extra = state.wave - MKD.WAVES.length;
      hpMult *= Math.pow(1.2, extra);
      const pool = ['skullcrawler', 'warbat', 'muto_male', 'muto_female', 'rodan', 'skar_king', 'destoroyah_agg'];
      const count = 14 + extra * 3;
      for (let i = 0; i < count; i++) {
        state.spawnQueue.push({
          type: pool[(i + state.wave) % pool.length],
          gap: Math.max(0.25, 0.68 - extra * 0.04),
          hpMult,
        });
      }
      if (state.wave % 2 === 0) {
        const bossPool = ['gigan', 'mechagodzilla', 'ghidorah', 'destoroyah'];
        const bType = bossPool[Math.floor(state.wave / 2) % bossPool.length];
        state.spawnQueue.push({ type: bType, gap: 1.5, hpMult });
        MKD.Audio.play(bType === 'destoroyah' ? 'destoroyah' : 'boss');
        haptic(120);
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
      type,
      name: def.name,
      x: overridePos ? overridePos.x : wp0[0] * T + T / 2 - 12,
      y: overridePos ? overridePos.y : wp0[1] * T + T / 2,
      wpIndex: overridePos ? overridePos.wpIndex : 1,
      dist: overridePos ? overridePos.dist : 0,
      hp: maxHp,
      maxHp,
      hpMult,
      speed: def.speed,
      reward: def.reward,
      damage: def.damage,
      flying: !!def.flying,
      boss: !!def.boss,
      armor: def.armor || 0,
      regen: def.regen || 0,
      emp: !!def.emp,
      giganLaser: !!def.giganLaser,
      microOxygen: !!def.microOxygen,
      splitOnHalf: !!def.splitOnHalf,
      hasSplit: false,
      abilityCd: 4.2,
      fireTrail: !!def.fireTrail,
      size: def.size || 16,
      scale: def.scale || 1,
      slowFactor: 1,
      slowTimer: 0,
      freezeTimer: 0,
      hitFlash: 0,
      facing: 'right',
      dead: false,
    });
  }

  // ==================== PLACE / UPGRADE / SELL TOWERS ====================
  function canPlace(c, r) {
    if (c < 0 || c >= MKD.COLS || r < 0 || r >= MKD.ROWS) return false;
    if (state.grid[r][c] !== 0) return false;
    if (state.towers.some((t) => t.c === c && t.r === r)) return false;
    return true;
  }

  function handleCanvasTap(px, py) {
    if (state.screen !== 'play' || state.paused) return;
    const T = MKD.TILE;
    const c = Math.floor(px / T);
    const r = Math.floor(py / T);
    if (c < 0 || c >= MKD.COLS || r < 0 || r >= MKD.ROWS) return;

    if (state.argoMode) {
      triggerArgoStrike(px, py);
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
      if (state.energy >= def.cost) {
        state.energy -= def.cost;
        const tower = {
          type: def.id,
          c,
          r,
          x: c * T + T / 2,
          y: r * T + T / 2,
          level: 0,
          cd: 0,
          fireAnim: 0,
          stunTimer: 0,
          buffed: false,
          buffMult: 1,
          targetMode: 'first',
          totalSpent: def.cost,
          facing: 'right',
        };
        state.towers.push(tower);
        state.selectedTower = tower;
        spawnBurst(tower.x, tower.y, def.color, 12);
        MKD.Audio.play('place');
        haptic(25);
        recomputeBuffs();
        updateHUD();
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
    for (const t of state.towers) {
      t.buffed = false;
      t.buffMult = 1;
    }
    for (const m of state.towers) {
      if (m.type !== 'mothra') continue;
      const lvl = MKD.TOWERS.mothra.levels[m.level];
      for (const other of state.towers) {
        if (other === m) continue;
        if (Math.hypot(other.x - m.x, other.y - m.y) <= lvl.buffRange) {
          other.buffed = true;
          other.buffMult = Math.max(other.buffMult, lvl.buffMult);
        }
      }
    }
  }

  function upgradeSelected() {
    const t = state.selectedTower;
    if (!t) return;
    const def = MKD.TOWERS[t.type];
    const cur = def.levels[t.level];
    if (!def.levels[t.level + 1] || state.energy < cur.upgradeCost) return;
    state.energy -= cur.upgradeCost;
    t.totalSpent += cur.upgradeCost;
    t.level++;
    const color = t.type === 'godzilla' && t.level === 2 ? '#f472b6' : (t.type === 'shimo' && t.level === 2 ? '#e0f2fe' : '#fde047');
    spawnBurst(t.x, t.y, color, 18);
    addFloat(t.x, t.y - 10, t.level === 2 ? 'EVOLUÍDO!' : `NV.${t.level + 1}!`, color);
    MKD.Audio.play('upgrade');
    haptic(40);
    recomputeBuffs();
    updateHUD();
  }

  function sellSelected() {
    const t = state.selectedTower;
    if (!t) return;
    const refund = Math.floor(t.totalSpent * 0.7);
    state.energy += refund;
    state.towers = state.towers.filter((x) => x !== t);
    state.selectedTower = null;
    spawnBurst(t.x, t.y, '#94a3b8', 10);
    addFloat(t.x, t.y - 6, `+${refund}⚡`, '#fde047');
    MKD.Audio.play('sell');
    recomputeBuffs();
    updateHUD();
  }

  function cycleTargetMode() {
    const t = state.selectedTower;
    if (!t) return;
    const order = ['first', 'strong', 'near'];
    t.targetMode = order[(order.indexOf(t.targetMode) + 1) % order.length];
    updateHUD();
  }

  // ==================== SPECIAL: USS ARGO AIR STRIKE ====================
  function triggerArgoStrike(tx, ty) {
    state.argoMode = false;
    state.argoCharge = 0;
    state.argoPlane = {
      x: -40,
      y: Math.max(24, Math.min(MKD.H - 24, ty)),
      targetX: tx,
      dropped: false,
    };
    MKD.Audio.play('argo');
    haptic(80);
    showBanner('USS ARGO EM ROTA!', 'Ataque Termonuclear ORCA!', 1.8);
    updateHUD();
  }

  function spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 18 + Math.random() * 56;
      state.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0.25 + Math.random() * 0.35, maxLife: 0.6, color, size: Math.random() > 0.5 ? 3 : 2,
      });
    }
  }

  function addFloat(x, y, text, color) {
    state.floats.push({ x, y, text, color: color || '#ffffff', life: 0.9 });
  }

  // ==================== DAMAGE & DEATH ====================
  function damageEnemy(e, rawDmg, opts) {
    if (e.dead) return;
    let dmg = rawDmg * (1 - (e.armor || 0));
    if (opts && opts.airBonus && e.flying) dmg *= opts.airBonus;
    e.hp -= dmg;
    e.hitFlash = 0.1;

    if (opts && opts.freezeDur) {
      e.freezeTimer = Math.max(e.freezeTimer, e.boss ? opts.freezeDur * 0.35 : opts.freezeDur);
    }
    if (opts && opts.slow) {
      const mult = e.boss ? 0.45 : 1;
      e.slowFactor = Math.min(e.slowFactor, 1 - opts.slow * mult);
      e.slowTimer = Math.max(e.slowTimer, (opts.slowDur || 2.0) * (e.boss ? 0.65 : 1));
    }

    // Destoroyah splits into Aggregate swarmers at 50% HP!
    if (e.splitOnHalf && !e.hasSplit && e.hp > 0 && e.hp <= e.maxHp * 0.5) {
      e.hasSplit = true;
      showBanner('DIVISÃO MICRO-OXIGÊNIO!', 'Destoroyah liberou Agregados!', 2.2);
      spawnBurst(e.x, e.y, '#db2777', 26);
      MKD.Audio.play('destoroyah');
      state.shake = 10;
      for (let i = 0; i < 3; i++) {
        spawnEnemy('destoroyah_agg', e.hpMult, {
          x: e.x + (i - 1) * 10,
          y: e.y + (i - 1) * 6,
          wpIndex: e.wpIndex,
          dist: e.dist,
        });
      }
    }

    if (e.hp <= 0) {
      e.dead = true;
      state.energy += e.reward;
      state.score += e.reward * 10;
      state.argoCharge = Math.min(100, state.argoCharge + (e.boss ? 40 : 4.5));
      state.progress.kills[e.type] = (state.progress.kills[e.type] || 0) + 1;
      saveProgress(state.progress);

      spawnBurst(e.x, e.y, e.boss ? '#fde047' : '#f97316', e.boss ? 34 : 12);
      addFloat(e.x, e.y - 8, `+${e.reward}⚡`, '#fde047');
      MKD.Audio.play(e.boss ? 'argo' : 'kill');
      if (e.boss) {
        state.shake = 12;
        haptic(140);
      }
      updateHUD();
    }
  }

  // ==================== UPDATE SIMULATION ====================
  function update(dt) {
    if (state.screen !== 'play' || state.paused) return;
    dt *= state.speed;
    state.tick += dt;
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);
    if (state.empFlash > 0) state.empFlash = Math.max(0, state.empFlash - dt * 2);
    if (state.bannerTimer > 0) state.bannerTimer = Math.max(0, state.bannerTimer - dt);

    if (state.waveActive && state.spawnQueue.length > 0) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const next = state.spawnQueue.shift();
        spawnEnemy(next.type, next.hpMult);
        state.spawnTimer = next.gap;
      }
    }

    if (state.argoPlane) {
      const p = state.argoPlane;
      p.x += 230 * dt;
      if (Math.random() < 0.7) {
        state.particles.push({ x: p.x - 10, y: p.y + 4, vx: -30, vy: (Math.random() - 0.5) * 14, life: 0.3, maxLife: 0.3, color: '#38bdf8', size: 2 });
      }
      if (!p.dropped && p.x >= p.targetX) {
        p.dropped = true;
        state.shake = 14;
        haptic(100);
        spawnBurst(p.targetX, p.y, '#38bdf8', 36);
        spawnBurst(p.targetX, p.y, '#fde047', 24);
        state.beams.push({ kind: 'nova', x: p.targetX, y: p.y, r: 84, color: '#38bdf8', life: 0.45, maxLife: 0.45 });
        for (const e of state.enemies) {
          if (!e.dead && Math.hypot(e.x - p.targetX, e.y - p.y) <= 88) {
            damageEnemy(e, 360 + state.wave * 34, {});
          }
        }
      }
      if (p.x > MKD.W + 60) state.argoPlane = null;
    }

    const wps = state.mapDef.waypoints;
    const T = MKD.TILE;
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.freezeTimer > 0) {
        e.freezeTimer = Math.max(0, e.freezeTimer - dt);
        continue; // Completely frozen by Shimo's Frostbite Blast!
      }
      if (e.slowTimer > 0) {
        e.slowTimer -= dt;
        if (e.slowTimer <= 0) e.slowFactor = 1;
      }
      if (e.regen && e.hp < e.maxHp) {
        e.hp = Math.min(e.maxHp, e.hp + e.regen * dt);
      }
      if (e.fireTrail && Math.random() < dt * 12) {
        state.particles.push({ x: e.x, y: e.y + 4, vx: (Math.random() - 0.5) * 10, vy: 8, life: 0.35, maxLife: 0.35, color: '#f97316', size: 2 });
      }
      if (e.microOxygen && Math.random() < dt * 10) {
        state.particles.push({ x: e.x + (Math.random() - 0.5) * 20, y: e.y + (Math.random() - 0.5) * 18, vx: 0, vy: -12, life: 0.4, maxLife: 0.4, color: '#db2777', size: 2 });
      }

      // Enemy special disruption abilities (EMP / Gigan Visor Laser / Destoroyah Micro-Oxygen Pulse)
      if (e.emp || e.giganLaser || e.microOxygen) {
        e.abilityCd -= dt;
        if (e.abilityCd <= 0) {
          e.abilityCd = e.microOxygen ? 4.8 : (e.giganLaser ? 4.5 : (e.boss ? 5.0 : 6.5));
          if (e.microOxygen) {
            state.beams.push({ kind: 'nova', x: e.x, y: e.y, r: 78, color: '#db2777', life: 0.35, maxLife: 0.35 });
            let hitAny = false;
            for (const t of state.towers) {
              if (Math.hypot(t.x - e.x, t.y - e.y) <= 78) {
                t.stunTimer = Math.max(t.stunTimer, 1.8);
                addFloat(t.x, t.y - 10, 'MICRO-O₂!', '#f472b6');
                hitAny = true;
              }
            }
            if (hitAny) state.empFlash = 0.5;
          } else {
            let nearest = null, bestD = e.giganLaser ? 85 : 70;
            for (const t of state.towers) {
              const d = Math.hypot(t.x - e.x, t.y - e.y);
              if (d < bestD) { bestD = d; nearest = t; }
            }
            if (nearest) {
              nearest.stunTimer = e.giganLaser ? 2.0 : (e.boss ? 2.2 : 1.4);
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
      const tx = targetWp[0] * T + T / 2;
      const ty = targetWp[1] * T + T / 2;
      const dx = tx - e.x, dy = ty - e.y;
      const d = Math.hypot(dx, dy);
      const step = e.speed * e.slowFactor * dt;

      if (Math.abs(dx) > 1) e.facing = dx >= 0 ? 'right' : 'left';

      if (d <= step) {
        e.x = tx; e.y = ty; e.dist += d; e.wpIndex++;
        if (e.wpIndex >= wps.length) {
          e.dead = true;
          state.lives = Math.max(0, state.lives - e.damage);
          state.shake = 10;
          haptic(90);
          MKD.Audio.play('hurt');
          addFloat(e.x - 16, e.y - 10, `-${e.damage} BASE`, '#ef4444');
          updateHUD();
          if (state.lives <= 0) {
            triggerEnd(false);
            return;
          }
        }
      } else {
        e.x += (dx / d) * step;
        e.y += (dy / d) * step;
        e.dist += step;
      }
    }

    // 4. Towers targeting & firing
    for (const t of state.towers) {
      if (t.fireAnim > 0) t.fireAnim = Math.max(0, t.fireAnim - dt * 4);
      if (t.stunTimer > 0) {
        t.stunTimer = Math.max(0, t.stunTimer - dt);
        continue;
      }
      if (t.cd > 0) {
        t.cd -= dt * t.buffMult;
        continue;
      }

      const def = MKD.TOWERS[t.type];
      const lvl = def.levels[t.level];

      let target = null, bestScore = -Infinity;
      for (const e of state.enemies) {
        if (e.dead || (e.flying && !def.canAir)) continue;
        const d = Math.hypot(e.x - t.x, e.y - t.y);
        if (d > lvl.range) continue;
        const sc = t.targetMode === 'first' ? e.dist : (t.targetMode === 'strong' ? e.hp : -d);
        if (sc > bestScore) { bestScore = sc; target = e; }
      }

      if (!target) continue;
      t.cd = lvl.rate;
      t.fireAnim = 1;
      t.facing = target.x >= t.x ? 'right' : 'left';

      if (t.type === 'godzilla') {
        const ang = Math.atan2(target.y - t.y, target.x - t.x);
        const len = lvl.range + 16;
        const ex = t.x + Math.cos(ang) * len;
        const ey = t.y + Math.sin(ang) * len;
        state.beams.push({ kind: 'atomic', x1: t.x, y1: t.y - 3, x2: ex, y2: ey, color: lvl.beamColor, width: t.level === 2 ? 7 : 5, life: 0.34, maxLife: 0.34 });
        for (const e of state.enemies) {
          if (!e.dead && pointToSegmentDist(e.x, e.y, t.x, t.y, ex, ey) <= 15) {
            damageEnemy(e, lvl.dmg, {});
            spawnBurst(e.x, e.y, lvl.beamColor, 5);
          }
        }
        state.shake = Math.max(state.shake, t.level === 2 ? 4 : 2.5);
        MKD.Audio.play('atomic');
      } else if (t.type === 'shimo') {
        // Shimo's Primordial Frostbite Blast — piercing freeze beam!
        const ang = Math.atan2(target.y - t.y, target.x - t.x);
        const len = lvl.range + 14;
        const ex = t.x + Math.cos(ang) * len;
        const ey = t.y + Math.sin(ang) * len;
        state.beams.push({ kind: 'atomic', x1: t.x, y1: t.y - 2, x2: ex, y2: ey, color: lvl.beamColor, width: t.level === 2 ? 6 : 4, life: 0.32, maxLife: 0.32 });
        for (const e of state.enemies) {
          if (!e.dead && pointToSegmentDist(e.x, e.y, t.x, t.y, ex, ey) <= 16) {
            damageEnemy(e, lvl.dmg, { slow: lvl.slow, slowDur: lvl.slowDur, freezeDur: lvl.freezeDur });
            spawnBurst(e.x, e.y, '#e0f2fe', 6);
          }
        }
        MKD.Audio.play('shimo');
      } else if (t.type === 'maser') {
        state.beams.push({ kind: 'line', x1: t.x, y1: t.y - 4, x2: target.x, y2: target.y, color: t.level === 2 ? '#a5f3fc' : '#38bdf8', width: t.level === 2 ? 3 : 2, life: 0.14, maxLife: 0.14 });
        damageEnemy(target, lvl.dmg, {});
        spawnBurst(target.x, target.y, '#38bdf8', 4);
        MKD.Audio.play('maser');
      } else if (t.type === 'cryo') {
        state.projectiles.push({ kind: 'cryo', x: t.x, y: t.y - 4, tx: target.x, ty: target.y, target, speed: 190, dmg: lvl.dmg, splash: lvl.splash, slow: lvl.slow, slowDur: lvl.slowDur, color: '#7dd3fc' });
        MKD.Audio.play('cryo');
      } else if (t.type === 'orca') {
        state.projectiles.push({ kind: 'orca', x: t.x, y: t.y - 5, tx: target.x, ty: target.y, target, speed: 155, dmg: lvl.dmg, splash: lvl.splash, color: '#f97316' });
        MKD.Audio.play('orca');
      } else if (t.type === 'kong') {
        state.projectiles.push({ kind: 'axe', x: t.x, y: t.y - 4, tx: target.x, ty: target.y, target, speed: 205, dmg: lvl.dmg, splash: lvl.splash, color: t.level === 2 ? '#fde047' : '#38bdf8', rot: 0 });
        MKD.Audio.play('kong');
      } else if (t.type === 'mothra') {
        state.projectiles.push({ kind: 'mothra', x: t.x, y: t.y - 6, tx: target.x, ty: target.y, target, speed: 215, dmg: lvl.dmg, airBonus: lvl.airBonus, color: '#fde047' });
        MKD.Audio.play('mothra');
      }
    }

    // 5. Projectiles
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      if (p.target && !p.target.dead) { p.tx = p.target.x; p.ty = p.target.y; }
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), step = p.speed * dt;
      if (p.rot !== undefined) p.rot += dt * 16;

      if (d <= step + 3) {
        if (p.splash) {
          spawnBurst(p.tx, p.ty, p.color, p.kind === 'orca' ? 14 : 9);
          state.beams.push({ kind: 'nova', x: p.tx, y: p.ty, r: p.splash, color: p.color, life: 0.22, maxLife: 0.22 });
          for (const e of state.enemies) {
            if (!e.dead && Math.hypot(e.x - p.tx, e.y - p.ty) <= p.splash) {
              if (p.kind === 'orca' && e.flying) continue;
              damageEnemy(e, p.dmg, { slow: p.slow, slowDur: p.slowDur });
            }
          }
        } else if (p.target && !p.target.dead) {
          spawnBurst(p.tx, p.ty, p.color, 6);
          damageEnemy(p.target, p.dmg, { airBonus: p.airBonus });
        }
        state.projectiles.splice(i, 1);
      } else {
        p.x += (dx / d) * step;
        p.y += (dy / d) * step;
      }
    }

    // 6. Cleanup & wave clear
    state.enemies = state.enemies.filter((e) => !e.dead);
    if (state.waveActive && state.spawnQueue.length === 0 && state.enemies.length === 0) {
      state.waveActive = false;
      const bonus = 25 + state.wave * 9;
      state.energy += bonus;
      state.score += bonus * 5;
      addFloat(MKD.W / 2, 46, `ONDA ${state.wave} LIMPA! +${bonus}⚡`, '#22c55e');

      const mapId = state.mapDef.id;
      state.progress.bestWave[mapId] = Math.max(state.progress.bestWave[mapId] || 0, state.wave);
      saveProgress(state.progress);

      if (!state.endless && state.wave >= MKD.WAVES.length) {
        state.progress.cleared[mapId] = true;
        saveProgress(state.progress);
        triggerEnd(true);
        return;
      }
      updateHUD();
    }

    for (let i = state.beams.length - 1; i >= 0; i--) { state.beams[i].life -= dt; if (state.beams[i].life <= 0) state.beams.splice(i, 1); }
    for (let i = state.particles.length - 1; i >= 0; i--) { const pt = state.particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt; if (pt.life <= 0) state.particles.splice(i, 1); }
    for (let i = state.floats.length - 1; i >= 0; i--) { const fl = state.floats[i]; fl.y -= 16 * dt; fl.life -= dt; if (fl.life <= 0) state.floats.splice(i, 1); }
  }

  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1, wx = px - x1, wy = py - y1, c1 = vx * wx + vy * wy;
    if (c1 <= 0) return Math.hypot(px - x1, py - y1);
    const c2 = vx * vx + vy * vy;
    if (c2 <= c1) return Math.hypot(px - x2, py - y2);
    const b = c1 / c2;
    return Math.hypot(px - (x1 + b * vx), py - (y1 + b * vy));
  }

  function triggerEnd(victory) {
    state.screen = victory ? 'victory' : 'gameover';
    MKD.Audio.play(victory ? 'win' : 'destoroyah');
    $('result-title').textContent = victory ? 'VITÓRIA DA MONARCH!' : 'BASE DESTRUÍDA!';
    $('result-title').style.color = victory ? '#fde047' : '#ef4444';
    $('result-sub').textContent = victory
      ? `Você derrotou Destoroyah em ${state.mapDef.name}! Pontuação: ${state.score}`
      : `Os Titãs romperam as defesas na Onda ${state.wave}. Pontuação: ${state.score}`;
    $('btn-endless').classList.toggle('hidden', !victory);
    $('result-overlay').classList.remove('hidden');
  }

  // ==================== RENDER PIXEL ART CANVAS ====================
  function render() {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    if (state.screen === 'menu') {
      ctx.fillStyle = '#090b12';
      ctx.fillRect(0, 0, MKD.W, MKD.H);
      return;
    }

    ctx.save();
    if (state.shake > 0.3) {
      ctx.translate(Math.round((Math.random() - 0.5) * state.shake), Math.round((Math.random() - 0.5) * state.shake));
    }

    ctx.drawImage(state.mapCanvas, 0, 0);

    // 2. Animated water shimmer & per-map living atmosphere
    const sh = Math.floor(state.tick * 4) % 4;
    ctx.fillStyle = state.mapDef.id === 'hollow' ? 'rgba(165,243,252,0.32)' : 'rgba(255,255,255,0.20)';
    for (const [wc, wr] of state.mapDef.waterTiles || []) {
      ctx.fillRect(wc * MKD.TILE + 3 + sh * 2, wr * MKD.TILE + 9, 6, 1);
      ctx.fillRect(wc * MKD.TILE + 14 - sh * 2, wr * MKD.TILE + 17, 5, 1);
    }

    // Animated Kaiju Breach Portal pulse at waypoint[0]
    const wp0 = state.mapDef.waypoints[0];
    const pPulse = 0.25 + 0.22 * Math.sin(state.tick * 5);
    ctx.fillStyle = `rgba(239,68,68,${pPulse.toFixed(2)})`;
    ctx.fillRect(wp0[0] * MKD.TILE, wp0[1] * MKD.TILE, MKD.TILE, MKD.TILE);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(wp0[0] * MKD.TILE + 2, wp0[1] * MKD.TILE + 4 + (Math.floor(state.tick * 12) % 14), 2, 3);

    // Map-specific animated landmarks (beacons, torches, pulsing crystals)
    const blink = Math.floor(state.tick * 3) % 2 === 0;
    for (const d of state.mapDef.decor || []) {
      const dx = d.c * MKD.TILE, dy = d.r * MKD.TILE;
      if (state.mapDef.id === 'tokyo' && (d.type === 'building' || d.type === 'tokyo_tower')) {
        if (blink) {
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(dx + (d.type === 'tokyo_tower' ? 11 : 17), dy + (d.type === 'tokyo_tower' ? 0 : 2), 2, 2);
        }
      } else if (state.mapDef.id === 'skull' && d.type === 'totem') {
        ctx.fillStyle = blink ? '#fde047' : '#f97316';
        ctx.fillRect(dx + 10, dy + (blink ? 0 : 1), 4, 3);
      } else if (state.mapDef.id === 'hollow' && (d.type === 'crystal' || d.type === 'crystal_pink' || d.type === 'monolith')) {
        const glowA = (0.12 + 0.1 * Math.sin(state.tick * 3.5 + d.c)).toFixed(2);
        ctx.fillStyle = d.type === 'crystal_pink' ? `rgba(244,114,182,${glowA})` : `rgba(56,189,248,${glowA})`;
        ctx.fillRect(dx + 2, dy + 2, 20, 20);
      }
    }

    // 3. Monarch Base HQ at final waypoint + animated radar beacon
    const lastWp = state.mapDef.waypoints[state.mapDef.waypoints.length - 1];
    if (MKD.SPRITES.base) {
      const bx = lastWp[0] * MKD.TILE - 4, by = lastWp[1] * MKD.TILE - 2;
      ctx.drawImage(MKD.SPRITES.base, bx, by);
      // Rotating subtle searchlight / radar glint on HQ dome
      ctx.fillStyle = blink ? '#a5f3fc' : '#38bdf8';
      ctx.fillRect(bx + 14, by, 2, 2);
    }

    if (state.selectedTower) {
      const st = state.selectedTower;
      const lvl = MKD.TOWERS[st.type].levels[st.level];
      drawPixelCircle(st.x, st.y, lvl.range, 'rgba(56,189,248,0.16)', '#38bdf8');
      if (st.type === 'mothra') drawPixelCircle(st.x, st.y, lvl.buffRange, 'rgba(253,224,71,0.10)', '#fde047');
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1;
      ctx.strokeRect(st.c * MKD.TILE + 0.5, st.r * MKD.TILE + 0.5, MKD.TILE - 1, MKD.TILE - 1);
    }

    if (state.hoverTile && state.selectedBuild && !state.argoMode) {
      const { c, r } = state.hoverTile;
      const def = MKD.TOWERS[state.selectedBuild];
      const ok = canPlace(c, r) && state.energy >= def.cost;
      drawPixelCircle(c * MKD.TILE + 12, r * MKD.TILE + 12, def.levels[0].range, ok ? 'rgba(34,197,94,0.14)' : 'rgba(239,68,68,0.14)', ok ? '#22c55e' : '#ef4444');
      ctx.fillStyle = ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.35)';
      ctx.fillRect(c * MKD.TILE + 1, r * MKD.TILE + 1, MKD.TILE - 2, MKD.TILE - 2);
    }

    const animFrame = Math.floor(state.tick * 4) % 2;
    for (const t of state.towers) {
      ctx.fillStyle = '#090b12';
      ctx.fillRect(t.c * MKD.TILE + 2, t.r * MKD.TILE + 17, 20, 5);
      ctx.fillStyle = t.level === 2 ? '#eab308' : '#334155';
      ctx.fillRect(t.c * MKD.TILE + 3, t.r * MKD.TILE + 18, 18, 3);
      if (t.buffed) {
        ctx.fillStyle = 'rgba(253,224,71,0.35)';
        ctx.fillRect(t.c * MKD.TILE + 3, t.r * MKD.TILE + 20, 18, 2);
      }

      let spList = MKD.SPRITES[t.type];
      if (t.level === 2 && MKD.SPRITES[t.type + 'Lv3']) spList = MKD.SPRITES[t.type + 'Lv3'];
      const sp = spList[t.fireAnim > 0.3 ? 1 : (t.type === 'mothra' ? animFrame : 0)];
      const bob = t.type === 'mothra' ? Math.round(Math.sin(state.tick * 6 + t.c) * 2) : 0;
      const sx = Math.round(t.x - sp.width / 2);
      const sy = Math.round(t.y - sp.height / 2 - 2 + bob);

      if (t.facing === 'left' && (t.type === 'godzilla' || t.type === 'kong' || t.type === 'shimo')) {
        ctx.save();
        ctx.translate(Math.round(t.x), 0);
        ctx.scale(-1, 1);
        ctx.drawImage(sp, -Math.round(sp.width / 2), sy);
        ctx.restore();
      } else {
        ctx.drawImage(sp, sx, sy);
      }

      for (let lv = 0; lv <= t.level; lv++) {
        ctx.fillStyle = t.level === 2 ? (t.type === 'shimo' ? '#e0f2fe' : '#f472b6') : '#fde047';
        ctx.fillRect(t.c * MKD.TILE + 4 + lv * 5, t.r * MKD.TILE + 1, 3, 3);
      }

      if (t.stunTimer > 0) {
        ctx.fillStyle = animFrame ? '#ef4444' : '#fde047';
        ctx.fillRect(t.x - 4, t.y - 10, 8, 2);
        ctx.fillRect(t.x - 1, t.y - 13, 2, 8);
      }
    }

    // 6. Enemies & Colossal Bosses (enlarged scale + unique Boss Auras!)
    const sorted = state.enemies.slice().sort((a, b) => (a.flying - b.flying) || (a.boss - b.boss) || (a.y - b.y));
    const walkFrame = Math.floor(state.tick * 6) % 2;
    for (const e of sorted) {
      const sp = MKD.SPRITES[e.type][e.facing][e.freezeTimer > 0 ? 0 : walkFrame];
      const sc = e.scale || 1;
      const drawW = Math.round(sp.width * sc);
      const drawH = Math.round(sp.height * sc);
      const flyOff = e.flying ? (e.boss ? -11 : -7) + Math.round(Math.sin(state.tick * 7 + e.dist * 0.1) * 2) : (e.boss ? -6 : 0);

      // Unique Colossal Boss Ground Auras!
      if (e.boss) {
        const auraR = Math.round(drawW * 0.45 + Math.sin(state.tick * 6) * 3);
        if (e.type === 'ghidorah') {
          drawPixelCircle(e.x, e.y + 4, auraR, 'rgba(245,158,11,0.14)', 'rgba(253,224,71,0.55)');
        } else if (e.type === 'destoroyah') {
          drawPixelCircle(e.x, e.y + 4, auraR, 'rgba(219,39,119,0.18)', 'rgba(244,63,94,0.65)');
        } else if (e.type === 'mechagodzilla') {
          drawPixelCircle(e.x, e.y + 4, auraR - 4, 'rgba(239,68,68,0.12)', 'rgba(239,68,68,0.45)');
        } else if (e.type === 'gigan') {
          drawPixelCircle(e.x, e.y + 4, auraR - 4, 'rgba(20,184,166,0.14)', 'rgba(244,63,94,0.5)');
        }
      }

      // Ground shadow scaled to enemy size
      ctx.fillStyle = e.boss ? 'rgba(0,0,0,0.56)' : 'rgba(0,0,0,0.42)';
      const shW = Math.round(drawW * 0.68);
      const shH = e.boss ? 7 : 4;
      ctx.fillRect(Math.round(e.x - shW / 2), Math.round(e.y + 5), shW, shH);

      const dx = Math.round(e.x - drawW / 2);
      const dy = Math.round(e.y - drawH / 2 + flyOff);
      ctx.drawImage(sp, dx, dy, drawW, drawH);

      // Solid ice block when frozen by Shimo!
      if (e.freezeTimer > 0) {
        ctx.fillStyle = 'rgba(186,230,253,0.52)';
        ctx.fillRect(dx, dy, drawW, drawH);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.strokeRect(dx + 0.5, dy + 0.5, drawW - 1, drawH - 1);
      } else if (e.slowTimer > 0) {
        ctx.fillStyle = 'rgba(125,211,252,0.36)';
        ctx.fillRect(dx + 2, dy + 2, drawW - 4, drawH - 4);
      }

      if (e.hitFlash > 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.48)';
        ctx.fillRect(dx + 2, dy + 2, drawW - 4, drawH - 4);
      }

      // Extra Boss Live FX (lightning bolts, saw sparks, micro-oxygen glow)
      if (e.type === 'ghidorah' && Math.random() < 0.55) {
        ctx.fillStyle = Math.random() > 0.35 ? '#fde047' : '#a855f7';
        const lx = Math.round(e.x + (Math.random() - 0.5) * drawW);
        const ly = Math.round(e.y - 10 + (Math.random() - 0.5) * drawH * 0.7);
        ctx.fillRect(lx, ly, 2, 7);
        ctx.fillRect(lx + 2, ly + 4, 3, 2);
      } else if (e.type === 'destoroyah' && Math.random() < 0.5) {
        ctx.fillStyle = Math.random() > 0.4 ? '#f472b6' : '#fde047';
        ctx.fillRect(Math.round(e.x + (Math.random() - 0.5) * drawW * 0.8), Math.round(dy + Math.random() * drawH), 2, 2);
      } else if (e.type === 'gigan' && Math.random() < 0.45) {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(Math.round(e.x + (e.facing === 'right' ? 4 : -6)), Math.round(e.y - 2 + (Math.random() - 0.5) * 6), 2, 2);
      }

      // Health bar (extra wide & bold for colossal bosses!)
      const barW = e.boss ? Math.max(36, Math.round(drawW * 0.78)) : 14;
      const barH = e.boss ? 4 : 2;
      const bx = Math.round(e.x - barW / 2);
      const by = Math.max(2, dy - (e.boss ? 7 : 4));
      ctx.fillStyle = '#090b12';
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      const ratio = Math.max(0, e.hp / e.maxHp);
      ctx.fillStyle = e.boss ? (e.type === 'destoroyah' ? '#f43f5e' : (e.type === 'gigan' ? '#14b8a6' : '#f59e0b')) : (ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#eab308' : '#ef4444'));
      ctx.fillRect(bx, by, Math.ceil(barW * ratio), barH);
    }

    // 6.5 Atmospheric Foreground Weather / Energy Motes (subtle, non-intrusive!)
    if (state.mapDef.id === 'tokyo') {
      // Subtle cyberpunk night drizzle streaks
      ctx.fillStyle = 'rgba(148,163,184,0.16)';
      for (let i = 0; i < 18; i++) {
        const rx = ((i * 97 + Math.floor(state.tick * 70)) % MKD.W);
        const ry = ((i * 53 + Math.floor(state.tick * 150)) % MKD.H);
        ctx.fillRect(rx, ry, 1, 5);
      }
    } else if (state.mapDef.id === 'skull') {
      // Glowing golden jungle fireflies drifting softly
      for (let i = 0; i < 12; i++) {
        const fx = Math.round((i * 43 + Math.sin(state.tick * 1.2 + i) * 18 + MKD.W) % MKD.W);
        const fy = Math.round((i * 29 + Math.cos(state.tick * 0.9 + i * 2) * 12 + MKD.H) % MKD.H);
        const alpha = (0.28 + 0.35 * Math.abs(Math.sin(state.tick * 2.5 + i))).toFixed(2);
        ctx.fillStyle = `rgba(253,224,71,${alpha})`;
        ctx.fillRect(fx, fy, 2, 2);
      }
    } else if (state.mapDef.id === 'hollow') {
      // Rising anti-gravity Hollow Earth energy motes (cyan & magenta)
      for (let i = 0; i < 16; i++) {
        const mx = Math.round((i * 37 + Math.sin(state.tick + i) * 8 + MKD.W) % MKD.W);
        const my = Math.round((MKD.H - ((i * 41 + state.tick * 24) % MKD.H)));
        ctx.fillStyle = i % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(244,114,182,0.45)';
        ctx.fillRect(mx, my, 2, 2);
      }
    }

    for (const b of state.beams) {
      const alpha = Math.max(0, b.life / b.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (b.kind === 'atomic') {
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width + 3;
        ctx.beginPath();
        ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
        ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(2, b.width - 3);
        ctx.beginPath();
        ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
        ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
        ctx.stroke();
      } else if (b.kind === 'line') {
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width;
        ctx.beginPath();
        ctx.moveTo(Math.round(b.x1), Math.round(b.y1));
        ctx.lineTo(Math.round(b.x2), Math.round(b.y2));
        ctx.stroke();
      } else if (b.kind === 'nova') {
        drawPixelCircle(b.x, b.y, b.r * (1.2 - alpha * 0.6), null, b.color);
      }
      ctx.restore();
    }

    for (const p of state.projectiles) {
      const px = Math.round(p.x), py = Math.round(p.y);
      ctx.fillStyle = '#090b12'; ctx.fillRect(px - 3, py - 3, 6, 6);
      ctx.fillStyle = p.color; ctx.fillRect(px - 2, py - 2, 4, 4);
      if (p.kind === 'axe') { ctx.fillStyle = '#ffffff'; ctx.fillRect(px - 1, py - 3, 2, 6); }
    }

    if (state.argoPlane && MKD.SPRITES.argo) {
      const p = state.argoPlane;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(Math.round(p.x - 10), Math.round(p.y + 16), 24, 6);
      ctx.drawImage(MKD.SPRITES.argo, Math.round(p.x - 13), Math.round(p.y - 7));
    }

    for (const pt of state.particles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    for (const fl of state.floats) {
      ctx.fillStyle = '#090b12';
      ctx.fillText(fl.text, Math.round(fl.x) + 1, Math.round(fl.y) + 1);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, Math.round(fl.x), Math.round(fl.y));
    }

    if (state.argoMode) {
      ctx.fillStyle = 'rgba(14,165,233,0.12)';
      ctx.fillRect(0, 0, MKD.W, MKD.H);
      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('TOQUE NO MAPA PARA CHAMAR O USS ARGO', MKD.W / 2, 18);
    }

    if (state.bannerTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.bannerTimer * 1.5);
      ctx.fillStyle = 'rgba(9,11,18,0.84)';
      ctx.fillRect(70, 8, MKD.W - 140, 32);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.strokeRect(70.5, 8.5, MKD.W - 141, 31);
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.fillText(state.bannerText, MKD.W / 2, 22);
      ctx.font = '8px monospace';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(state.bannerSub, MKD.W / 2, 34);
      ctx.restore();
    }

    if (state.empFlash > 0) {
      ctx.fillStyle = `rgba(239,68,68,${state.empFlash * 0.25})`;
      ctx.fillRect(0, 0, MKD.W, MKD.H);
    }

    ctx.restore();
  }

  function drawPixelCircle(cx, cy, r, fill, stroke) {
    ctx.beginPath();
    ctx.arc(Math.round(cx), Math.round(cy), Math.round(r), 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }

  // ==================== BUILD UI CARDS & MENU HERO ====================
  function buildTowerBar() {
    const bar = $('tower-bar');
    bar.innerHTML = '';
    for (const id of MKD.TOWER_ORDER) {
      const def = MKD.TOWERS[id];
      const btn = document.createElement('button');
      btn.id = `build-${id}`;
      btn.className = 'tower-btn';
      btn.type = 'button';

      const icon = document.createElement('canvas');
      icon.width = 16; icon.height = 16; icon.className = 'tower-icon';
      const ictx = icon.getContext('2d');
      ictx.imageSmoothingEnabled = false;
      ictx.drawImage(MKD.SPRITES[id][0], 0, 0);

      const nameEl = document.createElement('span');
      nameEl.className = 'tower-name';
      nameEl.textContent = def.short;

      const costEl = document.createElement('span');
      costEl.className = 'tower-cost';
      costEl.textContent = `${def.cost}⚡`;

      btn.appendChild(icon);
      btn.appendChild(nameEl);
      btn.appendChild(costEl);

      btn.addEventListener('click', () => {
        state.argoMode = false;
        state.selectedTower = null;
        state.selectedBuild = id;
        $('build-tip').textContent = `${def.name}: ${def.desc}`;
        MKD.Audio.play('place');
        updateHUD();
      });

      bar.appendChild(btn);
    }
  }

  function renderMenuCards() {
    const grid = $('map-cards');
    grid.innerHTML = '';
    MKD.MAPS.forEach((m, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'map-card';
      const best = state.progress.bestWave[m.id] || 0;
      const cleared = !!state.progress.cleared[m.id];

      const mini = document.createElement('canvas');
      mini.width = MKD.W; mini.height = MKD.H; mini.className = 'map-thumb';
      const mctx = mini.getContext('2d');
      mctx.imageSmoothingEnabled = false;
      mctx.drawImage(MKD.renderMapCanvas(m, MKD.buildMapGrid(m)), 0, 0);

      const meta = document.createElement('div');
      meta.className = 'map-meta';
      meta.innerHTML = `
        <div class="map-title">${m.name} ${cleared ? '★' : ''}</div>
        <div class="map-sub">${m.subtitle}</div>
        <div class="map-best">${best > 0 ? `Recorde: Onda ${best}/${MKD.WAVES.length}` : 'Novo Setor Monarch'}</div>
      `;

      card.appendChild(mini);
      card.appendChild(meta);
      card.addEventListener('click', () => startMap(idx));
      grid.appendChild(card);
    });

    // Hero pixel banner: Kong, Shimo, Godzilla + Mothra vs Gigan, Ghidorah & Destoroyah!
    const heroCanvas = $('menu-hero');
    if (heroCanvas) {
      const hctx = heroCanvas.getContext('2d');
      hctx.imageSmoothingEnabled = false;
      hctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      hctx.drawImage(MKD.SPRITES.kong[0], 2, 20, 18, 18);
      hctx.drawImage(MKD.SPRITES.shimo[1], 20, 22, 18, 18);
      hctx.drawImage(MKD.SPRITES.godzilla[1], 38, 14, 22, 22);
      hctx.drawImage(MKD.SPRITES.mothra[0], 66, 2, 16, 16);
      // Atomic beam clash
      hctx.fillStyle = '#38bdf8';
      hctx.fillRect(58, 23, 38, 3);
      hctx.fillStyle = '#ffffff';
      hctx.fillRect(58, 24, 38, 1);
      // Enemies right side: Gigan & Destoroyah!
      hctx.drawImage(MKD.SPRITES.gigan.left[0], 92, 16, 22, 22);
      hctx.drawImage(MKD.SPRITES.destoroyah.left[0], 112, 4, 34, 34);
    }
  }

  function canvasCoords(ev) {
    const rect = canvas.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * MKD.W,
      y: ((clientY - rect.top) / rect.height) * MKD.H,
    };
  }

  function loop(ts) {
    if (!lastTime) lastTime = ts;
    const dt = Math.min(0.05, (ts - lastTime) / 1000);
    lastTime = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  global.handleAndroidBack = function () {
    if (state.dossierOpen) {
      closeDossier();
      return true;
    }
    if (state.screen === 'play') {
      if (state.argoMode) { state.argoMode = false; updateHUD(); return true; }
      if (state.selectedTower) { state.selectedTower = null; updateHUD(); return true; }
      state.paused = !state.paused;
      $('pause-overlay').classList.toggle('hidden', !state.paused);
      return true;
    }
    if (state.screen === 'victory' || state.screen === 'gameover') {
      returnToMenu();
      return true;
    }
    return false;
  };

  function init() {
    MKD.initSprites();
    canvas = $('game-canvas');
    canvas.width = MKD.W;
    canvas.height = MKD.H;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    buildTowerBar();
    renderMenuCards();

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const pt = canvasCoords(e);
      state.hoverTile = { c: Math.floor(pt.x / MKD.TILE), r: Math.floor(pt.y / MKD.TILE) };
      handleCanvasTap(pt.x, pt.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') {
        const pt = canvasCoords(e);
        state.hoverTile = { c: Math.floor(pt.x / MKD.TILE), r: Math.floor(pt.y / MKD.TILE) };
      }
    });
    canvas.addEventListener('pointerleave', () => { state.hoverTile = null; });

    $('btn-wave').addEventListener('click', startNextWave);
    $('btn-argo').addEventListener('click', () => {
      if (state.argoCharge < 100 && !state.argoMode) return;
      state.argoMode = !state.argoMode;
      state.selectedTower = null;
      MKD.Audio.play('place');
      updateHUD();
    });
    $('btn-speed').addEventListener('click', () => {
      state.speed = state.speed === 1 ? 2 : 1;
      $('btn-speed').textContent = `${state.speed}x`;
      MKD.Audio.play('place');
    });
    $('btn-mute').addEventListener('click', () => {
      MKD.Audio.setMuted(!MKD.Audio.isMuted());
      $('btn-mute').textContent = MKD.Audio.isMuted() ? '🔇' : '🔊';
    });
    $('btn-pause').addEventListener('click', () => {
      state.paused = !state.paused;
      $('pause-overlay').classList.toggle('hidden', !state.paused);
    });
    $('btn-resume').addEventListener('click', () => {
      state.paused = false;
      $('pause-overlay').classList.add('hidden');
    });
    $('btn-restart').addEventListener('click', () => startMap(state.mapIndex));
    $('btn-menu').addEventListener('click', returnToMenu);

    // Dossier buttons & tabs
    $('btn-menu-dossier').addEventListener('click', () => openDossier('enemies'));
    $('btn-hud-dossier').addEventListener('click', () => openDossier('enemies'));
    $('btn-pause-dossier').addEventListener('click', () => {
      $('pause-overlay').classList.add('hidden');
      openDossier('enemies');
    });
    $('btn-close-dossier').addEventListener('click', closeDossier);
    $('tab-enemies').addEventListener('click', () => { state.dossierTab = 'enemies'; renderDossier(); });
    $('tab-towers').addEventListener('click', () => { state.dossierTab = 'towers'; renderDossier(); });

    $('btn-upgrade').addEventListener('click', upgradeSelected);
    $('btn-sell').addEventListener('click', sellSelected);
    $('btn-target').addEventListener('click', cycleTargetMode);
    $('btn-close-insp').addEventListener('click', () => { state.selectedTower = null; updateHUD(); });

    $('btn-endless').addEventListener('click', () => {
      state.endless = true;
      state.screen = 'play';
      $('result-overlay').classList.add('hidden');
      showBanner('MODO INFINITO ATIVADO!', 'Sobreviva aos Titãs Ômega!', 2.6);
      updateHUD();
    });
    $('btn-retry').addEventListener('click', () => startMap(state.mapIndex));
    $('btn-result-menu').addEventListener('click', returnToMenu);

    $('build-tip').textContent = `${MKD.TOWERS.maser.name}: ${MKD.TOWERS.maser.desc}`;
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
