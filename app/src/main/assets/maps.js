/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v2.1) — Rich Pixel-Art Maps, 7 Towers, 11 Kaiju
   & 15 Waves + Monarch Dossier
   Grid: 20 cols x 11 rows, Tile size: 24px => 480x264 internal pixel buffer
   ========================================================================== */
(function (global) {
  'use strict';

  const MKD = (global.MKD = global.MKD || {});

  MKD.TILE = 24;
  MKD.COLS = 20;
  MKD.ROWS = 11;
  MKD.W = MKD.COLS * MKD.TILE; // 480
  MKD.H = MKD.ROWS * MKD.TILE; // 264

  // ==================== 7 TOWERS & ALLIED TITANS ====================
  MKD.TOWERS = {
    maser: {
      id: 'maser',
      name: 'Bateria Maser',
      short: 'MASER',
      cost: 60,
      color: '#38bdf8',
      desc: 'Disparo elétrico rápido da Monarch. Atinge terra e ar.',
      canAir: true,
      dossier: {
        code: 'MONARCH-M70 MASER',
        role: 'Defesa Rápida Antiaérea',
        lore: 'Canhão de feixe de micro-ondas amplificado desenvolvido pela Monarch para conter incursões de Skullcrawlers e parasitas alados.',
        evoNote: 'Nv.3: Super Maser com disparo ultrarrápido de alta voltagem.',
      },
      levels: [
        { dmg: 18, range: 66, rate: 0.48, upgradeCost: 55, title: 'Maser Mk-I' },
        { dmg: 30, range: 76, rate: 0.38, upgradeCost: 90, title: 'Maser Mk-II' },
        { dmg: 52, range: 88, rate: 0.28, upgradeCost: 0, title: 'Super Maser' },
      ],
    },
    cryo: {
      id: 'cryo',
      name: 'Posto Cryo-32',
      short: 'CRYO-32',
      cost: 85,
      color: '#7dd3fc',
      desc: 'Emissor criogênico em área que retarda bandos de Titãs.',
      canAir: true,
      dossier: {
        code: 'OUTPOST-32 CRYO',
        role: 'Controle de Multidão (Área)',
        lore: 'Baseado nos sistemas de contenção glacial da Antártida. Dispara cápsulas de nitrogênio que desaceleram múltiplos inimigos.',
        evoNote: 'Nv.3: Câmara Zero Absoluto — 65% de lentidão em área ampla.',
      },
      levels: [
        { dmg: 14, range: 62, rate: 1.05, slow: 0.45, slowDur: 2.2, splash: 26, upgradeCost: 70, title: 'Cryo Emissor' },
        { dmg: 24, range: 72, rate: 0.92, slow: 0.55, slowDur: 2.8, splash: 32, upgradeCost: 110, title: 'Torre Antártica' },
        { dmg: 42, range: 84, rate: 0.78, slow: 0.65, slowDur: 3.4, splash: 40, upgradeCost: 0, title: 'Zero Absoluto' },
      ],
    },
    orca: {
      id: 'orca',
      name: 'Artilharia ORCA',
      short: 'ORCA',
      cost: 115,
      color: '#f97316',
      desc: 'Mísseis pesados de longo alcance com dano explosivo em área.',
      canAir: false,
      dossier: {
        code: 'PROJETO ORCA-X',
        role: 'Artilharia Explosiva Terrestre',
        lore: 'Combina ondas bioacústicas ORCA com ogivas termobáricas pesadas para devastar grupos terrestres blindados.',
        evoNote: 'Nv.3: Ogiva ORCA Alfa — explosão massiva terrestre.',
      },
      levels: [
        { dmg: 46, range: 94, rate: 1.45, splash: 34, upgradeCost: 85, title: 'ORCA Mk-I' },
        { dmg: 82, range: 108, rate: 1.25, splash: 42, upgradeCost: 135, title: 'ORCA Salva' },
        { dmg: 145, range: 124, rate: 1.05, splash: 52, upgradeCost: 0, title: 'Ogiva ORCA Alfa' },
      ],
    },
    mothra: {
      id: 'mothra',
      name: 'Mothra',
      short: 'MOTHRA',
      cost: 140,
      color: '#fde047',
      desc: 'Rainha dos Monstros! Dano aéreo bônus + acelera torres vizinhas.',
      canAir: true,
      dossier: {
        code: 'TITANUS MOSURA',
        role: 'Suporte Alfa & Antiaéreo',
        lore: 'A Rainha dos Monstros irradia luz bioluminescente que fortalece aliados próximos (+22% a +45% de cadência) e abate ameaças voadoras.',
        evoNote: 'Nv.3: Mothra Divina — dobra o dano contra voadores e amplia a aura.',
      },
      levels: [
        { dmg: 26, range: 82, rate: 0.68, buffRange: 60, buffMult: 1.22, airBonus: 1.6, upgradeCost: 100, title: 'Santuário Mothra' },
        { dmg: 44, range: 94, rate: 0.56, buffRange: 72, buffMult: 1.32, airBonus: 1.75, upgradeCost: 150, title: 'Luz Bioluminescente' },
        { dmg: 76, range: 108, rate: 0.44, buffRange: 86, buffMult: 1.45, airBonus: 2.0, upgradeCost: 0, title: 'Mothra Divina' },
      ],
    },
    kong: {
      id: 'kong',
      name: 'Kong (Machado)',
      short: 'KONG',
      cost: 165,
      color: '#fb923c',
      desc: 'Arremessa o Machado Atômico causando dano massivo em ondas de choque.',
      canAir: true,
      dossier: {
        code: 'TITANUS KONG',
        role: 'Combatente de Impacto',
        lore: 'Guardião da Terra Oca armado com o Machado Dorsal ancestral forjado para canalizar energia titânica em golpes sísmicos.',
        evoNote: 'Nv.3: Kong Manopla B.E.A.S.T — impactos elétricos devastadores.',
      },
      levels: [
        { dmg: 65, range: 72, rate: 1.15, splash: 28, upgradeCost: 120, title: 'Kong Guerreiro' },
        { dmg: 115, range: 82, rate: 0.98, splash: 36, upgradeCost: 175, title: 'Machado Carregado' },
        { dmg: 205, range: 94, rate: 0.82, splash: 46, upgradeCost: 0, title: 'Kong Manopla B.E.A.S.T' },
      ],
    },
    shimo: {
      id: 'shimo',
      name: 'Shimo (Gelo)',
      short: 'SHIMO',
      cost: 200,
      color: '#e0f2fe',
      desc: 'Titã Primordial! Sopro Glacial perfurante que congela totalmente inimigos.',
      canAir: true,
      dossier: {
        code: 'TITANUS SHIMO',
        role: 'Titã Glacial Perfurante',
        lore: 'A mãe de todos os Titãs, causadora da última Era do Gelo. Seu Sopro Glacial perfura fileiras inteiras, congelando inimigos no lugar.',
        evoNote: 'Nv.3: Shimo Era Glacial — feixe perfurante extremo com congelamento profundo.',
      },
      levels: [
        { dmg: 54, range: 96, rate: 1.45, pierce: true, slow: 0.65, slowDur: 3.0, freezeDur: 0.7, beamColor: '#bae6fd', upgradeCost: 145, title: 'Shimo Desperta' },
        { dmg: 96, range: 110, rate: 1.25, pierce: true, slow: 0.72, slowDur: 3.6, freezeDur: 1.0, beamColor: '#e0f2fe', upgradeCost: 200, title: 'Cristais Primordiais' },
        { dmg: 168, range: 126, rate: 1.05, pierce: true, slow: 0.8, slowDur: 4.2, freezeDur: 1.35, beamColor: '#ffffff', upgradeCost: 0, title: 'Shimo Era Glacial' },
      ],
    },
    godzilla: {
      id: 'godzilla',
      name: 'Godzilla Alfa',
      short: 'GODZILLA',
      cost: 240,
      color: '#0ea5e9',
      desc: 'Sopro Atômico perfurante em linha! Lv3 evolui para Godzilla Rosa.',
      canAir: true,
      dossier: {
        code: 'TITANUS GOJIRA',
        role: 'Rei dos Monstros (Perfurante)',
        lore: 'O Predador Alfa supremo que mantém o equilíbrio natural. Suas placas dorsais carregam radiação pura para disparar o lendário Sopro Atômico.',
        evoNote: 'Nv.3: Godzilla Evoluído (Rosa-Magenta) — feixe termonuclear de alcance extremo.',
      },
      levels: [
        { dmg: 85, range: 104, rate: 1.55, pierce: true, beamColor: '#38bdf8', upgradeCost: 165, title: 'Godzilla (2019)' },
        { dmg: 148, range: 118, rate: 1.3, pierce: true, beamColor: '#7dd3fc', upgradeCost: 230, title: 'Godzilla Supercarga' },
        { dmg: 270, range: 136, rate: 1.0, pierce: true, beamColor: '#f472b6', upgradeCost: 0, title: 'Godzilla Evoluído' },
      ],
    },
  };

  MKD.TOWER_ORDER = ['maser', 'cryo', 'orca', 'mothra', 'kong', 'shimo', 'godzilla'];

  // ==================== 11 ENEMIES & COLOSSAL KAIJU BOSSES ====================
  MKD.ENEMIES = {
    skullcrawler: {
      id: 'skullcrawler', name: 'Skullcrawler', hp: 62, speed: 38, reward: 12, damage: 1, flying: false, size: 16, scale: 1,
      dossier: { code: 'CRANIUM REPTANT', threat: 'CLASSE I', color: '#94a3b8', traits: 'Terrestre • Rápido • Em Bando', weakness: 'Maser e Artilharia ORCA', lore: 'Predadores subterrâneos vorazes da Ilha da Caveira que atacam em enxames incessantes.' },
    },
    warbat: {
      id: 'warbat', name: 'Warbat', hp: 88, speed: 35, reward: 16, damage: 1, flying: true, size: 16, scale: 1,
      dossier: { code: 'NOZUKIS / WARBAT', threat: 'CLASSE II', color: '#f97316', traits: 'Voador • Imune à ORCA', weakness: 'Mothra (dano bônus) e Maser', lore: 'Serpentes aladas gigantes da Terra Oca que planam sobre obstáculos terrestres.' },
    },
    muto_male: {
      id: 'muto_male', name: 'MUTO Macho', hp: 115, speed: 44, reward: 20, damage: 2, flying: true, emp: true, size: 16, scale: 1,
      dossier: { code: 'JINSHIN-MUSHI (M)', threat: 'CLASSE III', color: '#ef4444', traits: 'Voador • Pulso EMP (Atordoa Torres)', weakness: 'Mothra e Shimo', lore: 'Parasita voador alimentado por radiação capaz de emitir pulsos eletromagnéticos que paralisam defesas próximas.' },
    },
    muto_female: {
      id: 'muto_female', name: 'MUTO Fêmea', hp: 260, speed: 23, reward: 28, damage: 3, flying: false, armor: 0.15, size: 18, scale: 1.05,
      dossier: { code: 'JINSHIN-MUSHI (F)', threat: 'CLASSE III', color: '#dc2626', traits: 'Blindagem 15% • Alta Vida', weakness: 'Kong, ORCA e Godzilla', lore: 'Colosso terrestre blindado que avança pesadamente protegendo os enxames menores.' },
    },
    rodan: {
      id: 'rodan', name: 'Rodan', hp: 210, speed: 52, reward: 35, damage: 3, flying: true, fireTrail: true, size: 18, scale: 1.1,
      dossier: { code: 'TITANUS RODAN', threat: 'CLASSE IV', color: '#f97316', traits: 'Voador Supersônico • Rastro Vulcânico', weakness: 'Shimo (Gelo) + Mothra', lore: 'O Demônio de Fogo nascido do vulcão Isla de Mara. Sua velocidade extrema exige congelamento imediato.' },
    },
    skar_king: {
      id: 'skar_king', name: 'Skar King', hp: 420, speed: 34, reward: 48, damage: 4, flying: false, size: 18, scale: 1.12,
      dossier: { code: 'TIRANO DA TERRA OCA', threat: 'CLASSE IV', color: '#ef4444', traits: 'Ágil • Resistente • Chicote de Ossos', weakness: 'Kong e Godzilla Evoluído', lore: 'Líder cruel dos Grandes Símios exilados nas profundezas da Terra Oca, mestre em combate brutal.' },
    },
    destoroyah_agg: {
      id: 'destoroyah_agg', name: 'Destoroyah Agregado', hp: 195, speed: 48, reward: 24, damage: 2, flying: false, size: 16, scale: 1,
      dossier: { code: 'MICRO-OXYGEN AGREGADO', threat: 'CLASSE IV', color: '#db2777', traits: 'Enxame Veloz • Gerado por Destoroyah', weakness: 'Shimo (Congela) e Sopro Atômico', lore: 'Colônias crustáceas mutantes nascidas do Destruidor de Oxigênio. Emergem em bando quando Destoroyah sofre dano crítico.' },
    },
    gigan: {
      id: 'gigan', name: 'GIGAN', hp: 1050, speed: 36, reward: 135, damage: 6, flying: false, boss: true, giganLaser: true, armor: 0.15, size: 32, scale: 1.18,
      dossier: { code: 'CYBER-KAIJU GIGAN', threat: 'CLASSE V • MINI-CHEFE', color: '#14b8a6', traits: 'Colossal • Serra Abdominal • Visor Laser', weakness: 'Shimo (Congelamento) + Kong', lore: 'Assassino cibernético alienígena equipado com foices cromadas, serra abdominal giratória e visor laser que desativa torres.' },
    },
    mechagodzilla: {
      id: 'mechagodzilla', name: 'MECHAGODZILLA', hp: 1450, speed: 20, reward: 160, damage: 8, flying: false, boss: true, emp: true, armor: 0.2, size: 36, scale: 1.2,
      dossier: { code: 'APEX MECHA-01', threat: 'CLASSE V • CHEFE', color: '#cbd5e1', traits: 'Titã Blindado 20% • Proton Scream (Atordoa)', weakness: 'Godzilla + Kong + USS Argo', lore: 'Construído pela Apex Cybernetics com a rede neural de Ghidorah. Dispara rajadas Proton Scream capazes de paralisar defesas.' },
    },
    ghidorah: {
      id: 'ghidorah', name: 'KING GHIDORAH (MONSTRO ZERO)', hp: 3200, speed: 17, reward: 320, damage: 15, flying: true, boss: true, regen: 18, size: 48, scale: 1.2,
      dossier: { code: 'MONSTRO ZERO', threat: 'CLASSE ÔMEGA • CHEFE', color: '#f59e0b', traits: 'Colossal Voador • 3 Cabeças • Tempestade & Regeneração', weakness: 'Mothra + Godzilla Evoluído + Shimo', lore: 'Dragão tricéfalo extraterrestre que carrega tempestades categoria 6. Regenera ferimentos se não receber fogo concentrado.' },
    },
    destoroyah: {
      id: 'destoroyah', name: 'DESTOROYAH (FORMA FINAL)', hp: 5200, speed: 16, reward: 500, damage: 20, flying: true, boss: true, armor: 0.22, microOxygen: true, splitOnHalf: true, size: 48, scale: 1.25,
      dossier: { code: 'DEMÔNIO DO MICRO-OXIGÊNIO', threat: 'CLASSE ÔMEGA+ • CHEFE FINAL', color: '#f43f5e', traits: 'Colossal • Blindagem 22% • Aura Micro-Oxigênio • Divide aos 50% HP', weakness: 'Shimo (Frio Extremo) + Godzilla Evoluído + USS Argo', lore: 'A encarnação viva do Destruidor de Oxigênio de 1954. Pulsa energia destrutiva em torres e libera Destoroyah Agregados ao atingir metade da vida.' },
    },
  };

  MKD.ENEMY_ORDER = [
    'skullcrawler', 'warbat', 'muto_male', 'muto_female',
    'rodan', 'skar_king', 'destoroyah_agg',
    'gigan', 'mechagodzilla', 'ghidorah', 'destoroyah',
  ];

  // ==================== 15 HANDCRAFTED MONSTERVERSE WAVES ====================
  MKD.WAVES = [
    { label: 'Bando da Ilha da Caveira', spawns: [{ t: 'skullcrawler', n: 8, gap: 1.0 }] },
    { label: 'Patrulha de Rastejadores', spawns: [{ t: 'skullcrawler', n: 12, gap: 0.78 }] },
    { label: 'Asas da Terra Oca', spawns: [{ t: 'skullcrawler', n: 6, gap: 0.85 }, { t: 'warbat', n: 6, gap: 1.05 }] },
    { label: 'Sinal EMP Detectado', spawns: [{ t: 'muto_male', n: 5, gap: 1.1 }, { t: 'muto_female', n: 3, gap: 1.6 }] },
    { label: 'Cerco MUTO', spawns: [{ t: 'skullcrawler', n: 10, gap: 0.55 }, { t: 'muto_female', n: 5, gap: 1.35 }, { t: 'warbat', n: 6, gap: 0.85 }] },
    { label: 'ALERTA APEX: MECHAGODZILLA!', boss: 'MECHAGODZILLA', spawns: [{ t: 'muto_male', n: 4, gap: 1.0 }, { t: 'mechagodzilla', n: 1, gap: 2.0 }, { t: 'skullcrawler', n: 8, gap: 0.6 }] },
    { label: 'Despertar do Demônio de Fogo', spawns: [{ t: 'rodan', n: 5, gap: 1.2 }, { t: 'muto_female', n: 5, gap: 1.2 }] },
    { label: 'Legião de Skar King', spawns: [{ t: 'skar_king', n: 4, gap: 1.4 }, { t: 'warbat', n: 10, gap: 0.65 }, { t: 'skullcrawler', n: 12, gap: 0.4 }] },
    { label: 'INVASOR CIBERNÉTICO: GIGAN!', boss: 'GIGAN', spawns: [{ t: 'rodan', n: 6, gap: 0.9 }, { t: 'gigan', n: 1, gap: 2.2 }, { t: 'muto_male', n: 7, gap: 0.75 }] },
    { label: 'Invasão Titânica', spawns: [{ t: 'muto_female', n: 8, gap: 1.0 }, { t: 'skar_king', n: 6, gap: 1.1 }, { t: 'mechagodzilla', n: 1, gap: 2.0 }] },
    { label: 'Vanguarda da Tempestade', spawns: [{ t: 'rodan', n: 9, gap: 0.7 }, { t: 'gigan', n: 1, gap: 2.0 }, { t: 'skar_king', n: 6, gap: 0.9 }] },
    { label: 'CHEFE ÔMEGA: KING GHIDORAH!', boss: 'KING GHIDORAH', spawns: [{ t: 'rodan', n: 5, gap: 0.9 }, { t: 'ghidorah', n: 1, gap: 3.0 }, { t: 'muto_male', n: 8, gap: 0.8 }] },
    { label: 'Enxame de Micro-Oxigênio', spawns: [{ t: 'destoroyah_agg', n: 12, gap: 0.55 }, { t: 'skar_king', n: 6, gap: 0.95 }, { t: 'gigan', n: 1, gap: 1.8 }] },
    { label: 'Colapso dos Titãs', spawns: [{ t: 'destoroyah_agg', n: 10, gap: 0.5 }, { t: 'mechagodzilla', n: 1, gap: 1.8 }, { t: 'gigan', n: 1, gap: 1.8 }, { t: 'rodan', n: 8, gap: 0.7 }] },
    { label: 'CHEFE FINAL: DESTOROYAH!', boss: 'DESTOROYAH', spawns: [{ t: 'destoroyah_agg', n: 8, gap: 0.6 }, { t: 'destoroyah', n: 1, gap: 3.2 }, { t: 'rodan', n: 6, gap: 0.85 }, { t: 'skar_king', n: 4, gap: 1.1 }] },
  ];

  // ==================== 3 VISUALLY RICH MONSTERVERSE MAPS ====================
  MKD.MAPS = [
    {
      id: 'tokyo',
      name: 'Baía de Tóquio',
      subtitle: 'Noite Neon • Dificuldade: Normal',
      startEnergy: 185,
      startLives: 20,
      theme: {
        bg: '#0b1220',
        ground1: '#1a2538',
        ground2: '#141d2e',
        path1: '#2d3748',
        path2: '#374151',
        pathBorder: '#0ea5e9',
        water: '#082f49',
        waterHi: '#0284c7',
        accent: '#38bdf8',
      },
      waypoints: [
        [0, 2], [5, 2], [5, 8], [10, 8], [10, 2], [15, 2], [15, 6], [19, 6],
      ],
      waterTiles: [
        [0, 9], [1, 9], [2, 9], [3, 9], [0, 10], [1, 10], [2, 10], [3, 10], [4, 10],
        [16, 9], [17, 9], [18, 9], [19, 9], [16, 10], [17, 10], [18, 10], [19, 10],
      ],
      decor: [
        { type: 'tokyo_tower', c: 17, r: 0 },
        { type: 'helipad', c: 7, r: 0 },
        { type: 'billboard', c: 12, r: 0 },
        { type: 'building', c: 1, r: 0 }, { type: 'building', c: 2, r: 0 },
        { type: 'building', c: 18, r: 1 }, { type: 'billboard', c: 7, r: 4 },
        { type: 'building', c: 12, r: 5 }, { type: 'helipad', c: 2, r: 5 },
        { type: 'building', c: 17, r: 8 }, { type: 'rubble', c: 12, r: 9 },
        { type: 'park', c: 8, r: 10 }, { type: 'rubble', c: 1, r: 4 },
      ],
    },
    {
      id: 'skull',
      name: 'Ilha da Caveira',
      subtitle: 'Selva Tempestuosa • Dificuldade: Difícil',
      startEnergy: 195,
      startLives: 18,
      theme: {
        bg: '#08180e',
        ground1: '#143321',
        ground2: '#1a3f28',
        path1: '#4d3623',
        path2: '#5c422c',
        pathBorder: '#785a40',
        water: '#0c3b3a',
        waterHi: '#14b8a6',
        accent: '#22c55e',
      },
      waypoints: [
        [0, 5], [3, 5], [3, 2], [9, 2], [9, 9], [14, 9], [14, 4], [19, 4],
      ],
      waterTiles: [
        [0, 0], [1, 0], [0, 1], [17, 8], [18, 8], [19, 8], [17, 9], [18, 9], [19, 9], [18, 10], [19, 10],
      ],
      decor: [
        { type: 'skull', c: 6, r: 5 }, { type: 'skull', c: 12, r: 2 },
        { type: 'totem', c: 5, r: 0 }, { type: 'totem', c: 12, r: 6 },
        { type: 'ruins', c: 16, r: 1 }, { type: 'ruins', c: 1, r: 8 },
        { type: 'tree', c: 1, r: 2 }, { type: 'tree', c: 11, r: 0 },
        { type: 'tree', c: 5, r: 8 }, { type: 'tree', c: 6, r: 9 },
        { type: 'tree', c: 16, r: 6 }, { type: 'bones', c: 7, r: 7 },
      ],
    },
    {
      id: 'hollow',
      name: 'Terra Oca',
      subtitle: 'Cristais de Energia • Dificuldade: Titã',
      startEnergy: 215,
      startLives: 16,
      theme: {
        bg: '#100820',
        ground1: '#1d1336',
        ground2: '#251845',
        path1: '#352059',
        path2: '#442870',
        pathBorder: '#e879f9',
        water: '#0c3b66',
        waterHi: '#38bdf8',
        accent: '#f472b6',
      },
      waypoints: [
        [0, 1], [4, 1], [4, 5], [1, 5], [1, 9], [8, 9], [8, 3], [13, 3], [13, 8], [17, 8], [17, 5], [19, 5],
      ],
      waterTiles: [
        [10, 0], [11, 0], [12, 0], [11, 1], [15, 0], [16, 0], [16, 1],
      ],
      decor: [
        { type: 'monolith', c: 6, r: 1 }, { type: 'monolith', c: 10, r: 6 },
        { type: 'crystal', c: 5, r: 7 }, { type: 'crystal', c: 15, r: 4 },
        { type: 'crystal', c: 18, r: 2 }, { type: 'crystal', c: 2, r: 3 },
        { type: 'crystal_pink', c: 11, r: 9 }, { type: 'crystal_pink', c: 18, r: 9 },
        { type: 'rune_stone', c: 6, r: 5 }, { type: 'rune_stone', c: 15, r: 6 },
      ],
    },
  ];

  MKD.buildMapGrid = function (mapDef) {
    const grid = [];
    for (let r = 0; r < MKD.ROWS; r++) grid[r] = new Array(MKD.COLS).fill(0);
    const wps = mapDef.waypoints;
    for (let i = 0; i < wps.length - 1; i++) {
      let [c1, r1] = wps[i], [c2, r2] = wps[i + 1];
      const dc = Math.sign(c2 - c1), dr = Math.sign(r2 - r1);
      let c = c1, r = r1;
      while (true) {
        if (r >= 0 && r < MKD.ROWS && c >= 0 && c < MKD.COLS) grid[r][c] = 1;
        if (c === c2 && r === r2) break;
        c += dc; r += dr;
      }
    }
    for (const [wc, wr] of mapDef.waterTiles || []) if (grid[wr] && grid[wr][wc] === 0) grid[wr][wc] = 2;
    for (const d of mapDef.decor || []) if (grid[d.r] && grid[d.r][d.c] === 0) grid[d.r][d.c] = 3;
    return grid;
  };

  // ==================== RICH MULTI-LAYERED PIXEL-ART MAP RENDERER ====================
  MKD.renderMapCanvas = function (mapDef, grid) {
    const canvas = document.createElement('canvas');
    canvas.width = MKD.W; canvas.height = MKD.H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const T = MKD.TILE, th = mapDef.theme;

    let seed = mapDef.id.charCodeAt(0) * 997 + 13;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    // 1. Base Terrain, Roads & Water
    for (let r = 0; r < MKD.ROWS; r++) {
      for (let c = 0; c < MKD.COLS; c++) {
        const x = c * T, y = r * T, cell = grid[r][c];
        const upPath = r > 0 && grid[r - 1][c] === 1;
        const dnPath = r < MKD.ROWS - 1 && grid[r + 1][c] === 1;
        const lfPath = c > 0 && grid[r][c - 1] === 1;
        const rtPath = c < MKD.COLS - 1 && grid[r][c + 1] === 1;

        if (cell === 1) {
          // Road / Kaiju Path
          ctx.fillStyle = (r + c) % 2 === 0 ? th.path1 : th.path2;
          ctx.fillRect(x, y, T, T);

          // Richer texture dithering & wear
          for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.24)' : 'rgba(255,255,255,0.06)';
            ctx.fillRect(x + 2 + Math.floor(rand() * (T - 4)), y + 2 + Math.floor(rand() * (T - 4)), 2, 1);
          }

          if (mapDef.id === 'tokyo') {
            // Directional asphalt lane markings & crosswalks at corners
            const isCorner = (upPath || dnPath) && (lfPath || rtPath);
            if (isCorner) {
              ctx.fillStyle = 'rgba(226,232,240,0.35)';
              for (let z = 4; z < 20; z += 4) ctx.fillRect(x + z, y + 4, 2, 16);
            } else if (lfPath || rtPath) {
              ctx.fillStyle = '#eab308';
              ctx.fillRect(x + 3, y + 11, 6, 2);
              ctx.fillRect(x + 15, y + 11, 6, 2);
            } else {
              ctx.fillStyle = '#eab308';
              ctx.fillRect(x + 11, y + 3, 2, 6);
              ctx.fillRect(x + 11, y + 15, 2, 6);
            }
            // Curbs + neon tactical perimeter edge lights
            ctx.fillStyle = '#0f172a';
            if (!upPath) ctx.fillRect(x, y, T, 2);
            if (!dnPath) ctx.fillRect(x, y + T - 2, T, 2);
            if (!lfPath) ctx.fillRect(x, y, 2, T);
            if (!rtPath) ctx.fillRect(x + T - 2, y, 2, T);
          } else if (mapDef.id === 'skull') {
            // Muddy prehistoric trail with stones, mossy edges & giant claw tracks
            ctx.fillStyle = '#3b2617';
            ctx.fillRect(x + 5, y + 7, 3, 2);
            ctx.fillRect(x + 14, y + 15, 4, 2);
            if ((r + c) % 3 === 0) {
              // Giant Kaiju footprint depression
              ctx.fillStyle = 'rgba(0,0,0,0.32)';
              ctx.fillRect(x + 8, y + 9, 7, 6);
              ctx.fillRect(x + 7, y + 7, 2, 2);
              ctx.fillRect(x + 11, y + 6, 2, 2);
              ctx.fillRect(x + 14, y + 7, 2, 2);
            }
            // Mossy foliage overhanging road edges
            ctx.fillStyle = '#15803d';
            if (!upPath) { ctx.fillRect(x + 2, y, 5, 2); ctx.fillRect(x + 14, y, 6, 2); }
            if (!dnPath) { ctx.fillRect(x + 4, y + T - 2, 7, 2); ctx.fillRect(x + 16, y + T - 2, 5, 2); }
          } else if (mapDef.id === 'hollow') {
            // Ancient Titan carved stone causeway with glowing cyan/magenta runes!
            ctx.fillStyle = 'rgba(15,10,30,0.45)';
            ctx.fillRect(x, y + 12, T, 1);
            ctx.fillRect(x + 12, y, 1, T);
            ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(244,114,182,0.45)';
            ctx.fillRect(x + 9, y + 9, 6, 6);
            ctx.fillStyle = '#1d1336';
            ctx.fillRect(x + 10, y + 10, 4, 4);
            ctx.fillStyle = '#fbcfe8';
            ctx.fillRect(x + 11, y + 11, 2, 2);
          }

          // Crisp glowing path borders
          ctx.fillStyle = th.pathBorder;
          if (!upPath) ctx.fillRect(x, y, T, 1);
          if (!dnPath) ctx.fillRect(x, y + T - 1, T, 1);
          if (!lfPath) ctx.fillRect(x, y, 1, T);
          if (!rtPath) ctx.fillRect(x + T - 1, y, 1, T);
        } else if (cell === 2) {
          // Rich Water / Swamp / Energy River
          ctx.fillStyle = th.water;
          ctx.fillRect(x, y, T, T);
          // Depth bands
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(x, y, T, 3);
          ctx.fillStyle = th.waterHi;
          ctx.fillRect(x + 3, y + 6, 7, 1);
          ctx.fillRect(x + 12, y + 13, 8, 1);
          ctx.fillRect(x + 5, y + 19, 6, 1);
          // Map-specific water props (neon dock reflection / lily pads / energy eddies)
          if (mapDef.id === 'tokyo') {
            // Wooden/steel harbor pier edge on top water row
            if (r > 0 && grid[r - 1][c] !== 2) {
              ctx.fillStyle = '#334155'; ctx.fillRect(x, y, T, 3);
              ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 2, y + 1, 4, 1); ctx.fillRect(x + 14, y + 1, 4, 1);
            }
            if ((r + c) % 3 === 0) {
              ctx.fillStyle = 'rgba(244,114,182,0.35)'; ctx.fillRect(x + 8, y + 10, 6, 2);
            }
          } else if (mapDef.id === 'skull' && rand() > 0.45) {
            // Swamp lily pads & tiny lotus blossom
            ctx.fillStyle = '#15803d'; ctx.fillRect(x + 6, y + 9, 6, 5);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 7, y + 10, 4, 3);
            ctx.fillStyle = th.water; ctx.fillRect(x + 10, y + 11, 2, 1);
            if (rand() > 0.5) { ctx.fillStyle = '#f472b6'; ctx.fillRect(x + 8, y + 10, 2, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(165,243,252,0.45)';
            ctx.fillRect(x + 4, y + 10, 12, 2);
            ctx.fillStyle = 'rgba(244,114,182,0.35)';
            ctx.fillRect(x + 8, y + 16, 10, 1);
          }
        } else {
          // Rich Buildable Ground Tiles (subtle texture + clear buildable corners)
          ctx.fillStyle = (r + c) % 2 === 0 ? th.ground1 : th.ground2;
          ctx.fillRect(x, y, T, T);

          // Ground micro-details
          if (mapDef.id === 'tokyo') {
            // Concrete city plaza blocks & subtle sidewalk tiles
            ctx.fillStyle = 'rgba(255,255,255,0.035)';
            ctx.fillRect(x, y, T, 1); ctx.fillRect(x, y, 1, T);
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            for (let i = 0; i < 4; i++) ctx.fillRect(x + 3 + Math.floor(rand() * 17), y + 3 + Math.floor(rand() * 17), 2, 1);
            // Tiny street lamp glow next to road
            if ((upPath || dnPath) && c % 3 === 1 && cell === 0) {
              ctx.fillStyle = 'rgba(56,189,248,0.18)';
              ctx.fillRect(x + 8, y + (upPath ? 1 : 17), 8, 5);
              ctx.fillStyle = '#a5f3fc';
              ctx.fillRect(x + 11, y + (upPath ? 2 : 19), 2, 2);
            }
          } else if (mapDef.id === 'skull') {
            // Rich jungle grass tufts & wildflowers
            ctx.fillStyle = '#15803d';
            for (let i = 0; i < 5; i++) ctx.fillRect(x + 2 + Math.floor(rand() * 18), y + 2 + Math.floor(rand() * 18), 2, 2);
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(x + 4 + Math.floor(rand() * 14), y + 4 + Math.floor(rand() * 14), 1, 2);
            if (rand() > 0.72) {
              ctx.fillStyle = rand() > 0.5 ? '#fde047' : '#f97316';
              ctx.fillRect(x + 5 + Math.floor(rand() * 12), y + 5 + Math.floor(rand() * 12), 2, 2);
            }
          } else if (mapDef.id === 'hollow') {
            // Obsidian basalt slabs with glowing mineral flecks
            ctx.fillStyle = 'rgba(139,92,246,0.12)';
            ctx.fillRect(x + 2, y + 2, T - 4, 1);
            ctx.fillStyle = rand() > 0.5 ? 'rgba(56,189,248,0.35)' : 'rgba(244,114,182,0.35)';
            ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 2, 1);
            ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 1, 2);
          }

          // Crisp buildable tactical bracket markers in corners
          if (cell === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.09)';
            ctx.fillRect(x + 2, y + 2, 3, 1); ctx.fillRect(x + 2, y + 2, 1, 3);
            ctx.fillRect(x + T - 5, y + T - 3, 3, 1); ctx.fillRect(x + T - 3, y + T - 5, 1, 3);
          }
        }
      }
    }

    // 2. Detailed Multi-Tone Landmarks & Environmental Props
    for (const d of mapDef.decor || []) {
      const x = d.c * T, y = d.r * T;
      // Drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x + 3, y + 19, 20, 4);

      if (d.type === 'building') {
        // Multi-story Neon Skyscraper with rooftop AC units & lit windows
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 1, 20, 21);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 2, 18, 19);
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 2, 18, 5); // rooftop
        ctx.fillStyle = '#334155'; ctx.fillRect(x + 5, y + 3, 5, 3); // AC box
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 17, y + 3, 2, 2); // beacon
        for (let wy = 9; wy <= 17; wy += 4) {
          for (let wx = 5; wx <= 16; wx += 4) {
            const pick = rand();
            ctx.fillStyle = pick > 0.65 ? '#38bdf8' : (pick > 0.35 ? '#fde047' : (pick > 0.15 ? '#f472b6' : '#0f172a'));
            ctx.fillRect(x + wx, y + wy, 2, 2);
          }
        }
      } else if (d.type === 'helipad') {
        // Monarch Rooftop Helipad Building ('H' pad)
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 1, y + 1, 22, 21);
        ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 2, 20, 19);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 4, y + 4, 16, 14);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(x + 5, y + 5, 14, 1); ctx.fillRect(x + 5, y + 16, 14, 1);
        ctx.fillRect(x + 5, y + 5, 1, 12); ctx.fillRect(x + 18, y + 5, 1, 12);
        // 'H' emblem
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x + 9, y + 7, 2, 8); ctx.fillRect(x + 13, y + 7, 2, 8); ctx.fillRect(x + 9, y + 10, 6, 2);
      } else if (d.type === 'billboard') {
        // Cyberpunk Neon Sign Building
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 2, 20, 20);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 3, 18, 18);
        // Glowing neon billboard screen
        ctx.fillStyle = '#db2777'; ctx.fillRect(x + 4, y + 4, 16, 7);
        ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x + 6, y + 6, 5, 2); ctx.fillRect(x + 13, y + 6, 5, 2);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 5, y + 13, 14, 5);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 14, 10, 3);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 8, y + 15, 8, 1);
      } else if (d.type === 'tokyo_tower') {
        // Iconic Red-and-White Tokyo Tower Landmark!
        ctx.fillStyle = '#090b12';
        ctx.fillRect(x + 10, y + 1, 4, 7);
        ctx.fillRect(x + 8, y + 7, 8, 7);
        ctx.fillRect(x + 5, y + 13, 14, 9);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + 11, y + 2, 2, 5);
        ctx.fillRect(x + 9, y + 10, 6, 4);
        ctx.fillRect(x + 6, y + 17, 12, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 9, y + 7, 6, 3);
        ctx.fillRect(x + 7, y + 14, 10, 3);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 18, 6, 4); // base arch
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 1, 2, 1); // spire tip
      } else if (d.type === 'rubble') {
        // Ruined Kaiju Battle Rubble + Tiny Wrecked Vehicle
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 12, 8, 7); ctx.fillRect(x + 12, y + 8, 9, 10);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 4, y + 12, 5, 2); ctx.fillRect(x + 13, y + 9, 6, 2);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 14, y + 13, 3, 2); // smoldering embers
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 15, y + 13, 1, 1);
      } else if (d.type === 'park') {
        // City Park Trees & Glowing Fountain
        ctx.fillStyle = '#14532d'; ctx.fillRect(x + 2, y + 2, 20, 20);
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 3, y + 3, 8, 8); ctx.fillRect(x + 13, y + 12, 8, 8);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 4, y + 4, 5, 4);
        ctx.fillStyle = '#0284c7'; ctx.fillRect(x + 12, y + 4, 7, 7);
        ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 14, y + 6, 3, 3);
      } else if (d.type === 'tree') {
        // Lush Multi-Tone Jungle Canopy Tree with Tropical Blossoms
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 13, 6, 9);
        ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 10, y + 14, 4, 7);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 3, 20, 13);
        ctx.fillStyle = '#14532d'; ctx.fillRect(x + 3, y + 4, 18, 11);
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 4, y + 5, 16, 8);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 5, y + 5, 11, 4);
        ctx.fillStyle = '#86efac'; ctx.fillRect(x + 7, y + 6, 5, 2);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 15, y + 10, 2, 2);
      } else if (d.type === 'skull') {
        // Giant Mossy Kong Ancestor Skull + Glowing Tribal Torches
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 3, y + 3, 18, 17);
        ctx.fillStyle = '#a8a29e'; ctx.fillRect(x + 4, y + 4, 16, 12);
        ctx.fillStyle = '#e7e5e4'; ctx.fillRect(x + 5, y + 5, 14, 9);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6, y + 5, 11, 3);
        // Moss patches
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 4, y + 4, 4, 3); ctx.fillRect(x + 15, y + 7, 3, 3);
        // Eye sockets & fangs
        ctx.fillStyle = '#090b12';
        ctx.fillRect(x + 6, y + 9, 4, 4); ctx.fillRect(x + 14, y + 9, 4, 4);
        ctx.fillRect(x + 11, y + 13, 2, 2);
        ctx.fillRect(x + 6, y + 16, 2, 3); ctx.fillRect(x + 11, y + 16, 2, 3); ctx.fillRect(x + 16, y + 16, 2, 3);
        // Faint golden firelight in eye socket
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 7, y + 11, 2, 1); ctx.fillRect(x + 15, y + 11, 2, 1);
      } else if (d.type === 'totem') {
        // Iwi Tribe Carved Totem with Flaming Brazier
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 3, 10, 19);
        ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 8, y + 4, 8, 17);
        ctx.fillStyle = '#9a5b32'; ctx.fillRect(x + 9, y + 5, 6, 15);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 9, y + 8, 2, 2); ctx.fillRect(x + 13, y + 8, 2, 2);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 9, y + 13, 6, 2);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 10, y + 16, 4, 2);
        // Flame top
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 9, y + 1, 6, 4);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 10, y + 2, 4, 2);
      } else if (d.type === 'ruins') {
        // Ancient Overgrown Stone Temple Ruins
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 4, 20, 17);
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 5, 18, 15);
        ctx.fillStyle = '#64748b'; ctx.fillRect(x + 4, y + 6, 16, 4);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 11, 8, 9); // temple doorway
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 3, y + 5, 7, 3); ctx.fillRect(x + 15, y + 12, 5, 4);
      } else if (d.type === 'bones') {
        // Giant Ribcage Fossil on Jungle Floor
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x + 4, y + 14, 16, 3);
        ctx.fillRect(x + 5, y + 6, 2, 9); ctx.fillRect(x + 10, y + 5, 2, 10); ctx.fillRect(x + 15, y + 7, 2, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 5, y + 6, 1, 5); ctx.fillRect(x + 10, y + 5, 1, 5);
      } else if (d.type === 'crystal' || d.type === 'crystal_pink') {
        // Giant Luminous Hollow Earth Crystal Cluster with Ambient Glow
        const mainC = d.type === 'crystal' ? '#0ea5e9' : '#db2777';
        const hiC = d.type === 'crystal' ? '#a5f3fc' : '#fbcfe8';
        const sideC = d.type === 'crystal' ? '#db2777' : '#38bdf8';
        ctx.fillStyle = d.type === 'crystal' ? 'rgba(56,189,248,0.22)' : 'rgba(244,114,182,0.22)';
        ctx.fillRect(x + 1, y + 1, 22, 22);
        ctx.fillStyle = '#090b12';
        ctx.fillRect(x + 8, y + 2, 8, 19); ctx.fillRect(x + 3, y + 9, 6, 12); ctx.fillRect(x + 15, y + 8, 6, 13);
        ctx.fillStyle = mainC; ctx.fillRect(x + 9, y + 3, 6, 17);
        ctx.fillStyle = hiC; ctx.fillRect(x + 10, y + 4, 2, 13); ctx.fillRect(x + 11, y + 3, 1, 3);
        ctx.fillStyle = sideC; ctx.fillRect(x + 4, y + 10, 4, 10); ctx.fillRect(x + 16, y + 9, 4, 11);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 11, 1, 5); ctx.fillRect(x + 17, y + 10, 1, 5);
      } else if (d.type === 'monolith') {
        // Ancient Titan Throne Obelisk with Glowing Cyan Axe Rune
        ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(x + 2, y + 1, 20, 22);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 2, 12, 20);
        ctx.fillStyle = '#312e81'; ctx.fillRect(x + 7, y + 3, 10, 18);
        ctx.fillStyle = '#4c1d95'; ctx.fillRect(x + 8, y + 4, 8, 16);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 11, y + 5, 2, 12); ctx.fillRect(x + 9, y + 7, 6, 3);
        ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 11, y + 6, 2, 4);
      } else if (d.type === 'rune_stone') {
        // Carved Floating Runic Altar
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 4, y + 6, 16, 14);
        ctx.fillStyle = '#3b245e'; ctx.fillRect(x + 5, y + 7, 14, 12);
        ctx.fillStyle = '#e879f9'; ctx.fillRect(x + 7, y + 9, 10, 2); ctx.fillRect(x + 9, y + 13, 6, 2);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 11, y + 11, 2, 2);
      }
    }

    // 3. Kaiju Breach Portal base at waypoint[0]
    const sp = mapDef.waypoints[0];
    ctx.fillStyle = 'rgba(239,68,68,0.38)'; ctx.fillRect(sp[0] * T, sp[1] * T, T, T);
    ctx.fillStyle = '#991b1b'; ctx.fillRect(sp[0] * T, sp[1] * T + 2, 5, T - 4);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(sp[0] * T + 1, sp[1] * T + 4, 3, T - 8);
    ctx.fillStyle = '#fde047'; ctx.fillRect(sp[0] * T + 2, sp[1] * T + 7, 1, T - 14);

    return canvas;
  };
})(window);
