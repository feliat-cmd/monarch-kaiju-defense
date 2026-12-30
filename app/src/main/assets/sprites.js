/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v3.0) — Ultra-Detailed Pixel Art Sprite Engine
   - 6 Human Monarch Towers (base + Lv3A + Lv3B distinct visual sprites!)
   - 4 Larger, Detailed Allied Titan Heroes: Godzilla (28x28), Kong (28x28),
     Shimo (30x26), Mothra (30x26)
   - 7 Kaiju Enemies + 4 Colossal Bosses: Gigan (32x32), Mechagodzilla (36x36),
     King Ghidorah (48x44), Destoroyah (48x44)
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
    const px = (x, y, col, rw, rh) => {
      ctx.fillStyle = col;
      ctx.fillRect(Math.round(x), Math.round(y), rw || 1, rh || 1);
    };
    const poly = (pts, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fill();
    };
    drawFn(px, poly, ctx);
    return c;
  }

  // =========================================================================
  // 6 HUMAN MONARCH TOWERS (16x16 — Base + Distinct Lv3A & Lv3B Variants!)
  // =========================================================================

  // 1. MASER BATTERY (Electric Cannon)
  const MASER_BASE = [
    '................','.....KKKKKK.....','....KssSSssK....','...KsKBBBBKsK...',
    '...KsKBCCBKsK...','..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSssSSssSgK..',
    '..KggKKKKKKggK..','.KKddKggggKddKK.','.KdkdKgsSgKdkdK.','.KdkdKggggKdkdK.',
    '.KKddKKKKKKddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const MASER_3A = [ // Arco Tesla (Twin electric coils!)
    '..KK........KK..','.KCCK.KKKK.KCCK.','.KBBKKsSSsKKBBK.','..KBsKBBBBKsBK..',
    '..KgsKBWWBKgsk..','..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSssBBssSgK..',
    '..KggKKKKKKggK..','.KKddKggggKddKK.','.KdkdKgsSgKdkdK.','.KdkdKggggKdkdK.',
    '.KKddKKKKKKddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const MASER_3B = [ // Super Maser Foco (Heavy Gold/Cyan Beam Dish)
    '....KKKKKKKK....','...KYYBBBBYYK...','..KYsKBWWBKsYK..','..KYsKBCCBKsYK..',
    '..KggKBBBBKggK..','..KgSKKKKKKSgK..','..KgSYsSSsYSgK..','..KggKKKKKKggK..',
    '.KKddKggggKddKK.','.KdkdKgYYgKdkdK.','.KdkdKggggKdkdK.','.KKddKKKKKKddKK.',
    '..KKKKKKKKKKKK..','................','................','................',
  ];

  // 2. CRYO-32 OUTPOST (Frost Emitter)
  const CRYO_BASE = [
    '................','......KCCK......','.....KCICCK.....','....KIiCCiIK....',
    '...KIiiCCiiIK...','...KiiKKKKiiK...','..KssKIiiIKssK..','..KsSKIIIIKSsK..',
    '..KggKKKKKKggK..','.KggdKiiIIKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.',
    '..KKddggggddKK..','...KKKKKKKKKK...','................','................',
  ];
  const CRYO_3A = [ // Zero Absoluto (Giant white frost crystal spire)
    '......KWWK......','.....KWCWCK.....','....KCIWWICK....','...KCIiWWiICK...',
    '..KCIiiCCiiICK..','..KssKKKKKKssK..','..KsSKCCCCKSsK..','..KggKKKKKKggK..',
    '.KggdKCCCCKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.','..KKddggggddKK..',
    '...KKKKKKKKKK...','................','................','................',
  ];
  const CRYO_3B = [ // Quebra-Gelo (Dual cryo-shatter cryo-violet emitter)
    '....KK....KK....','...KCCK..KCCK...','..KCIIKKKKIICK..','..KIIuKWWKuIIK..',
    '..KuuKKKKKKuuK..','..KssKIUUUKssK..','..KsSKIIIIKSsK..','..KggKKKKKKggK..',
    '.KggdKuuUUKdggK.','.KgddKiiiiKddgK.','.KgggKKKKKKgggK.','..KKddggggddKK..',
    '...KKKKKKKKKK...','................','................','................',
  ];

  // 3. ORCA ARTILLERY (Heavy Missile / Mortar Battery)
  const ORCA_BASE = [
    '................','...KKK....KKK...','..KRRRK..KRRRK..','..KggRK..KgRRK..',
    '..KgggKKKKgggK..','..KgsSKYYKSsgK..','..KgssKyyKssgK..','.KKgggKKKKgggKK.',
    '.KddggssssggddK.','.KdkdgYKKYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.',
    '.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const ORCA_3A = [ // Salva Dupla (Quad twin rapid pods!)
    '..KKK..KK..KKK..','.KOOOKKRRKKOOOK.','.KggOKKggKKOggK.','..KgggKKKKgggK..',
    '..KgsSKYYKSsgK..','..KgssKyyKssgK..','.KKgggKKKKgggKK.','.KddggssssggddK.',
    '.KdkdgYOOYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.',
    '..KKKKKKKKKKKK..','................','................','................',
  ];
  const ORCA_3B = [ // Morteiro Destruidor de Oxigênio (Massive Single Central Cannon!)
    '.....KKKKKK.....','....KPPWWPPK....','...KPggggggPK...','...KPgPPPPgPK...',
    '..KssKggggKssK..','..KsSKgYYgKSsK..','.KKgggKKKKgggKK.','.KddggssssggddK.',
    '.KdkdgPKKPgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.',
    '..KKKKKKKKKKKK..','................','................','................',
  ];

  // 4. RAILGUN BUNKER (G-Force Anti-Armor Electromagnetic Sniper)
  const RAIL_BASE = [
    '................','......KKKK......','.....KsSSsK.....','.....KgBBgK.....',
    '....KKgBBgKK....','...KssgBBgssK...','..KsSSgBBgSSsK..','..KgggKKKKgggK..',
    '.KKddgssssgddKK.','.KdkdgBBBBgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.',
    '.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const RAIL_3A = [ // Railgun Perfurante (Extended hyper-velocity neon rail)
    '......KCCK......','.....KsWWsK.....','.....KgCCgK.....','.....KgBBgK.....',
    '....KKgBBgKK....','...KssgCCgssK...','..KsSSgBBgSSsK..','..KgggKKKKgggK..',
    '.KKddgssssgddKK.','.KdkdgCCCCgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.',
    '.KKddddddddddKK.','..KKKKKKKKKKKK..','................','................',
  ];
  const RAIL_3B = [ // Metralhadora Gauss Pesada (Triple rotary barrels!)
    '....KK.KK.KK....','...KsSKsSKsSK...','...KgYKgYKgYK...','...KgggKKgggK...',
    '..KssgYYYYgssK..','..KsSSggggSSsK..','..KgggKKKKgggK..','.KKddgssssgddKK.',
    '.KdkdgYYYYgdgdK.','.KdkdggggggdgdK.','.KddggggggggddK.','.KKddddddddddKK.',
    '..KKKKKKKKKKKK..','................','................','................',
  ];

  // 5. SAM ANTI-AIR BATTERY (Guided Anti-Kaiju Flak/Missile Tower)
  const SAM_BASE = [
    '................','....KK....KK....','...KVVKKKKVVK...','..KgVgsSSsgVgK..',
    '..KggKRRRRKggK..','..KgSKRYYRKSgK..','..KggKKKKKKggK..','.KKddKssssKddKK.',
    '.KdkdKsVVsKdkdK.','.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..',
    '...KKKKKKKKKK...','................','................','................',
  ];
  const SAM_3A = [ // Enxame Stinger (4 micro-missile tubes!)
    '..KK.KK..KK.KK..','.KRRKRRKKRRKRRK.','.KgVgsSSSSsgVgK.','..KggKYYYYKggK..',
    '..KgSKRVVRKSgK..','..KggKKKKKKggK..','.KKddKssssKddKK.','.KdkdKsVVsKdkdK.',
    '.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..','...KKKKKKKKKK...',
    '................','................','................','................',
  ];
  const SAM_3B = [ // Caça-Titã EMP (Giant Heavy Interceptor Rocket)
    '......KKKK......','.....KRRRRK.....','....KRRYYRRK....','....KssBBssK....',
    '...KsSKBBKSsK...','..KggKKKKKKggK..','.KKddKssssKddKK.','.KdkdKsBBsKdkdK.',
    '.KdkdKssssKdkdK.','.KddKKKKKKKKddK.','..KKddddddddKK..','...KKKKKKKKKK...',
    '................','................','................','................',
  ];

  // 6. MONARCH RADAR & GENERATOR STATION (Support Buff + Economy)
  const RADAR_BASE = [
    '................','.......KK.......','......KYYK......','....KKKggKKK....',
    '...KssSYYSSsK...','..KsSssYYssSsK..','...KKggggggKK...','.....KggggK.....',
    '...KKgsSSsgKK...','..KddgSyySgddK..','..KdkdggggdgdK..','..KddggggggddK..',
    '..KKddddddddKK..','...KKKKKKKKKK...','................','................',
  ];
  const RADAR_3A = [ // Centro de Comando ORCA (Golden Satellite Dish!)
    '......KWWK......','...KKKKYYKKKK...','..KYYsSYYSSYYK..','.KYsSssWWssSsYK.','..KYYggggggYYK..',
    '....KKggggKK....','...KKgsYYsgKK...','..KddgSyySgddK..','..KdkdggggdgdK..',
    '..KddggggggddK..','..KKddddddddKK..','...KKKKKKKKKK...','................',
    '................','................','................',
  ];
  const RADAR_3B = [ // Reator Hollow Earth (Cyan/Pink Energy Dome!)
    '.....KKKKKK.....','....KPCCCCPK....','...KPCWWWWCPK...','...KPCCCCCCPK...',
    '..KssKKKKKKssK..','..KsSKPPPPKSsK..','..KggKKKKKKggK..','..KddgSCCSgddK..',
    '..KdkdggggdgdK..','..KddggggggddK..','..KKddddddddKK..','...KKKKKKKKKK...',
    '................','................','................','................',
  ];

  // =========================================================================
  // 4 LARGER, ULTRA-DETAILED ALLIED TITAN HEROES (Facing Right; auto-flipped)
  // =========================================================================

  // HERO 1: GODZILLA (28x28 — King of the Monsters with Glowing Dorsal Spines!)
  function buildHeroGodzilla(frame) {
    return makeCanvasSprite(28, 28, (px) => {
      const f = frame === 1;
      const step = f ? 1 : 0;

      // Powerful Sweeping Charcoal Tail
      px(0, 19 + step, '#090b12', 11, 5);
      px(1, 20 + step, '#1e293b', 9, 3);
      px(2, 20 + step, '#334155', 6, 1);

      // Iconic Jagged Glowing Atomic Dorsal Plates!
      const spines = [
        [8, 3, 4, 4],
        [6, 7, 5, 4],
        [5, 11, 5, 4],
        [5, 15, 5, 4],
      ];
      for (const [sx, sy, sw, sh] of spines) {
        px(sx - 1, sy - 1, '#090b12', sw + 2, sh + 2);
        px(sx, sy, f ? '#38bdf8' : '#0ea5e9', sw, sh);
        px(sx + 1, sy, f ? '#ffffff' : '#a5f3fc', sw - 2, sh - 2);
      }

      // Muscular Charcoal Torso & Armored Belly Scales
      px(9, 8, '#090b12', 11, 14);
      px(10, 9, '#1e293b', 9, 12);
      px(11, 9, '#334155', 7, 10);
      // Ribbed chest scales
      px(14, 11, '#475569', 4, 2);
      px(14, 14, '#475569', 4, 2);
      px(14, 17, '#475569', 4, 2);
      if (f) { px(13, 12, '#38bdf8', 2, 1); px(13, 15, '#38bdf8', 2, 1); }

      // Fierce Godzilla Head & Roaring Jaw
      px(12, 2, '#090b12', 11, 7);
      px(13, 3, '#1e293b', 9, 5);
      px(14, 3, '#334155', 7, 3);
      px(15, 3, '#475569', 4, 1); // brow ridge
      // Fierce glowing eye
      px(18, 4, f ? '#a5f3fc' : '#fde047', 2, 1);
      // Open atomic jaw on frame 2
      px(18, 7, '#090b12', 6, f ? 3 : 2);
      px(19, 7, f ? '#38bdf8' : '#475569', 4, f ? 2 : 1);
      if (f) px(20, 7, '#ffffff', 2, 1); // atomic charge inside mouth!

      // Clawed Forearms
      px(17, 12, '#090b12', 6, 4);
      px(18, 13, '#334155', 4, 2);
      px(21, 13, '#e2e8f0', 2, 2); // claws

      // Heavy Pillar Legs
      const l1 = f ? 1 : 0, l2 = f ? 0 : 1;
      px(9 + l2, 21, '#090b12', 5, 6);
      px(10 + l2, 22, '#1e293b', 3, 4);
      px(10 + l2, 25, '#cbd5e1', 4, 1);
      px(15 + l1, 21, '#090b12', 6, 6);
      px(16 + l1, 22, '#334155', 4, 4);
      px(17 + l1, 25, '#e2e8f0', 4, 1);
    });
  }

  // HERO 2: KONG (28x28 — Hollow Earth Guardian with Glowing Dorsal Axe & B.E.A.S.T Gauntlet!)
  function buildHeroKong(frame) {
    return makeCanvasSprite(28, 28, (px) => {
      const f = frame === 1;
      const swing = f ? 2 : 0;

      // Broad Silverback / Dark Fur Shoulders & Torso
      px(5, 8, '#090b12', 14, 13);
      px(6, 9, '#3f2310', 12, 11);
      px(7, 9, '#6b3a1e', 10, 9);
      px(9, 11, '#9a5b32', 7, 6); // muscular chest
      px(10, 12, '#b45309', 5, 3); // chest scar & highlight
      px(11, 13, '#ef4444', 3, 1); // iconic battle scar!

      // Bearded Kong Head & Fierce Brow
      px(8, 2, '#090b12', 10, 7);
      px(9, 3, '#3f2310', 8, 5);
      px(10, 3, '#6b3a1e', 6, 3);
      px(11, 5, '#9a5b32', 5, 3); // face & beard
      px(12, 4, '#090b12', 2, 1); px(15, 4, '#090b12', 2, 1);
      px(12, 4, '#fde047', 1, 1); px(15, 4, '#fde047', 1, 1); // fierce amber eyes
      px(12, 7, '#d6d3d1', 4, 1); // silvered beard

      // Back Arm — YELLOW B.E.A.S.T POWER GAUNTLET!
      px(3, 12 + swing, '#090b12', 5, 9);
      px(4, 13 + swing, '#6b3a1e', 3, 4);
      px(3, 16 + swing, '#eab308', 5, 5); // B.E.A.S.T Gauntlet!
      px(4, 17 + swing, '#fde047', 3, 3);
      px(4, 18 + swing, '#38bdf8', 2, 1); // electric knuckle core

      // Front Arm Wielding the GLOWING ATOMIC DORSAL AXE!
      px(16, 11 - swing, '#090b12', 6, 5);
      px(17, 12 - swing, '#6b3a1e', 4, 3);
      // Bone Handle
      px(20, 6 - swing, '#090b12', 3, 14);
      px(21, 7 - swing, '#d6d3d1', 1, 12);
      // Glowing Godzilla Dorsal Axe Blade!
      px(21, 2 - swing, '#090b12', 6, 8);
      px(22, 3 - swing, '#0ea5e9', 4, 6);
      px(23, 3 - swing, '#38bdf8', 3, 5);
      px(24, 4 - swing, f ? '#ffffff' : '#a5f3fc', 2, 3);

      // Powerful Legs
      const l1 = f ? 1 : 0, l2 = f ? 0 : 1;
      px(6 + l2, 20, '#090b12', 5, 7);
      px(7 + l2, 21, '#3f2310', 3, 5);
      px(13 + l1, 20, '#090b12', 5, 7);
      px(14 + l1, 21, '#6b3a1e', 3, 5);
    });
  }

  // HERO 3: SHIMO (30x26 — Primordial Ice Titan Quadruped with Glowing Frost Crystal Spine!)
  function buildHeroShimo(frame) {
    return makeCanvasSprite(30, 26, (px) => {
      const f = frame === 1;
      const step = f ? 1 : 0;

      // Sweeping Frost Tail with Ice Spike Tip
      px(0, 14 + step, '#090b12', 9, 5);
      px(1, 15 + step, '#cbd5e1', 7, 3);
      px(2, 15 + step, '#e0f2fe', 5, 1);
      px(0, 13 + step, '#38bdf8', 3, 2);

      // Tall Crystalline Ice Dorsal Spikes (glowing bright cyan/white!)
      const crystals = [
        [7, 4, 4, 6],
        [11, 2, 5, 8],
        [16, 4, 4, 6],
      ];
      for (const [cx, cy, cw, ch] of crystals) {
        px(cx - 1, cy - 1, '#090b12', cw + 2, ch + 2);
        px(cx, cy, '#0284c7', cw, ch);
        px(cx + 1, cy, f ? '#a5f3fc' : '#38bdf8', cw - 2, ch - 1);
        px(cx + 1, cy, '#ffffff', 1, Math.max(2, ch - 3));
      }

      // Massive Pale-Frost Armored Quadruped Body
      px(6, 9, '#090b12', 16, 10);
      px(7, 10, '#94a3b8', 14, 8);
      px(8, 10, '#cbd5e1', 12, 6);
      px(9, 11, '#e0f2fe', 10, 4);
      px(11, 11, '#ffffff', 6, 2);

      // Regal Horned Ice Dragon Head
      px(19, 6, '#090b12', 10, 8);
      px(20, 7, '#cbd5e1', 8, 6);
      px(21, 7, '#e0f2fe', 6, 4);
      px(22, 7, '#ffffff', 4, 2);
      // Ice Crown Horns
      px(19, 4, '#38bdf8', 3, 3); px(20, 4, '#ffffff', 1, 2);
      // Glowing Cyan Eye & Frostbite Jaw
      px(24, 8, '#0ea5e9', 2, 2); px(25, 8, '#ffffff', 1, 1);
      if (f) {
        px(26, 11, '#a5f3fc', 3, 2); // frosty mist at mouth!
        px(28, 11, '#ffffff', 2, 1);
      }

      // Four Sturdy Ice-Armored Legs
      const s1 = f ? 1 : 0, s2 = f ? 0 : 1;
      px(7 + s2, 18, '#090b12', 5, 7); px(8 + s2, 19, '#94a3b8', 3, 5); px(8 + s2, 22, '#38bdf8', 3, 2);
      px(17 + s1, 18, '#090b12', 5, 7); px(18 + s1, 19, '#cbd5e1', 3, 5); px(18 + s1, 22, '#38bdf8', 3, 2);
    });
  }

  // HERO 4: MOTHRA (30x26 — Queen of the Monsters, Radiant Bioluminescent Wings!)
  function buildHeroMothra(frame) {
    return makeCanvasSprite(30, 26, (px, poly) => {
      const f = frame === 1;
      const wy = f ? 3 : -2;

      // Upper Radiant Golden-Orange Wings with Cyan Eye-Spots!
      // Left Wing
      poly([[13, 12], [2, 3 + wy], [0, 12 + wy], [5, 19 + wy], [13, 16]], '#090b12');
      poly([[13, 12], [3, 5 + wy], [2, 12 + wy], [6, 17 + wy], [13, 15]], '#ea580c');
      poly([[12, 12], [5, 7 + wy], [4, 12 + wy], [7, 16 + wy], [12, 14]], '#f59e0b');
      poly([[11, 12], [6, 8 + wy], [6, 12 + wy], [8, 14 + wy]], '#fde047');
      // Cyan Bioluminescent Eye-Spot
      px(5, 9 + wy, '#090b12', 4, 4);
      px(6, 10 + wy, '#38bdf8', 2, 2);
      px(6, 10 + wy, f ? '#ffffff' : '#a5f3fc', 1, 1);

      // Right Wing
      poly([[17, 12], [27, 3 + wy], [29, 12 + wy], [24, 19 + wy], [17, 16]], '#090b12');
      poly([[17, 12], [26, 5 + wy], [27, 12 + wy], [23, 17 + wy], [17, 15]], '#ea580c');
      poly([[18, 12], [24, 7 + wy], [25, 12 + wy], [22, 16 + wy], [18, 14]], '#f59e0b');
      poly([[19, 12], [23, 8 + wy], [23, 12 + wy], [21, 14 + wy]], '#fde047');
      // Cyan Eye-Spot
      px(21, 9 + wy, '#090b12', 4, 4);
      px(22, 10 + wy, '#38bdf8', 2, 2);
      px(22, 10 + wy, f ? '#ffffff' : '#a5f3fc', 1, 1);

      // Lower Tail Wings
      px(8, 17 + Math.round(wy * 0.5), '#090b12', 5, 5); px(9, 18 + Math.round(wy * 0.5), '#fde047', 3, 3);
      px(17, 17 + Math.round(wy * 0.5), '#090b12', 5, 5); px(18, 18 + Math.round(wy * 0.5), '#fde047', 3, 3);

      // Glowing Thorax, Abdomen & Feathered Antennae
      px(12, 7, '#090b12', 6, 15);
      px(13, 8, '#0ea5e9', 4, 13);
      px(14, 9, f ? '#ffffff' : '#a5f3fc', 2, 10);
      // Bright Cyan Eyes & Golden Antennae
      px(13, 8, '#38bdf8', 1, 2); px(16, 8, '#38bdf8', 1, 2);
      px(11, 4, '#fde047', 2, 3); px(17, 4, '#fde047', 2, 3);
    });
  }

  // ==================== REGULAR ENEMIES (16x16) ====================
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

  // ==================== MASSIVE ULTRA-DETAILED BOSSES ====================
  function buildGigan(frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1, step = f ? 1 : 0;
      for (const [fx, fy, fw, fh] of [[7,4,5,5],[4,9,6,5],[3,15,6,4]]) {
        px(fx-1, fy-1, '#090b12', fw+2, fh+2); px(fx, fy, '#b45309', fw, fh); px(fx+1, fy, '#f59e0b', fw-2, fh-1); px(fx+1, fy, '#fde047', fw-3, 2);
      }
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
      for (const [sx, sy, sw, sh] of [[10,4,4,4],[8,9,5,4],[6,14,5,4],[5,19,5,4]]) {
        px(sx-1, sy-1+bob, '#090b12', sw+2, sh+2); px(sx, sy+bob, '#475569', sw, sh); px(sx, sy+1+bob, f ? '#fde047' : '#ef4444', sw-1, sh-2); if (f) px(sx+1, sy+1+bob, '#ffffff', 1, 1);
      }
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
      poly([[20,18],[2,5+wingY],[0,16+wingY],[5,25+wingY],[18,24]], '#090b12');
      poly([[19,19],[4,7+wingY],[2,16+wingY],[7,23+wingY],[18,23]], '#b45309');
      poly([[18,19],[6,9+wingY],[5,16+wingY],[10,21+wingY],[17,22]], '#f59e0b');
      poly([[19,18],[3,6+wingY],[5,8+wingY],[19,20]], '#fde047');
      px(8, 14+wingY, '#78350f', 9, 1); px(6, 18+wingY, '#78350f', 11, 1);
      poly([[28,18],[45,5+wingY],[47,16+wingY],[42,25+wingY],[29,24]], '#090b12');
      poly([[29,19],[43,7+wingY],[45,16+wingY],[40,23+wingY],[29,23]], '#b45309');
      poly([[29,19],[41,9+wingY],[42,16+wingY],[37,21+wingY],[30,22]], '#f59e0b');
      poly([[29,18],[44,6+wingY],[42,8+wingY],[29,20]], '#fde047');
      px(30, 14+wingY, '#78350f', 9, 1); px(30, 18+wingY, '#78350f', 11, 1);
      const tw = f ? 2 : -1;
      px(14+tw, 31, '#090b12', 4, 11); px(15+tw, 32, '#b45309', 2, 9); px(13+tw, 39, '#fde047', 4, 3);
      px(30-tw, 31, '#090b12', 4, 11); px(31-tw, 32, '#b45309', 2, 9); px(31-tw, 39, '#fde047', 4, 3);
      px(17, 16, '#090b12', 14, 18); px(18, 17, '#78350f', 12, 16); px(19, 17, '#b45309', 10, 15); px(20, 18, '#f59e0b', 8, 13);
      for (let cy = 19; cy <= 29; cy += 3) { px(21, cy, '#fde047', 6, 2); px(22, cy, '#ffffff', 4, 1); }
      px(17, 32, '#090b12', 5, 8); px(18, 33, '#b45309', 3, 6); px(17, 38, '#fde047', 5, 2);
      px(26, 32, '#090b12', 5, 8); px(27, 33, '#b45309', 3, 6); px(26, 38, '#fde047', 5, 2);
      function drawHead(hx, hy, nx, ny, crown) {
        for (let i = 0; i <= 6; i++) { const t = i/6, x = Math.round(nx+(hx-nx)*t), y = Math.round(ny+(hy-ny)*t); px(x-2,y-1,'#090b12',5,4); px(x-1,y,'#b45309',3,2); px(x,y,'#f59e0b',2,1); }
        px(hx-4,hy-3,'#090b12',9,7); px(hx-3,hy-2,'#b45309',7,5); px(hx-2,hy-2,'#f59e0b',6,3); px(hx-1,hy-2,'#fde047',4,1);
        px(hx-4,hy-5,'#090b12',3,3); px(hx-3,hy-5,'#fde047',1,2); px(hx+2,hy-5,'#090b12',3,3); px(hx+3,hy-5,'#fde047',1,2);
        if (crown) { px(hx,hy-6,'#fde047',2,3); px(hx,hy-6,'#ffffff',1,1); }
        px(hx-1,hy,'#ef4444',2,1); px(hx+2,hy,'#ef4444',2,1); if (f) px(hx,hy+2,'#fde047',3,1);
      }
      drawHead(13+(f?-1:1), 8+(f?1:0), 20, 17, false);
      drawHead(24, 4+(f?1:0), 24, 16, true);
      drawHead(35+(f?1:-1), 8+(f?0:1), 28, 17, false);
      if (f) { px(7,11,'#fde047',2,1); px(9,12,'#ffffff',1,2); px(39,11,'#fde047',2,1); px(38,12,'#ffffff',1,2); px(24,1,'#a855f7',1,2); }
    });
  }

  function buildDestoroyah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1, wingY = f ? 4 : -2;
      poly([[19,16],[1,4+wingY],[0,17+wingY],[4,28+wingY],[18,25]], '#090b12');
      poly([[18,17],[3,6+wingY],[2,17+wingY],[6,26+wingY],[17,24]], '#6b0f1a');
      poly([[17,18],[6,10+wingY],[5,18+wingY],[9,24+wingY],[16,23]], '#991b1b');
      poly([[18,16],[2,5+wingY],[4,7+wingY],[18,18]], '#ef4444');
      px(6,13+wingY,'#db2777',10,1); px(5,19+wingY,f?'#f472b6':'#db2777',11,1); px(1,3+wingY,'#fde047',2,2);
      poly([[29,16],[46,4+wingY],[47,17+wingY],[43,28+wingY],[30,25]], '#090b12');
      poly([[30,17],[44,6+wingY],[45,17+wingY],[41,26+wingY],[30,24]], '#6b0f1a');
      poly([[30,18],[41,10+wingY],[42,18+wingY],[38,24+wingY],[31,23]], '#991b1b');
      poly([[30,16],[45,5+wingY],[43,7+wingY],[30,18]], '#ef4444');
      px(31,13+wingY,'#db2777',10,1); px(31,19+wingY,f?'#f472b6':'#db2777',11,1); px(44,3+wingY,'#fde047',2,2);
      px(21,32,'#090b12',6,11); px(22,33,'#6b0f1a',4,9); px(23,33,'#991b1b',2,8); px(20,40,'#db2777',8,3); px(22,41,'#fbcfe8',4,1);
      px(15,13,'#090b12',18,20); px(16,14,'#3b0712',16,18); px(17,14,'#6b0f1a',14,17); px(18,15,'#991b1b',12,14); px(19,16,'#ef4444',10,4);
      px(20,18,'#090b12',8,8); px(21,19,'#831843',6,6); px(21,19,'#db2777',6,5); px(22,20,'#f472b6',4,3); px(23,21,f?'#ffffff':'#fde047',2,2);
      px(13,11,'#090b12',5,6); px(14,12,'#ef4444',3,4); px(13,10,'#fde047',2,2);
      px(30,11,'#090b12',5,6); px(31,12,'#ef4444',3,4); px(33,10,'#fde047',2,2);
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

    // 6 Human Towers (base + branch A + branch B)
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

    function makePair(builder) {
      const r1 = builder(0), r2 = builder(1);
      return { right: [r1, r2], left: [flipH(r1), flipH(r2)] };
    }
    function makeEnemyPair(f1, f2, pal) {
      const r1 = makeSprite(f1, pal), r2 = makeSprite(f2, pal);
      return { right: [r1, r2], left: [flipH(r1), flipH(r2)] };
    }

    // 4 Larger Detailed Allied Titan Heroes!
    S.hero_godzilla = makePair(buildHeroGodzilla);
    S.hero_kong = makePair(buildHeroKong);
    S.hero_shimo = makePair(buildHeroShimo);
    S.hero_mothra = makePair(buildHeroMothra);

    // 7 Regular Kaiju Enemies + 4 Colossal Bosses
    S.skullcrawler = makeEnemyPair(SKULL_F1, SKULL_F2);
    S.warbat = makeEnemyPair(WARBAT_F1, WARBAT_F2);
    S.muto_male = makeEnemyPair(MUTO_M_F1, MUTO_M_F2);
    S.muto_female = makeEnemyPair(MUTO_F_F1, MUTO_F_F2);
    S.rodan = makeEnemyPair(RODAN_F1, RODAN_F2);
    S.skar_king = makeEnemyPair(SKAR_F1, SKAR_F2);
    S.destoroyah_agg = makeEnemyPair(AGGREGATE_F1, AGGREGATE_F2);

    S.gigan = makePair(buildGigan);
    S.mechagodzilla = makePair(buildMechagodzilla);
    S.ghidorah = makePair(buildGhidorah);
    S.destoroyah = makePair(buildDestoroyah);

    S.argo = makeSprite(ARGO_SPRITE);
    S.base = makeSprite(MONARCH_BASE);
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
        case 'win':
          [523,659,784,1046].forEach((f,i) => setTimeout(() => { if (!muted && audioCtx) { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.2); } }, i * 110));
          break;
      }
    },
  };
})(window);
