/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v4.0) — Ultra-Detailed Pixel Art Sprite Engine
   - 6 Human Monarch Towers (base + Lv3A + Lv3B + Smoking Ruin Sprite!)
   - 4 Allied Titan Heroes x 4 Visual Evolution Tiers (Lv1, Lv3, Lv6, Lv10 ULTIMATE!)
   - 7 Kaiju Enemies + 4 Colossal Bosses (Gigan, Mechagodzilla, Ghidorah, Destoroyah)
   ========================================================================== */
(function (global) {
  'use strict';

  const MKD = (global.MKD = global.MKD || {});

  const PAL = {
    '.': null,
    'K': '#090b12', 'k': '#161b29', 'g': '#374151', 's': '#64748b', 'S': '#94a3b8', 'L': '#cbd5e1', 'w': '#e2e8f0', 'W': '#ffffff',
    'd': '#1e293b', 'D': '#334155', 'b': '#0ea5e9', 'B': '#38bdf8', 'C': '#a5f3fc',
    'm': '#831843', 'p': '#db2777', 'P': '#f472b6', 'M': '#fbcfe8',
    'x': '#3b0712', 'q': '#6b0f1a', 'r': '#991b1b', 'R': '#ef4444', 'o': '#ea580c', 'O': '#f97316', 'y': '#eab308', 'Y': '#fde047',
    'n': '#3f2310', 'N': '#6b3a1e', 't': '#9a5b32', 'v': '#14532d', 'V': '#22c55e',
    'c': '#115e59', 'z': '#0f766e', 'Z': '#14b8a6', 'T': '#5eead4',
    'i': '#0284c7', 'I': '#7dd3fc', 'f': '#cbd5e1', 'F': '#e0f2fe',
    'u': '#6d28d9', 'U': '#a855f7', 'e': '#4c1d95',
    'j': '#78350f', 'a': '#b45309', 'A': '#f59e0b', 'h': '#d6d3d1', 'H': '#fafaf9',
  };

  function makeSprite(rows, paletteOverride) {
    const h = rows.length, w = rows[0].length;
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const pal = paletteOverride ? Object.assign({}, PAL, paletteOverride) : PAL;
    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < row.length; x++) {
        const col = pal[row[x]];
        if (col) { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); }
      }
    }
    return canvas;
  }

  function flipH(src) {
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.translate(src.width, 0); ctx.scale(-1, 1);
    ctx.drawImage(src, 0, 0);
    return c;
  }

  function makeCanvasSprite(w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const px = (x, y, col, rw, rh) => { ctx.fillStyle = col; ctx.fillRect(Math.round(x), Math.round(y), rw || 1, rh || 1); };
    const poly = (pts, col) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath(); ctx.fill();
    };
    drawFn(px, poly, ctx);
    return c;
  }

  // ==================== 6 HUMAN MONARCH TOWERS + RUINED SPRITES ====================
  const TOWER_RUIN_1 = [
    '................','................','................','.....KK.........',
    '....KggK....K...','...KgdgK...KoK..','..KgddgKKKKOYK..','..KddggKggKOoK..',
    '.KKddgKgggggKK..','.KdkdKgssgggdK..','.KdkdKggggdgdK..','.KddggggggggdK..',
    '.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const TOWER_RUIN_2 = [
    '................','................','......K.........','.....KggK.......',
    '....KgdgK..KoK..','...KgddgKKKOYK..','..KddggKggKYOK..','..KddgKgggggKK..',
    '.KKddgKgggggdK..','.KdkdKgssgggdK..','.KdkdKggggdgdK..','.KddggggggggdK..',
    '.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................',
  ];

  const MASER_BASE = ['................','.....KKKKKK.....','....KssSSssK....','...KsKBBBBKsK...','...KsKBCCBKsK...','..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSssSSssSgK..','..KggKKKKKKggK..','.KKddKggggKddKK.','.KdkdKgsSgKdkdK.','.KdkdKggggKdkdK.','.KKddKKKKKKddKK.','..KKKKKKKKKKKK..','................','................'];
  const MASER_3A = ['..KK........KK..','.KCCK.KKKK.KCCK.','.KBBKKsSSsKKBBK.','..KBsKBBBBKsBK..','..KgsKBWWBKgsk..','..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSssBBssSgK..','..KggKKKKKKggK..','.KKddKggggKddKK.','.KdkdKgsSgKdkdK.','.KdkdKggggKdkdK.','.KKddKKKKKKddKK.','..KKKKKKKKKKKK..','................','................'];
  const MASER_3B = ['....KKKKKKKK....','...KYYBBBBYYK...','..KYsKBWWBKsYK..','..KYsKBCCBKsYK..','..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSYsSSsYSgK..','..KggKKKKKKggK..','.KKddKggggKddKK.','.KdkdKgYYgKdkdK.','.KdkdKggggKdkdK.','.KKddKKKKKKddKK.','..KKKKKKKKKKKK..','................','................','................'];
  const CRYO_BASE = ['................','......KCCK......','.....KCICCK.....','....KIiCCiIK....','...KIiiCCiiIK...','...KiiKKKKiiK...','..KssKIiiIKssK..','..KsSKIIIIKSsK..','..KggKKKKKKggK..','.KggdKiiIIKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.','..KKddggggddKK..','...KKKKKKKKKK...','................','................'];
  const CRYO_3A = ['......KWWK......','.....KWCWCK.....','....KCIWWICK....','...KCIiWWiICK...','..KCIiiCCiiICK..','..KssKKKKKKssK..','..KsSKCCCCKSsK..','..KggKKKKKKggK..','.KggdKCCCCKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.','..KKddggggddKK..','...KKKKKKKKKK...','................','................','................'];
  const CRYO_3B = ['....KK....KK....','...KCCK..KCCK...','..KCIIKKKKIICK..','..KIIuKWWKuIIK..','..KuuKKKKKKuuK..','..KssKIUUUKssK..','..KsSKIIIIKSsK..','..KggKKKKKKggK..','.KggdKuuUUKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.','..KKddggggddKK..','...KKKKKKKKKK...','................','................','................'];
  const ORCA_BASE = ['................','...KKK....KKK...','..KRRRK..KRRRK..','..KggRK..KgRRK..','..KgggKKKKgggK..','..KgsSKYYKSsgK..','..KgssKyyKssgK..','.KKgggKKKKgggKK.','.KddggssssggddK.','.KdkdgYKKYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................'];
  const ORCA_3A = ['..KKK..KK..KKK..','.KOOOKKRRKKOOOK.','.KggOKKggKKOggK.','..KgggKKKKgggK..','..KgsSKYYKSsgK..','..KgssKyyKssgK..','.KKgggKKKKgggKK.','.KddggssssggddK.','.KdkdgYOOYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................','................'];
  const ORCA_3B = ['.....KKKKKK.....','....KPPWWPPK....','...KPggggggPK...','...KPgPPPPgPK...','..KssKggggKssK..','..KsSKgYYgKSsK..','.KKgggKKKKgggKK.','.KddggssssggddK.','.KdkdgPKKPgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................','................'];
  const RAIL_BASE = ['................','......KKKK......','.....KsSSsK.....','.....KgBBgK.....','....KKgBBgKK....','...KssgBBgssK...','..KsSSgBBgSSsK..','..KgggKKKKgggK..','.KKddgssssgddKK.','.KdkdgBBBBgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................'];
  const RAIL_3A = ['......KCCK......','.....KsWWsK.....','.....KgCCgK.....','.....KgBBgK.....','....KKgBBgKK....','...KssgCCgssK...','..KsSSgBBgSSsK..','..KgggKKKKgggK..','.KKddgssssgddKK.','.KdkdgCCCCgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................'];
  const RAIL_3B = ['....KK.KK.KK....','...KsSKsSKsSK...','...KgYKgYKgYK...','...KgggKKgggK...','..KssgYYYYgssK..','..KsSSggggSSsK..','..KgggKKKKgggK..','.KKddgssssgddKK.','.KdkdgYYYYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................','................'];
  const SAM_BASE = ['................','....KK....KK....','...KVVKKKKVVK...','..KgVgsSSsgVgK..','..KggKRRRRKggK..','..KgSKRYYRKSgK..','..KggKKKKKKggK..','.KKddKssssKddKK.','.KdkdKsVVsKdkdK.','.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..','...KKKKKKKKKK...','................','................','................'];
  const SAM_3A = ['..KK.KK..KK.KK..','.KRRKRRKKRRKRRK.','.KgVgsSSSSsgVgK.','..KggKYYYYKggK..','..KgSKRVVRKSgK..','..KggKKKKKKggK..','.KKddKssssKddKK.','.KdkdKsVVsKdkdK.','.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..','...KKKKKKKKKK...','................','................','................','................'];
  const SAM_3B = ['......KKKK......','.....KRRRRK.....','....KRRYYRRK....','....KssBBssK....','...KsSKBBKSsK...','..KggKKKKKKggK..','.KKddKssssKddKK.','.KdkdKsBBsKdkdK.','.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..','...KKKKKKKKKK...','................','................','................','................'];
  const RADAR_BASE = ['................','.......KK.......','......KYYK......','....KKKggKKK....','...KssSYYSSsK...','..KsSssYYssSsK..','...KKggggggKK...','.....KggggK.....','...KKgsSSsgKK...','..KddgSyySgddK..','..KdkdggggdgdK..','..KddggggggddK..','..KKddddddddKK..','...KKKKKKKKKK...','................','................'];
  const RADAR_3A = ['......KWWK......','...KKKKYYKKKK...','..KYYsSYYSSYYK..','.KYsSssWWssSsYK.','..KYYggggggYYK..','....KKggggKK....','...KKgsYYsgKK...','..KddgSyySgddK..','..KdkdggggdgdK..','..KddggggggddK..','..KKddddddddKK..','...KKKKKKKKKK...','................','................','................','................'];
  const RADAR_3B = ['.....KKKKKK.....','....KPCCCCPK....','...KPCWWWWCPK...','...KPCCCCCCPK...','..KssKKKKKKssK..','..KsSKPPPPKSsK..','..KggKKKKKKggK..','..KddgSCCSgddK..','..KdkdggggdgdK..','..KddggggggddK..','..KKddddddddKK..','...KKKKKKKKKK...','................','................','................','................'];

  // =========================================================================
  // 4 ALLIED TITAN HEROES x 4 EVOLUTION TIERS (tier 0=Lv1, 1=Lv3, 2=Lv6, 3=Lv10 ULTIMATE!)
  // =========================================================================

  // HERO 1: GODZILLA (Tier 0: Simple Charcoal | Tier 1: Atomic Blue Spines | Tier 2: Evolved Pink | Tier 3: BURNING ULTIMATE!)
  function buildHeroGodzilla(tier, frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1;
      const step = f ? 1 : 0;

      // Color schemes by evolution tier!
      const bodyDark = tier === 3 ? '#581c0c' : '#1e293b';
      const bodyMid = tier === 3 ? '#9a3412' : (tier === 2 ? '#334155' : '#293548');
      const scaleHi = tier === 3 ? '#ea580c' : '#475569';
      const spineOuter = tier === 0 ? '#475569' : (tier === 1 ? '#0ea5e9' : (tier === 2 ? '#db2777' : '#f97316'));
      const spineInner = tier === 0 ? '#64748b' : (tier === 1 ? (f ? '#ffffff' : '#a5f3fc') : (tier === 2 ? (f ? '#ffffff' : '#f472b6') : (f ? '#ffffff' : '#fde047')));
      const eyeCol = tier === 0 ? '#fde047' : (tier === 1 ? '#38bdf8' : (tier === 2 ? '#f472b6' : '#ffffff'));

      // Sweeping Tail (longer & glowing at higher tiers!)
      px(0, 21 + step, '#090b12', 12, 5);
      px(1, 22 + step, bodyDark, 10, 3);
      px(2, 22 + step, bodyMid, 7, 1);
      if (tier >= 2) px(1, 21 + step, spineOuter, 3, 2); // tail crystal/flame spikes!

      // Dorsal Spines (Small/simple at Lv1 -> Bigger glowing at Lv3 -> Jagged Pink at Lv6 -> Massive Blazing Crown at Lv10!)
      const spSize = tier === 0 ? 0 : (tier === 1 ? 1 : (tier === 2 ? 2 : 3));
      const spines = [
        [9, 4, 3 + spSize, 4],
        [7, 8, 4 + spSize, 4],
        [6, 13, 4 + spSize, 4],
        [6, 18, 4 + spSize, 4],
      ];
      for (const [sx, sy, sw, sh] of spines) {
        px(sx - spSize, sy - 1, '#090b12', sw + 2, sh + 2);
        px(sx - spSize + 1, sy, spineOuter, sw, sh);
        px(sx - spSize + 2, sy, spineInner, Math.max(1, sw - 2), Math.max(1, sh - 2));
      }

      // Muscular Torso
      px(10, 9, '#090b12', 12, 16);
      px(11, 10, bodyDark, 10, 14);
      px(12, 10, bodyMid, 8, 12);
      px(15, 12, scaleHi, 4, 2);
      px(15, 15, scaleHi, 4, 2);
      px(15, 18, scaleHi, 4, 2);

      // Glowing Energy Cracks / Burning Veins at Lv6 & Lv10!
      if (tier === 2) {
        px(13, 13, '#f472b6', 3, 1); px(14, 16, '#fbcfe8', 3, 1); px(13, 19, '#db2777', 3, 1);
      } else if (tier === 3) {
        // Burning Godzilla molten chest & pulsing fire aura!
        px(12, 11, '#f97316', 7, 10);
        px(13, 12, '#fde047', 5, 7);
        px(14, 14, f ? '#ffffff' : '#fde047', 3, 4);
        // Fire wisps floating off shoulders!
        px(10, 6 - step, '#f97316', 3, 3); px(11, 5 - step, '#fde047', 1, 2);
        px(20, 8 + step, '#f97316', 3, 3); px(21, 7 + step, '#fde047', 1, 2);
      }

      // Fierce Godzilla Head & Jaw
      px(13, 3, '#090b12', 12, 7);
      px(14, 4, bodyDark, 10, 5);
      px(15, 4, bodyMid, 8, 3);
      if (tier >= 2) px(15, 2, spineOuter, 4, 2); // head crest spikes at Lv6+!
      px(19, 5, eyeCol, 2, 1);
      px(19, 8, '#090b12', 6, f ? 3 : 2);
      px(20, 8, (f && tier >= 1) ? spineOuter : scaleHi, 4, f ? 2 : 1);
      if (f && tier >= 1) px(21, 8, '#ffffff', 2, 1);

      // Clawed Forearms (Armored/Burning at higher tiers!)
      px(18, 13, '#090b12', 7, 4);
      px(19, 14, tier === 3 ? '#ea580c' : bodyMid, 5, 2);
      px(23, 14, tier >= 2 ? spineInner : '#e2e8f0', 2, 2);

      // Heavy Pillar Legs
      const l1 = f ? 1 : 0, l2 = f ? 0 : 1;
      px(10 + l2, 24, '#090b12', 5, 6); px(11 + l2, 25, bodyDark, 3, 4); px(11 + l2, 28, tier === 3 ? '#fde047' : '#cbd5e1', 4, 1);
      px(16 + l1, 24, '#090b12', 6, 6); px(17 + l1, 25, bodyMid, 4, 4); px(18 + l1, 28, tier === 3 ? '#fde047' : '#e2e8f0', 4, 1);
    });
  }

  // HERO 2: KONG (Tier 0: Unarmed Skull Island | Tier 1: Bone Axe | Tier 2: Atomic Axe + B.E.A.S.T Gauntlet | Tier 3: KING KONG IMPERIAL ULTIMATE!)
  function buildHeroKong(tier, frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1;
      const swing = f ? 2 : 0;

      // Broad Torso & Fur (Darker/grayer alpha beard as he levels!)
      px(7, 10, '#090b12', 14, 14);
      px(8, 11, '#3f2310', 12, 12);
      px(9, 11, '#6b3a1e', 10, 10);
      px(11, 13, '#9a5b32', 7, 6);
      if (tier >= 1) px(13, 15, '#ef4444', 3, 1); // battle scar at Lv3+

      // Lv10 ULTIMATE: Golden Hollow Earth Royal Pauldrons & War Paint!
      if (tier === 3) {
        px(6, 9, '#090b12', 6, 5); px(7, 10, '#eab308', 4, 3); px(8, 10, '#fde047', 2, 1);
        px(17, 9, '#090b12', 6, 5); px(18, 10, '#eab308', 4, 3); px(19, 10, '#fde047', 2, 1);
        px(12, 14, '#38bdf8', 5, 1); // glowing blue Hollow Earth war marking
      }

      // Head & Silverback Beard
      px(10, 4, '#090b12', 10, 7);
      px(11, 5, '#3f2310', 8, 5);
      px(12, 5, '#6b3a1e', 6, 3);
      px(13, 7, '#9a5b32', 5, 3);
      px(14, 6, '#fde047', 1, 1); px(17, 6, '#fde047', 1, 1);
      if (tier >= 2) px(14, 9, '#e2e8f0', 4, 1); // distinguished alpha beard at Lv6+
      if (tier === 3) { // Imperial Titan Crown Crest!
        px(12, 2, '#090b12', 6, 3); px(13, 3, '#f59e0b', 4, 2); px(14, 2, '#fde047', 2, 2);
      }

      // Back Arm (Lv1-5 bare fur | Lv6+ B.E.A.S.T Yellow Gauntlet | Lv10 Electric Super Gauntlet!)
      px(4, 13 + swing, '#090b12', 5, 10);
      px(5, 14 + swing, '#6b3a1e', 3, 8);
      if (tier >= 2) {
        px(3, 17 + swing, '#090b12', 7, 7);
        px(4, 18 + swing, '#eab308', 5, 5);
        px(5, 19 + swing, '#fde047', 3, 3);
        px(5, 20 + swing, '#38bdf8', 2, 1);
        if (tier === 3 && f) {
          px(2, 18 + swing, '#a5f3fc', 2, 2); px(9, 20 + swing, '#ffffff', 2, 2); // crackling electric arcs!
        }
      }

      // Front Arm (Lv1 bare fist | Lv3 Stone/Bone Axe | Lv6 Glowing Atomic Axe | Lv10 Massive Supercharged Axe!)
      px(18, 12 - swing, '#090b12', 6, 5);
      px(19, 13 - swing, '#6b3a1e', 4, 3);
      if (tier >= 1) {
        px(22, 7 - swing, '#090b12', 3, 15);
        px(23, 8 - swing, '#d6d3d1', 1, 13);
        const axW = tier === 3 ? 7 : 6;
        const axH = tier === 3 ? 10 : 8;
        px(23, 3 - swing, '#090b12', axW, axH);
        const axCol = tier === 1 ? '#64748b' : (tier === 2 ? '#0ea5e9' : '#38bdf8');
        const axHi = tier === 1 ? '#cbd5e1' : (tier === 2 ? '#a5f3fc' : '#ffffff');
        px(24, 4 - swing, axCol, axW - 2, axH - 2);
        px(25, 5 - swing, axHi, axW - 4, axH - 4);
        if (tier === 3) { px(28, 3 - swing, '#fde047', 2, 2); px(28, 9 - swing, '#38bdf8', 2, 2); }
      } else {
        px(22, 13 - swing, '#3f2310', 4, 4); // bare fist Lv1
      }

      // Legs
      const l1 = f ? 1 : 0, l2 = f ? 0 : 1;
      px(8 + l2, 23, '#090b12', 5, 7); px(9 + l2, 24, '#3f2310', 3, 5);
      px(15 + l1, 23, '#090b12', 5, 7); px(16 + l1, 24, '#6b3a1e', 3, 5);
    });
  }

  // HERO 3: SHIMO (Tier 0: Simple Frost | Tier 1: Growing Ice Spikes | Tier 2: Neon Crystal Armor | Tier 3: SUPREME ICE AGE ULTIMATE!)
  function buildHeroShimo(tier, frame) {
    return makeCanvasSprite(34, 28, (px) => {
      const f = frame === 1;
      const step = f ? 1 : 0;

      // Frost Tail
      px(0, 15 + step, '#090b12', 10, 5);
      px(1, 16 + step, '#cbd5e1', 8, 3);
      px(2, 16 + step, '#e0f2fe', 6, 1);
      if (tier >= 1) px(0, 14 + step, tier === 3 ? '#ffffff' : '#38bdf8', 3 + (tier >= 2 ? 2 : 0), 3);

      // Ice Dorsal Crystal Spikes (grow taller & brighter across tiers!)
      const extraH = tier * 2;
      const crystals = [
        [8, 7 - extraH, 4, 5 + extraH],
        [13, 5 - extraH, 5, 7 + extraH],
        [19, 7 - extraH, 4, 5 + extraH],
      ];
      for (const [cx, cy, cw, ch] of crystals) {
        const y = Math.max(1, cy);
        px(cx - 1, y - 1, '#090b12', cw + 2, ch + 2);
        px(cx, y, tier === 0 ? '#64748b' : (tier === 3 ? '#38bdf8' : '#0284c7'), cw, ch);
        px(cx + 1, y, tier === 0 ? '#cbd5e1' : (f ? '#ffffff' : '#a5f3fc'), Math.max(1, cw - 2), Math.max(2, ch - 1));
      }

      // Massive Frost Quadruped Body
      px(7, 11, '#090b12', 17, 10);
      px(8, 12, '#94a3b8', 15, 8);
      px(9, 12, '#cbd5e1', 13, 6);
      px(10, 13, '#e0f2fe', 11, 4);
      if (tier >= 2) { px(12, 14, '#38bdf8', 8, 2); px(14, 14, '#ffffff', 4, 1); } // glowing crystal ribs!

      // Horned Ice Dragon Head
      px(21, 7, '#090b12', 11, 8);
      px(22, 8, '#cbd5e1', 9, 6);
      px(23, 8, '#e0f2fe', 7, 4);
      px(24, 8, '#ffffff', 4, 2);
      if (tier >= 1) { px(21, 5 - (tier >= 2 ? 2 : 0), '#38bdf8', 3, 3 + (tier >= 2 ? 2 : 0)); px(22, 5 - (tier >= 2 ? 2 : 0), '#ffffff', 1, 2); }
      px(27, 9, tier === 3 ? '#ffffff' : '#0ea5e9', 2, 2);
      if (f && tier >= 1) { px(29, 12, '#a5f3fc', 4, 2); px(31, 12, '#ffffff', 2, 1); }

      // Ultimate Lv10: Floating Ice Diamond Crown & Aurora Flakes!
      if (tier === 3) {
        px(15, 0, '#ffffff', 3, 3); px(26, 2, '#a5f3fc', 2, 2);
        if (f) { px(4, 6, '#e0f2fe', 2, 2); px(30, 5, '#38bdf8', 2, 2); }
      }

      // Legs (ice-crystal greaves at Lv6+)
      const s1 = f ? 1 : 0, s2 = f ? 0 : 1;
      px(8 + s2, 20, '#090b12', 5, 7); px(9 + s2, 21, '#94a3b8', 3, 5);
      if (tier >= 2) px(9 + s2, 23, '#38bdf8', 3, 3);
      px(19 + s1, 20, '#090b12', 5, 7); px(20 + s1, 21, '#cbd5e1', 3, 5);
      if (tier >= 2) px(20 + s1, 23, '#38bdf8', 3, 3);
    });
  }

  // HERO 4: MOTHRA (Tier 0: Simple Orange Wings | Tier 1: Cyan Eye-Spots | Tier 2: Radiant Queen | Tier 3: CELESTIAL DIVINE ULTIMATE!)
  function buildHeroMothra(tier, frame) {
    return makeCanvasSprite(34, 28, (px, poly) => {
      const f = frame === 1;
      const wy = f ? 3 : -2;
      const span = tier === 0 ? 10 : (tier === 1 ? 12 : (tier === 2 ? 14 : 16));
      const wOuter = tier === 3 ? '#f59e0b' : '#ea580c';
      const wMid = tier === 3 ? '#fde047' : '#f59e0b';
      const wInner = tier === 3 ? '#ffffff' : '#fde047';

      // Celestial Halo at Lv10 ULTIMATE!
      if (tier === 3) {
        px(12, 1, '#fde047', 10, 1); px(10, 2, '#fde047', 2, 2); px(22, 2, '#fde047', 2, 2);
        px(13, 2, '#ffffff', 8, 1);
      }

      // Left Wing
      poly([[15, 13], [16 - span, 4 + wy], [15 - span, 14 + wy], [18 - Math.round(span * 0.7), 21 + wy], [15, 17]], '#090b12');
      poly([[15, 13], [17 - span, 6 + wy], [17 - span, 13 + wy], [19 - Math.round(span * 0.7), 19 + wy], [15, 16]], wOuter);
      poly([[14, 13], [19 - span, 8 + wy], [19 - span, 13 + wy], [20 - Math.round(span * 0.7), 17 + wy], [14, 15]], wMid);
      if (tier >= 2) poly([[14, 13], [21 - span, 10 + wy], [20 - span, 13 + wy], [14, 14]], wInner);

      // Right Wing
      poly([[19, 13], [18 + span, 4 + wy], [19 + span, 14 + wy], [16 + Math.round(span * 0.7), 21 + wy], [19, 17]], '#090b12');
      poly([[19, 13], [17 + span, 6 + wy], [17 + span, 13 + wy], [15 + Math.round(span * 0.7), 19 + wy], [19, 16]], wOuter);
      poly([[20, 13], [15 + span, 8 + wy], [15 + span, 13 + wy], [14 + Math.round(span * 0.7), 17 + wy], [20, 15]], wMid);
      if (tier >= 2) poly([[20, 13], [13 + span, 10 + wy], [14 + span, 13 + wy], [20, 14]], wInner);

      // Bioluminescent Cyan Eye-Spots (Lv3+)
      if (tier >= 1) {
        const exL = 19 - span, exR = 12 + span;
        px(exL, 10 + wy, '#090b12', 4, 4); px(exL + 1, 11 + wy, '#38bdf8', 2, 2); px(exL + 1, 11 + wy, '#ffffff', 1, 1);
        px(exR, 10 + wy, '#090b12', 4, 4); px(exR + 1, 11 + wy, '#38bdf8', 2, 2); px(exR + 1, 11 + wy, '#ffffff', 1, 1);
      }

      // Tail Wings (Lv3+)
      if (tier >= 1) {
        px(9, 19 + Math.round(wy * 0.5), '#090b12', 5, 5); px(10, 20 + Math.round(wy * 0.5), tier === 3 ? '#a5f3fc' : '#fde047', 3, 3);
        px(20, 19 + Math.round(wy * 0.5), '#090b12', 5, 5); px(21, 20 + Math.round(wy * 0.5), tier === 3 ? '#a5f3fc' : '#fde047', 3, 3);
      }

      // Radiant Thorax & Antennae
      px(14, 8, '#090b12', 6, 15);
      px(15, 9, tier === 3 ? '#38bdf8' : '#0ea5e9', 4, 13);
      px(16, 10, (f || tier === 3) ? '#ffffff' : '#a5f3fc', 2, 10);
      px(13, 5, '#fde047', 2, 3); px(19, 5, '#fde047', 2, 3);
    });
  }

  // ==================== REGULAR ENEMIES & COLOSSAL BOSSES ====================
  const SKULL_F1 = ['................','................','................','.........KKKK...','........KHHHHK..','.......KHKKHHHK.','..KKK..KHHHHHHK.','.KdkdKKKhhKKhK..','KdkdddddKKK.....','.KKdddddddKK....','...KKddKddKdK...','....KddK..KdK...','...KddK...KK....','...KKK..........','................','................'];
  const SKULL_F2 = ['................','................','................','..........KKKK..','.........KHHHHK.','........KHKKHHHK','.KKK....KHHHHHHK','KdkdKKKKhhKKhK..','.KKdddddKKK.....','...KddddddKK....','....KddKKddK....','.....KddK.KdK...','......KK..KK....','................','................','................'];
  const WARBAT_F1 = ['................','..KK........KK..','.KORK......KORK.','KOORK..KK..KROOK','KOORRKkRRkKRROOK','.KORKkdYYdkKROK.','..KKKddRRddKKK..','....KddddddK....','...KddKKKKddK...','..KddK....KddK..','.KddK......KK...','.KKK............','................','................','................','................'];
  const WARBAT_F2 = ['................','................','................','......KKKK......','....KKkRRkKK....','..KKOdkYYdkOKK..','.KOORddRRddROOK.','KOORRKddddKRROOK','.KORK.KddK.KROK.','..KK..KddK..KK..','.....KddK.......','....KddK........','....KKK.........','................','................','................'];
  const MUTO_M_F1 = ['................','.KK..........KK.','KkkK........KkkK','KdkkK..KK..KkkdK','.KdkkKkRRkKkkdK.','..KdkkRRRRkkdK..','...KkkKKKKkkK...','....KdkRRkdK....','....KdkkkkdK....','...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..','................','................','................','................'];
  const MUTO_M_F2 = ['................','................','................','......KKKK......','....KKkRRkKK....','..KKkkRRRRkkKK..','.KdkkkKKKKkkkdK.','KdkkK.kRRk.KkkdK','.KKK..kkkk..KKK.','.....KdkkdK.....','....Kdk..kdK....','....KK....KK....','................','................','................','................'];
  const MUTO_F_F1 = ['................','.....KKKKKK.....','....KkkkkkkK....','...KkkRRRRkkK...','..KkkkKKKKkkkK..','.KdkkkkkkkkkkdK.','.KdkkRRRRRRkkdK.','KdkkRRkkkkRRkkdK','KdkkkkkkkkkkkkdK','KdkKkkkkkkkkKkdK','KdkKkkKKKKkkKkdK','.KKKdkK..KkdKKK.','..KdkK....KkdK..','..KdkK....KkdK..','..KKK......KKK..','................'];
  const MUTO_F_F2 = ['................','.....KKKKKK.....','....KkkkkkkK....','...KkkRRYRkkK...','..KkkkKKKKkkkK..','.KdkkkkkkkkkkdK.','.KdkkRROORRkkdK.','KdkkRRkkkkRRkkdK','KdkkkkkkkkkkkkdK','KdkKkkkkkkkkKkdK','.KKKkkKKKKkkKKK.','..KdkK....KkdK..','...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..','................'];
  const RODAN_F1 = ['................','KK............KK','KrKK........KKrK','KrrOK..KK..KOrrK','.KrOOKrYYrKOOrK.','..KrOOrRRrOOrK..','...KrOrrrrOrK...','....KrrOOrrK....','...KrOKrrKOrK...','..KOYK.KrK.KYOK.','..KKK..KrK..KKK.','.......KKK......','................','................','................','................'];
  const RODAN_F2 = ['................','................','......KKKK......','.....KrYYrK.....','...KKrrRRrrKK...','.KKrrOrrrrOrrKK.','KrrOOrOOOOrrOOrK','KOYOKKrrrrKKOYOK','.KKK..KrrK..KKK.','.....KrKKrK.....','....KOYK.KYOK...','....KKK...KKK...','................','................','................','................'];
  const SKAR_F1 = ['...........KhK..','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK.KhK.','..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...','KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','..KrrK..KrrK....','.KrrK....KrrK...','.KKK......KKK...','................','................'];
  const SKAR_F2 = ['..........KhK...','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK..KhK','..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...','KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','...KrrKKrrK.....','..KrrK..KrrK....','..KKK....KKK....','................','................'];
  const AGGREGATE_F1 = ['................','................','....KK....KK....','...KqqK..KqqK...','..KqrrKKKKrrqK..','.KqrRYqppqYRrqK.','.KqrrqPppPqrrqK.','KKqrrqqPPqqrrqKK','KqqKqqrrrrqqKqqK','KqK.KqqqqqqK.KqK','.K..KqK..KqK..K.','...KqK....KqK...','...KK......KK...','................','................','................'];
  const AGGREGATE_F2 = ['................','................','...KK......KK...','..KqqK....KqqK..','..KqrrKKKKrrqK..','.KqrRYqPPqYRrqK.','KKqrrqPMMPqrrqKK','KqqrrqqPPqqrrqqK','.KKKqqrrrrqqKKK.','...KqqqqqqqqK...','..KqK.KqK..KqK..','..KK..KK....KK..','................','................','................','................'];

  function buildGigan(frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1, step = f ? 1 : 0;
      for (const [fx, fy, fw, fh] of [[7,4,5,5],[4,9,6,5],[3,15,6,4]]) { px(fx-1, fy-1, '#090b12', fw+2, fh+2); px(fx, fy, '#b45309', fw, fh); px(fx+1, fy, '#f59e0b', fw-2, fh-1); px(fx+1, fy, '#fde047', fw-3, 2); }
      px(1, 20+step, '#090b12', 10, 5); px(2, 21+step, '#115e59', 8, 3); px(3, 21+step, '#14b8a6', 5, 1); px(0, 19+step, '#cbd5e1', 3, 2);
      px(17, 7-step, '#090b12', 6, 5); px(18, 8-step, '#0f766e', 4, 3);
      px(22, 4-step, '#090b12', 8, 6); px(23, 5-step, '#64748b', 6, 4); px(24, 5-step, '#cbd5e1', 5, 2); px(27, 4-step, '#ffffff', 3, 2);
      px(9, 8, '#090b12', 12, 16); px(10, 9, '#115e59', 10, 14); px(11, 10, '#0f766e', 8, 12); px(12, 10, '#14b8a6', 5, 10); px(13, 11, '#5eead4', 2, 4);
      px(11, 8, '#b45309', 8, 2); px(12, 8, '#fde047', 6, 1);
      px(15, 13, '#090b12', 5, 9); px(16, 14, '#78350f', 3, 7); px(16, 14, '#f59e0b', 2, 7);
      for (let sy = 13; sy <= 21; sy += 2) { const off = (sy/2 + frame) % 2 === 0 ? 1 : 0; px(18+off, sy, '#fde047', 2, 1); px(19+off, sy, '#ffffff', 1, 1); }
      px(13, 2, '#090b12', 11, 7); px(14, 3, '#0f766e', 9, 5); px(15, 3, '#14b8a6', 7, 3);
      px(21, 6, '#94a3b8', 4, 2); px(22, 6, '#ffffff', 2, 1);
      px(15, 0, '#090b12', 4, 3); px(16, 1, '#f59e0b', 2, 2); px(16, 0, '#fde047', 1, 1);
      px(17, 4, '#991b1b', 7, 2); px(18, 4, '#ef4444', 6, 2); px(19+frame, 4, f ? '#ffffff' : '#fde047', 3, 1);
      px(14, 15+step, '#090b12', 7, 4); px(15, 16+step, '#14b8a6', 5, 2);
      px(20, 12+step, '#090b12', 11, 6); px(21, 13+step, '#64748b', 9, 4); px(22, 13+step, '#e2e8f0', 8, 2); px(26, 12+step, '#ffffff', 4, 2); px(29, 15+step, '#cbd5e1', 2, 3);
      const l1 = f ? 2 : 0, l2 = f ? 0 : 2;
      px(9+l2, 23, '#090b12', 5, 7); px(10+l2, 24, '#115e59', 3, 5); px(9+l2, 28, '#f59e0b', 5, 2); px(10+l2, 29, '#fde047', 3, 1);
      px(15+l1, 23, '#090b12', 5, 7); px(16+l1, 24, '#0f766e', 3, 5); px(16+l1, 24, '#14b8a6', 2, 3); px(15+l1, 28, '#f59e0b', 6, 2); px(17+l1, 29, '#fde047', 3, 1);
    });
  }
  function buildMechagodzilla(frame) {
    return makeCanvasSprite(36, 36, (px) => {
      const f = frame === 1, bob = f ? 1 : 0;
      px(1, 23+bob, '#090b12', 11, 6); px(2, 24+bob, '#374151', 9, 4); px(3, 24+bob, '#94a3b8', 7, 2); px(5, 24+bob, '#090b12', 1, 4); px(8, 24+bob, '#090b12', 1, 4); px(0, 22+bob, '#ef4444', 3, 2);
      for (const [sx, sy, sw, sh] of [[10,4,4,4],[8,9,5,4],[6,14,5,4],[5,19,5,4]]) { px(sx-1, sy-1+bob, '#090b12', sw+2, sh+2); px(sx, sy+bob, '#475569', sw, sh); px(sx, sy+1+bob, f ? '#fde047' : '#ef4444', sw-1, sh-2); if (f) px(sx+1, sy+1+bob, '#ffffff', 1, 1); }
      px(11, 8+bob, '#090b12', 14, 18); px(12, 9+bob, '#374151', 12, 16); px(13, 10+bob, '#64748b', 10, 14); px(14, 10+bob, '#94a3b8', 8, 11); px(15, 11+bob, '#cbd5e1', 5, 4);
      px(18, 13+bob, '#090b12', 6, 6); px(19, 14+bob, '#991b1b', 4, 4); px(19, 14+bob, '#ef4444', 4, 3); px(20, 15+bob, f ? '#ffffff' : '#fde047', 2, 2);
      px(13, 17+bob, '#090b12', 4, 1); px(13, 19+bob, '#090b12', 4, 1); px(13, 21+bob, '#090b12', 4, 1);
      px(15, 2+bob, '#090b12', 15, 8); px(16, 3+bob, '#475569', 13, 6); px(17, 3+bob, '#94a3b8', 11, 4); px(18, 3+bob, '#e2e8f0', 8, 2);
      px(22, 4+bob, '#090b12', 5, 3); px(23, 5+bob, '#ef4444', 4, 1); px(24, 5+bob, f ? '#ffffff' : '#fde047', 2, 1);
      px(23, 8+bob, '#090b12', 7, 3); px(24, 8+bob, f ? '#ef4444' : '#374151', 5, 2); px(25, 9+bob, '#cbd5e1', 4, 1);
      px(21, 13+bob, '#090b12', 9, 5); px(22, 14+bob, '#64748b', 7, 3); px(23, 14+bob, '#cbd5e1', 5, 1);
      px(28, 12+bob, '#090b12', 6, 7); px(29, 13+bob, '#94a3b8', 4, 5); px(31, 13+bob, '#ef4444', 3, 2); px(31, 16+bob, '#ef4444', 3, 2); if (f) px(32, 14+bob, '#fde047', 2, 2);
      const s1 = f ? 2 : 0, s2 = f ? 0 : 2;
      px(11+s2, 25, '#090b12', 6, 9); px(12+s2, 26, '#374151', 4, 7); px(13+s2, 27, '#64748b', 2, 5); px(11+s2, 32, '#94a3b8', 7, 2);
      px(18+s1, 25, '#090b12', 7, 9); px(19+s1, 26, '#475569', 5, 7); px(20+s1, 26, '#94a3b8', 3, 5); px(21+s1, 28, '#ef4444', 1, 2); px(18+s1, 32, '#cbd5e1', 8, 2); px(24+s1, 33, '#ffffff', 2, 1);
    });
  }
  function buildGhidorah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1, wingY = f ? 5 : -3;
      poly([[20,18],[2,5+wingY],[0,16+wingY],[5,25+wingY],[18,24]], '#090b12'); poly([[19,19],[4,7+wingY],[2,16+wingY],[7,23+wingY],[18,23]], '#b45309'); poly([[18,19],[6,9+wingY],[5,16+wingY],[10,21+wingY],[17,22]], '#f59e0b'); poly([[19,18],[3,6+wingY],[5,8+wingY],[19,20]], '#fde047'); px(8,14+wingY,'#78350f',9,1); px(6,18+wingY,'#78350f',11,1);
      poly([[28,18],[45,5+wingY],[47,16+wingY],[42,25+wingY],[29,24]], '#090b12'); poly([[29,19],[43,7+wingY],[45,16+wingY],[40,23+wingY],[29,23]], '#b45309'); poly([[29,19],[41,9+wingY],[42,16+wingY],[37,21+wingY],[30,22]], '#f59e0b'); poly([[29,18],[44,6+wingY],[42,8+wingY],[29,20]], '#fde047'); px(30,14+wingY,'#78350f',9,1); px(30,18+wingY,'#78350f',11,1);
      const tw = f ? 2 : -1;
      px(14+tw,31,'#090b12',4,11); px(15+tw,32,'#b45309',2,9); px(13+tw,39,'#fde047',4,3); px(30-tw,31,'#090b12',4,11); px(31-tw,32,'#b45309',2,9); px(31-tw,39,'#fde047',4,3);
      px(17,16,'#090b12',14,18); px(18,17,'#78350f',12,16); px(19,17,'#b45309',10,15); px(20,18,'#f59e0b',8,13);
      for (let cy = 19; cy <= 29; cy += 3) { px(21,cy,'#fde047',6,2); px(22,cy,'#ffffff',4,1); }
      px(17,32,'#090b12',5,8); px(18,33,'#b45309',3,6); px(17,38,'#fde047',5,2); px(26,32,'#090b12',5,8); px(27,33,'#b45309',3,6); px(26,38,'#fde047',5,2);
      function drawHead(hx, hy, nx, ny, crown) {
        for (let i = 0; i <= 6; i++) { const t = i/6, x = Math.round(nx+(hx-nx)*t), y = Math.round(ny+(hy-ny)*t); px(x-2,y-1,'#090b12',5,4); px(x-1,y,'#b45309',3,2); px(x,y,'#f59e0b',2,1); }
        px(hx-4,hy-3,'#090b12',9,7); px(hx-3,hy-2,'#b45309',7,5); px(hx-2,hy-2,'#f59e0b',6,3); px(hx-1,hy-2,'#fde047',4,1);
        px(hx-4,hy-5,'#090b12',3,3); px(hx-3,hy-5,'#fde047',1,2); px(hx+2,hy-5,'#090b12',3,3); px(hx+3,hy-5,'#fde047',1,2);
        if (crown) { px(hx,hy-6,'#fde047',2,3); px(hx,hy-6,'#ffffff',1,1); }
        px(hx-1,hy,'#ef4444',2,1); px(hx+2,hy,'#ef4444',2,1); if (f) px(hx,hy+2,'#fde047',3,1);
      }
      drawHead(13+(f?-1:1),8+(f?1:0),20,17,false); drawHead(24,4+(f?1:0),24,16,true); drawHead(35+(f?1:-1),8+(f?0:1),28,17,false);
      if (f) { px(7,11,'#fde047',2,1); px(9,12,'#ffffff',1,2); px(39,11,'#fde047',2,1); px(38,12,'#ffffff',1,2); px(24,1,'#a855f7',1,2); }
    });
  }
  function buildDestoroyah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1, wingY = f ? 4 : -2;
      poly([[19,16],[1,4+wingY],[0,17+wingY],[4,28+wingY],[18,25]], '#090b12'); poly([[18,17],[3,6+wingY],[2,17+wingY],[6,26+wingY],[17,24]], '#6b0f1a'); poly([[17,18],[6,10+wingY],[5,18+wingY],[9,24+wingY],[16,23]], '#991b1b'); poly([[18,16],[2,5+wingY],[4,7+wingY],[18,18]], '#ef4444'); px(6,13+wingY,'#db2777',10,1); px(5,19+wingY,f?'#f472b6':'#db2777',11,1); px(1,3+wingY,'#fde047',2,2);
      poly([[29,16],[46,4+wingY],[47,17+wingY],[43,28+wingY],[30,25]], '#090b12'); poly([[30,17],[44,6+wingY],[45,17+wingY],[41,26+wingY],[30,24]], '#6b0f1a'); poly([[30,18],[41,10+wingY],[42,18+wingY],[38,24+wingY],[31,23]], '#991b1b'); poly([[30,16],[45,5+wingY],[43,7+wingY],[30,18]], '#ef4444'); px(31,13+wingY,'#db2777',10,1); px(31,19+wingY,f?'#f472b6':'#db2777',11,1); px(44,3+wingY,'#fde047',2,2);
      px(21,32,'#090b12',6,11); px(22,33,'#6b0f1a',4,9); px(23,33,'#991b1b',2,8); px(20,40,'#db2777',8,3); px(22,41,'#fbcfe8',4,1);
      px(15,13,'#090b12',18,20); px(16,14,'#3b0712',16,18); px(17,14,'#6b0f1a',14,17); px(18,15,'#991b1b',12,14); px(19,16,'#ef4444',10,4);
      px(20,18,'#090b12',8,8); px(21,19,'#831843',6,6); px(21,19,'#db2777',6,5); px(22,20,'#f472b6',4,3); px(23,21,f?'#ffffff':'#fde047',2,2);
      px(13,11,'#090b12',5,6); px(14,12,'#ef4444',3,4); px(13,10,'#fde047',2,2); px(30,11,'#090b12',5,6); px(31,12,'#ef4444',3,4); px(33,10,'#fde047',2,2);
      px(18,5,'#090b12',12,10); px(19,6,'#6b0f1a',10,8); px(20,6,'#991b1b',8,6); px(21,7,'#ef4444',6,3);
      px(15,5,'#090b12',4,5); px(16,6,'#ef4444',2,3); px(29,5,'#090b12',4,5); px(30,6,'#ef4444',2,3);
      px(20,9,'#090b12',3,2); px(21,9,'#fde047',2,1); px(25,9,'#090b12',3,2); px(25,9,'#fde047',2,1);
      px(21,12,'#090b12',6,2); px(22,12,'#fbcfe8',1,2); px(25,12,'#fbcfe8',1,2);
      px(22,0,'#090b12',4,7); px(23,1,f?'#f472b6':'#eab308',2,6); px(23,0,f?'#ffffff':'#fde047',2,3);
      if (f) { px(21,1,'#f472b6',1,2); px(26,1,'#f472b6',1,2); }
      const ls = f ? 1 : 0;
      px(14,31+ls,'#090b12',7,9); px(15,32+ls,'#6b0f1a',5,7); px(16,32+ls,'#991b1b',3,5); px(14,38+ls,'#f472b6',6,2);
      px(27,31-ls,'#090b12',7,9); px(28,32-ls,'#6b0f1a',5,7); px(29,32-ls,'#991b1b',3,5); px(28,38-ls,'#f472b6',6,2);
    });
  }

  const ARGO_SPRITE = ['...........KKKK...........','..........KssSSK..........','.........KssBBssK.........','........KsssBBsssK........','.....KKKggggssggggKKK.....','...KKggggssSSSSssggggKK...','.KKggggssSSSSSSSSssggggKK.','KgggssSSSgKKKKKKgSSSssgggK','KggKKgggggKBBBBKgggggKKggK','.KK..KKgggKBBBBKgggKK..KK.','.......KKKggggggKKK.......','.........KOO..OOK.........','.........KYY..YYK.........','..........KK..KK..........'];
  const MONARCH_BASE = ['..............KB................','.............KBCK...............','..............KK................','..............Kg................','.............KggK...............','.........KKKKssssKKKK...........','.......KKsssSSSSSSsssKK.........','......KssSSBBBBBBBBSSssK........','.....KssSBBCCCCCCCCBBssK........','....KggSSBBBBBBBBBBBBSSggK......','....KggKKKKKKKKKKKKKKKKggK......','...KggssSSssSSssSSssSSssggK.....','...KggssBBssBBssBBssBBssggK.....','..KgggssssssssssssssssssgggK....','..KgggKKKKggBBBBBBggKKKKgggK....','..KggKggggggBBBBBBggggggKggK....','..KggKggssggKBBBBKggssggKggK....','.KgggKggssggKBBBBKggssggKgggK...','.KdddKKKKKKKKKKKKKKKddddKdddK...','.KddddddddddddddddddddddddddK...','..KKKKKKKKKKKKKKKKKKKKKKKKKK....','................................'];

  MKD.SPRITES = {};

  MKD.initSprites = function () {
    const S = MKD.SPRITES;

    S.ruin = [makeSprite(TOWER_RUIN_1), makeSprite(TOWER_RUIN_2)];

    S.maser = [makeSprite(MASER_BASE), makeSprite(MASER_BASE, { b: '#38bdf8', B: '#a5f3fc', C: '#ffffff' })];
    S.maser_a = [makeSprite(MASER_3A), makeSprite(MASER_3A, { B: '#ffffff', C: '#fde047' })];
    S.maser_b = [makeSprite(MASER_3B), makeSprite(MASER_3B, { B: '#ffffff', Y: '#ffffff' })];

    S.cryo = [makeSprite(CRYO_BASE), makeSprite(CRYO_BASE, { i: '#38bdf8', I: '#e0f2fe', C: '#ffffff' })];
    S.cryo_a = [makeSprite(CRYO_3A), makeSprite(CRYO_3A, { C: '#ffffff', I: '#ffffff' })];
    S.cryo_b = [makeSprite(CRYO_3B), makeSprite(CRYO_3B, { u: '#c084fc', C: '#ffffff' })];

    S.orca = [makeSprite(ORCA_BASE), makeSprite(ORCA_BASE, { R: '#fde047', Y: '#ffffff' })];
    S.orca_a = [makeSprite(ORCA_3A), makeSprite(ORCA_3A, { O: '#fde047', R: '#ffffff' })];
    S.orca_b = [makeSprite(ORCA_3B), makeSprite(ORCA_3B, { P: '#ffffff', Y: '#ffffff' })];

    S.railgun = [makeSprite(RAIL_BASE), makeSprite(RAIL_BASE, { B: '#ffffff' })];
    S.railgun_a = [makeSprite(RAIL_3A), makeSprite(RAIL_3A, { C: '#ffffff', B: '#a5f3fc' })];
    S.railgun_b = [makeSprite(RAIL_3B), makeSprite(RAIL_3B, { Y: '#ffffff' })];

    S.sam = [makeSprite(SAM_BASE), makeSprite(SAM_BASE, { R: '#fde047', V: '#86efac' })];
    S.sam_a = [makeSprite(SAM_3A), makeSprite(SAM_3A, { R: '#fde047', Y: '#ffffff' })];
    S.sam_b = [makeSprite(SAM_3B), makeSprite(SAM_3B, { B: '#ffffff', R: '#fde047' })];

    S.radar = [makeSprite(RADAR_BASE), makeSprite(RADAR_BASE, { Y: '#ffffff', y: '#fde047' })];
    S.radar_a = [makeSprite(RADAR_3A), makeSprite(RADAR_3A, { Y: '#ffffff', W: '#fde047' })];
    S.radar_b = [makeSprite(RADAR_3B), makeSprite(RADAR_3B, { C: '#ffffff', P: '#fbcfe8' })];

    function makeHeroTiers(builder) {
      const tiers = [];
      for (let t = 0; t < 4; t++) {
        const r1 = builder(t, 0), r2 = builder(t, 1);
        tiers.push({ right: [r1, r2], left: [flipH(r1), flipH(r2)] });
      }
      return tiers;
    }
    function makePair(builder) { const r1 = builder(0), r2 = builder(1); return { right: [r1, r2], left: [flipH(r1), flipH(r2)] }; }
    function makeEnemyPair(f1, f2, pal) { const r1 = makeSprite(f1, pal), r2 = makeSprite(f2, pal); return { right: [r1, r2], left: [flipH(r1), flipH(r2)] }; }

    // 4 Allied Titan Heroes x 4 Visual Evolution Tiers (0=Lv1, 1=Lv3, 2=Lv6, 3=Lv10 ULTIMATE)!
    S.hero_godzilla = makeHeroTiers(buildHeroGodzilla);
    S.hero_kong = makeHeroTiers(buildHeroKong);
    S.hero_shimo = makeHeroTiers(buildHeroShimo);
    S.hero_mothra = makeHeroTiers(buildHeroMothra);

    S.skullcrawler = makeEnemyPair(SKULL_F1, SKULL_F2); S.warbat = makeEnemyPair(WARBAT_F1, WARBAT_F2);
    S.muto_male = makeEnemyPair(MUTO_M_F1, MUTO_M_F2); S.muto_female = makeEnemyPair(MUTO_F_F1, MUTO_F_F2);
    S.rodan = makeEnemyPair(RODAN_F1, RODAN_F2); S.skar_king = makeEnemyPair(SKAR_F1, SKAR_F2);
    S.destoroyah_agg = makeEnemyPair(AGGREGATE_F1, AGGREGATE_F2);
    S.gigan = makePair(buildGigan); S.mechagodzilla = makePair(buildMechagodzilla);
    S.ghidorah = makePair(buildGhidorah); S.destoroyah = makePair(buildDestoroyah);
    S.argo = makeSprite(ARGO_SPRITE); S.base = makeSprite(MONARCH_BASE);
  };

  // ==================== RETRO WEB AUDIO SYNTH ENGINE ====================
  let audioCtx = null, muted = false;
  function ensureAudio() {
    if (muted) return null;
    if (!audioCtx) { const AC = global.AudioContext || global.webkitAudioContext; if (AC) audioCtx = new AC(); }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  MKD.Audio = {
    setMuted(m) { muted = !!m; },
    isMuted() { return muted; },
    play(type) {
      const ctx = ensureAudio(); if (!ctx) return;
      const now = ctx.currentTime;
      const osc = (wave, f1, f2, dur, vol) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = wave; o.frequency.setValueAtTime(f1, now);
        if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
        g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + dur);
      };
      const noise = (dur, vol, freq) => {
        const len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource(); src.buffer = buf;
        const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.setValueAtTime(freq || 900, now);
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start(now);
      };
      switch (type) {
        case 'maser': osc('square', 880, 260, 0.08, 0.06); break;
        case 'cryo': osc('triangle', 1200, 520, 0.14, 0.07); break;
        case 'railgun': osc('sawtooth', 1600, 180, 0.18, 0.1); noise(0.12, 0.08, 2200); break;
        case 'sam': osc('sawtooth', 520, 960, 0.12, 0.07); noise(0.1, 0.06, 1500); break;
        case 'radar': osc('sine', 1100, 1560, 0.14, 0.05); break;
        case 'shimo': osc('triangle', 1650, 420, 0.34, 0.11); osc('sine', 2100, 980, 0.28, 0.07); noise(0.28, 0.09, 2400); break;
        case 'orca': noise(0.18, 0.12, 420); osc('sawtooth', 160, 48, 0.18, 0.09); break;
        case 'kong': osc('sawtooth', 260, 75, 0.18, 0.13); noise(0.14, 0.11, 550); break;
        case 'mothra': osc('sine', 920, 1480, 0.2, 0.07); osc('triangle', 1380, 980, 0.2, 0.05); break;
        case 'atomic': osc('sawtooth', 120, 440, 0.35, 0.12); osc('square', 75, 52, 0.42, 0.1); noise(0.35, 0.11, 1400); break;
        case 'gigan': osc('sawtooth', 980, 340, 0.24, 0.1); osc('square', 1420, 620, 0.18, 0.07); break;
        case 'destoroyah': osc('sawtooth', 68, 38, 0.75, 0.17); osc('square', 110, 44, 0.65, 0.12); noise(0.6, 0.15, 260); break;
        case 'tower_destroy': noise(0.45, 0.16, 480); osc('sawtooth', 140, 36, 0.42, 0.14); break;
        case 'rebuild': osc('square', 380, 760, 0.12, 0.09); osc('triangle', 570, 1140, 0.16, 0.07); break;
        case 'levelup':
          [440, 554, 659, 880].forEach((f, i) => setTimeout(() => { if (!muted && audioCtx) { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.15); } }, i * 65));
          break;
        case 'place': osc('square', 320, 640, 0.1, 0.08); break;
        case 'upgrade':
          osc('square', 440, 880, 0.12, 0.08);
          setTimeout(() => { if (!muted && audioCtx) { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'square'; o.frequency.setValueAtTime(660, audioCtx.currentTime); o.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.12); g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.12); } }, 70);
          break;
        case 'sell': osc('triangle', 520, 220, 0.12, 0.08); break;
        case 'kill': noise(0.12, 0.07, 500); osc('square', 220, 95, 0.1, 0.05); break;
        case 'boss': osc('sawtooth', 98, 62, 0.65, 0.16); osc('square', 147, 73, 0.55, 0.11); noise(0.5, 0.12, 320); break;
        case 'argo': noise(0.55, 0.16, 1200); osc('sawtooth', 320, 65, 0.5, 0.14); break;
        case 'hurt': osc('sawtooth', 180, 60, 0.22, 0.14); break;
        case 'hero_down': osc('sawtooth', 140, 42, 0.55, 0.15); noise(0.4, 0.12, 380); break;
        case 'hero_up': osc('square', 330, 880, 0.25, 0.1); osc('triangle', 440, 1100, 0.3, 0.08); break;
        case 'thunder': noise(0.65, 0.16, 360); osc('sawtooth', 92, 34, 0.55, 0.11); break;
        case 'meteor': noise(0.48, 0.15, 720); osc('sawtooth', 240, 45, 0.42, 0.13); break;
        case 'shield_break': osc('triangle', 1400, 320, 0.22, 0.11); noise(0.16, 0.09, 2600); break;
        case 'enrage': osc('sawtooth', 160, 420, 0.24, 0.1); osc('square', 95, 220, 0.22, 0.08); break;
        case 'lava': noise(0.32, 0.11, 480); osc('sine', 120, 58, 0.3, 0.09); break;
        case 'nightmare_alarm':
          [220, 185, 220].forEach((f, i) => setTimeout(() => { if (!muted && audioCtx) { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, audioCtx.currentTime); o.frequency.exponentialRampToValueAtTime(f * 0.78, audioCtx.currentTime + 0.18); g.gain.setValueAtTime(0.09, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.19); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.19); } }, i * 160));
          break;
        case 'win':
          [523,659,784,1046].forEach((f,i) => setTimeout(() => { if (!muted && audioCtx) { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.2); } }, i * 110));
          break;
      }
    },
  };
})(window);
