/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v6.0) — Cohesive 16-Bit Pixel Art Sprite Engine
   - 6 Human Monarch Towers (20x20): Lv1 + Lv2 + Lv3A + Lv3B + Smoking Ruin
   - 4 Allied Titan Heroes x 4 Visual Tiers x 3 Frames (Walk1, Walk2, Attack!)
   - 7 Rim-Lit Kaiju Enemies + 4 Colossal Bosses + Crisp White Flash Silhouettes
   ========================================================================== */
(function (global) {
  'use strict';

  const MKD = (global.MKD = global.MKD || {});

  const PAL = {
    '.': null,
    'K': '#070a12', 'k': '#1e293b', 'g': '#475569', 's': '#64748b', 'S': '#94a3b8', 'L': '#cbd5e1', 'w': '#e2e8f0', 'W': '#ffffff',
    'd': '#263449', 'D': '#3b4e6b', 'b': '#0ea5e9', 'B': '#38bdf8', 'C': '#a5f3fc',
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

  // Crisp arcade white/tinted silhouette for clean hit-flash (no ugly box overlays!)
  function makeFlashSprite(src, color) {
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(src, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color || '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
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

  // =========================================================================
  // 6 HUMAN MONARCH TOWERS (20x20) — DEDICATED Lv1, Lv2, Lv3A, Lv3B + RUINS!
  // =========================================================================
  function drawFortifiedPad(px, tier, trimCol) {
    // Octagonal reinforced concrete & steel military turret pad
    px(2, 12, '#070a12', 16, 7);
    px(3, 13, '#334155', 14, 5);
    px(4, 13, '#475569', 12, 3);
    px(5, 13, '#64748b', 10, 1);
    // Corner steel bolts
    px(3, 14, '#0f172a', 1, 1); px(16, 14, '#0f172a', 1, 1);
    px(3, 17, '#0f172a', 1, 1); px(16, 17, '#0f172a', 1, 1);
    // Tier trim strip
    if (tier >= 1) {
      px(5, 16, trimCol || '#eab308', 10, 1);
      px(2, 14, '#070a12', 2, 4); px(16, 14, '#070a12', 2, 4);
      px(2, 15, '#64748b', 1, 2); px(17, 15, '#64748b', 1, 2);
    }
    if (tier >= 2) {
      // Heavy Lv3 armored side stabilizers
      px(1, 13, '#070a12', 3, 6); px(16, 13, '#070a12', 3, 6);
      px(2, 14, trimCol || '#38bdf8', 1, 4); px(17, 14, trimCol || '#38bdf8', 1, 4);
    }
  }

  function buildTowerRuin(frame) {
    return makeCanvasSprite(20, 20, (px) => {
      const f = frame === 1;
      px(2, 12, '#070a12', 16, 7);
      px(3, 13, '#1e293b', 14, 5);
      px(4, 14, '#334155', 11, 3);
      // Cracked jagged concrete walls
      px(3, 8, '#070a12', 6, 7); px(4, 9, '#475569', 4, 5); px(5, 10, '#64748b', 2, 2);
      px(12, 10, '#070a12', 5, 5); px(13, 11, '#334155', 3, 3);
      // Bent rebar
      px(6, 5, '#94a3b8', 1, 4); px(7, 6, '#94a3b8', 2, 1);
      px(13, 7, '#64748b', 1, 4);
      // Flickering fire embers
      px(9, f ? 8 : 9, '#ea580c', 4, f ? 5 : 4);
      px(10, f ? 7 : 8, '#f97316', 2, 4);
      px(10, f ? 9 : 10, '#fde047', 2, 2);
      if (f) px(11, 6, '#fef08a', 1, 1);
    });
  }

  function buildMaser(variant, fire) {
    // variant: 0=Lv1, 1=Lv2, 2=Lv3A (Tesla Chain), 3=Lv3B (Alpha Focus)
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#38bdf8' : (variant === 3 ? '#fde047' : '#eab308');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      // Turret pedestal
      px(5, 8, '#070a12', 10, 7);
      px(6, 9, '#475569', 8, 5);
      px(7, 9, '#94a3b8', 6, 2);
      // Satellite Maser Dish
      const dishCol = variant === 3 ? '#fde047' : '#38bdf8';
      const coreCol = fire ? '#ffffff' : (variant === 3 ? '#fef08a' : '#a5f3fc');
      if (variant === 0) {
        px(6, 3, '#070a12', 8, 6);
        px(7, 4, '#64748b', 6, 4);
        px(8, 4, dishCol, 4, 3);
        px(9, 5, coreCol, 2, 1);
      } else if (variant === 1) {
        // Lv2: Wider reinforced dish + twin side capacitors!
        px(3, 6, '#070a12', 3, 6); px(4, 7, '#0ea5e9', 1, 4);
        px(14, 6, '#070a12', 3, 6); px(15, 7, '#0ea5e9', 1, 4);
        px(5, 2, '#070a12', 10, 7);
        px(6, 3, '#94a3b8', 8, 5);
        px(7, 3, '#38bdf8', 6, 4);
        px(8, 4, coreCol, 4, 2);
      } else if (variant === 2) {
        // Lv3A: Dual Tesla Coils + crackling arcs!
        px(2, 2, '#070a12', 4, 10); px(3, 3, '#38bdf8', 2, 8); px(3, 3, fire ? '#fde047' : '#ffffff', 2, 2);
        px(14, 2, '#070a12', 4, 10); px(15, 3, '#38bdf8', 2, 8); px(15, 3, fire ? '#fde047' : '#ffffff', 2, 2);
        px(6, 3, '#070a12', 8, 6); px(7, 4, '#0284c7', 6, 4); px(8, 5, coreCol, 4, 2);
        if (fire) { px(5, 4, '#fde047', 10, 1); }
      } else {
        // Lv3B: Golden Alpha Focus Super-Dish!
        px(4, 1, '#070a12', 12, 8);
        px(5, 2, '#eab308', 10, 6);
        px(6, 3, '#38bdf8', 8, 4);
        px(8, 4, coreCol, 4, 2);
        px(9, 0, '#fde047', 2, 2);
      }
    });
  }

  function buildCryo(variant, fire) {
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#a5f3fc' : (variant === 3 ? '#c084fc' : '#38bdf8');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      // Cryo coolant tanks
      px(5, 9, '#070a12', 10, 6);
      px(6, 10, '#1e3a5f', 8, 4);
      px(7, 10, variant === 3 ? '#a855f7' : '#0ea5e9', 6, 3);
      // Ice Crystal Spire
      if (variant === 0) {
        px(7, 3, '#070a12', 6, 7);
        px(8, 4, '#0284c7', 4, 5);
        px(9, 3, fire ? '#ffffff' : '#bae6fd', 2, 5);
      } else if (variant === 1) {
        // Lv2: Triple ice crystal cluster + frost vents
        px(4, 6, '#070a12', 4, 5); px(5, 7, '#38bdf8', 2, 3);
        px(12, 6, '#070a12', 4, 5); px(13, 7, '#38bdf8', 2, 3);
        px(7, 2, '#070a12', 6, 8); px(8, 3, '#38bdf8', 4, 6); px(9, 2, fire ? '#ffffff' : '#e0f2fe', 2, 5);
      } else if (variant === 2) {
        // Lv3A: Absolute Zero Giant Diamond Obelisk!
        px(6, 1, '#070a12', 8, 9);
        px(7, 2, '#38bdf8', 6, 7);
        px(8, 2, '#e0f2fe', 4, 6);
        px(9, 1, '#ffffff', 2, 6);
        px(3, 5, '#7dd3fc', 2, 4); px(15, 5, '#7dd3fc', 2, 4);
      } else {
        // Lv3B: Shatter-Frost Twin Violet Cryo Prisms!
        px(3, 2, '#070a12', 5, 8); px(4, 3, '#a855f7', 3, 6); px(5, 3, fire ? '#ffffff' : '#e9d5ff', 1, 4);
        px(12, 2, '#070a12', 5, 8); px(13, 3, '#a855f7', 3, 6); px(14, 3, fire ? '#ffffff' : '#e9d5ff', 1, 4);
        px(7, 4, '#070a12', 6, 6); px(8, 5, '#38bdf8', 4, 4); px(9, 5, '#ffffff', 2, 2);
      }
    });
  }

  function buildOrca(variant, fire) {
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#f97316' : (variant === 3 ? '#f472b6' : '#f97316');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      // Armored mortar carriage
      px(4, 8, '#070a12', 12, 7);
      px(5, 9, '#475569', 10, 5);
      px(6, 9, '#94a3b8', 8, 2);
      px(8, 11, fire ? '#ffffff' : '#fde047', 4, 2); // ORCA acoustic core
      if (variant === 0) {
        px(6, 3, '#070a12', 8, 6);
        px(7, 4, '#64748b', 6, 4);
        px(8, 3, fire ? '#fde047' : '#ef4444', 4, 2);
      } else if (variant === 1) {
        // Lv2: Twin reinforced artillery tubes!
        px(4, 2, '#070a12', 5, 7); px(5, 3, '#64748b', 3, 5); px(5, 2, fire ? '#fde047' : '#f97316', 3, 2);
        px(11, 2, '#070a12', 5, 7); px(12, 3, '#64748b', 3, 5); px(12, 2, fire ? '#fde047' : '#f97316', 3, 2);
      } else if (variant === 2) {
        // Lv3A: Triple Salvo Pod!
        px(2, 2, '#070a12', 5, 7); px(3, 3, '#f97316', 3, 5); px(3, 2, '#fde047', 3, 2);
        px(7, 1, '#070a12', 6, 8); px(8, 2, '#ef4444', 4, 6); px(9, 1, '#ffffff', 2, 2);
        px(13, 2, '#070a12', 5, 7); px(14, 3, '#f97316', 3, 5); px(14, 2, '#fde047', 3, 2);
      } else {
        // Lv3B: Colossal Micro-O2 Siege Howitzer!
        px(5, 1, '#070a12', 10, 8);
        px(6, 2, '#475569', 8, 6);
        px(7, 2, '#db2777', 6, 5);
        px(8, 2, fire ? '#ffffff' : '#fbcfe8', 4, 3);
      }
    });
  }

  function buildRailgun(variant, fire) {
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#a5f3fc' : (variant === 3 ? '#fde047' : '#38bdf8');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      // Heavy armored bunker body
      px(3, 7, '#070a12', 14, 8);
      px(4, 8, '#334155', 12, 6);
      px(5, 8, '#64748b', 10, 3);
      px(6, 11, fire ? '#ffffff' : trim, 8, 2);
      if (variant === 0) {
        px(7, 2, '#070a12', 6, 7);
        px(8, 3, '#94a3b8', 4, 5);
        px(9, 3, fire ? '#ffffff' : '#38bdf8', 2, 5);
      } else if (variant === 1) {
        // Lv2: Extended magnetic accelerator rails!
        px(6, 1, '#070a12', 8, 8);
        px(7, 2, '#94a3b8', 2, 6); px(11, 2, '#94a3b8', 2, 6);
        px(9, 1, fire ? '#ffffff' : '#38bdf8', 2, 7);
      } else if (variant === 2) {
        // Lv3A: Hyper-Lance Superconducting Rails!
        px(6, 0, '#070a12', 8, 9);
        px(7, 1, '#cbd5e1', 2, 7); px(11, 1, '#cbd5e1', 2, 7);
        px(9, 0, '#ffffff', 2, 8);
        px(4, 5, '#38bdf8', 2, 3); px(14, 5, '#38bdf8', 2, 3);
      } else {
        // Lv3B: Triple Gauss Battery!
        for (const gx of [4, 8, 12]) {
          px(gx, 1, '#070a12', 4, 7);
          px(gx + 1, 2, '#94a3b8', 2, 5);
          px(gx + 1, 2, fire ? '#ffffff' : '#fde047', 2, 2);
        }
      }
    });
  }

  function buildSam(variant, fire) {
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#22c55e' : (variant === 3 ? '#38bdf8' : '#22c55e');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      px(5, 8, '#070a12', 10, 7);
      px(6, 9, '#334155', 8, 5);
      px(7, 10, '#22c55e', 6, 2);
      if (variant === 0) {
        px(4, 3, '#070a12', 5, 6); px(5, 4, '#64748b', 3, 4); px(6, 3, fire ? '#fde047' : '#ef4444', 1, 2);
        px(11, 3, '#070a12', 5, 6); px(12, 4, '#64748b', 3, 4); px(13, 3, fire ? '#fde047' : '#ef4444', 1, 2);
      } else if (variant === 1) {
        // Lv2: Quad AA box launcher + thermal tracker
        px(3, 3, '#070a12', 14, 6);
        px(4, 4, '#475569', 12, 4);
        px(5, 4, '#ef4444', 2, 2); px(9, 4, '#fde047', 2, 2); px(13, 4, '#ef4444', 2, 2);
        px(8, 1, '#22c55e', 4, 2);
      } else if (variant === 2) {
        // Lv3A: 4x Stinger Swarm Rack!
        px(2, 2, '#070a12', 16, 7);
        px(3, 3, '#166534', 14, 5);
        for (const mx of [4, 7, 11, 14]) { px(mx, 2, fire ? '#ffffff' : '#fde047', 2, 2); px(mx, 4, '#ef4444', 2, 2); }
      } else {
        // Lv3B: Giant EMP Titan-Slayer Silo!
        px(6, 1, '#070a12', 8, 9);
        px(7, 2, '#cbd5e1', 6, 7);
        px(8, 1, '#ef4444', 4, 3);
        px(8, 5, fire ? '#ffffff' : '#38bdf8', 4, 3);
      }
    });
  }

  function buildRadar(variant, fire) {
    return makeCanvasSprite(20, 20, (px) => {
      const trim = variant === 2 ? '#fde047' : (variant === 3 ? '#f472b6' : '#fde047');
      drawFortifiedPad(px, variant >= 2 ? 2 : variant, trim);
      px(6, 9, '#070a12', 8, 6);
      px(7, 10, '#475569', 6, 4);
      px(8, 11, trim, 4, 2);
      if (variant === 0) {
        px(5, 3, '#070a12', 10, 6);
        px(6, 4, '#94a3b8', 8, 4);
        px(8, 4, '#fde047', 4, 3);
        px(9, 1, fire ? '#ffffff' : '#fde047', 2, 3);
      } else if (variant === 1) {
        // Lv2: Dual Telemetry Dish + Gold Beacon
        px(3, 3, '#070a12', 14, 6);
        px(4, 4, '#cbd5e1', 12, 4);
        px(7, 4, '#fde047', 6, 3);
        px(9, 0, fire ? '#ffffff' : '#38bdf8', 2, 4);
      } else if (variant === 2) {
        // Lv3A: ORCA Command Satellite Array!
        px(2, 2, '#070a12', 16, 7);
        px(3, 3, '#eab308', 14, 5);
        px(5, 4, '#fef08a', 10, 3);
        px(9, 0, '#ffffff', 2, 5);
      } else {
        // Lv3B: Hollow Earth Plasma Core Reactor!
        px(5, 1, '#070a12', 10, 9);
        px(6, 2, '#db2777', 8, 7);
        px(7, 3, '#38bdf8', 6, 5);
        px(8, 4, fire ? '#ffffff' : '#fbcfe8', 4, 3);
      }
    });
  }

  // =========================================================================
  // 4 ALLIED TITAN HEROES x 4 EVOLUTION TIERS x 3 FRAMES (0=Walk1, 1=Walk2, 2=Attack/Roar!)
  // =========================================================================

  // HERO 1: GODZILLA (Sculpted Kaiju silhouette + glowing dorsal progression + roaring frame 2!)
  function buildHeroGodzilla(tier, frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const walk = frame === 1;
      const atk = frame === 2;
      const step = walk ? 1 : 0;

      const bodyDark = tier === 3 ? '#581c0c' : '#1b2638';
      const bodyMid = tier === 3 ? '#9a3412' : (tier === 2 ? '#2c3b52' : '#29374d');
      const bodyHi = tier === 3 ? '#ea580c' : '#4a5f7a';
      const spineOuter = tier === 0 ? '#475569' : (tier === 1 ? '#0ea5e9' : (tier === 2 ? '#db2777' : '#f97316'));
      const spineInner = tier === 0 ? '#94a3b8' : (tier === 1 ? ((walk || atk) ? '#ffffff' : '#a5f3fc') : (tier === 2 ? ((walk || atk) ? '#ffffff' : '#fbcfe8') : ((walk || atk) ? '#ffffff' : '#fde047')));
      const eyeCol = tier === 0 ? '#fde047' : (tier === 1 ? '#38bdf8' : (tier === 2 ? '#f472b6' : '#ffffff'));

      // Curved muscular tail (sweeps organically upward)
      px(0, 21 + step, '#070a12', 4, 4); px(1, 22 + step, bodyDark, 3, 2);
      px(3, 20 + step, '#070a12', 9, 6); px(4, 21 + step, bodyDark, 8, 4); px(5, 21 + step, bodyMid, 6, 2);
      if (tier >= 1) px(2, 20 + step, spineOuter, 2, 2);
      if (tier >= 2) px(5, 19 + step, spineInner, 2, 2);

      // Jagged Dorsal Spines (grow taller & brighter from Lv1 -> Lv10!)
      const spGrow = tier;
      const spines = [
        [9 - spGrow, 5, 3 + spGrow, 3],
        [7 - spGrow, 9, 4 + spGrow, 4],
        [6 - spGrow, 14, 4 + spGrow, 4],
        [7 - spGrow, 19, 3 + spGrow, 3],
      ];
      for (const [sx, sy, sw, sh] of spines) {
        const x = Math.max(0, sx);
        px(x - 1, sy - 1, '#070a12', sw + 2, sh + 2);
        px(x, sy, spineOuter, sw, sh);
        px(x + 1, sy, spineInner, Math.max(1, sw - 2), Math.max(1, sh - 1));
      }

      // Sculpted Kaiju Torso & Rib Scales
      px(10, 9, '#070a12', 12, 16);
      px(11, 10, bodyDark, 10, 14);
      px(12, 10, bodyMid, 8, 12);
      px(14, 11, bodyHi, 5, 2);
      px(15, 14, bodyHi, 4, 2);
      px(15, 17, bodyHi, 4, 2);
      px(14, 20, bodyHi, 4, 2);

      if (tier === 2) {
        // Evolved pink bio-cracks
        px(13, 13, '#f472b6', 4, 1); px(14, 16, '#fbcfe8', 3, 1); px(13, 19, '#db2777', 4, 1);
      } else if (tier === 3) {
        // Burning Godzilla molten core & floating shoulder embers
        px(12, 11, '#f97316', 7, 10);
        px(13, 12, '#fde047', 5, 8);
        px(14, 14, (walk || atk) ? '#ffffff' : '#fef08a', 3, 4);
        px(10, 5 - step, '#f97316', 3, 3); px(11, 4 - step, '#fde047', 1, 2);
        px(21, 7 + step, '#f97316', 3, 3); px(22, 6 + step, '#fde047', 1, 2);
      }

      // Sculpted Head & Snout (jaws open wide on atk frame!)
      const hx = atk ? 14 : 13;
      px(hx, 3, '#070a12', 12, 7);
      px(hx + 1, 4, bodyDark, 10, 5);
      px(hx + 2, 4, bodyMid, 8, 3);
      px(hx + 3, 4, bodyHi, 5, 1);
      if (tier >= 2) px(hx + 2, 2, spineOuter, 4, 2);
      px(hx + 6, 5, eyeCol, 2, 1);
      // Jaw & Atomic Charge
      px(hx + 6, 8, '#070a12', 6, atk ? 4 : 2);
      px(hx + 7, 8, (atk || (walk && tier >= 1)) ? spineOuter : bodyHi, 4, atk ? 3 : 1);
      if (atk) {
        px(hx + 8, 9, '#ffffff', 3, 1);
        px(hx + 12, 8, spineInner, 3, 3);
      }

      // Clawed Arms (lunge forward on atk)
      const ax = atk ? 20 : 18;
      px(ax, 13, '#070a12', 7, 4);
      px(ax + 1, 14, tier === 3 ? '#ea580c' : bodyMid, 5, 2);
      px(ax + 5, 14, tier >= 2 ? spineInner : '#e2e8f0', 2, 2);

      // Thick Dinosaur Pillar Legs
      const l1 = walk ? 1 : 0, l2 = walk ? 0 : 1;
      px(10 + l2, 24, '#070a12', 5, 7); px(11 + l2, 25, bodyDark, 3, 5); px(11 + l2, 29, tier === 3 ? '#fde047' : '#cbd5e1', 4, 1);
      px(16 + l1, 24, '#070a12', 6, 7); px(17 + l1, 25, bodyMid, 4, 5); px(18 + l1, 25, bodyHi, 2, 3); px(18 + l1, 29, tier === 3 ? '#fde047' : '#e2e8f0', 4, 1);
    });
  }

  // HERO 2: KONG (Completely Resculpted Organic Gorilla Silhouette + Axe Swing Frame 2!)
  function buildHeroKong(tier, frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const walk = frame === 1;
      const atk = frame === 2;
      const swing = atk ? -3 : (walk ? 2 : 0);

      // Hunched organic broad gorilla back & shoulders
      px(6, 9, '#070a12', 16, 15);
      px(7, 10, '#3b1f0e', 14, 13);
      px(8, 10, '#5c3118', 12, 11);
      px(9, 10, '#7c4524', 9, 4); // broad sunlit shoulders!
      // Muscular tan chest pecs
      px(11, 13, '#9a5b32', 7, 7);
      px(12, 14, '#b87344', 5, 3);
      px(14, 14, '#5c3118', 1, 5); // sternum shadow
      if (tier >= 1) px(12, 15, '#ef4444', 4, 1); // iconic battle scar

      // Lv10 ULTIMATE: Golden Hollow Earth Royal Pauldrons & War Paint
      if (tier === 3) {
        px(5, 8, '#070a12', 6, 5); px(6, 9, '#eab308', 4, 3); px(7, 9, '#fde047', 2, 1);
        px(17, 8, '#070a12', 6, 5); px(18, 9, '#eab308', 4, 3); px(19, 9, '#fde047', 2, 1);
        px(11, 15, '#38bdf8', 6, 1);
      }

      // Sculpted Gorilla Head (sloped brow, heavy jaw, silverback beard at Lv6+)
      px(10, 3, '#070a12', 10, 8);
      px(11, 4, '#3b1f0e', 8, 6);
      px(12, 4, '#6b3a1e', 6, 3);
      px(12, 6, '#9a5b32', 6, 4); // face mask
      px(13, 6, '#3b1f0e', 5, 1); // heavy brow ridge
      px(14, 7, '#fde047', 1, 1); px(17, 7, '#fde047', 1, 1); // fierce eyes
      if (atk) { px(14, 9, '#ffffff', 4, 1); } // roaring fangs!
      else if (tier >= 2) { px(13, 9, '#e2e8f0', 5, 1); } // alpha silverback beard
      if (tier === 3) {
        px(12, 1, '#070a12', 6, 3); px(13, 2, '#f59e0b', 4, 2); px(14, 1, '#fde047', 2, 2);
      }

      // Back Gorilla Arm (heavy knuckle-support arm -> B.E.A.S.T Mech Gauntlet at Lv6+!)
      const by = 12 + (walk ? 1 : 0);
      px(3, by, '#070a12', 6, 12);
      px(4, by + 1, '#5c3118', 4, 10);
      px(5, by + 1, '#7c4524', 2, 6);
      if (tier >= 2) {
        px(2, by + 5, '#070a12', 7, 8);
        px(3, by + 6, '#eab308', 5, 6);
        px(4, by + 7, '#fde047', 3, 4);
        px(4, by + 8, '#38bdf8', 2, 2);
        if (tier === 3 && (walk || atk)) {
          px(1, by + 6, '#a5f3fc', 2, 2); px(9, by + 8, '#ffffff', 2, 2);
        }
      } else {
        px(3, by + 9, '#3b1f0e', 5, 3);
      }

      // Front Muscular Arm + Weapon Progression (Bare Fist -> Bone Axe -> Atomic Axe -> Supercharged Axe!)
      const fy = 12 + swing;
      px(18, fy, '#070a12', 7, 6);
      px(19, fy + 1, '#6b3a1e', 5, 4);
      px(20, fy + 1, '#9a5b32', 3, 2);
      if (tier >= 1) {
        const axX = atk ? 24 : 22;
        px(axX, fy - 5, '#070a12', 3, 15);
        px(axX + 1, fy - 4, '#d6d3d1', 1, 13);
        const axW = tier === 3 ? 7 : 6;
        const axH = tier === 3 ? 10 : 8;
        px(axX + 1, fy - 9, '#070a12', axW, axH);
        const axCol = tier === 1 ? '#64748b' : (tier === 2 ? '#0ea5e9' : '#38bdf8');
        const axHi = tier === 1 ? '#e2e8f0' : (tier === 2 ? '#a5f3fc' : '#ffffff');
        px(axX + 2, fy - 8, axCol, axW - 2, axH - 2);
        px(axX + 3, fy - 7, axHi, axW - 4, axH - 4);
        if (tier === 3) { px(axX + 6, fy - 9, '#fde047', 2, 2); px(axX + 6, fy - 3, '#38bdf8', 2, 2); }
      } else {
        px(22, fy + 1, '#070a12', 5, 5);
        px(23, fy + 2, '#9a5b32', 3, 3);
      }

      // Strong Bowed Ape Legs
      const l1 = walk ? 1 : 0, l2 = walk ? 0 : 1;
      px(8 + l2, 23, '#070a12', 5, 8); px(9 + l2, 24, '#3b1f0e', 3, 6); px(9 + l2, 24, '#6b3a1e', 2, 4);
      px(15 + l1, 23, '#070a12', 6, 8); px(16 + l1, 24, '#5c3118', 4, 6); px(17 + l1, 24, '#7c4524', 2, 4);
    });
  }

  // HERO 3: SHIMO (38x32 — SCULPTED ICE DRAGON x DRAMATIC 4-STAGE EVOLUTION!)
  // Tier 0 (Lv1): Dormant Slate-Gray Stone Dragon (no horns, tiny stone ridges, short tail)
  // Tier 1 (Lv3): Glacial Awakening (ice-white hide, 3 sharp sapphire crystals, ice horn, frost tail-blade)
  // Tier 2 (Lv6): Primordial Crystal Armor (deep-cyan crystal plates, 4 large pointed cyan spires, ice mane, greaves)
  // Tier 3 (Lv10★): AURORA BOREALIS ULTIMATE (luminous violet/cyan/emerald dragon, angled prismatic aurora crest, double horns, trident tail!)
  function buildHeroShimo(tier, frame) {
    return makeCanvasSprite(38, 32, (px, poly) => {
      const walk = frame === 1;
      const atk = frame === 2;
      const step = walk ? 1 : 0;

      const skinDark = tier === 0 ? '#334155' : (tier === 1 ? '#64748b' : (tier === 2 ? '#0369a1' : '#3b0764'));
      const skinMid  = tier === 0 ? '#64748b' : (tier === 1 ? '#cbd5e1' : (tier === 2 ? '#bae6fd' : '#38bdf8'));
      const skinHi   = tier === 0 ? '#94a3b8' : (tier === 1 ? '#f0f9ff' : (tier === 2 ? '#ffffff' : '#e0f2fe'));

      // Helper for sharp, backward-swept dragon crystal spike!
      function spike(bx, by, w, h, cOut, cMid, cHi) {
        const tx = bx - Math.round(h * 0.25); // angled gracefully backward!
        poly([[bx - 1, by + 1], [tx - 1, by - h - 1], [bx + w + 1, by + 1]], '#070a12');
        poly([[bx, by], [tx, by - h], [bx + w, by]], cOut);
        poly([[bx + 1, by], [tx + 1, by - h + 2], [bx + Math.max(2, w - 1), by]], cMid);
        if (cHi) px(tx + 1, by - h + 1, cHi, 1, Math.max(2, Math.round(h * 0.45)));
      }

      // === 1. BACKGROUND FAR LEGS (depth!) ===
      const s1 = walk ? 1 : 0, s2 = walk ? 0 : 1;
      px(13 + s1, 22, '#070a12', 4, 8); px(14 + s1, 23, skinDark, 2, 6);
      px(23 + s2, 22, '#070a12', 4, 8); px(24 + s2, 23, skinDark, 2, 6);

      // === 2. CURVED DRAGON TAIL ===
      if (tier === 0) {
        poly([[4, 21 + step], [10, 17], [11, 22], [5, 23 + step]], '#070a12');
        poly([[5, 21 + step], [10, 18], [10, 21], [6, 22 + step]], skinMid);
      } else {
        poly([[1, 20 + step], [6, 17 + step], [11, 16], [12, 22], [6, 23 + step], [1, 22 + step]], '#070a12');
        poly([[2, 20 + step], [6, 18 + step], [11, 17], [11, 21], [6, 22 + step], [2, 21 + step]], skinMid);
        px(4, 18 + step, skinHi, 6, 1);
        if (tier === 1) {
          spike(3, 19 + step, 3, 4, '#0284c7', '#38bdf8', '#ffffff');
        } else if (tier === 2) {
          spike(2, 19 + step, 3, 6, '#0284c7', '#22d3ee', '#ffffff');
          spike(6, 18 + step, 3, 4, '#0ea5e9', '#a5f3fc', null);
        } else {
          // Lv10★ Aurora Trident Tail!
          spike(2, 19 + step, 4, 8, '#7e22ce', '#c084fc', '#ffffff');
          spike(6, 18 + step, 3, 5, '#059669', '#34d399', '#ffffff');
          px(0, 20 + step, '#34d399', 2, 3);
        }
      }

      // === 3. SHARP ANGLED DORSAL CRYSTALS ===
      if (tier === 0) {
        // Tiny low stone ridges (dormant!)
        for (const [cx, cy] of [[11, 16], [15, 15], [19, 15]]) {
          poly([[cx, cy], [cx + 1, cy - 2], [cx + 3, cy]], '#070a12');
          px(cx + 1, cy - 1, '#94a3b8', 2, 1);
        }
      } else if (tier === 1) {
        // 3 Sharp Sapphire Spikes
        spike(10, 16, 4, 6, '#0369a1', '#38bdf8', '#e0f2fe');
        spike(14, 15, 5, 9, '#0284c7', '#38bdf8', '#ffffff');
        spike(19, 15, 4, 6, '#0369a1', '#7dd3fc', '#ffffff');
      } else if (tier === 2) {
        // 4 Tall Swept Cyan Crystal Spires!
        spike(9, 16, 4, 8, '#0369a1', '#22d3ee', '#ffffff');
        spike(13, 15, 5, 12, '#0284c7', '#22d3ee', '#ffffff');
        spike(18, 14, 5, 11, '#0284c7', '#67e8f9', '#ffffff');
        spike(22, 14, 4, 7, '#0ea5e9', '#a5f3fc', '#ffffff');
      } else {
        // Lv10★ MAJESTIC PRISMATIC AURORA DRAGON CREST!
        spike(8, 16, 4, 9, '#6d28d9', '#c084fc', '#fbcfe8');
        spike(12, 15, 5, 14, '#0284c7', '#38bdf8', '#ffffff');
        spike(17, 14, 6, 13, '#059669', '#34d399', '#ffffff');
        spike(22, 14, 5, 10, '#7e22ce', '#e879f9', '#ffffff');
      }

      // === 4. SCULPTED QUADRUPED DRAGON BODY & ARCHED NECK ===
      poly([[9, 17], [15, 14], [24, 13], [27, 11], [27, 17], [24, 22], [18, 24], [10, 22]], '#070a12');
      poly([[10, 18], [15, 15], [24, 14], [26, 12], [26, 17], [23, 21], [18, 23], [11, 21]], skinDark);
      poly([[11, 18], [16, 15], [24, 14], [25, 13], [25, 17], [22, 20], [12, 20]], skinMid);
      px(13, 16, skinHi, 9, 2);

      if (tier === 2) {
        // Faceted cyan armor plates & glowing crystal ribs
        px(12, 19, '#06b6d4', 10, 3);
        px(13, 19, '#ffffff', 2, 1); px(17, 19, '#ffffff', 2, 1); px(21, 19, '#ffffff', 2, 1);
        poly([[21, 14], [24, 12], [26, 16], [22, 18]], '#22d3ee');
        px(23, 14, '#ffffff', 2, 2);
      } else if (tier === 3) {
        // Lv10★ Glowing Emerald-Violet Aurora Rib Core + Armored Crystal Collar!
        px(12, 18, '#a855f7', 11, 4);
        px(13, 19, '#34d399', 9, 2);
        px(15, 19, (walk || atk) ? '#ffffff' : '#a5f3fc', 5, 1);
        spike(23, 15, 3, 6, '#059669', '#34d399', '#ffffff');
      }

      // === 5. SCULPTED DRAGON HEAD, SNOUT & JAW ===
      const hx = atk ? 26 : 25;
      // Upper skull + tapered snout
      poly([[hx - 1, 10], [hx + 6, 9], [hx + 11, 11], [hx + 11, 15], [hx + 5, 16], [hx - 1, 15]], '#070a12');
      poly([[hx, 11], [hx + 6, 10], [hx + 10, 12], [hx + 10, 14], [hx + 5, 15], [hx, 14]], skinMid);
      px(hx + 1, 11, skinHi, 6, 2);
      if (tier >= 1) px(hx + 2, 11, '#ffffff', 4, 1);
      // Lower Jaw (opens wide when breathing frost on atk frame!)
      if (atk) {
        poly([[hx + 4, 15], [hx + 10, 16], [hx + 9, 18], [hx + 3, 17]], '#070a12');
        px(hx + 5, 16, skinDark, 4, 1);
        const bCol = tier === 3 ? '#34d399' : '#38bdf8';
        px(hx + 8, 14, bCol, 5, 3); px(hx + 9, 15, '#ffffff', 3, 1);
      } else {
        px(hx + 5, 14, skinDark, 5, 1);
      }

      // Swept Horns Progression (Lv1: NONE | Lv3: Blue Horn | Lv6: Swept Crystal Crest | Lv10★: Royal Double Aurora Horns!)
      if (tier === 1) {
        spike(hx + 1, 11, 3, 5, '#0284c7', '#38bdf8', '#ffffff');
      } else if (tier === 2) {
        spike(hx, 11, 4, 7, '#0284c7', '#22d3ee', '#ffffff');
      } else if (tier === 3) {
        spike(hx - 1, 11, 4, 8, '#7e22ce', '#e879f9', '#ffffff');
        spike(hx + 3, 10, 3, 6, '#059669', '#34d399', '#ffffff');
      }

      // Fierce Dragon Eye
      const eyeCol = tier === 0 ? '#cbd5e1' : (tier === 1 ? '#0ea5e9' : (tier === 2 ? '#ffffff' : '#fde047'));
      px(hx + 5, 12, '#070a12', 3, 2);
      px(hx + 6, 12, eyeCol, 2, 1);

      // === 6. FOREGROUND ARTICULATED CLAWED LEGS ===
      px(10 + s2, 21, '#070a12', 5, 10); px(11 + s2, 22, skinMid, 3, 8); px(11 + s2, 22, skinHi, 1, 5);
      px(12 + s2, 29, '#ffffff', 3, 1); // claws
      px(20 + s1, 21, '#070a12', 5, 10); px(21 + s1, 22, skinMid, 3, 8); px(22 + s1, 22, skinHi, 1, 5);
      px(22 + s1, 29, '#ffffff', 3, 1); // claws

      if (tier === 2) {
        px(10 + s2, 26, '#06b6d4', 4, 3); px(11 + s2, 26, '#a5f3fc', 2, 1);
        px(20 + s1, 26, '#06b6d4', 4, 3); px(21 + s1, 26, '#a5f3fc', 2, 1);
      } else if (tier === 3) {
        px(10 + s2, 25, '#a855f7', 4, 4); px(11 + s2, 26, '#34d399', 2, 2);
        px(20 + s1, 25, '#a855f7', 4, 4); px(21 + s1, 26, '#34d399', 2, 2);
      }

      // === 7. FLOATING AURORA SPARKLES (Lv6 / Lv10★) ===
      if (tier === 2 && (walk || atk)) {
        px(4, 7, '#a5f3fc', 2, 2); px(33, 6, '#38bdf8', 2, 2);
      } else if (tier === 3) {
        const sy = walk ? 1 : 0;
        px(3, 5 + sy, '#34d399', 2, 2); px(4, 5 + sy, '#ffffff', 1, 1);
        px(33, 3 - sy, '#e879f9', 2, 2); px(34, 3 - sy, '#ffffff', 1, 1);
        px(35, 20 + sy, '#38bdf8', 2, 2);
      }
    });
  }

  // HERO 4: MOTHRA (38x32 — DRAMATIC 4-STAGE EVOLUTION!)
  // Tier 0 (Lv1): Newly Emerged (compact earthy-amber rounded wings, no eye-spots, no hind-wings)
  // Tier 1 (Lv3): Solar Monarch (wide fiery orange/gold wings, bold cyan eye-spots, golden hind-wings)
  // Tier 2 (Lv6): Bioluminescent Queen (DRAMATIC electric turquoise/sapphire wings, fiery gold eye-spots, long tail ribbons!)
  // Tier 3 (Lv10★): CELESTIAL SERAPH ULTIMATE (6 radiant golden/white/rose wings, grand solar halo + rays, jewel eyes, stardust!)
  function buildHeroMothra(tier, frame) {
    return makeCanvasSprite(38, 32, (px, poly) => {
      const walk = frame === 1;
      const atk = frame === 2;
      const wy = atk ? -3 : (walk ? 3 : -1);
      const cx = 19;

      if (tier === 0) {
        // === TIER 0 (Lv1): COMPACT JUVENILE WARM AMBER/BROWN WINGS ===
        const sp = 9;
        poly([[cx - 2, 14], [cx - sp, 10 + wy], [cx - sp - 1, 17 + wy], [cx - 5, 21 + wy], [cx - 2, 19]], '#070a12');
        poly([[cx - 2, 15], [cx - sp + 1, 11 + wy], [cx - sp, 17 + wy], [cx - 5, 20 + wy], [cx - 2, 18]], '#92400e');
        poly([[cx - 3, 15], [cx - sp + 3, 13 + wy], [cx - sp + 2, 17 + wy], [cx - 3, 17]], '#d97706');

        poly([[cx + 2, 14], [cx + sp, 10 + wy], [cx + sp + 1, 17 + wy], [cx + 5, 21 + wy], [cx + 2, 19]], '#070a12');
        poly([[cx + 2, 15], [cx + sp - 1, 11 + wy], [cx + sp, 17 + wy], [cx + 5, 20 + wy], [cx + 2, 18]], '#92400e');
        poly([[cx + 3, 15], [cx + sp - 3, 13 + wy], [cx + sp - 2, 17 + wy], [cx + 3, 17]], '#d97706');

        // Simple dark juvenile body
        px(cx - 2, 11, '#070a12', 5, 13);
        px(cx - 1, 12, '#78350f', 3, 11);
        px(cx, 13, '#fbbf24', 1, 8);
        px(cx - 2, 9, '#d97706', 1, 2); px(cx + 2, 9, '#d97706', 1, 2);
        return;
      }

      if (tier === 1) {
        // === TIER 1 (Lv3): CLASSIC SOLAR MONARCH (ORANGE/GOLD + CYAN EYE-SPOTS + HIND-WINGS) ===
        const sp = 14;
        // Hind-wings
        poly([[cx - 2, 19], [cx - 10, 21 + Math.round(wy * 0.5)], [cx - 8, 27 + Math.round(wy * 0.5)], [cx - 2, 24]], '#070a12');
        poly([[cx - 2, 20], [cx - 9, 22 + Math.round(wy * 0.5)], [cx - 7, 26 + Math.round(wy * 0.5)], [cx - 2, 23]], '#f59e0b');
        poly([[cx + 2, 19], [cx + 10, 21 + Math.round(wy * 0.5)], [cx + 8, 27 + Math.round(wy * 0.5)], [cx + 2, 24]], '#070a12');
        poly([[cx + 2, 20], [cx + 9, 22 + Math.round(wy * 0.5)], [cx + 7, 26 + Math.round(wy * 0.5)], [cx + 2, 23]], '#f59e0b');

        // Upper Monarch wings
        poly([[cx - 2, 14], [cx - sp, 5 + wy], [cx - sp - 1, 16 + wy], [cx - 9, 21 + wy], [cx - 2, 19]], '#070a12');
        poly([[cx - 2, 14], [cx - sp + 1, 7 + wy], [cx - sp + 1, 15 + wy], [cx - 9, 20 + wy], [cx - 2, 18]], '#ea580c');
        poly([[cx - 3, 14], [cx - sp + 4, 9 + wy], [cx - sp + 4, 15 + wy], [cx - 8, 18 + wy], [cx - 3, 17]], '#fde047');

        poly([[cx + 2, 14], [cx + sp, 5 + wy], [cx + sp + 1, 16 + wy], [cx + 9, 21 + wy], [cx + 2, 19]], '#070a12');
        poly([[cx + 2, 14], [cx + sp - 1, 7 + wy], [cx + sp - 1, 15 + wy], [cx + 9, 20 + wy], [cx + 2, 18]], '#ea580c');
        poly([[cx + 3, 14], [cx + sp - 4, 9 + wy], [cx + sp - 4, 15 + wy], [cx + 8, 18 + wy], [cx + 3, 17]], '#fde047');

        // Cyan Eye-Spots
        px(cx - 12, 11 + wy, '#070a12', 4, 4); px(cx - 11, 12 + wy, '#38bdf8', 2, 2); px(cx - 11, 12 + wy, '#ffffff', 1, 1);
        px(cx + 8, 11 + wy, '#070a12', 4, 4); px(cx + 9, 12 + wy, '#38bdf8', 2, 2); px(cx + 9, 12 + wy, '#ffffff', 1, 1);

        // Glowing blue thorax & feathered golden antennae
        px(cx - 3, 9, '#070a12', 6, 16);
        px(cx - 2, 10, '#0ea5e9', 4, 14);
        px(cx - 1, 11, atk ? '#ffffff' : '#bae6fd', 2, 11);
        px(cx - 4, 6, '#fde047', 2, 4); px(cx + 2, 6, '#fde047', 2, 4);
        return;
      }

      if (tier === 2) {
        // === TIER 2 (Lv6): BIOLUMINESCENT QUEEN (ELECTRIC TURQUOISE/SAPPHIRE + FIERY GOLD EYES + LONG STREAMERS!) ===
        const sp = 17;
        // Flowing turquoise hind-wing tail ribbons!
        const sw = Math.round(wy * 0.5);
        poly([[cx - 2, 18], [cx - 13, 21 + sw], [cx - 11, 30 + sw], [cx - 6, 28 + sw], [cx - 2, 23]], '#070a12');
        poly([[cx - 2, 19], [cx - 12, 22 + sw], [cx - 10, 29 + sw], [cx - 7, 27 + sw], [cx - 2, 22]], '#0284c7');
        px(cx - 10, 26 + sw, '#67e8f9', 2, 3);
        poly([[cx + 2, 18], [cx + 13, 21 + sw], [cx + 11, 30 + sw], [cx + 6, 28 + sw], [cx + 2, 23]], '#070a12');
        poly([[cx + 2, 19], [cx + 12, 22 + sw], [cx + 10, 29 + sw], [cx + 7, 27 + sw], [cx + 2, 22]], '#0284c7');
        px(cx + 8, 26 + sw, '#67e8f9', 2, 3);

        // Swept Bioluminescent Cyan-Sapphire Wings!
        poly([[cx - 2, 13], [cx - sp, 3 + wy], [cx - sp - 1, 15 + wy], [cx - 11, 21 + wy], [cx - 2, 19]], '#070a12');
        poly([[cx - 2, 13], [cx - sp + 1, 5 + wy], [cx - sp + 1, 14 + wy], [cx - 11, 20 + wy], [cx - 2, 18]], '#0369a1');
        poly([[cx - 3, 13], [cx - sp + 3, 7 + wy], [cx - sp + 3, 14 + wy], [cx - 10, 18 + wy], [cx - 3, 17]], '#06b6d4');
        poly([[cx - 3, 14], [cx - sp + 6, 10 + wy], [cx - sp + 6, 14 + wy], [cx - 3, 16]], '#a5f3fc');

        poly([[cx + 2, 13], [cx + sp, 3 + wy], [cx + sp + 1, 15 + wy], [cx + 11, 21 + wy], [cx + 2, 19]], '#070a12');
        poly([[cx + 2, 13], [cx + sp - 1, 5 + wy], [cx + sp - 1, 14 + wy], [cx + 11, 20 + wy], [cx + 2, 18]], '#0369a1');
        poly([[cx + 3, 13], [cx + sp - 3, 7 + wy], [cx + sp - 3, 14 + wy], [cx + 10, 18 + wy], [cx + 3, 17]], '#06b6d4');
        poly([[cx + 3, 14], [cx + sp - 6, 10 + wy], [cx + sp - 6, 14 + wy], [cx + 3, 16]], '#a5f3fc');

        // Fiery Golden-Orange Eye-Spots (high contrast on turquoise wings!)
        px(cx - 14, 9 + wy, '#070a12', 5, 5); px(cx - 13, 10 + wy, '#f97316', 3, 3); px(cx - 12, 11 + wy, '#fde047', 2, 2);
        px(cx + 9, 9 + wy, '#070a12', 5, 5); px(cx + 10, 10 + wy, '#f97316', 3, 3); px(cx + 10, 11 + wy, '#fde047', 2, 2);

        // Luminous White-Cyan Queen Body + Wingtip Sparkles
        px(cx - 3, 8, '#070a12', 6, 17);
        px(cx - 2, 9, '#22d3ee', 4, 15);
        px(cx - 1, 10, '#ffffff', 2, 12);
        px(cx - 4, 4, '#67e8f9', 2, 5); px(cx + 2, 4, '#67e8f9', 2, 5);
        if (walk || atk) { px(1, 7 + wy, '#a5f3fc', 2, 2); px(35, 7 + wy, '#a5f3fc', 2, 2); }
        return;
      }

      // === TIER 3 (Lv10★): CELESTIAL SERAPH ULTIMATE (6 RADIANT GOLD/WHITE/ROSE WINGS + GRAND SOLAR HALO!) ===
      const sp = 18;
      const sw = Math.round(wy * 0.5);

      // Grand Double Solar Halo + Light Rays above head!
      px(cx - 7, 1, '#f59e0b', 14, 1); px(cx - 6, 2, '#fde047', 12, 2); px(cx - 4, 2, '#ffffff', 8, 1);
      px(cx - 9, 3, '#fde047', 2, 2); px(cx + 7, 3, '#fde047', 2, 2);
      if (walk || atk) { px(cx - 1, 0, '#ffffff', 2, 2); px(cx - 11, 1, '#fef08a', 2, 1); px(cx + 9, 1, '#fef08a', 2, 1); }

      // Wing Pair 3 (Majestic Lower Seraph Fan Wings!)
      poly([[cx - 2, 19], [cx - 14, 23 + sw], [cx - 12, 31 + sw], [cx - 5, 29 + sw], [cx - 2, 25]], '#070a12');
      poly([[cx - 2, 20], [cx - 13, 24 + sw], [cx - 11, 30 + sw], [cx - 6, 28 + sw], [cx - 2, 24]], '#f472b6');
      poly([[cx - 3, 20], [cx - 10, 24 + sw], [cx - 9, 28 + sw], [cx - 3, 23]], '#fde047');

      poly([[cx + 2, 19], [cx + 14, 23 + sw], [cx + 12, 31 + sw], [cx + 5, 29 + sw], [cx + 2, 25]], '#070a12');
      poly([[cx + 2, 20], [cx + 13, 24 + sw], [cx + 11, 30 + sw], [cx + 6, 28 + sw], [cx + 2, 24]], '#f472b6');
      poly([[cx + 3, 20], [cx + 10, 24 + sw], [cx + 9, 28 + sw], [cx + 3, 23]], '#fde047');

      // Wing Pair 1 & 2 (Massive Golden-White-Rose Seraph Upper & Mid Wings!)
      poly([[cx - 2, 12], [cx - sp, 2 + wy], [cx - sp, 12 + wy], [cx - 15, 19 + wy], [cx - 10, 22 + wy], [cx - 2, 19]], '#070a12');
      poly([[cx - 2, 12], [cx - sp + 1, 4 + wy], [cx - sp + 1, 12 + wy], [cx - 14, 18 + wy], [cx - 10, 21 + wy], [cx - 2, 18]], '#f59e0b');
      poly([[cx - 3, 13], [cx - sp + 3, 6 + wy], [cx - sp + 3, 13 + wy], [cx - 12, 18 + wy], [cx - 3, 17]], '#fde047');
      poly([[cx - 3, 13], [cx - sp + 6, 9 + wy], [cx - sp + 6, 14 + wy], [cx - 3, 16]], '#ffffff');
      // Rose-celestial accent band along wing edge!
      px(cx - 15, 15 + wy, '#f472b6', 5, 2);

      poly([[cx + 2, 12], [cx + sp, 2 + wy], [cx + sp, 12 + wy], [cx + 15, 19 + wy], [cx + 10, 22 + wy], [cx + 2, 19]], '#070a12');
      poly([[cx + 2, 12], [cx + sp - 1, 4 + wy], [cx + sp - 1, 12 + wy], [cx + 14, 18 + wy], [cx + 10, 21 + wy], [cx + 2, 18]], '#f59e0b');
      poly([[cx + 3, 13], [cx + sp - 3, 6 + wy], [cx + sp - 3, 13 + wy], [cx + 12, 18 + wy], [cx + 3, 17]], '#fde047');
      poly([[cx + 3, 13], [cx + sp - 6, 9 + wy], [cx + sp - 6, 14 + wy], [cx + 3, 16]], '#ffffff');
      px(cx + 10, 15 + wy, '#f472b6', 5, 2);

      // Prismatic Cyan-Diamond Jewel Eye-Spots!
      px(cx - 15, 8 + wy, '#070a12', 5, 5); px(cx - 14, 9 + wy, '#06b6d4', 3, 3); px(cx - 13, 10 + wy, '#ffffff', 2, 1);
      px(cx + 10, 8 + wy, '#070a12', 5, 5); px(cx + 11, 9 + wy, '#06b6d4', 3, 3); px(cx + 11, 10 + wy, '#ffffff', 2, 1);

      // Incandescent Divine Star-Core Thorax & Radiant Crown Antennae!
      px(cx - 3, 7, '#070a12', 6, 18);
      px(cx - 2, 8, '#fde047', 4, 16);
      px(cx - 1, 9, '#ffffff', 2, 14);
      px(cx - 1, 12, '#38bdf8', 2, 4);
      px(cx - 4, 4, '#ffffff', 2, 4); px(cx + 2, 4, '#ffffff', 2, 4);

      // Orbiting Golden Stardust Particles!
      px(0, 14 + wy, '#fde047', 2, 2); px(36, 14 + wy, '#fde047', 2, 2);
      if (walk || atk) {
        px(2, 22, '#ffffff', 2, 2); px(34, 22, '#ffffff', 2, 2);
        px(cx - 16, 2, '#fbcfe8', 2, 2); px(cx + 14, 2, '#fbcfe8', 2, 2);
      }
    });
  }

  // ==================== RIM-LIT REGULAR ENEMIES & COLOSSAL BOSSES ====================
  // Enhanced top rim-light ('S'/'s'/'R') so dark enemies stay crisp even on dark Nightmare roads!
  const SKULL_F1 = ['................','................','................','.........KKKK...','........KHHHHK..','.......KHKKHHHK.','..KKK..KHHHHHHK.','.KsSdKKKhhKKhK..','KsSddgddKKK.....','.KKddggdddKK....','...KKddKddKdK...','....KddK..KdK...','...KddK...KK....','...KKK..........','................','................'];
  const SKULL_F2 = ['................','................','................','..........KKKK..','.........KHHHHK.','........KHKKHHHK','.KKK....KHHHHHHK','KsSdKKKKhhKKhK..','.KKddggdKKK.....','...KddggddKK....','....KddKKddK....','.....KddK.KdK...','......KK..KK....','................','................','................'];
  const WARBAT_F1 = ['................','..KK........KK..','.KORK......KORK.','KOORK..KK..KROOK','KOORRKkRRkKRROOK','.KORKkdYYdkKROK.','..KKKdgRRgdKKK..','....KddggddK....','...KddKKKKddK...','..KddK....KddK..','.KddK......KK...','.KKK............','................','................','................','................'];
  const WARBAT_F2 = ['................','................','................','......KKKK......','....KKkRRkKK....','..KKOdkYYdkOKK..','.KOORdgRRgdROOK.','KOORRKdggdKRROOK','.KORK.KddK.KROK.','..KK..KddK..KK..','.....KddK.......','....KddK........','....KKK.........','................','................','................'];
  const MUTO_M_F1 = ['................','.KK..........KK.','KsSK........KSsK','KdssK..KK..KssdK','.KdkkKkRRkKkkdK.','..KdkkRRYRkkdK..','...KkkKKKKkkK...','....KdkRRkdK....','....KdsggsdK....','...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..','................','................','................','................'];
  const MUTO_M_F2 = ['................','................','................','......KKKK......','....KKkRRkKK....','..KKskRRYRksKK..','.KdkksKKKKskkdK.','KdssK.kRRk.KssdK','.KKK..kggk..KKK.','.....KdkkdK.....','....Kdk..kdK....','....KK....KK....','................','................','................','................'];
  const MUTO_F_F1 = ['................','.....KKKKKK.....','....KssSSssK....','...KkkRRRRkkK...','..KkkkKKKKkkkK..','.KdskkkkkkkksdK.','.KdkkRRYRRRkkdK.','KdkkRRkggkRRkkdK','KdkkkkkggkkkkkdK','KdkKkkkkkkkkKkdK','KdkKkkKKKKkkKkdK','.KKKdkK..KkdKKK.','..KdkK....KkdK..','..KdkK....KkdK..','..KKK......KKK..','................'];
  const MUTO_F_F2 = ['................','.....KKKKKK.....','....KssSSssK....','...KkkRRYRkkK...','..KkkkKKKKkkkK..','.KdskkkkkkkksdK.','.KdkkRROORRkkdK.','KdkkRRkggkRRkkdK','KdkkkkkggkkkkkdK','KdkKkkkkkkkkKkdK','.KKKkkKKKKkkKKK.','..KdkK....KkdK..','...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..','................'];
  const RODAN_F1 = ['................','KK............KK','KrKK........KKrK','KrrOK..KK..KOrrK','.KrOOKrYYrKOOrK.','..KrOOrRRrOOrK..','...KrOrrrrOrK...','....KrrOOrrK....','...KrOKrrKOrK...','..KOYK.KrK.KYOK.','..KKK..KrK..KKK.','.......KKK......','................','................','................','................'];
  const RODAN_F2 = ['................','................','......KKKK......','.....KrYYrK.....','...KKrrRRrrKK...','.KKrrOrrrrOrrKK.','KrrOOrOOOOrrOOrK','KOYOKKrrrrKKOYOK','.KKK..KrrK..KKK.','.....KrKKrK.....','....KOYK.KYOK...','....KKK...KKK...','................','................','................','................'];
  const SKAR_F1 = ['...........KhK..','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK.KhK.','..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...','KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','..KrrK..KrrK....','.KrrK....KrrK...','.KKK......KKK...','................','................'];
  const SKAR_F2 = ['..........KhK...','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK..KhK','..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...','KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','...KrrKKrrK.....','..KrrK..KrrK....','..KKK....KKK....','................','................'];
  const AGGREGATE_F1 = ['................','................','....KK....KK....','...KqqK..KqqK...','..KqrrKKKKrrqK..','.KqrRYqppqYRrqK.','.KqrrqPppPqrrqK.','KKqrrqqPPqqrrqKK','KqqKqqrrrrqqKqqK','KqK.KqqqqqqK.KqK','.K..KqK..KqK..K.','...KqK....KqK...','...KK......KK...','................','................','................'];
  const AGGREGATE_F2 = ['................','................','...KK......KK...','..KqqK....KqqK..','..KqrrKKKKrrqK..','.KqrRYqPPqYRrqK.','KKqrrqPMMPqrrqKK','KqqrrqqPPqqrrqqK','.KKKqqrrrrqqKKK.','...KqqqqqqqqK...','..KqK.KqK..KqK..','..KK..KK....KK..','................','................','................','................'];

  function buildGigan(frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1, step = f ? 1 : 0;
      for (const [fx, fy, fw, fh] of [[7,4,5,5],[4,9,6,5],[3,15,6,4]]) { px(fx-1, fy-1, '#070a12', fw+2, fh+2); px(fx, fy, '#b45309', fw, fh); px(fx+1, fy, '#f59e0b', fw-2, fh-1); px(fx+1, fy, '#fde047', fw-3, 2); }
      px(1, 20+step, '#070a12', 10, 5); px(2, 21+step, '#115e59', 8, 3); px(3, 21+step, '#14b8a6', 5, 1); px(0, 19+step, '#cbd5e1', 3, 2);
      px(17, 7-step, '#070a12', 6, 5); px(18, 8-step, '#0f766e', 4, 3);
      px(22, 4-step, '#070a12', 8, 6); px(23, 5-step, '#64748b', 6, 4); px(24, 5-step, '#cbd5e1', 5, 2); px(27, 4-step, '#ffffff', 3, 2);
      px(9, 8, '#070a12', 12, 16); px(10, 9, '#115e59', 10, 14); px(11, 10, '#0f766e', 8, 12); px(12, 10, '#14b8a6', 5, 10); px(13, 11, '#5eead4', 2, 4);
      px(11, 8, '#b45309', 8, 2); px(12, 8, '#fde047', 6, 1);
      px(15, 13, '#070a12', 5, 9); px(16, 14, '#78350f', 3, 7); px(16, 14, '#f59e0b', 2, 7);
      for (let sy = 13; sy <= 21; sy += 2) { const off = (sy/2 + frame) % 2 === 0 ? 1 : 0; px(18+off, sy, '#fde047', 2, 1); px(19+off, sy, '#ffffff', 1, 1); }
      px(13, 2, '#070a12', 11, 7); px(14, 3, '#0f766e', 9, 5); px(15, 3, '#14b8a6', 7, 3);
      px(21, 6, '#94a3b8', 4, 2); px(22, 6, '#ffffff', 2, 1);
      px(15, 0, '#070a12', 4, 3); px(16, 1, '#f59e0b', 2, 2); px(16, 0, '#fde047', 1, 1);
      px(17, 4, '#991b1b', 7, 2); px(18, 4, '#ef4444', 6, 2); px(19+frame, 4, f ? '#ffffff' : '#fde047', 3, 1);
      px(14, 15+step, '#070a12', 7, 4); px(15, 16+step, '#14b8a6', 5, 2);
      px(20, 12+step, '#070a12', 11, 6); px(21, 13+step, '#64748b', 9, 4); px(22, 13+step, '#e2e8f0', 8, 2); px(26, 12+step, '#ffffff', 4, 2); px(29, 15+step, '#cbd5e1', 2, 3);
      const l1 = f ? 2 : 0, l2 = f ? 0 : 2;
      px(9+l2, 23, '#070a12', 5, 7); px(10+l2, 24, '#115e59', 3, 5); px(9+l2, 28, '#f59e0b', 5, 2); px(10+l2, 29, '#fde047', 3, 1);
      px(15+l1, 23, '#070a12', 5, 7); px(16+l1, 24, '#0f766e', 3, 5); px(16+l1, 24, '#14b8a6', 2, 3); px(15+l1, 28, '#f59e0b', 6, 2); px(17+l1, 29, '#fde047', 3, 1);
    });
  }
  function buildMechagodzilla(frame) {
    return makeCanvasSprite(36, 36, (px) => {
      const f = frame === 1, bob = f ? 1 : 0;
      px(1, 23+bob, '#070a12', 11, 6); px(2, 24+bob, '#374151', 9, 4); px(3, 24+bob, '#94a3b8', 7, 2); px(5, 24+bob, '#070a12', 1, 4); px(8, 24+bob, '#070a12', 1, 4); px(0, 22+bob, '#ef4444', 3, 2);
      for (const [sx, sy, sw, sh] of [[10,4,4,4],[8,9,5,4],[6,14,5,4],[5,19,5,4]]) { px(sx-1, sy-1+bob, '#070a12', sw+2, sh+2); px(sx, sy+bob, '#475569', sw, sh); px(sx, sy+1+bob, f ? '#fde047' : '#ef4444', sw-1, sh-2); if (f) px(sx+1, sy+1+bob, '#ffffff', 1, 1); }
      px(11, 8+bob, '#070a12', 14, 18); px(12, 9+bob, '#374151', 12, 16); px(13, 10+bob, '#64748b', 10, 14); px(14, 10+bob, '#94a3b8', 8, 11); px(15, 11+bob, '#cbd5e1', 5, 4);
      px(18, 13+bob, '#070a12', 6, 6); px(19, 14+bob, '#991b1b', 4, 4); px(19, 14+bob, '#ef4444', 4, 3); px(20, 15+bob, f ? '#ffffff' : '#fde047', 2, 2);
      px(13, 17+bob, '#070a12', 4, 1); px(13, 19+bob, '#070a12', 4, 1); px(13, 21+bob, '#070a12', 4, 1);
      px(15, 2+bob, '#070a12', 15, 8); px(16, 3+bob, '#475569', 13, 6); px(17, 3+bob, '#94a3b8', 11, 4); px(18, 3+bob, '#e2e8f0', 8, 2);
      px(22, 4+bob, '#070a12', 5, 3); px(23, 5+bob, '#ef4444', 4, 1); px(24, 5+bob, f ? '#ffffff' : '#fde047', 2, 1);
      px(23, 8+bob, '#070a12', 7, 3); px(24, 8+bob, f ? '#ef4444' : '#374151', 5, 2); px(25, 9+bob, '#cbd5e1', 4, 1);
      px(21, 13+bob, '#070a12', 9, 5); px(22, 14+bob, '#64748b', 7, 3); px(23, 14+bob, '#cbd5e1', 5, 1);
      px(28, 12+bob, '#070a12', 6, 7); px(29, 13+bob, '#94a3b8', 4, 5); px(31, 13+bob, '#ef4444', 3, 2); px(31, 16+bob, '#ef4444', 3, 2); if (f) px(32, 14+bob, '#fde047', 2, 2);
      const s1 = f ? 2 : 0, s2 = f ? 0 : 2;
      px(11+s2, 25, '#070a12', 6, 9); px(12+s2, 26, '#374151', 4, 7); px(13+s2, 27, '#64748b', 2, 5); px(11+s2, 32, '#94a3b8', 7, 2);
      px(18+s1, 25, '#070a12', 7, 9); px(19+s1, 26, '#475569', 5, 7); px(20+s1, 26, '#94a3b8', 3, 5); px(21+s1, 28, '#ef4444', 1, 2); px(18+s1, 32, '#cbd5e1', 8, 2); px(24+s1, 33, '#ffffff', 2, 1);
    });
  }
  function buildGhidorah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1, wingY = f ? 5 : -3;
      poly([[20,18],[2,5+wingY],[0,16+wingY],[5,25+wingY],[18,24]], '#070a12'); poly([[19,19],[4,7+wingY],[2,16+wingY],[7,23+wingY],[18,23]], '#b45309'); poly([[18,19],[6,9+wingY],[5,16+wingY],[10,21+wingY],[17,22]], '#f59e0b'); poly([[19,18],[3,6+wingY],[5,8+wingY],[19,20]], '#fde047'); px(8,14+wingY,'#78350f',9,1); px(6,18+wingY,'#78350f',11,1);
      poly([[28,18],[45,5+wingY],[47,16+wingY],[42,25+wingY],[29,24]], '#070a12'); poly([[29,19],[43,7+wingY],[45,16+wingY],[40,23+wingY],[29,23]], '#b45309'); poly([[29,19],[41,9+wingY],[42,16+wingY],[37,21+wingY],[30,22]], '#f59e0b'); poly([[29,18],[44,6+wingY],[42,8+wingY],[29,20]], '#fde047'); px(30,14+wingY,'#78350f',9,1); px(30,18+wingY,'#78350f',11,1);
      const tw = f ? 2 : -1;
      px(14+tw,31,'#070a12',4,11); px(15+tw,32,'#b45309',2,9); px(13+tw,39,'#fde047',4,3); px(30-tw,31,'#070a12',4,11); px(31-tw,32,'#b45309',2,9); px(31-tw,39,'#fde047',4,3);
      px(17,16,'#070a12',14,18); px(18,17,'#78350f',12,16); px(19,17,'#b45309',10,15); px(20,18,'#f59e0b',8,13);
      for (let cy = 19; cy <= 29; cy += 3) { px(21,cy,'#fde047',6,2); px(22,cy,'#ffffff',4,1); }
      px(17,32,'#070a12',5,8); px(18,33,'#b45309',3,6); px(17,38,'#fde047',5,2); px(26,32,'#070a12',5,8); px(27,33,'#b45309',3,6); px(26,38,'#fde047',5,2);
      function drawHead(hx, hy, nx, ny, crown) {
        for (let i = 0; i <= 6; i++) { const t = i/6, x = Math.round(nx+(hx-nx)*t), y = Math.round(ny+(hy-ny)*t); px(x-2,y-1,'#070a12',5,4); px(x-1,y,'#b45309',3,2); px(x,y,'#f59e0b',2,1); }
        px(hx-4,hy-3,'#070a12',9,7); px(hx-3,hy-2,'#b45309',7,5); px(hx-2,hy-2,'#f59e0b',6,3); px(hx-1,hy-2,'#fde047',4,1);
        px(hx-4,hy-5,'#070a12',3,3); px(hx-3,hy-5,'#fde047',1,2); px(hx+2,hy-5,'#070a12',3,3); px(hx+3,hy-5,'#fde047',1,2);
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
      poly([[19,16],[1,4+wingY],[0,17+wingY],[4,28+wingY],[18,25]], '#070a12'); poly([[18,17],[3,6+wingY],[2,17+wingY],[6,26+wingY],[17,24]], '#6b0f1a'); poly([[17,18],[6,10+wingY],[5,18+wingY],[9,24+wingY],[16,23]], '#991b1b'); poly([[18,16],[2,5+wingY],[4,7+wingY],[18,18]], '#ef4444'); px(6,13+wingY,'#db2777',10,1); px(5,19+wingY,f?'#f472b6':'#db2777',11,1); px(1,3+wingY,'#fde047',2,2);
      poly([[29,16],[46,4+wingY],[47,17+wingY],[43,28+wingY],[30,25]], '#070a12'); poly([[30,17],[44,6+wingY],[45,17+wingY],[41,26+wingY],[30,24]], '#6b0f1a'); poly([[30,18],[41,10+wingY],[42,18+wingY],[38,24+wingY],[31,23]], '#991b1b'); poly([[30,16],[45,5+wingY],[43,7+wingY],[30,18]], '#ef4444'); px(31,13+wingY,'#db2777',10,1); px(31,19+wingY,f?'#f472b6':'#db2777',11,1); px(44,3+wingY,'#fde047',2,2);
      px(21,32,'#070a12',6,11); px(22,33,'#6b0f1a',4,9); px(23,33,'#991b1b',2,8); px(20,40,'#db2777',8,3); px(22,41,'#fbcfe8',4,1);
      px(15,13,'#070a12',18,20); px(16,14,'#3b0712',16,18); px(17,14,'#6b0f1a',14,17); px(18,15,'#991b1b',12,14); px(19,16,'#ef4444',10,4);
      px(20,18,'#070a12',8,8); px(21,19,'#831843',6,6); px(21,19,'#db2777',6,5); px(22,20,'#f472b6',4,3); px(23,21,f?'#ffffff':'#fde047',2,2);
      px(13,11,'#070a12',5,6); px(14,12,'#ef4444',3,4); px(13,10,'#fde047',2,2); px(30,11,'#070a12',5,6); px(31,12,'#ef4444',3,4); px(33,10,'#fde047',2,2);
      px(18,5,'#070a12',12,10); px(19,6,'#6b0f1a',10,8); px(20,6,'#991b1b',8,6); px(21,7,'#ef4444',6,3);
      px(15,5,'#070a12',4,5); px(16,6,'#ef4444',2,3); px(29,5,'#070a12',4,5); px(30,6,'#ef4444',2,3);
      px(20,9,'#070a12',3,2); px(21,9,'#fde047',2,1); px(25,9,'#070a12',3,2); px(25,9,'#fde047',2,1);
      px(21,12,'#070a12',6,2); px(22,12,'#fbcfe8',1,2); px(25,12,'#fbcfe8',1,2);
      px(22,0,'#070a12',4,7); px(23,1,f?'#f472b6':'#eab308',2,6); px(23,0,f?'#ffffff':'#fde047',2,3);
      if (f) { px(21,1,'#f472b6',1,2); px(26,1,'#f472b6',1,2); }
      const ls = f ? 1 : 0;
      px(14,31+ls,'#070a12',7,9); px(15,32+ls,'#6b0f1a',5,7); px(16,32+ls,'#991b1b',3,5); px(14,38+ls,'#f472b6',6,2);
      px(27,31-ls,'#070a12',7,9); px(28,32-ls,'#6b0f1a',5,7); px(29,32-ls,'#991b1b',3,5); px(28,38-ls,'#f472b6',6,2);
    });
  }

  const ARGO_SPRITE = ['...........KKKK...........','..........KssSSK..........','.........KssBBssK.........','........KsssBBsssK........','.....KKKggggssggggKKK.....','...KKggggssSSSSssggggKK...','.KKggggssSSSSSSSSssggggKK.','KgggssSSSgKKKKKKgSSSssgggK','KggKKgggggKBBBBKgggggKKggK','.KK..KKgggKBBBBKgggKK..KK.','.......KKKggggggKKK.......','.........KOO..OOK.........','.........KYY..YYK.........','..........KK..KK..........'];
  const MONARCH_BASE = ['..............KB................','.............KBCK...............','..............KK................','..............Kg................','.............KggK...............','.........KKKKssssKKKK...........','.......KKsssSSSSSSsssKK.........','......KssSSBBBBBBBBSSssK........','.....KssSBBCCCCCCCCBBssK........','....KggSSBBBBBBBBBBBBSSggK......','....KggKKKKKKKKKKKKKKKKggK......','...KggssSSssSSssSSssSSssggK.....','...KggssBBssBBssBBssBBssggK.....','..KgggssssssssssssssssssgggK....','..KgggKKKKggBBBBBBggKKKKgggK....','..KggKggggggBBBBBBggggggKggK....','..KggKggssggKBBBBKggssggKggK....','.KgggKggssggKBBBBKggssggKgggK...','.KdddKKKKKKKKKKKKKKKddddKdddK...','.KddddddddddddddddddddddddddK...','..KKKKKKKKKKKKKKKKKKKKKKKKKK....','................................'];

  MKD.SPRITES = {};

  MKD.initSprites = function () {
    const S = MKD.SPRITES;

    S.ruin = [buildTowerRuin(0), buildTowerRuin(1)];

    function regTower(id, builder) {
      S[id] = [builder(0, false), builder(0, true)];
      S[`${id}_lv2`] = [builder(1, false), builder(1, true)];
      S[`${id}_a`] = [builder(2, false), builder(2, true)];
      S[`${id}_b`] = [builder(3, false), builder(3, true)];
      S[`${id}_flash`] = makeFlashSprite(S[id][0], '#ef4444');
    }
    regTower('maser', buildMaser);
    regTower('cryo', buildCryo);
    regTower('orca', buildOrca);
    regTower('railgun', buildRailgun);
    regTower('sam', buildSam);
    regTower('radar', buildRadar);

    function makeHeroTiers(builder) {
      const tiers = [];
      for (let t = 0; t < 4; t++) {
        const r0 = builder(t, 0), r1 = builder(t, 1), r2 = builder(t, 2);
        const l0 = flipH(r0), l1 = flipH(r1), l2 = flipH(r2);
        tiers.push({
          right: [r0, r1, r2],
          left: [l0, l1, l2],
          flashRight: [makeFlashSprite(r0, '#ef4444'), makeFlashSprite(r1, '#ef4444'), makeFlashSprite(r2, '#ef4444')],
          flashLeft: [makeFlashSprite(l0, '#ef4444'), makeFlashSprite(l1, '#ef4444'), makeFlashSprite(l2, '#ef4444')],
        });
      }
      return tiers;
    }
    function makePair(builder) {
      const r0 = builder(0), r1 = builder(1), l0 = flipH(r0), l1 = flipH(r1);
      return {
        right: [r0, r1], left: [l0, l1],
        flashRight: [makeFlashSprite(r0, '#ffffff'), makeFlashSprite(r1, '#ffffff')],
        flashLeft: [makeFlashSprite(l0, '#ffffff'), makeFlashSprite(l1, '#ffffff')],
      };
    }
    function makeEnemyPair(f1, f2, pal) {
      const r0 = makeSprite(f1, pal), r1 = makeSprite(f2, pal), l0 = flipH(r0), l1 = flipH(r1);
      return {
        right: [r0, r1], left: [l0, l1],
        flashRight: [makeFlashSprite(r0, '#ffffff'), makeFlashSprite(r1, '#ffffff')],
        flashLeft: [makeFlashSprite(l0, '#ffffff'), makeFlashSprite(l1, '#ffffff')],
      };
    }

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
