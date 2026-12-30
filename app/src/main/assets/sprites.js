/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v2.1) — Ultra-Detailed Pixel Art Sprite Engine
   Massive detailed Bosses: Gigan (32x32), Mechagodzilla (36x36),
   King Ghidorah (48x44), Destoroyah Final Form (48x44) + Rich Tile Props
   ========================================================================== */
(function (global) {
  'use strict';

  const MKD = (global.MKD = global.MKD || {});

  const PAL = {
    '.': null,
    // Neutrals & metals
    'K': '#090b12', // deep outline
    'k': '#161b29', // dark slate
    'g': '#374151', // gunmetal
    's': '#64748b', // steel
    'S': '#94a3b8', // light steel
    'L': '#cbd5e1', // bright chrome
    'w': '#e2e8f0', // off-white
    'W': '#ffffff', // pure white
    // Godzilla charcoal / dorsal / atomic
    'd': '#1e293b', // charcoal body dark
    'D': '#334155', // charcoal body mid
    'b': '#0ea5e9', // atomic cyan-blue
    'B': '#38bdf8', // bright atomic blue
    'C': '#a5f3fc', // atomic core white-cyan
    // Evolved / Hollow Earth / Micro-Oxygen pink-magenta
    'm': '#831843', // deep magenta shadow
    'p': '#db2777', // evolved pink
    'P': '#f472b6', // bright evolved pink
    'M': '#fbcfe8', // magenta core
    // Fire / Rodan / Destoroyah crimson
    'x': '#3b0712', // darkest abyssal crimson
    'q': '#6b0f1a', // dark crimson carapace
    'r': '#991b1b', // crimson mid
    'R': '#ef4444', // bright red
    'o': '#ea580c', // orange
    'O': '#f97316', // bright orange
    'y': '#eab308', // gold
    'Y': '#fde047', // bright yellow
    // Nature / Kong / Gigan teal / Shimo frost
    'n': '#3f2310', // dark fur brown
    'N': '#6b3a1e', // mid fur brown
    't': '#9a5b32', // light fur tan
    'v': '#14532d', // deep jungle
    'V': '#22c55e', // bright green
    'c': '#115e59', // Gigan deep teal shadow
    'z': '#0f766e', // Gigan cyber teal dark
    'Z': '#14b8a6', // Gigan cyber teal bright
    'T': '#5eead4', // Gigan teal highlight
    'i': '#0284c7', // cryo blue
    'I': '#7dd3fc', // cryo ice
    'f': '#cbd5e1', // Shimo frost white-blue
    'F': '#e0f2fe', // Shimo pale ice
    'u': '#6d28d9', // storm violet
    'U': '#a855f7', // bright violet
    'e': '#4c1d95', // dark purple
    'j': '#78350f', // Ghidorah deep bronze shadow
    'a': '#b45309', // amber / Ghidorah dark gold
    'A': '#f59e0b', // Ghidorah gold
    'h': '#d6d3d1', // bone / skull
    'H': '#fafaf9', // bright bone
  };

  function makeSprite(rows, paletteOverride) {
    const h = rows.length;
    const w = rows[0].length;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const pal = paletteOverride ? Object.assign({}, PAL, paletteOverride) : PAL;

    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < row.length; x++) {
        const col = pal[row[x]];
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    return canvas;
  }

  function flipH(src) {
    const c = document.createElement('canvas');
    c.width = src.width;
    c.height = src.height;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.translate(src.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(src, 0, 0);
    return c;
  }

  // Helper: Draw detailed procedural pixel art onto an offscreen canvas with crisp pixels
  function makeCanvasSprite(w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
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

  // ==================== TOWERS (16x16) ====================
  const MASER_BASE = [
    '................',
    '.....KKKKKK.....',
    '....KssSSssK....',
    '...KsKBBBBKsK...',
    '...KsKBCCBKsK...',
    '..KggKBBBBKggK..',
    '..KgSKKKKKKSgK..',
    '..KgSssSSssSgK..',
    '..KggKKKKKKggK..',
    '.KKddKggggKddKK.',
    '.KdkdKgsSgKdkdK.',
    '.KdkdKggggKdkdK.',
    '.KKddKKKKKKddKK.',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
  ];

  const CRYO_BASE = [
    '................',
    '......KCCK......',
    '.....KCICCK.....',
    '....KIiCCiIK....',
    '...KIiiCCiiIK...',
    '...KiiKKKKiiK...',
    '..KssKIiiIKssK..',
    '..KsSKIIIIKSsK..',
    '..KggKKKKKKggK..',
    '.KggdKiiIIKdggK.',
    '.KgddKiiiiKddgK.',
    '.KgggKKKKKKgggK.',
    '..KKddggggddKK..',
    '...KKKKKKKKKK...',
    '................',
    '................',
  ];

  const ORCA_BASE = [
    '................',
    '...KKK....KKK...',
    '..KRRRK..KRRRK..',
    '..KggRK..KgRRK..',
    '..KgggKKKKgggK..',
    '..KgsSKYYKSsgK..',
    '..KgssKyyKssgK..',
    '.KKgggKKKKgggKK.',
    '.KddggssssggddK.',
    '.KdkdgYKKYgdgdK.',
    '.KdkdggggggdgdK.',
    '.KddggggggggddK.',
    '.KKddddddddddKK.',
    '..KKKKKKKKKKKK..',
    '................',
    '................',
  ];

  const KONG_F1 = [
    '............KBK.',
    '...........KBCBK',
    '....KKKKK..KBbBK',
    '...KnnnnnK..KhK.',
    '..KnNKKKNnK.KhK.',
    '..KnNWNWNnK.KhK.',
    '..KnnKKKnnK.KhK.',
    '.KKnnnnnnnKKhK..',
    'KnnNNtttNNnnK...',
    'KnNNNtttNNNnnK..',
    'KnNNntttnNNnnK..',
    '.KnnnNNNnnnKK...',
    '..KnnKKKnnK.....',
    '..KnnK.KnnK.....',
    '..KKK...KKK.....',
    '................',
  ];

  const KONG_F2 = [
    '...........KCCK.',
    '..........KCBBCK',
    '....KKKKK.KBBbBK',
    '...KnnnnnK.KhK..',
    '..KnNKKKNnKKhK..',
    '..KnNWNWNnKKhK..',
    '..KnnKKKnnKKhK..',
    '.KKnnnnnnnKK....',
    'KnnNNtttNNnnK...',
    'KnNNNtttNNNnnK..',
    'KnNNntttnNNnnK..',
    '.KnnnNNNnnnK....',
    '..KnnKKKnnK.....',
    '..KnnK.KnnK.....',
    '..KKK...KKK.....',
    '................',
  ];

  const MOTHRA_F1 = [
    '................',
    '.KKK........KKK.',
    'KYYOK......KOYYK',
    'KYOOyK.KK.KyOOYK',
    'KBOyYKKBBKKYyOBK',
    '.KBOYYKCCKYYOBK.',
    '..KBBYKKKKYBBK..',
    '...KByYYYYyBK...',
    '..KyyKBBBBKyyK..',
    '.KyyKKBCCBKKyyK.',
    '..KK..KBBK..KK..',
    '......KyyK......',
    '.....KssssK.....',
    '....KssSSssK....',
    '....KKKKKKKK....',
    '................',
  ];

  const MOTHRA_F2 = [
    '................',
    '................',
    '..KKK......KKK..',
    '.KYYOK.KK.KOYYK.',
    'KBOyYKKBBKKYyOBK',
    'KBBOYYKCCKYYOBBK',
    '.KBBOYKWWKYOBBK.',
    '..KKByYYYYyBKK..',
    '....KKBBBBKK....',
    '.....KBCCBK.....',
    '......KBBK......',
    '......KyyK......',
    '.....KssssK.....',
    '....KssSSssK....',
    '....KKKKKKKK....',
    '................',
  ];

  const SHIMO_F1 = [
    '................',
    '.....KB.KB......',
    '....KCBKCBK.....',
    '...KBIiBIiKKK...',
    '..KIfFFfFFFffK..',
    '.KIfFFFFFFBffFK.',
    'KffFFFfFFFFFFKK.',
    'KffFffFffFFFfK..',
    'KfffFFffFFfffK..',
    '.KKffKKKKKffK...',
    '..KffK...KffK...',
    '..KIfK...KIfK...',
    '..KKK.....KKK...',
    '................',
    '................',
    '................',
  ];

  const SHIMO_F2 = [
    '................',
    '.....KC.KC......',
    '....KCCKCCK.....',
    '...KCCICCIKKK...',
    '..KIfFFfFFFffK..',
    '.KIfFFFFFFCffFK.',
    'KffFFFfFFFFFFCK.',
    'KffFffFffFFFfK..',
    'KfffFFffFFfffK..',
    '.KKffKKKKKffK...',
    '..KffK...KffK...',
    '..KIfK...KIfK...',
    '..KKK.....KKK...',
    '................',
    '................',
    '................',
  ];

  const GODZILLA_F1 = [
    '....KB..........',
    '...KBBKKKK......',
    '..KBKddDDdK.....',
    '..KBKddWDDdK....',
    '.KBBKddDDDDdK...',
    '..KBKdddKKKK....',
    '.KBCKdddDDK.....',
    '..KBKddddDDK....',
    '.KBBKddDdddDK...',
    '..KBKddDdddDK...',
    '.KddKdddddddK...',
    'KdddKddKKdddK...',
    'KddKKddK.KddK...',
    '.KK.KddK.KddK...',
    '....KKK...KKK...',
    '................',
  ];

  const GODZILLA_F2 = [
    '....KC..........',
    '...KCCKKKK......',
    '..KCKddDDdK.....',
    '..KCKddCDDdK....',
    '.KCCKddDDDDdK...',
    '..KCKdddKCCK....',
    '.KCCKdddDDK.....',
    '..KCKddddDDK....',
    '.KCCKddDdddDK...',
    '..KCKddDdddDK...',
    '.KddKdddddddK...',
    'KdddKddKKdddK...',
    'KddKKddK.KddK...',
    '.KK.KddK.KddK...',
    '....KKK...KKK...',
    '................',
  ];

  // ==================== REGULAR ENEMIES (16x16) ====================
  const SKULL_F1 = [
    '................','................','................','.........KKKK...',
    '........KHHHHK..','.......KHKKHHHK.','..KKK..KHHHHHHK.','.KdkdKKKhhKKhK..',
    'KdkdddddKKK.....','.KKdddddddKK....','...KKddKddKdK...','....KddK..KdK...',
    '...KddK...KK....','...KKK..........','................','................',
  ];
  const SKULL_F2 = [
    '................','................','................','..........KKKK..',
    '.........KHHHHK.','........KHKKHHHK','.KKK....KHHHHHHK','KdkdKKKKhhKKhK..',
    '.KKdddddKKK.....','...KddddddKK....','....KddKKddK....','.....KddK.KdK...',
    '......KK..KK....','................','................','................',
  ];
  const WARBAT_F1 = [
    '................','..KK........KK..','.KORK......KORK.','KOORK..KK..KROOK',
    'KOORRKkRRkKRROOK','.KORKkdYYdkKROK.','..KKKddRRddKKK..','....KddddddK....',
    '...KddKKKKddK...','..KddK....KddK..','.KddK......KK...','.KKK............',
    '................','................','................','................',
  ];
  const WARBAT_F2 = [
    '................','................','................','......KKKK......',
    '....KKkRRkKK....','..KKOdkYYdkOKK..','.KOORddRRddROOK.','KOORRKddddKRROOK',
    '.KORK.KddK.KROK.','..KK..KddK..KK..','.....KddK.......','....KddK........',
    '....KKK.........','................','................','................',
  ];
  const MUTO_M_F1 = [
    '................','.KK..........KK.','KkkK........KkkK','KdkkK..KK..KkkdK',
    '.KdkkKkRRkKkkdK.','..KdkkRRRRkkdK..','...KkkKKKKkkK...','....KdkRRkdK....',
    '....KdkkkkdK....','...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..',
    '................','................','................','................',
  ];
  const MUTO_M_F2 = [
    '................','................','................','......KKKK......',
    '....KKkRRkKK....','..KKkkRRRRkkKK..','.KdkkkKKKKkkkdK.','KdkkK.kRRk.KkkdK',
    '.KKK..kkkk..KKK.','.....KdkkdK.....','....Kdk..kdK....','....KK....KK....',
    '................','................','................','................',
  ];
  const MUTO_F_F1 = [
    '................','.....KKKKKK.....','....KkkkkkkK....','...KkkRRRRkkK...',
    '..KkkkKKKKkkkK..','.KdkkkkkkkkkkdK.','.KdkkRRRRRRkkdK.','KdkkRRkkkkRRkkdK',
    'KdkkkkkkkkkkkkdK','KdkKkkkkkkkkKkdK','KdkKkkKKKKkkKkdK','.KKKdkK..KkdKKK.',
    '..KdkK....KkdK..','..KdkK....KkdK..','..KKK......KKK..','................',
  ];
  const MUTO_F_F2 = [
    '................','.....KKKKKK.....','....KkkkkkkK....','...KkkRRYRkkK...',
    '..KkkkKKKKkkkK..','.KdkkkkkkkkkkdK.','.KdkkRROORRkkdK.','KdkkRRkkkkRRkkdK',
    'KdkkkkkkkkkkkkdK','KdkKkkkkkkkkKkdK','.KKKkkKKKKkkKKK.','..KdkK....KkdK..',
    '...KdkK..KkdK...','..KdkK....KkdK..','..KKK......KKK..','................',
  ];
  const RODAN_F1 = [
    '................','KK............KK','KrKK........KKrK','KrrOK..KK..KOrrK',
    '.KrOOKrYYrKOOrK.','..KrOOrRRrOOrK..','...KrOrrrrOrK...','....KrrOOrrK....',
    '...KrOKrrKOrK...','..KOYK.KrK.KYOK.','..KKK..KrK..KKK.','.......KKK......',
    '................','................','................','................',
  ];
  const RODAN_F2 = [
    '................','................','......KKKK......','.....KrYYrK.....',
    '...KKrrRRrrKK...','.KKrrOrrrrOrrKK.','KrrOOrOOOOrrOOrK','KOYOKKrrrrKKOYOK',
    '.KKK..KrrK..KKK.','.....KrKKrK.....','....KOYK.KYOK...','....KKK...KKK...',
    '................','................','................','................',
  ];
  const SKAR_F1 = [
    '...........KhK..','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK.KhK.',
    '..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...',
    'KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','..KrrK..KrrK....',
    '.KrrK....KrrK...','.KKK......KKK...','................','................',
  ];
  const SKAR_F2 = [
    '..........KhK...','....KKKKK..KhK..','...KrrrrrK..KhK.','..KrRKKKRrK..KhK',
    '..KrRBRBRrK.KhK.','..KrrKKKrrKKhK..','.KKrRRRRRrKK....','KrrRRhHhRRrrK...',
    'KrRRrhHhrRRrrK..','.KrrrRRRrrrKK...','..KrrKKKrrK.....','...KrrKKrrK.....',
    '..KrrK..KrrK....','..KKK....KKK....','................','................',
  ];
  const AGGREGATE_F1 = [
    '................','................','....KK....KK....','...KqqK..KqqK...',
    '..KqrrKKKKrrqK..','.KqrRYqppqYRrqK.','.KqrrqPppPqrrqK.','KKqrrqqPPqqrrqKK',
    'KqqKqqrrrrqqKqqK','KqK.KqqqqqqK.KqK','.K..KqK..KqK..K.','...KqK....KqK...',
    '...KK......KK...','................','................','................',
  ];
  const AGGREGATE_F2 = [
    '................','................','...KK......KK...','..KqqK....KqqK..',
    '..KqrrKKKKrrqK..','.KqrRYqPPqYRrqK.','KKqrrqPMMPqrrqKK','KqqrrqqPPqqrrqqK',
    '.KKKqqrrrrqqKKK.','...KqqqqqqqqK...','..KqK.KqK..KqK..','..KK..KK....KK..',
    '................','................','................','................',
  ];

  // =========================================================================
  // MASSIVE ULTRA-DETAILED BOSS SPRITES (Facing Right; auto-flipped for Left)
  // =========================================================================

  // 1. GIGAN (32x32 Cybernetic Assassin — Spinning Buzzsaw, Twin Scythes, Red Visor)
  function buildGigan(frame) {
    return makeCanvasSprite(32, 32, (px) => {
      const f = frame === 1;
      const step = f ? 1 : 0;

      // Golden Cybernetic Dorsal Fins (3 razor sails along back)
      const fins = [
        [7, 4, 5, 5],
        [4, 9, 6, 5],
        [3, 15, 6, 4],
      ];
      for (const [fx, fy, fw, fh] of fins) {
        px(fx - 1, fy - 1, '#090b12', fw + 2, fh + 2);
        px(fx, fy, '#b45309', fw, fh);
        px(fx + 1, fy, '#f59e0b', fw - 2, fh - 1);
        px(fx + 1, fy, '#fde047', fw - 3, 2);
      }

      // Spiked Cybernetic Tail
      px(1, 20 + step, '#090b12', 10, 5);
      px(2, 21 + step, '#115e59', 8, 3);
      px(3, 21 + step, '#14b8a6', 5, 1);
      px(0, 19 + step, '#cbd5e1', 3, 2); // tail blade tip

      // Back Scythe Arm (raised)
      px(17, 7 - step, '#090b12', 6, 5);
      px(18, 8 - step, '#0f766e', 4, 3);
      // Chrome curved scythe blade
      px(22, 4 - step, '#090b12', 8, 6);
      px(23, 5 - step, '#64748b', 6, 4);
      px(24, 5 - step, '#cbd5e1', 5, 2);
      px(27, 4 - step, '#ffffff', 3, 2);

      // Armored Torso & Thighs (Multi-tone cyber teal)
      px(9, 8, '#090b12', 12, 16);
      px(10, 9, '#115e59', 10, 14);
      px(11, 10, '#0f766e', 8, 12);
      px(12, 10, '#14b8a6', 5, 10);
      px(13, 11, '#5eead4', 2, 4); // chest highlight

      // Golden Collar & Cyber Shoulder Armor
      px(11, 8, '#b45309', 8, 2);
      px(12, 8, '#fde047', 6, 1);

      // ICONIC SPINNING BUZZSAW BELLY (Alternating saw teeth!)
      px(15, 13, '#090b12', 5, 9);
      px(16, 14, '#78350f', 3, 7);
      px(16, 14, '#f59e0b', 2, 7);
      // Spinning teeth
      for (let sy = 13; sy <= 21; sy += 2) {
        const off = (sy / 2 + frame) % 2 === 0 ? 1 : 0;
        px(18 + off, sy, '#fde047', 2, 1);
        px(19 + off, sy, '#ffffff', 1, 1);
      }

      // Head & Horn Crest
      px(13, 2, '#090b12', 11, 7);
      px(14, 3, '#0f766e', 9, 5);
      px(15, 3, '#14b8a6', 7, 3);
      // Metallic beak/mandibles
      px(21, 6, '#94a3b8', 4, 2);
      px(22, 6, '#ffffff', 2, 1);
      // Forehead crest horn
      px(15, 0, '#090b12', 4, 3);
      px(16, 1, '#f59e0b', 2, 2);
      px(16, 0, '#fde047', 1, 1);
      // GLOWING RED CYBER VISOR (pulses bright!)
      px(17, 4, '#991b1b', 7, 2);
      px(18, 4, '#ef4444', 6, 2);
      px(19 + frame, 4, f ? '#ffffff' : '#fde047', 3, 1);

      // Front Scythe Arm (slashing forward)
      px(14, 15 + step, '#090b12', 7, 4);
      px(15, 16 + step, '#14b8a6', 5, 2);
      // Massive curved front chrome blade
      px(20, 12 + step, '#090b12', 11, 6);
      px(21, 13 + step, '#64748b', 9, 4);
      px(22, 13 + step, '#e2e8f0', 8, 2);
      px(26, 12 + step, '#ffffff', 4, 2);
      px(29, 15 + step, '#cbd5e1', 2, 3); // hook tip

      // Heavy Cyber Legs (alternating stride)
      const l1 = f ? 2 : 0;
      const l2 = f ? 0 : 2;
      // Back leg
      px(9 + l2, 23, '#090b12', 5, 7);
      px(10 + l2, 24, '#115e59', 3, 5);
      px(9 + l2, 28, '#f59e0b', 5, 2);
      px(10 + l2, 29, '#fde047', 3, 1);
      // Front leg
      px(15 + l1, 23, '#090b12', 5, 7);
      px(16 + l1, 24, '#0f766e', 3, 5);
      px(16 + l1, 24, '#14b8a6', 2, 3);
      px(15 + l1, 28, '#f59e0b', 6, 2);
      px(17 + l1, 29, '#fde047', 3, 1);
    });
  }

  // 2. MECHAGODZILLA (36x36 Apex Cybernetics Titan Mech — Titanium Armor, Red Reactor & Dorsal Fins)
  function buildMechagodzilla(frame) {
    return makeCanvasSprite(36, 36, (px) => {
      const f = frame === 1;
      const bob = f ? 1 : 0;

      // Segmented Armored Mechanical Tail with Crimson Tip
      px(1, 23 + bob, '#090b12', 11, 6);
      px(2, 24 + bob, '#374151', 9, 4);
      px(3, 24 + bob, '#94a3b8', 7, 2);
      px(5, 24 + bob, '#090b12', 1, 4);
      px(8, 24 + bob, '#090b12', 1, 4);
      px(0, 22 + bob, '#ef4444', 3, 2); // tail plasma drill

      // Glowing Crimson Dorsal Plates (Apex Mech Spines)
      const spines = [
        [10, 4, 4, 4],
        [8, 9, 5, 4],
        [6, 14, 5, 4],
        [5, 19, 5, 4],
      ];
      for (const [sx, sy, sw, sh] of spines) {
        px(sx - 1, sy - 1 + bob, '#090b12', sw + 2, sh + 2);
        px(sx, sy + bob, '#475569', sw, sh);
        px(sx, sy + 1 + bob, f ? '#fde047' : '#ef4444', sw - 1, sh - 2);
        if (f) px(sx + 1, sy + 1 + bob, '#ffffff', 1, 1);
      }

      // Main Titanium Torso Chassis
      px(11, 8 + bob, '#090b12', 14, 18);
      px(12, 9 + bob, '#374151', 12, 16);
      px(13, 10 + bob, '#64748b', 10, 14);
      px(14, 10 + bob, '#94a3b8', 8, 11);
      px(15, 11 + bob, '#cbd5e1', 5, 4); // chest specular armor

      // Armored Rib Vents & Glowing Proton Scream Chest Core
      px(18, 13 + bob, '#090b12', 6, 6);
      px(19, 14 + bob, '#991b1b', 4, 4);
      px(19, 14 + bob, '#ef4444', 4, 3);
      px(20, 15 + bob, f ? '#ffffff' : '#fde047', 2, 2);
      // Vent slits
      px(13, 17 + bob, '#090b12', 4, 1);
      px(13, 19 + bob, '#090b12', 4, 1);
      px(13, 21 + bob, '#090b12', 4, 1);

      // Angular Robotic Godzilla Head
      px(15, 2 + bob, '#090b12', 15, 8);
      px(16, 3 + bob, '#475569', 13, 6);
      px(17, 3 + bob, '#94a3b8', 11, 4);
      px(18, 3 + bob, '#e2e8f0', 8, 2);
      // Glowing Red Visor Eye
      px(22, 4 + bob, '#090b12', 5, 3);
      px(23, 5 + bob, '#ef4444', 4, 1);
      px(24, 5 + bob, f ? '#ffffff' : '#fde047', 2, 1);
      // Jaw & Proton Cannon Mouth
      px(23, 8 + bob, '#090b12', 7, 3);
      px(24, 8 + bob, f ? '#ef4444' : '#374151', 5, 2);
      px(25, 9 + bob, '#cbd5e1', 4, 1); // steel teeth

      // Hydraulic Mecha Claw Arms (glowing crimson plasma punch!)
      px(21, 13 + bob, '#090b12', 9, 5);
      px(22, 14 + bob, '#64748b', 7, 3);
      px(23, 14 + bob, '#cbd5e1', 5, 1);
      // Plasma-charged claw hand
      px(28, 12 + bob, '#090b12', 6, 7);
      px(29, 13 + bob, '#94a3b8', 4, 5);
      px(31, 13 + bob, '#ef4444', 3, 2);
      px(31, 16 + bob, '#ef4444', 3, 2);
      if (f) px(32, 14 + bob, '#fde047', 2, 2);

      // Massive Hydraulic Legs (Stomping Stride)
      const s1 = f ? 2 : 0;
      const s2 = f ? 0 : 2;
      // Back leg
      px(11 + s2, 25, '#090b12', 6, 9);
      px(12 + s2, 26, '#374151', 4, 7);
      px(13 + s2, 27, '#64748b', 2, 5);
      px(11 + s2, 32, '#94a3b8', 7, 2);
      // Front leg
      px(18 + s1, 25, '#090b12', 7, 9);
      px(19 + s1, 26, '#475569', 5, 7);
      px(20 + s1, 26, '#94a3b8', 3, 5);
      px(21 + s1, 28, '#ef4444', 1, 2); // knee thruster
      px(18 + s1, 32, '#cbd5e1', 8, 2);
      px(24 + s1, 33, '#ffffff', 2, 1);
    });
  }

  // 3. KING GHIDORAH (48x44 Colossal 3-Headed Golden Dragon — Storm Wings & 3 Animated Necks!)
  function buildGhidorah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1;
      const wingY = f ? 5 : -3;

      // MASSIVE GOLDEN BAT WINGS (Left & Right spanning full 48px width!)
      // Left Wing
      poly([[20, 18], [2, 5 + wingY], [0, 16 + wingY], [5, 25 + wingY], [18, 24]], '#090b12');
      poly([[19, 19], [4, 7 + wingY], [2, 16 + wingY], [7, 23 + wingY], [18, 23]], '#b45309');
      poly([[18, 19], [6, 9 + wingY], [5, 16 + wingY], [10, 21 + wingY], [17, 22]], '#f59e0b');
      // Wing bone struts & gold edge
      poly([[19, 18], [3, 6 + wingY], [5, 8 + wingY], [19, 20]], '#fde047');
      px(8, 14 + wingY, '#78350f', 9, 1);
      px(6, 18 + wingY, '#78350f', 11, 1);

      // Right Wing
      poly([[28, 18], [45, 5 + wingY], [47, 16 + wingY], [42, 25 + wingY], [29, 24]], '#090b12');
      poly([[29, 19], [43, 7 + wingY], [45, 16 + wingY], [40, 23 + wingY], [29, 23]], '#b45309');
      poly([[29, 19], [41, 9 + wingY], [42, 16 + wingY], [37, 21 + wingY], [30, 22]], '#f59e0b');
      poly([[29, 18], [44, 6 + wingY], [42, 8 + wingY], [29, 20]], '#fde047');
      px(30, 14 + wingY, '#78350f', 9, 1);
      px(30, 18 + wingY, '#78350f', 11, 1);

      // TWIN WHIP TAILS WITH SPIKED CLUBS
      const tw = f ? 2 : -1;
      px(14 + tw, 31, '#090b12', 4, 11);
      px(15 + tw, 32, '#b45309', 2, 9);
      px(13 + tw, 39, '#fde047', 4, 3);
      px(30 - tw, 31, '#090b12', 4, 11);
      px(31 - tw, 32, '#b45309', 2, 9);
      px(31 - tw, 39, '#fde047', 4, 3);

      // GOLDEN ARMORED DRAGON TORSO & CHEST SCALES
      px(17, 16, '#090b12', 14, 18);
      px(18, 17, '#78350f', 12, 16);
      px(19, 17, '#b45309', 10, 15);
      px(20, 18, '#f59e0b', 8, 13);
      // Segmented bright gold chest plates
      for (let cy = 19; cy <= 29; cy += 3) {
        px(21, cy, '#fde047', 6, 2);
        px(22, cy, '#ffffff', 4, 1);
      }

      // POWERFUL GOLDEN LEGS & CLAWS
      px(17, 32, '#090b12', 5, 8);
      px(18, 33, '#b45309', 3, 6);
      px(17, 38, '#fde047', 5, 2);
      px(26, 32, '#090b12', 5, 8);
      px(27, 33, '#b45309', 3, 6);
      px(26, 38, '#fde047', 5, 2);

      // THREE DISTINCT SINUOUS NECKS & HORNED DRAGON HEADS!
      function drawHead(hx, hy, nx, ny, crown) {
        // Sinuous neck connecting torso to head
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const x = Math.round(nx + (hx - nx) * t);
          const y = Math.round(ny + (hy - ny) * t);
          px(x - 2, y - 1, '#090b12', 5, 4);
          px(x - 1, y, '#b45309', 3, 2);
          px(x, y, '#f59e0b', 2, 1);
        }
        // Dragon Head
        px(hx - 4, hy - 3, '#090b12', 9, 7);
        px(hx - 3, hy - 2, '#b45309', 7, 5);
        px(hx - 2, hy - 2, '#f59e0b', 6, 3);
        px(hx - 1, hy - 2, '#fde047', 4, 1);
        // Twin swept-back golden horns
        px(hx - 4, hy - 5, '#090b12', 3, 3);
        px(hx - 3, hy - 5, '#fde047', 1, 2);
        px(hx + 2, hy - 5, '#090b12', 3, 3);
        px(hx + 3, hy - 5, '#fde047', 1, 2);
        if (crown) {
          px(hx, hy - 6, '#fde047', 2, 3);
          px(hx, hy - 6, '#ffffff', 1, 1);
        }
        // Glowing red eyes & crackling jaw
        px(hx - 1, hy, '#ef4444', 2, 1);
        px(hx + 2, hy, '#ef4444', 2, 1);
        if (f) {
          px(hx, hy + 2, '#fde047', 3, 1); // gravity beam spark in jaws!
        }
      }

      // Left Head (Ni)
      drawHead(13 + (f ? -1 : 1), 8 + (f ? 1 : 0), 20, 17, false);
      // Center Alpha Head (Ichi - tallest with royal crest)
      drawHead(24, 4 + (f ? 1 : 0), 24, 16, true);
      // Right Head (Kevin / San)
      drawHead(35 + (f ? 1 : -1), 8 + (f ? 0 : 1), 28, 17, false);

      // Crackling Storm Lightning Pixels on Wings
      if (f) {
        px(7, 11, '#fde047', 2, 1); px(9, 12, '#ffffff', 1, 2);
        px(39, 11, '#fde047', 2, 1); px(38, 12, '#ffffff', 1, 2);
        px(24, 1, '#a855f7', 1, 2);
      }
    });
  }

  // 4. DESTOROYAH FINAL FORM (48x44 Colossal Demon of Micro-Oxygen — Horn Katana, Bat Wings, Crimson Armor)
  function buildDestoroyah(frame) {
    return makeCanvasSprite(48, 44, (px, poly) => {
      const f = frame === 1;
      const wingY = f ? 4 : -2;

      // GIANT DEMONIC CRIMSON BAT WINGS WITH MAGENTA MICRO-OXYGEN VEINS
      // Left Wing
      poly([[19, 16], [1, 4 + wingY], [0, 17 + wingY], [4, 28 + wingY], [18, 25]], '#090b12');
      poly([[18, 17], [3, 6 + wingY], [2, 17 + wingY], [6, 26 + wingY], [17, 24]], '#6b0f1a');
      poly([[17, 18], [6, 10 + wingY], [5, 18 + wingY], [9, 24 + wingY], [16, 23]], '#991b1b');
      // Wing bone claws & magenta veins
      poly([[18, 16], [2, 5 + wingY], [4, 7 + wingY], [18, 18]], '#ef4444');
      px(6, 13 + wingY, '#db2777', 10, 1);
      px(5, 19 + wingY, f ? '#f472b6' : '#db2777', 11, 1);
      px(1, 3 + wingY, '#fde047', 2, 2); // wing claw spike

      // Right Wing
      poly([[29, 16], [46, 4 + wingY], [47, 17 + wingY], [43, 28 + wingY], [30, 25]], '#090b12');
      poly([[30, 17], [44, 6 + wingY], [45, 17 + wingY], [41, 26 + wingY], [30, 24]], '#6b0f1a');
      poly([[30, 18], [41, 10 + wingY], [42, 18 + wingY], [38, 24 + wingY], [31, 23]], '#991b1b');
      poly([[30, 16], [45, 5 + wingY], [43, 7 + wingY], [30, 18]], '#ef4444');
      px(31, 13 + wingY, '#db2777', 10, 1);
      px(31, 19 + wingY, f ? '#f472b6' : '#db2777', 11, 1);
      px(44, 3 + wingY, '#fde047', 2, 2);

      // Spiked Crustacean Demon Tail
      px(21, 32, '#090b12', 6, 11);
      px(22, 33, '#6b0f1a', 4, 9);
      px(23, 33, '#991b1b', 2, 8);
      px(20, 40, '#db2777', 8, 3); // pincer tail tip
      px(22, 41, '#fbcfe8', 4, 1);

      // HEAVY ARMORED CARAPACE TORSO
      px(15, 13, '#090b12', 18, 20);
      px(16, 14, '#3b0712', 16, 18);
      px(17, 14, '#6b0f1a', 14, 17);
      px(18, 15, '#991b1b', 12, 14);
      px(19, 16, '#ef4444', 10, 4); // chest armor shoulder plates

      // GLOWING MICRO-OXYGEN CHEST CORE (Pulsing!)
      px(20, 18, '#090b12', 8, 8);
      px(21, 19, '#831843', 6, 6);
      px(21, 19, '#db2777', 6, 5);
      px(22, 20, '#f472b6', 4, 3);
      px(23, 21, f ? '#ffffff' : '#fde047', 2, 2);

      // Spiked Shoulder Horns
      px(13, 11, '#090b12', 5, 6);
      px(14, 12, '#ef4444', 3, 4);
      px(13, 10, '#fde047', 2, 2);
      px(30, 11, '#090b12', 5, 6);
      px(31, 12, '#ef4444', 3, 4);
      px(33, 10, '#fde047', 2, 2);

      // DEMONIC HORNED HEAD + GLOWING VARIABLE SLICER HORN KATANA!
      px(18, 5, '#090b12', 12, 10);
      px(19, 6, '#6b0f1a', 10, 8);
      px(20, 6, '#991b1b', 8, 6);
      px(21, 7, '#ef4444', 6, 3);
      // Twin side frills/horns
      px(15, 5, '#090b12', 4, 5); px(16, 6, '#ef4444', 2, 3);
      px(29, 5, '#090b12', 4, 5); px(30, 6, '#ef4444', 2, 3);
      // Glowing Yellow Demon Eyes
      px(20, 9, '#090b12', 3, 2); px(21, 9, '#fde047', 2, 1);
      px(25, 9, '#090b12', 3, 2); px(25, 9, '#fde047', 2, 1);
      // Snarling Fang Maw
      px(21, 12, '#090b12', 6, 2);
      px(22, 12, '#fbcfe8', 1, 2);
      px(25, 12, '#fbcfe8', 1, 2);
      // ICONIC VARIABLE SLICER HORN KATANA (Glowing Energy Blade on Forehead!)
      px(22, 0, '#090b12', 4, 7);
      px(23, 1, f ? '#f472b6' : '#eab308', 2, 6);
      px(23, 0, f ? '#ffffff' : '#fde047', 2, 3);
      if (f) {
        px(21, 1, '#f472b6', 1, 2);
        px(26, 1, '#f472b6', 1, 2);
      }

      // Massive Armored Legs & Demon Claws
      const ls = f ? 1 : 0;
      px(14, 31 + ls, '#090b12', 7, 9);
      px(15, 32 + ls, '#6b0f1a', 5, 7);
      px(16, 32 + ls, '#991b1b', 3, 5);
      px(14, 38 + ls, '#f472b6', 6, 2);
      px(27, 31 - ls, '#090b12', 7, 9);
      px(28, 32 - ls, '#6b0f1a', 5, 7);
      px(29, 32 - ls, '#991b1b', 3, 5);
      px(28, 38 - ls, '#f472b6', 6, 2);
    });
  }

  const ARGO_SPRITE = [
    '...........KKKK...........','..........KssSSK..........','.........KssBBssK.........','........KsssBBsssK........',
    '.....KKKggggssggggKKK.....','...KKggggssSSSSssggggKK...','.KKggggssSSSSSSSSssggggKK.','KgggssSSSgKKKKKKgSSSssgggK',
    'KggKKgggggKBBBBKgggggKKggK','.KK..KKgggKBBBBKgggKK..KK.','.......KKKggggggKKK.......','.........KOO..OOK.........',
    '.........KYY..YYK.........','..........KK..KK..........',
  ];

  const MONARCH_BASE = [
    '..............KB................','.............KBCK...............','..............KK................','..............Kg................',
    '.............KggK...............','.........KKKKssssKKKK...........','.......KKsssSSSSSSsssKK.........','......KssSSBBBBBBBBSSssK........',
    '.....KssSBBCCCCCCCCBBssK........','....KggSSBBBBBBBBBBBBSSggK......','....KggKKKKKKKKKKKKKKKKggK......','...KggssSSssSSssSSssSSssggK.....',
    '...KggssBBssBBssBBssBBssggK.....','..KgggssssssssssssssssssgggK....','..KgggKKKKggBBBBBBggKKKKgggK....','..KggKggggggBBBBBBggggggKggK....',
    '..KggKggssggKBBBBKggssggKggK....','.KgggKggssggKBBBBKggssggKgggK...','.KdddKKKKKKKKKKKKKKKddddKdddK...','.KddddddddddddddddddddddddddK...',
    '..KKKKKKKKKKKKKKKKKKKKKKKKKK....','................................',
  ];

  MKD.SPRITES = {};

  MKD.initSprites = function () {
    const S = MKD.SPRITES;

    S.maser = [makeSprite(MASER_BASE), makeSprite(MASER_BASE, { b: '#38bdf8', B: '#a5f3fc', C: '#ffffff', s: '#94a3b8' })];
    S.cryo = [makeSprite(CRYO_BASE), makeSprite(CRYO_BASE, { i: '#38bdf8', I: '#e0f2fe', C: '#ffffff', g: '#475569' })];
    S.orca = [makeSprite(ORCA_BASE), makeSprite(ORCA_BASE, { R: '#f97316', Y: '#fef08a', y: '#fbbf24' })];
    S.kong = [makeSprite(KONG_F1), makeSprite(KONG_F2)];
    S.kongLv3 = [
      makeSprite(KONG_F1, { b: '#f59e0b', B: '#fde047', C: '#ffffff', N: '#7c2d12' }),
      makeSprite(KONG_F2, { b: '#f59e0b', B: '#fde047', C: '#ffffff', N: '#7c2d12' }),
    ];
    S.mothra = [makeSprite(MOTHRA_F1), makeSprite(MOTHRA_F2)];
    S.mothraLv3 = [
      makeSprite(MOTHRA_F1, { O: '#38bdf8', Y: '#a5f3fc', B: '#fde047' }),
      makeSprite(MOTHRA_F2, { O: '#38bdf8', Y: '#a5f3fc', B: '#fde047' }),
    ];
    S.shimo = [makeSprite(SHIMO_F1), makeSprite(SHIMO_F2)];
    S.shimoLv3 = [
      makeSprite(SHIMO_F1, { b: '#38bdf8', B: '#a5f3fc', C: '#ffffff', i: '#38bdf8', f: '#e0f2fe' }),
      makeSprite(SHIMO_F2, { b: '#38bdf8', B: '#a5f3fc', C: '#ffffff', i: '#38bdf8', f: '#e0f2fe' }),
    ];
    S.godzilla = [makeSprite(GODZILLA_F1), makeSprite(GODZILLA_F2)];
    S.godzillaLv3 = [
      makeSprite(GODZILLA_F1, { b: '#db2777', B: '#f472b6', C: '#fbcfe8', D: '#475569' }),
      makeSprite(GODZILLA_F2, { b: '#db2777', B: '#f472b6', C: '#fbcfe8', D: '#475569' }),
    ];

    function makeEnemyPair(f1, f2, pal) {
      const r1 = makeSprite(f1, pal);
      const r2 = makeSprite(f2, pal);
      return { right: [r1, r2], left: [flipH(r1), flipH(r2)] };
    }

    function makeBossPair(builder) {
      const r1 = builder(0);
      const r2 = builder(1);
      return { right: [r1, r2], left: [flipH(r1), flipH(r2)] };
    }

    S.skullcrawler = makeEnemyPair(SKULL_F1, SKULL_F2);
    S.warbat = makeEnemyPair(WARBAT_F1, WARBAT_F2);
    S.muto_male = makeEnemyPair(MUTO_M_F1, MUTO_M_F2);
    S.muto_female = makeEnemyPair(MUTO_F_F1, MUTO_F_F2);
    S.rodan = makeEnemyPair(RODAN_F1, RODAN_F2);
    S.skar_king = makeEnemyPair(SKAR_F1, SKAR_F2);
    S.destoroyah_agg = makeEnemyPair(AGGREGATE_F1, AGGREGATE_F2);

    // Massive ultra-detailed Boss sprites!
    S.gigan = makeBossPair(buildGigan);
    S.mechagodzilla = makeBossPair(buildMechagodzilla);
    S.ghidorah = makeBossPair(buildGhidorah);
    S.destoroyah = makeBossPair(buildDestoroyah);

    S.argo = makeSprite(ARGO_SPRITE);
    S.base = makeSprite(MONARCH_BASE);
  };

  // ==================== RETRO WEB AUDIO SYNTH ENGINE ====================
  let audioCtx = null;
  let muted = false;

  function ensureAudio() {
    if (muted) return null;
    if (!audioCtx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  MKD.Audio = {
    setMuted(m) { muted = !!m; },
    isMuted() { return muted; },
    play(type) {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = (wave, f1, f2, dur, vol) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = wave;
        o.frequency.setValueAtTime(f1, now);
        if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
        g.gain.setValueAtTime(vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + dur);
      };
      const noise = (dur, vol, freq) => {
        const len = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass';
        flt.frequency.setValueAtTime(freq || 900, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(now);
      };

      switch (type) {
        case 'maser': osc('square', 880, 260, 0.08, 0.06); break;
        case 'cryo': osc('triangle', 1200, 520, 0.14, 0.07); break;
        case 'shimo': osc('triangle', 1650, 420, 0.34, 0.1); osc('sine', 2100, 980, 0.28, 0.06); noise(0.28, 0.09, 2400); break;
        case 'orca': noise(0.18, 0.12, 420); osc('sawtooth', 160, 48, 0.18, 0.09); break;
        case 'kong': osc('sawtooth', 260, 90, 0.14, 0.11); noise(0.1, 0.09, 650); break;
        case 'mothra': osc('sine', 920, 1480, 0.16, 0.06); osc('triangle', 1380, 980, 0.16, 0.04); break;
        case 'atomic': osc('sawtooth', 120, 420, 0.28, 0.11); osc('square', 75, 55, 0.35, 0.09); noise(0.3, 0.1, 1400); break;
        case 'gigan': osc('sawtooth', 980, 340, 0.24, 0.1); osc('square', 1420, 620, 0.18, 0.07); break;
        case 'destoroyah': osc('sawtooth', 68, 38, 0.75, 0.17); osc('square', 110, 44, 0.65, 0.12); noise(0.6, 0.15, 260); break;
        case 'place': osc('square', 320, 640, 0.1, 0.08); break;
        case 'upgrade':
          osc('square', 440, 880, 0.12, 0.08);
          setTimeout(() => {
            if (!muted && audioCtx) {
              const o = audioCtx.createOscillator(), g = audioCtx.createGain();
              o.type = 'square'; o.frequency.setValueAtTime(660, audioCtx.currentTime);
              o.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.12);
              g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
              o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.12);
            }
          }, 70);
          break;
        case 'sell': osc('triangle', 520, 220, 0.12, 0.08); break;
        case 'kill': noise(0.12, 0.07, 500); osc('square', 220, 95, 0.1, 0.05); break;
        case 'boss': osc('sawtooth', 98, 62, 0.65, 0.16); osc('square', 147, 73, 0.55, 0.11); noise(0.5, 0.12, 320); break;
        case 'argo': noise(0.55, 0.16, 1200); osc('sawtooth', 320, 65, 0.5, 0.14); break;
        case 'hurt': osc('sawtooth', 180, 60, 0.22, 0.14); break;
        case 'win':
          [523, 659, 784, 1046].forEach((f, i) => {
            setTimeout(() => {
              if (!muted && audioCtx) {
                const o = audioCtx.createOscillator(), g = audioCtx.createGain();
                o.type = 'square'; o.frequency.value = f;
                g.gain.setValueAtTime(0.08, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
                o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.2);
              }
            }, i * 110);
          });
          break;
      }
    },
  };
})(window);
