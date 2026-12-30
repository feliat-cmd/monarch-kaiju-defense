/* ==========================================================================
   MONARCH: KAIJU DEFENSE — Pixel Art Sprite & Tile Renderer (v2.0)
   Hand-crafted multi-frame pixel matrices rendered to cached offscreen canvases
   Includes: Godzilla, Kong, Mothra, Shimo, Maser, Cryo-32, ORCA,
   Skullcrawler, Warbat, MUTO M/F, Rodan, Skar King, Gigan, Mechagodzilla,
   King Ghidorah, Destoroyah Aggregate & Destoroyah Final Form.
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
    'w': '#e2e8f0', // off-white
    'W': '#ffffff', // pure white
    // Godzilla charcoal / dorsal / atomic
    'd': '#1e293b', // charcoal body dark
    'D': '#334155', // charcoal body mid
    'b': '#0ea5e9', // atomic cyan-blue
    'B': '#38bdf8', // bright atomic blue
    'C': '#a5f3fc', // atomic core white-cyan
    // Evolved / Hollow Earth / Micro-Oxygen pink-magenta
    'p': '#db2777', // evolved pink
    'P': '#f472b6', // bright evolved pink
    'M': '#fbcfe8', // magenta core
    // Fire / Rodan / Destoroyah crimson
    'q': '#580a16', // ultra-dark crimson (Destoroyah)
    'r': '#991b1b', // dark crimson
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
    'z': '#0f766e', // Gigan cyber teal dark
    'Z': '#14b8a6', // Gigan cyber teal bright
    'i': '#0284c7', // cryo blue
    'I': '#7dd3fc', // cryo ice
    'f': '#cbd5e1', // Shimo frost white-blue
    'F': '#e0f2fe', // Shimo pale ice
    'u': '#6d28d9', // storm violet
    'U': '#a855f7', // bright violet
    'e': '#4c1d95', // dark purple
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
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        const col = pal[ch];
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

  // NEW TOWER: SHIMO (Primordial Ice Titan - Quadruped frost dragon with ice back crystals)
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

  // ==================== ENEMIES ====================

  const SKULL_F1 = [
    '................',
    '................',
    '................',
    '.........KKKK...',
    '........KHHHHK..',
    '.......KHKKHHHK.',
    '..KKK..KHHHHHHK.',
    '.KdkdKKKhhKKhK..',
    'KdkdddddKKK.....',
    '.KKdddddddKK....',
    '...KKddKddKdK...',
    '....KddK..KdK...',
    '...KddK...KK....',
    '...KKK..........',
    '................',
    '................',
  ];

  const SKULL_F2 = [
    '................',
    '................',
    '................',
    '..........KKKK..',
    '.........KHHHHK.',
    '........KHKKHHHK',
    '.KKK....KHHHHHHK',
    'KdkdKKKKhhKKhK..',
    '.KKdddddKKK.....',
    '...KddddddKK....',
    '....KddKKddK....',
    '.....KddK.KdK...',
    '......KK..KK....',
    '................',
    '................',
    '................',
  ];

  const WARBAT_F1 = [
    '................',
    '..KK........KK..',
    '.KORK......KORK.',
    'KOORK..KK..KROOK',
    'KOORRKkRRkKRROOK',
    '.KORKkdYYdkKROK.',
    '..KKKddRRddKKK..',
    '....KddddddK....',
    '...KddKKKKddK...',
    '..KddK....KddK..',
    '.KddK......KK...',
    '.KKK............',
    '................',
    '................',
    '................',
    '................',
  ];

  const WARBAT_F2 = [
    '................',
    '................',
    '................',
    '......KKKK......',
    '....KKkRRkKK....',
    '..KKOdkYYdkOKK..',
    '.KOORddRRddROOK.',
    'KOORRKddddKRROOK',
    '.KORK.KddK.KROK.',
    '..KK..KddK..KK..',
    '.....KddK.......',
    '....KddK........',
    '....KKK.........',
    '................',
    '................',
    '................',
  ];

  const MUTO_M_F1 = [
    '................',
    '.KK..........KK.',
    'KkkK........KkkK',
    'KdkkK..KK..KkkdK',
    '.KdkkKkRRkKkkdK.',
    '..KdkkRRRRkkdK..',
    '...KkkKKKKkkK...',
    '....KdkRRkdK....',
    '....KdkkkkdK....',
    '...KdkK..KkdK...',
    '..KdkK....KkdK..',
    '..KKK......KKK..',
    '................',
    '................',
    '................',
    '................',
  ];

  const MUTO_M_F2 = [
    '................',
    '................',
    '................',
    '......KKKK......',
    '....KKkRRkKK....',
    '..KKkkRRRRkkKK..',
    '.KdkkkKKKKkkkdK.',
    'KdkkK.kRRk.KkkdK',
    '.KKK..kkkk..KKK.',
    '.....KdkkdK.....',
    '....Kdk..kdK....',
    '....KK....KK....',
    '................',
    '................',
    '................',
    '................',
  ];

  const MUTO_F_F1 = [
    '................',
    '.....KKKKKK.....',
    '....KkkkkkkK....',
    '...KkkRRRRkkK...',
    '..KkkkKKKKkkkK..',
    '.KdkkkkkkkkkkdK.',
    '.KdkkRRRRRRkkdK.',
    'KdkkRRkkkkRRkkdK',
    'KdkkkkkkkkkkkkdK',
    'KdkKkkkkkkkkKkdK',
    'KdkKkkKKKKkkKkdK',
    '.KKKdkK..KkdKKK.',
    '..KdkK....KkdK..',
    '..KdkK....KkdK..',
    '..KKK......KKK..',
    '................',
  ];

  const MUTO_F_F2 = [
    '................',
    '.....KKKKKK.....',
    '....KkkkkkkK....',
    '...KkkRRYRkkK...',
    '..KkkkKKKKkkkK..',
    '.KdkkkkkkkkkkdK.',
    '.KdkkRROORRkkdK.',
    'KdkkRRkkkkRRkkdK',
    'KdkkkkkkkkkkkkdK',
    'KdkKkkkkkkkkKkdK',
    '.KKKkkKKKKkkKKK.',
    '..KdkK....KkdK..',
    '...KdkK..KkdK...',
    '..KdkK....KkdK..',
    '..KKK......KKK..',
    '................',
  ];

  const RODAN_F1 = [
    '................',
    'KK............KK',
    'KrKK........KKrK',
    'KrrOK..KK..KOrrK',
    '.KrOOKrYYrKOOrK.',
    '..KrOOrRRrOOrK..',
    '...KrOrrrrOrK...',
    '....KrrOOrrK....',
    '...KrOKrrKOrK...',
    '..KOYK.KrK.KYOK.',
    '..KKK..KrK..KKK.',
    '.......KKK......',
    '................',
    '................',
    '................',
    '................',
  ];

  const RODAN_F2 = [
    '................',
    '................',
    '......KKKK......',
    '.....KrYYrK.....',
    '...KKrrRRrrKK...',
    '.KKrrOrrrrOrrKK.',
    'KrrOOrOOOOrrOOrK',
    'KOYOKKrrrrKKOYOK',
    '.KKK..KrrK..KKK.',
    '.....KrKKrK.....',
    '....KOYK.KYOK...',
    '....KKK...KKK...',
    '................',
    '................',
    '................',
    '................',
  ];

  const SKAR_F1 = [
    '...........KhK..',
    '....KKKKK..KhK..',
    '...KrrrrrK..KhK.',
    '..KrRKKKRrK.KhK.',
    '..KrRBRBRrK.KhK.',
    '..KrrKKKrrKKhK..',
    '.KKrRRRRRrKK....',
    'KrrRRhHhRRrrK...',
    'KrRRrhHhrRRrrK..',
    '.KrrrRRRrrrKK...',
    '..KrrKKKrrK.....',
    '..KrrK..KrrK....',
    '.KrrK....KrrK...',
    '.KKK......KKK...',
    '................',
    '................',
  ];

  const SKAR_F2 = [
    '..........KhK...',
    '....KKKKK..KhK..',
    '...KrrrrrK..KhK.',
    '..KrRKKKRrK..KhK',
    '..KrRBRBRrK.KhK.',
    '..KrrKKKrrKKhK..',
    '.KKrRRRRRrKK....',
    'KrrRRhHhRRrrK...',
    'KrRRrhHhrRRrrK..',
    '.KrrrRRRrrrKK...',
    '..KrrKKKrrK.....',
    '...KrrKKrrK.....',
    '..KrrK..KrrK....',
    '..KKK....KKK....',
    '................',
    '................',
  ];

  // NEW ENEMY: DESTOROYAH AGGREGATE (16x16 Micro-Oxygen crab-demon swarmer)
  const AGGREGATE_F1 = [
    '................',
    '................',
    '....KK....KK....',
    '...KqqK..KqqK...',
    '..KqrrKKKKrrqK..',
    '.KqrRYqppqYRrqK.',
    '.KqrrqPppPqrrqK.',
    'KKqrrqqPPqqrrqKK',
    'KqqKqqrrrrqqKqqK',
    'KqK.KqqqqqqK.KqK',
    '.K..KqK..KqK..K.',
    '...KqK....KqK...',
    '...KK......KK...',
    '................',
    '................',
    '................',
  ];

  const AGGREGATE_F2 = [
    '................',
    '................',
    '...KK......KK...',
    '..KqqK....KqqK..',
    '..KqrrKKKKrrqK..',
    '.KqrRYqPPqYRrqK.',
    'KKqrrqPmmPqrrqKK',
    'KqqrrqqPPqqrrqqK',
    '.KKKqqrrrrqqKKK.',
    '...KqqqqqqqqK...',
    '..KqK.KqK..KqK..',
    '..KK..KK....KK..',
    '................',
    '................',
    '................',
    '................',
  ];

  // NEW ENEMY / MINI-BOSS: GIGAN (20x20 Cybernetic Space Kaiju — Red Visor, Scythes, Buzzsaw Belly)
  const GIGAN_F1 = [
    '....................',
    '.....KYK............',
    '....KYYKKKKK........',
    '...KzzKzzzzzK.......',
    '..KYYKzzRRRRRK......',
    '..KzzKzzRYYRRK......',
    '.KYYKzzzKKKKK..KKK..',
    '.KzzKzzzzzK...KSSSK.',
    'KYYKzzZAAzKK.KSsSSK.',
    'KzzKzzZYYZzKKSsKKK..',
    'KzzKzzZAAZzKKK......',
    '.KKKzzZYYZzK........',
    '..KzzzZAAzzK........',
    '.KzzKzzzzzzK........',
    'KzzKKzzKKzzK........',
    'KzzK.KzK.KzK........',
    '.KK..KAK.KAK........',
    '....KYYK.KYYK.......',
    '....KKK...KKK.......',
    '....................',
  ];

  const GIGAN_F2 = [
    '....................',
    '.....KYK............',
    '....KYYKKKKK........',
    '...KzzKzzzzzK.......',
    '..KYYKzzRRRRRK......',
    '..KzzKzzRRRRRK.KKK..',
    '.KYYKzzzKKKKK.KSSSK.',
    '.KzzKzzzzzK..KSsSSK.',
    'KYYKzzZYYzKKKSsKKK..',
    'KzzKzzZAAZzKKK......',
    'KzzKzzZYYZzK........',
    '.KKKzzZAAZzK........',
    '..KzzzZYYzzK........',
    '.KzzKzzzzzzK........',
    'KzzK.KzzKzzK........',
    '.KK...KzKKzK........',
    '.....KAK..KAK.......',
    '.....KYYK.KYYK......',
    '.....KKK...KKK......',
    '....................',
  ];

  const MECHA_F1 = [
    '........................',
    '.......KRK..............',
    '......KRRKKKKKK.........',
    '.....KssKSSSSSSK........',
    '....KRRKSSRRSSSK........',
    '....KssKSSRRRRSSK.......',
    '...KRRKSSsKKKKKK........',
    '...KssKssSSSSSK.........',
    '..KRRKssSSRRSSsK........',
    '..KssKssSSRRSSssK.......',
    '..KssKggSSSSSSggK.......',
    '.KggKgggSSggSSgggK......',
    '.KggKggKssggssKggK......',
    'KggKKggKssggssKggK......',
    'KggK.KKKssggssKKK.......',
    '.KK....KssKKssK.........',
    '.......KggK.KggK........',
    '......KssK...KssK.......',
    '......KggK...KggK.......',
    '.....KSSS.....SSSK......',
    '.....KKKK.....KKKK......',
    '........................',
    '........................',
    '........................',
  ];

  const MECHA_F2 = [
    '........................',
    '.......KYK..............',
    '......KRRKKKKKK.........',
    '.....KssKSSSSSSK........',
    '....KRRKSSYYSSSK........',
    '....KssKSSRRRRSSK.......',
    '...KRRKSSsKKRRKK........',
    '...KssKssSSSSSK.........',
    '..KRRKssSSYYSSsK........',
    '..KssKssSSRRSSssK.......',
    '..KssKggSSSSSSggK.......',
    '.KggKgggSSggSSgggK......',
    '.KggKggKssggssKggK......',
    'KggKKggKssggssKggK......',
    'KggK.KKKssggssKKK.......',
    '.KK....KssKKssK.........',
    '......KggK...KggK.......',
    '.......KssK.KssK........',
    '.......KggK.KggK........',
    '......KSSS...SSSK.......',
    '......KKKK...KKKK.......',
    '........................',
    '........................',
    '........................',
  ];

  const GHIDORAH_F1 = [
    '................................',
    '..KKK......KKK..KKK......KKK....',
    '.KAAAK....KAAAKKAAAK....KAAAK...',
    'KAAYYAK..KAYRAKAYRAK..KAYYAAK...',
    'KAAYAAKK..KAAAKKAAAK..KKAAYAAK..',
    'KAAaAAaAK..KAK..KAK..KAaAAaAAK..',
    'KAAaaAAaAK.KAK..KAK.KAaAAaaAAK..',
    'KAAaaaAAaAKKAKKKKAKKAaAAaaaAAK..',
    '.KAAaaAAAaAKAAYYAAKAaAAAaaAAK...',
    '.KAAaAAAAaaKAAYYAAKaaAAAAaAAK...',
    '..KAAAAAAaaKAAAAAAKaaAAAAAAK....',
    '..KAAaAAAaAKAAaaAAKAaAAAaAAK....',
    '...KAAAaaAAKAAaaAAKAAaaAAAK.....',
    '....KAAaaAAKAAAAAAKAAaaAAK......',
    '.....KKaaAAKAAYYAAKAAaaKK.......',
    '.......KKKKKAAYYAAKKKKK.........',
    '...........KAAAAAAK.............',
    '..........KAAaKKaAAK............',
    '.........KAAaK..KaAAK...........',
    '........KAAaK....KaAAK..........',
    '.......KAAaK..KK..KaAAK.........',
    '......KAAK...KAAK...KAAK........',
    '......KKK...KAAaAK...KKK........',
    '...........KAAaaAAK.............',
    '..........KAAK..KAAK............',
    '.........KAAK....KAAK...........',
    '........KYYK......KYYK..........',
    '........KKK........KKK..........',
    '................................',
    '................................',
    '................................',
    '................................',
  ];

  const GHIDORAH_F2 = [
    '................................',
    '..........KKK....KKK............',
    '.........KAAAK..KAAAK...........',
    '....KKK..KAYRKKKRYAK..KKK.......',
    '...KAAAK..KAAAYYAAAK.KAAAK......',
    '..KAAYYAK..KAKAAKAK.KAYYAAK.....',
    '.KAAaAAaAK.KAKAAKAKKAaAAaAAK....',
    'KAAaaAAaAAKKAKKKKAKAAaAAaaAAK...',
    'KAAaaaAAAaAKAAYYAAKAaAAAaaaAAK..',
    'KAAaaAAAAaaKAAYYAAKaaAAAAaaAAK..',
    'KAAaAAAAAaaKAAAAAAKaaAAAAAaAAK..',
    '.KAAaAAAAaAKAAaaAAKAaAAAAaAAK...',
    '..KAAAaaAAAKAAaaAAKAAAaaAAAK....',
    '...KAAaaAAAKAAAAAAKAAAaaAAK.....',
    '....KKaaAAAKAAYYAAKAAAaaKK......',
    '......KKKKKKAAYYAAKKKKKK........',
    '...........KAAAAAAK.............',
    '..........KAAaKKaAAK............',
    '.........KAAaK..KaAAK...........',
    '........KAAaK....KaAAK..........',
    '.......KAAK...KK...KAAK.........',
    '......KAAK...KAAK...KAAK........',
    '......KKK...KAAaAK...KKK........',
    '...........KAAaaAAK.............',
    '..........KAAK..KAAK............',
    '.........KYYK....KYYK...........',
    '.........KKK......KKK...........',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ];

  // NEW ULTIMATE FINAL BOSS: DESTOROYAH (32x32 Demon of Micro-Oxygen)
  const DESTOROYAH_F1 = [
    '...............KK...............',
    '..............KYYK..............',
    '.....KK......KYYYYK......KK.....',
    '...KKqqK.....KYPYYK.....KqqKK...',
    '..KqqrrqK...KKqqqqKK...KqrrqqK..',
    '.KqrrRRrqK.KqqYqqYqqK.KqrRRrrqK.',
    'KqrrRqqRrqKKqrrPPrrqKKqrRqqRrrqK',
    'KqrRqppqRrqKqrrMMrrqKqrRqppqRrqK',
    'KqrRqqqqRrqKqqrrrrqqKqrRqqqqRrqK',
    '.KqrRRRRRrqKqrqPPqrqKqrRRRRRrqK.',
    '.KqrrqqqrrqKqrPWWPrqKqrrqqqrrqK.',
    '..KqrrqrrqqKqrqPPqrqKqqrrqrrqK..',
    '...KqqrrrqqKqrrrrrrqKqqrrrqqK...',
    '....KKqqqqqKqqrrrrqqKqqqqqKK....',
    '......KKKKKKqrqPPqrqKKKKKK......',
    '...........KqqrrrrqqK...........',
    '..........KqqrqKKqrqqK..........',
    '.........KqqrrK..KrrqqK.........',
    '........KqqrrK....KrrqqK........',
    '.......KqqrKK..KK..KrqqK........',
    '......KqqrK...KqqK...KrqqK......',
    '......KKKK...KqrrqK...KKKK......',
    '............KqrrrrqK............',
    '...........KqqrKKrqqK...........',
    '..........KqqrK..KrqqK..........',
    '.........KqqrK....KrqqK.........',
    '........KrrPK......KPrrK........',
    '........KKKK........KKKK........',
    '................................',
    '................................',
    '................................',
    '................................',
  ];

  const DESTOROYAH_F2 = [
    '...............KK...............',
    '..............KPPK..............',
    '.............KPMMPK.............',
    '......KK.....KYPPYK.....KK......',
    '....KKqqK...KKqqqqKK...KqqKK....',
    '..KKqrrqqK.KqqYqqYqqK.KqqrrqKK..',
    '.KqrrRRrrqKKqrrPPrrqKKqrrRRrrqK.',
    'KqrrRqqqRrqKqrrWWrrqKqrRqqqRrrqK',
    'KqrRqppqRrqKqqrrrrqqKqrRqppqRrqK',
    'KqrRRRRRRrqKqrqMMqrqKqrRRRRRRrqK',
    '.KqrrqqqrrqKqrPWWPrqKqrrqqqrrqK.',
    '..KKqrrqrrqKqrqPPqrqKqrrqrrqKK..',
    '....KKqqqqqKqrrrrrrqKqqqqqKK....',
    '......KKKKKKqqrrrrqqKKKKKK......',
    '...........KqrqPPqrqK...........',
    '..........KqqrrrrrrqqK..........',
    '.........KqqrrKKKKrrqqK.........',
    '........KqqrKK....KKrqqK........',
    '.......KqqrK...KK...KrqqK.......',
    '.......KKKK...KqqK...KKKK.......',
    '.............KqrrqK.............',
    '............KqrrrrqK............',
    '...........KqqrKKrqqK...........',
    '..........KqqrK..KrqqK..........',
    '.........KqqrK....KrqqK.........',
    '........KrrYK......KYrrK........',
    '........KKKK........KKKK........',
    '................................',
    '................................',
    '................................',
    '................................',
    '................................',
  ];

  const ARGO_SPRITE = [
    '...........KKKK...........',
    '..........KssSSK..........',
    '.........KssBBssK.........',
    '........KsssBBsssK........',
    '.....KKKggggssggggKKK.....',
    '...KKggggssSSSSssggggKK...',
    '.KKggggssSSSSSSSSssggggKK.',
    'KgggssSSSgKKKKKKgSSSssgggK',
    'KggKKgggggKBBBBKgggggKKggK',
    '.KK..KKgggKBBBBKgggKK..KK.',
    '.......KKKggggggKKK.......',
    '.........KOO..OOK.........',
    '.........KYY..YYK.........',
    '..........KK..KK..........',
  ];

  const MONARCH_BASE = [
    '..............KB................',
    '.............KBCK...............',
    '..............KK................',
    '..............Kg................',
    '.............KggK...............',
    '.........KKKKssssKKKK...........',
    '.......KKsssSSSSSSsssKK.........',
    '......KssSSBBBBBBBBSSssK........',
    '.....KssSBBCCCCCCCCBBssK........',
    '....KggSSBBBBBBBBBBBBSSggK......',
    '....KggKKKKKKKKKKKKKKKKggK......',
    '...KggssSSssSSssSSssSSssggK.....',
    '...KggssBBssBBssBBssBBssggK.....',
    '..KgggssssssssssssssssssgggK....',
    '..KgggKKKKggBBBBBBggKKKKgggK....',
    '..KggKggggggBBBBBBggggggKggK....',
    '..KggKggssggKBBBBKggssggKggK....',
    '.KgggKggssggKBBBBKggssggKgggK...',
    '.KdddKKKKKKKKKKKKKKKddddKdddK...',
    '.KddddddddddddddddddddddddddK...',
    '..KKKKKKKKKKKKKKKKKKKKKKKKKK....',
    '................................',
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
      return {
        right: [r1, r2],
        left: [flipH(r1), flipH(r2)],
      };
    }

    S.skullcrawler = makeEnemyPair(SKULL_F1, SKULL_F2);
    S.warbat = makeEnemyPair(WARBAT_F1, WARBAT_F2);
    S.muto_male = makeEnemyPair(MUTO_M_F1, MUTO_M_F2);
    S.muto_female = makeEnemyPair(MUTO_F_F1, MUTO_F_F2);
    S.rodan = makeEnemyPair(RODAN_F1, RODAN_F2);
    S.skar_king = makeEnemyPair(SKAR_F1, SKAR_F2);
    S.destoroyah_agg = makeEnemyPair(AGGREGATE_F1, AGGREGATE_F2, { m: '#fbcfe8' });
    S.gigan = makeEnemyPair(GIGAN_F1, GIGAN_F2);
    S.mechagodzilla = makeEnemyPair(MECHA_F1, MECHA_F2);
    S.ghidorah = makeEnemyPair(GHIDORAH_F1, GHIDORAH_F2);
    S.destoroyah = makeEnemyPair(DESTOROYAH_F1, DESTOROYAH_F2);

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
    setMuted(m) {
      muted = !!m;
    },
    isMuted() {
      return muted;
    },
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
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now);
        o.stop(now + dur);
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
        src.connect(flt);
        flt.connect(g);
        g.connect(ctx.destination);
        src.start(now);
      };

      switch (type) {
        case 'maser':
          osc('square', 880, 260, 0.08, 0.06);
          break;
        case 'cryo':
          osc('triangle', 1200, 520, 0.14, 0.07);
          break;
        case 'shimo':
          // Crystalline Frostbite Blast!
          osc('triangle', 1650, 420, 0.34, 0.1);
          osc('sine', 2100, 980, 0.28, 0.06);
          noise(0.28, 0.09, 2400);
          break;
        case 'orca':
          noise(0.18, 0.12, 420);
          osc('sawtooth', 160, 48, 0.18, 0.09);
          break;
        case 'kong':
          osc('sawtooth', 260, 90, 0.14, 0.11);
          noise(0.1, 0.09, 650);
          break;
        case 'mothra':
          osc('sine', 920, 1480, 0.16, 0.06);
          osc('triangle', 1380, 980, 0.16, 0.04);
          break;
        case 'atomic':
          osc('sawtooth', 120, 420, 0.28, 0.11);
          osc('square', 75, 55, 0.35, 0.09);
          noise(0.3, 0.1, 1400);
          break;
        case 'gigan':
          osc('sawtooth', 980, 340, 0.24, 0.1);
          osc('square', 1420, 620, 0.18, 0.07);
          break;
        case 'destoroyah':
          osc('sawtooth', 68, 38, 0.75, 0.17);
          osc('square', 110, 44, 0.65, 0.12);
          noise(0.6, 0.15, 260);
          break;
        case 'place':
          osc('square', 320, 640, 0.1, 0.08);
          break;
        case 'upgrade':
          osc('square', 440, 880, 0.12, 0.08);
          setTimeout(() => {
            if (!muted && audioCtx) {
              const o = audioCtx.createOscillator();
              const g = audioCtx.createGain();
              o.type = 'square';
              o.frequency.setValueAtTime(660, audioCtx.currentTime);
              o.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.12);
              g.gain.setValueAtTime(0.08, audioCtx.currentTime);
              g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
              o.connect(g);
              g.connect(audioCtx.destination);
              o.start();
              o.stop(audioCtx.currentTime + 0.12);
            }
          }, 70);
          break;
        case 'sell':
          osc('triangle', 520, 220, 0.12, 0.08);
          break;
        case 'kill':
          noise(0.12, 0.07, 500);
          osc('square', 220, 95, 0.1, 0.05);
          break;
        case 'boss':
          osc('sawtooth', 98, 62, 0.65, 0.16);
          osc('square', 147, 73, 0.55, 0.11);
          noise(0.5, 0.12, 320);
          break;
        case 'argo':
          noise(0.55, 0.16, 1200);
          osc('sawtooth', 320, 65, 0.5, 0.14);
          break;
        case 'hurt':
          osc('sawtooth', 180, 60, 0.22, 0.14);
          break;
        case 'win':
          [523, 659, 784, 1046].forEach((f, i) => {
            setTimeout(() => {
              if (!muted && audioCtx) {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.type = 'square';
                o.frequency.value = f;
                g.gain.setValueAtTime(0.08, audioCtx.currentTime);
                g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
                o.connect(g);
                g.connect(audioCtx.destination);
                o.start();
                o.stop(audioCtx.currentTime + 0.2);
              }
            }, i * 110);
          });
          break;
      }
    },
  };
})(window);
