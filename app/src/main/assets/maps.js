/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v4.0) — Destructible Human Towers (Dual Lv3),
   4 Evolving Hero Titans (Lv1 -> Lv10, 4 Visual Tiers + 2 Selectable Skills),
   11 Kaiju Enemies (Attack Towers & Hero) + 3 Rich Maps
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

  // Hero Leveling Curve (XP required to advance from Level N to N+1; Max Level = 10)
  MKD.HERO_MAX_LVL = 10;
  MKD.HERO_XP = [0, 80, 140, 210, 290, 380, 490, 620, 770, 950]; // index = current level (1..9)

  // Visual Evolution Tiers: Lv1-2 => Tier 0, Lv3-5 => Tier 1, Lv6-9 => Tier 2, Lv10 => Tier 3 (ULTIMATE!)
  MKD.getHeroTier = function (lvl) {
    if (lvl >= 10) return 3;
    if (lvl >= 6) return 2;
    if (lvl >= 3) return 1;
    return 0;
  };

  MKD.HERO_TIER_SCALES = [1.0, 1.125, 1.25, 1.375];

  // ==================== 6 DESTRUCTIBLE HUMAN MONARCH TOWERS ====================
  MKD.TOWERS = {
    maser: {
      id: 'maser', name: 'Bateria Maser', short: 'MASER', cost: 60, color: '#38bdf8',
      desc: 'Canhão elétrico versátil da Monarch. Atinge terra e ar.', canAir: true,
      dossier: {
        code: 'MONARCH-M70 MASER', role: 'Defesa Elétrica Versátil',
        lore: 'Torre clássica de feixe de micro-ondas amplificado usada pela Monarch para contenção rápida terrestre e antiaérea.',
        branchA: 'Arco Tesla: o raio salta em cadeia atingindo até 3 inimigos próximos.',
        branchB: 'Feixe Foco Alfa: tiro ultrarrápido de altíssimo DPS contra alvo único.',
      },
      levels: [
        { dmg: 16, range: 66, rate: 0.50, hp: 160, upgradeCost: 55, title: 'Maser Mk-I' },
        { dmg: 26, range: 76, rate: 0.40, hp: 250, upgradeCost: 110, title: 'Maser Mk-II' },
      ],
      branches: {
        a: { title: 'Arco Tesla', short: 'ARCO TESLA', badge: 'Cadeia 3x', desc: 'Raio salta para até 3 inimigos', cost: 115, dmg: 34, range: 86, rate: 0.42, hp: 360, chain: 3, chainRange: 44 },
        b: { title: 'Maser Foco Alfa', short: 'FOCO ALFA', badge: 'DPS Máx', desc: 'Cadência extrema em alvo único', cost: 115, dmg: 44, range: 92, rate: 0.22, hp: 380 },
      },
    },
    cryo: {
      id: 'cryo', name: 'Posto Cryo-32', short: 'CRYO-32', cost: 85, color: '#7dd3fc',
      desc: 'Emissor criogênico em área que retarda hordas terrestres e aéreas.', canAir: true,
      dossier: {
        code: 'OUTPOST-32 CRYO', role: 'Controle de Multidão (Área)',
        lore: 'Adaptado dos geradores de contenção da Antártida. Dispara cápsulas criogênicas que desaceleram bandos inteiros.',
        branchA: 'Zero Absoluto: congela inimigos completamente no lugar em blocos de gelo.',
        branchB: 'Quebra-Gelo: área maior e inimigos atingidos sofrem +35% de dano extra.',
      },
      levels: [
        { dmg: 12, range: 62, rate: 1.05, hp: 185, slow: 0.42, slowDur: 2.2, splash: 26, upgradeCost: 70, title: 'Cryo Emissor' },
        { dmg: 20, range: 72, rate: 0.92, hp: 280, slow: 0.52, slowDur: 2.8, splash: 32, upgradeCost: 120, title: 'Torre Antártica' },
      ],
      branches: {
        a: { title: 'Zero Absoluto', short: 'ZERO ABS.', badge: 'Congela', desc: 'Congela inimigos + 65% lentidão', cost: 125, dmg: 32, range: 82, rate: 0.95, hp: 410, slow: 0.65, slowDur: 3.4, freezeDur: 0.75, splash: 38 },
        b: { title: 'Cryo Quebra-Gelo', short: 'QUEBRA-GELO', badge: '+35% Dano', desc: 'Área gigante + vulnerabilidade', cost: 125, dmg: 38, range: 88, rate: 0.85, hp: 390, slow: 0.5, slowDur: 3.2, vuln: 0.35, vulnDur: 4.0, splash: 48 },
      },
    },
    orca: {
      id: 'orca', name: 'Artilharia ORCA', short: 'ORCA', cost: 110, color: '#f97316',
      desc: 'Morteiros e mísseis pesados explosivos contra hordas terrestres.', canAir: false,
      dossier: {
        code: 'PROJETO ORCA-X', role: 'Artilharia Explosiva Terrestre',
        lore: 'Plataforma de lançamento de ogivas pesadas guiadas por sonar bioacústico ORCA para esmagar enxames terrestres.',
        branchA: 'Salva Dupla: dispara 2 projéteis simultâneos com cadência rápida.',
        branchB: 'Morteiro O₂: projétil colossal com dano e área massivos, porém tiro lento.',
      },
      levels: [
        { dmg: 42, range: 92, rate: 1.45, hp: 195, splash: 32, upgradeCost: 85, title: 'ORCA Mk-I' },
        { dmg: 74, range: 104, rate: 1.30, hp: 300, splash: 38, upgradeCost: 145, title: 'ORCA Salva' },
      ],
      branches: {
        a: { title: 'Salva Dupla ORCA', short: 'SALVA DUPLA', badge: '2x Tiros', desc: 'Dispara 2 projéteis ao mesmo tempo', cost: 145, dmg: 72, range: 112, rate: 1.12, hp: 420, splash: 34, multiShot: 2 },
        b: { title: 'Morteiro Destruidor', short: 'MORTEIRO O₂', badge: 'Mega Área', desc: 'Projétil colossal, dano/área enormes, lento', cost: 155, dmg: 185, range: 128, rate: 2.05, hp: 460, splash: 60, heavyShell: true },
      },
    },
    railgun: {
      id: 'railgun', name: 'Bunker Railgun', short: 'RAILGUN', cost: 130, color: '#a5f3fc',
      desc: 'Canhão eletromagnético sniper blindado que ignora armadura.', canAir: true,
      dossier: {
        code: 'G-FORCE RAILGUN', role: 'Sniper Anti-Blindagem',
        lore: 'Acelerador linear militar blindado de alcance extremo projetado para perfurar carapaças de MUTOs, Mechagodzilla e Destoroyah.',
        branchA: 'Railgun Perfurante: feixe hipersônico atravessa toda a linha ignorando armadura.',
        branchB: 'Gauss Tripla: rajada rápida de 3 tiros perfurantes de médio alcance.',
      },
      levels: [
        { dmg: 64, range: 116, rate: 1.65, hp: 220, armorPierce: true, upgradeCost: 95, title: 'Railgun Mk-I' },
        { dmg: 110, range: 130, rate: 1.50, hp: 340, armorPierce: true, upgradeCost: 155, title: 'Railgun G-II' },
      ],
      branches: {
        a: { title: 'Railgun Perfurante', short: 'PERFURANTE', badge: 'Atravessa', desc: 'Raio perfura todos na linha (100% AP)', cost: 165, dmg: 175, range: 152, rate: 1.60, hp: 480, armorPierce: true, pierceLine: true },
        b: { title: 'Gauss Tripla', short: 'GAUSS 3x', badge: 'Rajada 3x', desc: 'Dispara rajadas rápidas de 3 tiros AP', cost: 160, dmg: 58, range: 116, rate: 0.72, hp: 460, armorPierce: true, burst: 3 },
      },
    },
    sam: {
      id: 'sam', name: 'Bateria SAM', short: 'SAM AR', cost: 95, color: '#22c55e',
      desc: 'Mísseis teleguiados especialistas em abater Kaijus voadores (+100% AR).', canAir: true,
      dossier: {
        code: 'MONARCH SAM-9', role: 'Especialista Antiaéreo',
        lore: 'Bateria defensiva equipada com radares térmicos capazes de travar em Warbats, Rodan, King Ghidorah e Destoroyah em pleno voo.',
        branchA: 'Enxame Stinger: lança 4 micromísseis teleguiados simultâneos.',
        branchB: 'Caça-Titã EMP: míssil gigante que quebra regeneração e retarda voadores.',
      },
      levels: [
        { dmg: 24, range: 88, rate: 0.85, hp: 165, airBonus: 2.0, upgradeCost: 75, title: 'SAM Mk-I' },
        { dmg: 40, range: 100, rate: 0.75, hp: 255, airBonus: 2.1, upgradeCost: 130, title: 'SAM Interceptor' },
      ],
      branches: {
        a: { title: 'Enxame Stinger', short: 'STINGER 4x', badge: '4 Mísseis', desc: 'Lança 4 mísseis teleguiados por vez', cost: 140, dmg: 32, range: 108, rate: 0.92, hp: 370, airBonus: 2.0, multiShot: 4 },
        b: { title: 'Caça-Titã EMP', short: 'CAÇA-TITÃ', badge: 'Anti-Regen', desc: 'Dano extremo em voadores + anula cura', cost: 145, dmg: 92, range: 126, rate: 1.25, hp: 390, airBonus: 2.4, antiRegenDur: 5.0, slow: 0.35, slowDur: 2.5 },
      },
    },
    radar: {
      id: 'radar', name: 'Radar Monarch', short: 'RADAR', cost: 135, color: '#fde047',
      desc: 'Acelera torres vizinhas (+22%) e gera +20⚡ ao fim de cada onda.', canAir: true,
      dossier: {
        code: 'MONARCH C&C HUB', role: 'Suporte Tático & Economia',
        lore: 'Estação de comando e energia que coordena disparos das torres próximas e extrai energia geotérmica entre ondas.',
        branchA: 'Comando ORCA: aura gigante (+42% cadência e +16 alcance) + marca inimigos.',
        branchB: 'Reator Hollow: gera +65⚡ por onda e dispara feixes defensivos de plasma.',
      },
      levels: [
        { dmg: 10, range: 68, rate: 1.15, hp: 170, buffRange: 62, buffMult: 1.22, rangeBonus: 6, waveIncome: 20, upgradeCost: 95, title: 'Radar Tático' },
        { dmg: 16, range: 76, rate: 1.0, hp: 265, buffRange: 74, buffMult: 1.30, rangeBonus: 10, waveIncome: 35, upgradeCost: 145, title: 'Estação Monarch' },
      ],
      branches: {
        a: { title: 'Comando ORCA', short: 'COMANDO', badge: '+42% Buff', desc: 'Aura gigante (+42% vel, +16 alc) + Marca', cost: 150, dmg: 22, range: 92, rate: 0.85, hp: 390, buffRange: 96, buffMult: 1.42, rangeBonus: 16, waveIncome: 35, vuln: 0.25, vulnDur: 3.5 },
        b: { title: 'Reator Hollow', short: 'REATOR ⚡', badge: '+65⚡/Onda', desc: 'Gera +65⚡ por onda + Plasma defensivo', cost: 155, dmg: 48, range: 88, rate: 0.55, hp: 410, buffRange: 74, buffMult: 1.30, rangeBonus: 10, waveIncome: 65 },
      },
    },
  };

  MKD.TOWER_ORDER = ['maser', 'cryo', 'orca', 'railgun', 'sam', 'radar'];

  // ==================== 4 EVOLVING TITAN HEROES (2 SELECTABLE SKILLS EACH!) ====================
  MKD.HEROES = {
    godzilla: {
      id: 'godzilla', name: 'Godzilla', title: 'Rei dos Monstros', code: 'TITANUS GOJIRA', color: '#38bdf8',
      spriteKey: 'hero_godzilla',
      hp: 620, dmg: 38, rate: 0.92, range: 38, aggroRange: 95, speed: 44, flying: false, canAir: true, respawnCd: 18,
      tierNames: ['Godzilla Desperto (Nv.1)', 'Godzilla Alfa (Nv.3)', 'Godzilla Evoluído (Nv.6)', 'BURNING GODZILLA (Nv.10)'],
      skills: {
        a: {
          id: 'atomic_breath', name: 'SOPRO ATÔMICO', cd: 15,
          desc: 'Feixe termonuclear perfurante em linha reta que ignora 100% da armadura.',
        },
        b: {
          id: 'thermo_pulse', name: 'PULSO TERMONUCLEAR', cd: 17,
          desc: 'Explosão nuclear em 360° que incinera hordas próximas e aplica +35% vulnerabilidade.',
        },
      },
      lore: 'Começa como Predador Desperto e evolui através da radiação até a forma suprema Burning Godzilla no Nível 10.',
    },
    kong: {
      id: 'kong', name: 'Kong', title: 'Guardião da Terra Oca', code: 'TITANUS KONG', color: '#f59e0b',
      spriteKey: 'hero_kong',
      hp: 560, dmg: 44, rate: 0.88, range: 34, splash: 28, aggroRange: 105, speed: 58, flying: false, canAir: true, respawnCd: 16,
      tierNames: ['Kong da Ilha (Nv.1)', 'Kong do Machado (Nv.3)', 'Kong B.E.A.S.T (Nv.6)', 'REI KONG IMPERIAL (Nv.10)'],
      skills: {
        a: {
          id: 'seismic_slam', name: 'IMPACTO SÍSMICO', cd: 14,
          desc: 'Salta no grupo de inimigos esmagando o chão com dano em área e atordoamento (2.6s).',
        },
        b: {
          id: 'beast_fury', name: 'FÚRIA B.E.A.S.T', cd: 16,
          desc: 'Arremessa o Machado Atômico perfurante + entra em fúria por 6s (+75% vel e roubo de vida).',
        },
      },
      lore: 'Começa lutando com os punhos na Ilha da Caveira, forja o Machado Dorsal, equipa a Manopla B.E.A.S.T e ascende a Rei Imperial.',
    },
    shimo: {
      id: 'shimo', name: 'Shimo', title: 'Titã do Gelo Primordial', code: 'TITANUS SHIMO', color: '#a5f3fc',
      spriteKey: 'hero_shimo',
      hp: 760, dmg: 30, rate: 1.0, range: 42, slow: 0.48, slowDur: 2.5, aggroRange: 90, speed: 40, flying: false, canAir: true, respawnCd: 20,
      tierNames: ['Shimo Adormecida (Nv.1)', 'Despertar Glacial (Nv.3)', 'Armadura Cristalina (Nv.6)', 'SHIMO AURORA BOREAL (Nv.10)'],
      skills: {
        a: {
          id: 'ice_age_nova', name: 'ERA GLACIAL 360°', cd: 17,
          desc: 'Tempestade congelante em área gigante que congela todos os Kaijus próximos em gelo sólido.',
        },
        b: {
          id: 'frostbite_beam', name: 'SOPRO GLACIAL', cd: 14,
          desc: 'Feixe glacial perfurante de longo alcance que congela fileiras e aplica Quebra-Gelo (+30% dano).',
        },
      },
      lore: 'Desperta de sua carapaça cinza ancestral, forja uma armadura de cristais cianos no Nv.6 e ascende à forma prismática Aurora Boreal no Nv.10.',
    },
    mothra: {
      id: 'mothra', name: 'Mothra', title: 'Rainha dos Monstros', code: 'TITANUS MOSURA', color: '#fde047',
      spriteKey: 'hero_mothra',
      hp: 430, dmg: 28, rate: 0.65, range: 74, airBonus: 1.75, aggroRange: 115, speed: 68, flying: true, canAir: true, respawnCd: 15,
      tierNames: ['Mothra Recém-Nascida (Nv.1)', 'Asas Solares (Nv.3)', 'Rainha Bioluminescente (Nv.6)', 'MOTHRA SERAFIM CELESTIAL (Nv.10)'],
      skills: {
        a: {
          id: 'divine_light', name: 'LUZ DIVINA', cd: 15,
          desc: 'Onda solar que causa dano em área, cura 45% do HP de Mothra e acelera torres (+55% vel por 6.5s).',
        },
        b: {
          id: 'silk_repair', name: 'TEIA & RECONSTRUÇÃO', cd: 16,
          desc: 'Imobiliza todos os Kaijus em área com teia de seda e repara +45% de HP de todas as torres humanas!',
        },
      },
      lore: 'Emerge com asas âmbar compactas, desdobra asas solares no Nv.3, assume bioluminescência turquesa no Nv.6 e ascende a Serafim de 6 asas douradas no Nv.10.',
    },
  };

  MKD.HERO_ORDER = ['godzilla', 'kong', 'shimo', 'mothra'];

  // ==================== 11 ENEMIES (NOW ATTACK TOWERS + GIVE HERO XP!) ====================
  MKD.ENEMIES = {
    skullcrawler: {
      id: 'skullcrawler', name: 'Skullcrawler', hp: 58, speed: 38, reward: 12, xp: 16, damage: 1, heroDmg: 12, towerDmg: 16, towerRange: 34, flying: false, size: 16, scale: 1,
      dossier: { code: 'CRANIUM REPTANT', threat: 'CLASSE I', color: '#94a3b8', traits: 'Terrestre • Rápido • Morde Torres', weakness: 'Maser (Arco Tesla) e ORCA', lore: 'Predadores subterrâneos vorazes da Ilha da Caveira que atacam tanto o Herói quanto torres próximas.' },
    },
    warbat: {
      id: 'warbat', name: 'Warbat', hp: 82, speed: 35, reward: 16, xp: 22, damage: 1, heroDmg: 15, towerDmg: 18, towerRange: 40, flying: true, size: 16, scale: 1,
      dossier: { code: 'NOZUKIS / WARBAT', threat: 'CLASSE II', color: '#f97316', traits: 'Voador • Imune à ORCA', weakness: 'Bateria SAM e Mothra', lore: 'Serpentes aladas gigantes da Terra Oca que mergulham sobre torres antiaéreas.' },
    },
    muto_male: {
      id: 'muto_male', name: 'MUTO Macho', hp: 108, speed: 44, reward: 20, xp: 28, damage: 2, heroDmg: 18, towerDmg: 22, towerRange: 46, flying: true, emp: true, size: 16, scale: 1,
      dossier: { code: 'JINSHIN-MUSHI (M)', threat: 'CLASSE III', color: '#ef4444', traits: 'Voador • Pulso EMP (Atordoa e Danifica Torres)', weakness: 'Bateria SAM (Stinger) e Cryo', lore: 'Parasita voador capaz de emitir pulsos EMP que paralisam e danificam defesas humanas.' },
    },
    muto_female: {
      id: 'muto_female', name: 'MUTO Fêmea', hp: 245, speed: 23, reward: 28, xp: 40, damage: 3, heroDmg: 26, towerDmg: 36, towerRange: 38, flying: false, armor: 0.22, size: 18, scale: 1.05,
      dossier: { code: 'JINSHIN-MUSHI (F)', threat: 'CLASSE III', color: '#dc2626', traits: 'Blindagem 22% • Demolidora de Torres', weakness: 'Bunker Railgun (Ignora Armadura)', lore: 'Colosso terrestre blindado que esmaga estruturas humanas ao longo da rota.' },
    },
    rodan: {
      id: 'rodan', name: 'Rodan', hp: 195, speed: 52, reward: 35, xp: 45, damage: 3, heroDmg: 28, towerDmg: 32, towerRange: 48, flying: true, fireTrail: true, size: 18, scale: 1.1,
      dossier: { code: 'TITANUS RODAN', threat: 'CLASSE IV', color: '#f97316', traits: 'Voador Supersônico • Incendeia Torres', weakness: 'SAM Caça-Titã + Cryo-32', lore: 'O Demônio de Fogo nascido do vulcão Isla de Mara. Suas rajadas térmicas castigam torres próximas.' },
    },
    skar_king: {
      id: 'skar_king', name: 'Skar King', hp: 390, speed: 34, reward: 48, xp: 62, damage: 4, heroDmg: 36, towerDmg: 42, towerRange: 44, flying: false, size: 18, scale: 1.12,
      dossier: { code: 'TIRANO DA TERRA OCA', threat: 'CLASSE IV', color: '#ef4444', traits: 'Ágil • Chicote de Ossos contra Torres/Heróis', weakness: 'Kong + Cryo Quebra-Gelo + Railgun', lore: 'Líder cruel dos Grandes Símios da Terra Oca, usa seu chicote de ossos para destruir fortificações.' },
    },
    destoroyah_agg: {
      id: 'destoroyah_agg', name: 'Destoroyah Agregado', hp: 180, speed: 48, reward: 24, xp: 30, damage: 2, heroDmg: 22, towerDmg: 28, towerRange: 36, flying: false, size: 16, scale: 1,
      dossier: { code: 'MICRO-OXYGEN AGREGADO', threat: 'CLASSE IV', color: '#db2777', traits: 'Enxame Veloz • Corrói Torres', weakness: 'ORCA Salva Dupla e Shimo', lore: 'Colônias crustáceas mutantes nascidas do Destruidor de Oxigênio que corroem torres humanas.' },
    },
    gigan: {
      id: 'gigan', name: 'GIGAN', hp: 980, speed: 35, reward: 140, xp: 190, damage: 6, heroDmg: 48, towerDmg: 68, towerRange: 56, flying: false, boss: true, giganLaser: true, armor: 0.18, size: 32, scale: 1.18,
      dossier: { code: 'CYBER-KAIJU GIGAN', threat: 'CLASSE V • MINI-CHEFE', color: '#14b8a6', traits: 'Colossal • Serra Abdominal • Visor Laser Destrutivo', weakness: 'Cryo Zero Absoluto + Railgun', lore: 'Assassino cibernético alienígena cujo visor laser destrói e paralisa torres humanas rapidamente.' },
    },
    mechagodzilla: {
      id: 'mechagodzilla', name: 'MECHAGODZILLA', hp: 1350, speed: 20, reward: 165, xp: 240, damage: 8, heroDmg: 58, towerDmg: 78, towerRange: 64, flying: false, boss: true, emp: true, armor: 0.25, size: 36, scale: 1.2,
      dossier: { code: 'APEX MECHA-01', threat: 'CLASSE V • CHEFE', color: '#cbd5e1', traits: 'Blindagem 25% • Proton Scream Demolidor', weakness: 'Railgun Perfurante + Herói Evoluído', lore: 'Construído pela Apex Cybernetics. Seu Proton Scream devasta bunkers e paralisa sistemas Monarch.' },
    },
    ghidorah: {
      id: 'ghidorah', name: 'KING GHIDORAH (MONSTRO ZERO)', hp: 2900, speed: 17, reward: 320, xp: 380, damage: 15, heroDmg: 72, towerDmg: 95, towerRange: 72, flying: true, boss: true, regen: 18, size: 48, scale: 1.2,
      dossier: { code: 'MONSTRO ZERO', threat: 'CLASSE ÔMEGA • CHEFE', color: '#f59e0b', traits: 'Colossal Voador • Raios Gravitacionais em Torres • Regeneração', weakness: 'SAM Caça-Titã + Herói Nv.6–10', lore: 'Dragão tricéfalo cujos raios gravitacionais pulverizam torres inteiras se não for contido a tempo.' },
    },
    destoroyah: {
      id: 'destoroyah', name: 'DESTOROYAH (FORMA FINAL)', hp: 4600, speed: 16, reward: 500, xp: 520, damage: 20, heroDmg: 88, towerDmg: 115, towerRange: 76, flying: true, boss: true, armor: 0.24, microOxygen: true, splitOnHalf: true, size: 48, scale: 1.25,
      dossier: { code: 'DEMÔNIO DO MICRO-OXIGÊNIO', threat: 'CLASSE ÔMEGA+ • CHEFE FINAL', color: '#f43f5e', traits: 'Colossal • Blindagem 24% • Pulso Micro-O₂ (Destrói Torres) • Divide aos 50%', weakness: 'Herói Nv.10 ULTIMATE + Railgun + Mothra Teia', lore: 'Encarnação viva do Destruidor de Oxigênio. Seus pulsos destrutivos desintegram fortificações humanas.' },
    },
  };

  MKD.ENEMY_ORDER = ['skullcrawler','warbat','muto_male','muto_female','rodan','skar_king','destoroyah_agg','gigan','mechagodzilla','ghidorah','destoroyah'];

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

  // ==================== NIGHTMARE MODE UNIQUE ENEMY MECHANICS ====================
  MKD.NIGHTMARE_TRAITS = [
    {
      id: 'enrage', icon: '🔥', name: 'Fúria Alfa (< 40% HP)', color: '#ef4444',
      desc: 'Ao cair abaixo de 40% da vida, Kaijus Nightmare entram em fúria carmesim: +38% velocidade de movimento e +35% cadência de ataque contra torres e Titã Herói.',
    },
    {
      id: 'shield', icon: '🛡️', name: 'Escudo Termonuclear', color: '#a855f7',
      desc: 'Elites pesados e Chefões surgem com barreira de energia absorvedora (22–30% do HP) que bloqueia lentidão/congelamento até ser quebrada. Chefões recarregam 40% do escudo periodicamente!',
    },
    {
      id: 'volatile', icon: '☢️', name: 'Ruptura Radioativa', color: '#84cc16',
      desc: 'Kaijus voláteis detonam uma onda radioativa ao morrer, danificando torres humanas próximas e o Titã Herói. Mantenha reparos e posicionamento inteligente!',
    },
    {
      id: 'split', icon: '🥚', name: 'Enxame Parasita', color: '#f97316',
      desc: 'MUTO Fêmea e Skar King liberam 2 parasitas rápidos ao morrer, e King Ghidorah libera Warbats aos 50% de vida direto na rota atual.',
    },
    {
      id: 'jammer', icon: '⚡', name: 'Interferência EMP', color: '#38bdf8',
      desc: 'Elites e Chefões emitem faíscas EMP periodicamente em andamento, sobrecarregando e paralisando por 1.2s a torre humana mais próxima.',
    },
  ];

  // ==================== 6 MAPS (2 PER DIFFICULTY, 3 WITH DUAL-LANE PATHS + NIGHTMARE CATACLYSMS!) ====================
  MKD.MAPS = [
    {
      id: 'tokyo', name: 'Baía de Tóquio', difficulty: 'normal', diffLabel: 'Normal', diffScale: 1.0,
      subtitle: 'Noite Neon • 1 Rota • Normal', startEnergy: 195, startLives: 20,
      theme: { bg: '#0b1220', ground1: '#1a2538', ground2: '#141d2e', path1: '#2d3748', path2: '#374151', pathBorder: '#0ea5e9', water: '#082f49', waterHi: '#0284c7', accent: '#38bdf8' },
      nightmareTheme: { bg: '#04070e', ground1: '#101422', ground2: '#0b0e18', path1: '#1f2333', path2: '#272b3d', pathBorder: '#ef4444', water: '#041424', waterHi: '#38bdf8', accent: '#ef4444' },
      nightmare: {
        weather: 'storm', name: 'Tempestade Torrencial EMP', badge: '🌧 CHUVA + RAIOS',
        desc: 'Chuva torrencial incessante, relâmpagos rasgando a baía e apagão elétrico.',
        tint: 'rgba(15, 23, 52, 0.24)', vignette: 'rgba(220, 38, 38, 0.32)',
      },
      paths: [[[0,2],[5,2],[5,8],[10,8],[10,2],[15,2],[15,6],[19,6]]],
      waypoints: [[0,2],[5,2],[5,8],[10,8],[10,2],[15,2],[15,6],[19,6]],
      heroSpawn: [10, 5],
      waterTiles: [[0,9],[1,9],[2,9],[3,9],[0,10],[1,10],[2,10],[3,10],[4,10],[16,9],[17,9],[18,9],[19,9],[16,10],[17,10],[18,10],[19,10]],
      decor: [
        { type: 'tokyo_tower', c: 17, r: 0 }, { type: 'helipad', c: 7, r: 0 }, { type: 'billboard', c: 12, r: 0 },
        { type: 'building', c: 1, r: 0 }, { type: 'building', c: 2, r: 0 }, { type: 'building', c: 18, r: 1 },
        { type: 'billboard', c: 7, r: 4 }, { type: 'building', c: 12, r: 5 }, { type: 'helipad', c: 2, r: 5 },
        { type: 'building', c: 17, r: 8 }, { type: 'rubble', c: 12, r: 9 }, { type: 'park', c: 8, r: 10 }, { type: 'rubble', c: 1, r: 4 },
      ],
    },
    {
      id: 'sf_bridge', name: 'Ponte Golden Gate', difficulty: 'normal', diffLabel: 'Normal', diffScale: 1.06,
      subtitle: 'Baía de São Francisco • 2 Rotas • Normal', startEnergy: 215, startLives: 20,
      theme: { bg: '#0c1824', ground1: '#233242', ground2: '#1c2937', path1: '#3b3e47', path2: '#464a54', pathBorder: '#f97316', water: '#0c4a6e', waterHi: '#38bdf8', accent: '#fb923c' },
      nightmareTheme: { bg: '#160708', ground1: '#261416', ground2: '#1d0f11', path1: '#362122', path2: '#41282a', pathBorder: '#ef4444', water: '#2a0a12', waterHi: '#f97316', accent: '#ef4444' },
      nightmare: {
        weather: 'meteors', name: 'Chuva de Meteoros Carmesim', badge: '☄ METEOROS',
        desc: 'Céu vermelho-sangue e meteoros incandescentes caindo sobre a ponte e o porto!',
        tint: 'rgba(127, 29, 29, 0.22)', vignette: 'rgba(239, 68, 68, 0.36)',
      },
      paths: [
        [[0,2],[7,2],[7,5],[14,5],[19,5]],
        [[0,8],[5,8],[5,9],[11,9],[11,5],[19,5]],
      ],
      waypoints: [[0,2],[7,2],[7,5],[14,5],[19,5]],
      heroSpawn: [9, 5],
      waterTiles: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[2,1],[3,1],
        [0,10],[1,10],[2,10],[14,9],[15,9],[16,9],[17,9],[18,9],[19,9],[14,10],[15,10],[16,10],[17,10],[18,10],[19,10],
      ],
      decor: [
        { type: 'golden_gate', c: 4, r: 1 }, { type: 'golden_gate', c: 9, r: 1 }, { type: 'golden_gate', c: 14, r: 1 },
        { type: 'helipad', c: 10, r: 1 }, { type: 'building', c: 12, r: 0 }, { type: 'building', c: 13, r: 0 },
        { type: 'building', c: 17, r: 0 }, { type: 'building', c: 18, r: 0 }, { type: 'building', c: 17, r: 2 },
        { type: 'building', c: 18, r: 2 }, { type: 'lighthouse', c: 1, r: 9 }, { type: 'carrier', c: 15, r: 8 },
        { type: 'rubble', c: 1, r: 5 }, { type: 'park', c: 3, r: 6 }, { type: 'billboard', c: 9, r: 7 },
      ],
    },
    {
      id: 'skull', name: 'Ilha da Caveira', difficulty: 'hard', diffLabel: 'Difícil', diffScale: 1.18,
      subtitle: 'Selva Tempestuosa • 1 Rota • Difícil', startEnergy: 215, startLives: 18,
      theme: { bg: '#08180e', ground1: '#143321', ground2: '#1a3f28', path1: '#4d3623', path2: '#5c422c', pathBorder: '#785a40', water: '#0c3b3a', waterHi: '#14b8a6', accent: '#22c55e' },
      nightmareTheme: { bg: '#180906', ground1: '#26140d', ground2: '#2e180f', path1: '#3d2217', path2: '#4c2a1b', pathBorder: '#f97316', water: '#7c2d12', waterHi: '#facc15', accent: '#f97316' },
      nightmare: {
        weather: 'lava', name: 'Erupção & Fissuras de Lava', badge: '🌋 LAVA + CINZAS',
        desc: 'O vulcão despertou! Rachaduras de magma jorram lava e cinzas cobrem a selva.',
        tint: 'rgba(154, 52, 18, 0.22)', vignette: 'rgba(234, 88, 12, 0.36)',
        fissures: [[2,3],[6,4],[11,4],[12,7],[4,7],[16,3],[7,8]],
      },
      paths: [[[0,5],[3,5],[3,2],[9,2],[9,9],[14,9],[14,4],[19,4]]],
      waypoints: [[0,5],[3,5],[3,2],[9,2],[9,9],[14,9],[14,4],[19,4]],
      heroSpawn: [9, 5],
      waterTiles: [[0,0],[1,0],[0,1],[17,8],[18,8],[19,8],[17,9],[18,9],[19,9],[18,10],[19,10]],
      decor: [
        { type: 'skull', c: 6, r: 5 }, { type: 'skull', c: 12, r: 2 }, { type: 'totem', c: 5, r: 0 }, { type: 'totem', c: 12, r: 6 },
        { type: 'ruins', c: 16, r: 1 }, { type: 'ruins', c: 1, r: 8 }, { type: 'tree', c: 1, r: 2 }, { type: 'tree', c: 11, r: 0 },
        { type: 'tree', c: 5, r: 8 }, { type: 'tree', c: 6, r: 9 }, { type: 'tree', c: 16, r: 6 }, { type: 'bones', c: 7, r: 7 },
      ],
    },
    {
      id: 'hongkong', name: 'Hong Kong Neon', difficulty: 'hard', diffLabel: 'Difícil', diffScale: 1.24,
      subtitle: 'Metrópole Cyberpunk • 2 Rotas • Difícil', startEnergy: 230, startLives: 18,
      theme: { bg: '#09091a', ground1: '#151933', ground2: '#1b1f3f', path1: '#262b44', path2: '#313757', pathBorder: '#f472b6', water: '#092440', waterHi: '#22d3ee', accent: '#f472b6' },
      nightmareTheme: { bg: '#080312', ground1: '#140c24', ground2: '#1a0e2c', path1: '#221536', path2: '#2a1a42', pathBorder: '#ef4444', water: '#1a0624', waterHi: '#f43f5e', accent: '#f43f5e' },
      nightmare: {
        weather: 'plasma_blackout', name: 'Apagão & Tempestade de Plasma', badge: '⚡ PLASMA + APAGÃO',
        desc: 'Curto-circuito geral! Raios de plasma rasgam os arranha-céus sob chuva ácida neon.',
        tint: 'rgba(88, 28, 135, 0.22)', vignette: 'rgba(225, 29, 72, 0.35)',
      },
      paths: [
        [[0,1],[5,1],[5,4],[12,4],[12,2],[16,2],[16,5],[19,5]],
        [[0,9],[5,9],[5,6],[12,6],[12,9],[16,9],[16,5],[19,5]],
      ],
      waypoints: [[0,1],[5,1],[5,4],[12,4],[12,2],[16,2],[16,5],[19,5]],
      heroSpawn: [9, 5],
      waterTiles: [[0,4],[0,5],[0,6],[1,5],[18,0],[19,0],[19,1],[18,10],[19,10],[19,9]],
      decor: [
        { type: 'hk_tower', c: 7, r: 0 }, { type: 'hk_tower', c: 8, r: 0 }, { type: 'hk_tower', c: 14, r: 0 },
        { type: 'hk_tower', c: 18, r: 2 }, { type: 'hk_tower', c: 18, r: 8 }, { type: 'hk_tower', c: 7, r: 10 },
        { type: 'hk_tower', c: 8, r: 10 }, { type: 'neon_sign', c: 3, r: 3 }, { type: 'neon_sign', c: 3, r: 7 },
        { type: 'neon_sign', c: 14, r: 4 }, { type: 'neon_sign', c: 14, r: 7 }, { type: 'neon_sign', c: 10, r: 1 },
        { type: 'helipad', c: 2, r: 5 }, { type: 'helipad', c: 14, r: 5 }, { type: 'building', c: 10, r: 0 }, { type: 'building', c: 10, r: 10 },
      ],
    },
    {
      id: 'hollow', name: 'Terra Oca', difficulty: 'titan', diffLabel: 'Titã', diffScale: 1.34,
      subtitle: 'Cristais de Energia • 1 Rota • Titã', startEnergy: 235, startLives: 16,
      theme: { bg: '#100820', ground1: '#1d1336', ground2: '#251845', path1: '#352059', path2: '#442870', pathBorder: '#e879f9', water: '#0c3b66', waterHi: '#38bdf8', accent: '#f472b6' },
      nightmareTheme: { bg: '#130414', ground1: '#230b29', ground2: '#2b0e33', path1: '#3d1547', path2: '#4c1a57', pathBorder: '#fbbf24', water: '#3b0764', waterHi: '#f472b6', accent: '#fbbf24' },
      nightmare: {
        weather: 'gravity_rift', name: 'Colapso Gravitacional', badge: '🌀 FENDAS + ANTIMATÉRIA',
        desc: 'A gravidade inverteu! Fendas de antimatéria rasgam o chão e rochas levitam no ar.',
        tint: 'rgba(107, 33, 168, 0.22)', vignette: 'rgba(217, 70, 239, 0.34)',
        fissures: [[3,3],[6,7],[10,4],[12,6],[15,2],[15,9]],
      },
      paths: [[[0,1],[4,1],[4,5],[1,5],[1,9],[8,9],[8,3],[13,3],[13,8],[17,8],[17,5],[19,5]]],
      waypoints: [[0,1],[4,1],[4,5],[1,5],[1,9],[8,9],[8,3],[13,3],[13,8],[17,8],[17,5],[19,5]],
      heroSpawn: [8, 6],
      waterTiles: [[10,0],[11,0],[12,0],[11,1],[15,0],[16,0],[16,1]],
      decor: [
        { type: 'monolith', c: 6, r: 1 }, { type: 'monolith', c: 10, r: 6 }, { type: 'crystal', c: 5, r: 7 }, { type: 'crystal', c: 15, r: 4 },
        { type: 'crystal', c: 18, r: 2 }, { type: 'crystal', c: 2, r: 3 }, { type: 'crystal_pink', c: 11, r: 9 }, { type: 'crystal_pink', c: 18, r: 9 },
        { type: 'rune_stone', c: 6, r: 5 }, { type: 'rune_stone', c: 15, r: 6 },
      ],
    },
    {
      id: 'antarctica', name: 'Posto 32: Antártida', difficulty: 'titan', diffLabel: 'Titã', diffScale: 1.40,
      subtitle: 'Geleira Monarch • 2 Rotas • Titã', startEnergy: 250, startLives: 16,
      theme: { bg: '#071524', ground1: '#1d364d', ground2: '#24415c', path1: '#3b5875', path2: '#486a8a', pathBorder: '#a5f3fc', water: '#082f49', waterHi: '#7dd3fc', accent: '#7dd3fc' },
      nightmareTheme: { bg: '#090918', ground1: '#132033', ground2: '#182840', path1: '#26364d', path2: '#2f415c', pathBorder: '#f59e0b', water: '#1e1026', waterHi: '#fbbf24', accent: '#f59e0b' },
      nightmare: {
        weather: 'blizzard_abyss', name: 'Zero Absoluto & Fissuras Abissais', badge: '❄ NEVASCA + MAGMA',
        desc: 'Nevasca extrema, aurora boreal sangrenta e rachaduras douradas sob o gelo!',
        tint: 'rgba(12, 74, 110, 0.22)', vignette: 'rgba(245, 158, 11, 0.34)',
        fissures: [[2,5],[7,3],[8,7],[13,4],[13,8],[17,2]],
      },
      paths: [
        [[0,2],[4,2],[4,4],[9,4],[9,1],[15,1],[15,5],[19,5]],
        [[0,9],[6,9],[6,6],[11,6],[11,9],[15,9],[15,5],[19,5]],
      ],
      waypoints: [[0,2],[4,2],[4,4],[9,4],[9,1],[15,1],[15,5],[19,5]],
      heroSpawn: [12, 5],
      waterTiles: [
        [0,0],[1,0],[2,0],[3,0],[17,0],[18,0],[19,0],[18,1],[19,1],
        [17,9],[18,9],[19,9],[17,10],[18,10],[19,10],
      ],
      decor: [
        { type: 'frozen_titan', c: 12, r: 3 }, { type: 'frozen_titan', c: 2, r: 6 },
        { type: 'polar_radar', c: 7, r: 1 }, { type: 'polar_radar', c: 13, r: 7 }, { type: 'polar_radar', c: 17, r: 3 },
        { type: 'monarch_camp', c: 11, r: 3 }, { type: 'monarch_camp', c: 3, r: 7 }, { type: 'monarch_camp', c: 17, r: 7 },
        { type: 'ice_spire', c: 6, r: 0 }, { type: 'ice_spire', c: 14, r: 0 }, { type: 'ice_spire', c: 1, r: 4 },
        { type: 'ice_spire', c: 8, r: 8 }, { type: 'ice_spire', c: 4, r: 10 }, { type: 'ice_spire', c: 13, r: 10 },
      ],
    },
  ];

  MKD.getMapPaths = function (mapDef) {
    if (mapDef.paths && mapDef.paths.length > 0) return mapDef.paths;
    return [mapDef.waypoints];
  };

  MKD.buildMapGrid = function (mapDef) {
    const grid = [];
    for (let r = 0; r < MKD.ROWS; r++) grid[r] = new Array(MKD.COLS).fill(0);
    const paths = MKD.getMapPaths(mapDef);
    for (const wps of paths) {
      for (let i = 0; i < wps.length - 1; i++) {
        let [c1, r1] = wps[i], [c2, r2] = wps[i + 1], dc = Math.sign(c2 - c1), dr = Math.sign(r2 - r1), c = c1, r = r1;
        while (true) {
          if (r >= 0 && r < MKD.ROWS && c >= 0 && c < MKD.COLS) grid[r][c] = 1;
          if (c === c2 && r === r2) break;
          c += dc; r += dr;
        }
      }
    }
    for (const [wc, wr] of mapDef.waterTiles || []) if (grid[wr] && grid[wr][wc] === 0) grid[wr][wc] = 2;
    for (const d of mapDef.decor || []) if (grid[d.r] && grid[d.r][d.c] === 0) grid[d.r][d.c] = 3;
    return grid;
  };

  MKD.renderMapCanvas = function (mapDef, grid, isNightmare) {
    const canvas = document.createElement('canvas');
    canvas.width = MKD.W; canvas.height = MKD.H;
    const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
    const T = MKD.TILE;
    const th = (isNightmare && mapDef.nightmareTheme) ? mapDef.nightmareTheme : mapDef.theme;
    let seed = mapDef.id.charCodeAt(0) * 997 + mapDef.id.length * 131 + (isNightmare ? 77 : 13);
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    for (let r = 0; r < MKD.ROWS; r++) {
      for (let c = 0; c < MKD.COLS; c++) {
        const x = c * T, y = r * T, cell = grid[r][c];
        const upPath = r > 0 && grid[r - 1][c] === 1, dnPath = r < MKD.ROWS - 1 && grid[r + 1][c] === 1;
        const lfPath = c > 0 && grid[r][c - 1] === 1, rtPath = c < MKD.COLS - 1 && grid[r][c + 1] === 1;

        if (cell === 1) {
          ctx.fillStyle = (r + c) % 2 === 0 ? th.path1 : th.path2; ctx.fillRect(x, y, T, T);
          for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.24)' : 'rgba(255,255,255,0.06)';
            ctx.fillRect(x + 2 + Math.floor(rand() * (T - 4)), y + 2 + Math.floor(rand() * (T - 4)), 2, 1);
          }
          if (mapDef.id === 'tokyo' || mapDef.id === 'sf_bridge' || mapDef.id === 'hongkong') {
            const isCorner = (upPath || dnPath) && (lfPath || rtPath);
            const stripeCol = mapDef.id === 'hongkong' ? (isNightmare ? '#f43f5e' : '#22d3ee') : (mapDef.id === 'sf_bridge' ? '#fb923c' : '#eab308');
            if (isCorner) {
              ctx.fillStyle = 'rgba(226,232,240,0.32)';
              for (let z = 4; z < 20; z += 4) ctx.fillRect(x + z, y + 4, 2, 16);
            } else if (lfPath || rtPath) {
              ctx.fillStyle = stripeCol; ctx.fillRect(x + 3, y + 11, 6, 2); ctx.fillRect(x + 15, y + 11, 6, 2);
            } else {
              ctx.fillStyle = stripeCol; ctx.fillRect(x + 11, y + 3, 2, 6); ctx.fillRect(x + 11, y + 15, 2, 6);
            }
            if (mapDef.id === 'sf_bridge' && r === 2 && c <= 7) {
              // Red Golden Gate suspension bridge deck railing along top lane!
              ctx.fillStyle = '#dc2626'; ctx.fillRect(x, y, T, 2); ctx.fillRect(x, y + T - 2, T, 2);
              ctx.fillStyle = '#f87171'; ctx.fillRect(x + 4, y + 1, 2, 1); ctx.fillRect(x + 16, y + 1, 2, 1);
            } else {
              ctx.fillStyle = '#0f172a';
              if (!upPath) ctx.fillRect(x, y, T, 2); if (!dnPath) ctx.fillRect(x, y + T - 2, T, 2);
              if (!lfPath) ctx.fillRect(x, y, 2, T); if (!rtPath) ctx.fillRect(x + T - 2, y, 2, T);
            }
          } else if (mapDef.id === 'skull') {
            ctx.fillStyle = isNightmare ? '#260c07' : '#3b2617';
            ctx.fillRect(x + 5, y + 7, 3, 2); ctx.fillRect(x + 14, y + 15, 4, 2);
            if ((r + c) % 3 === 0) { ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(x + 8, y + 9, 7, 6); ctx.fillRect(x + 7, y + 7, 2, 2); ctx.fillRect(x + 11, y + 6, 2, 2); ctx.fillRect(x + 14, y + 7, 2, 2); }
            ctx.fillStyle = isNightmare ? '#ea580c' : '#15803d';
            if (!upPath) { ctx.fillRect(x + 2, y, 5, 2); ctx.fillRect(x + 14, y, 6, 2); }
            if (!dnPath) { ctx.fillRect(x + 4, y + T - 2, 7, 2); ctx.fillRect(x + 16, y + T - 2, 5, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(15,10,30,0.45)'; ctx.fillRect(x, y + 12, T, 1); ctx.fillRect(x + 12, y, 1, T);
            ctx.fillStyle = (r + c) % 2 === 0 ? (isNightmare ? 'rgba(251,191,36,0.5)' : 'rgba(56,189,248,0.45)') : 'rgba(244,114,182,0.45)';
            ctx.fillRect(x + 9, y + 9, 6, 6); ctx.fillStyle = '#1d1336'; ctx.fillRect(x + 10, y + 10, 4, 4); ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x + 11, y + 11, 2, 2);
          } else if (mapDef.id === 'antarctica') {
            // Cracked glacier ice trail with Monarch beacon markers
            ctx.fillStyle = isNightmare ? 'rgba(245,158,11,0.35)' : 'rgba(186,230,253,0.32)';
            ctx.fillRect(x + 4, y + 6, 8, 1); ctx.fillRect(x + 11, y + 7, 1, 7); ctx.fillRect(x + 12, y + 14, 7, 1);
            ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x + 3, y + 18, 5, 2);
          }
          ctx.fillStyle = th.pathBorder;
          if (!upPath) ctx.fillRect(x, y, T, 1); if (!dnPath) ctx.fillRect(x, y + T - 1, T, 1);
          if (!lfPath) ctx.fillRect(x, y, 1, T); if (!rtPath) ctx.fillRect(x + T - 1, y, 1, T);
        } else if (cell === 2) {
          ctx.fillStyle = th.water; ctx.fillRect(x, y, T, T); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x, y, T, 3);
          ctx.fillStyle = th.waterHi; ctx.fillRect(x + 3, y + 6, 7, 1); ctx.fillRect(x + 12, y + 13, 8, 1); ctx.fillRect(x + 5, y + 19, 6, 1);
          if (mapDef.id === 'tokyo' || mapDef.id === 'sf_bridge' || mapDef.id === 'hongkong') {
            if (r > 0 && grid[r - 1][c] !== 2) { ctx.fillStyle = '#334155'; ctx.fillRect(x, y, T, 3); ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 2, y + 1, 4, 1); ctx.fillRect(x + 14, y + 1, 4, 1); }
            if ((r + c) % 3 === 0) { ctx.fillStyle = mapDef.id === 'hongkong' ? 'rgba(34,211,238,0.38)' : 'rgba(244,114,182,0.35)'; ctx.fillRect(x + 8, y + 10, 6, 2); }
          } else if (mapDef.id === 'skull' && !isNightmare && rand() > 0.45) {
            ctx.fillStyle = '#15803d'; ctx.fillRect(x + 6, y + 9, 6, 5); ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 7, y + 10, 4, 3); ctx.fillStyle = th.water; ctx.fillRect(x + 10, y + 11, 2, 1);
            if (rand() > 0.5) { ctx.fillStyle = '#f472b6'; ctx.fillRect(x + 8, y + 10, 2, 2); }
          } else if (mapDef.id === 'skull' && isNightmare) {
            // Boiling lava lake in Nightmare Skull Island!
            ctx.fillStyle = '#f97316'; ctx.fillRect(x + 4, y + 8, 8, 3); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 6, y + 9, 4, 1);
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(165,243,252,0.45)'; ctx.fillRect(x + 4, y + 10, 12, 2); ctx.fillStyle = 'rgba(244,114,182,0.35)'; ctx.fillRect(x + 8, y + 16, 10, 1);
          } else if (mapDef.id === 'antarctica') {
            // Floating ice floes in polar ocean
            ctx.fillStyle = isNightmare ? '#475569' : '#bae6fd'; ctx.fillRect(x + 4, y + 7, 9, 5);
            ctx.fillStyle = isNightmare ? '#94a3b8' : '#ffffff'; ctx.fillRect(x + 5, y + 8, 6, 2);
          }
          // Shoreline foam where water touches land/road!
          const foamCol = (mapDef.id === 'skull' && isNightmare) ? 'rgba(253,224,71,0.45)' : 'rgba(186,230,253,0.34)';
          ctx.fillStyle = foamCol;
          if (r > 0 && grid[r - 1][c] !== 2) ctx.fillRect(x, y, T, 2);
          if (r < MKD.ROWS - 1 && grid[r + 1][c] !== 2) ctx.fillRect(x, y + T - 2, T, 2);
          if (c > 0 && grid[r][c - 1] !== 2) ctx.fillRect(x, y, 2, T);
          if (c < MKD.COLS - 1 && grid[r][c + 1] !== 2) ctx.fillRect(x + T - 2, y, 2, T);
        } else {
          ctx.fillStyle = (r + c) % 2 === 0 ? th.ground1 : th.ground2; ctx.fillRect(x, y, T, T);
          if (mapDef.id === 'tokyo' || mapDef.id === 'sf_bridge' || mapDef.id === 'hongkong') {
            ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(x, y, T, 1); ctx.fillRect(x, y, 1, T);
            ctx.fillStyle = 'rgba(0,0,0,0.22)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 3 + Math.floor(rand() * 17), y + 3 + Math.floor(rand() * 17), 2, 1);
            if ((upPath || dnPath) && c % 3 === 1 && cell === 0) {
              ctx.fillStyle = mapDef.id === 'hongkong' ? 'rgba(244,114,182,0.22)' : 'rgba(56,189,248,0.18)';
              ctx.fillRect(x + 8, y + (upPath ? 1 : 17), 8, 5);
              ctx.fillStyle = mapDef.id === 'hongkong' ? '#f472b6' : '#a5f3fc';
              ctx.fillRect(x + 11, y + (upPath ? 2 : 19), 2, 2);
            }
          } else if (mapDef.id === 'skull') {
            ctx.fillStyle = isNightmare ? '#451a03' : '#15803d';
            for (let i = 0; i < 5; i++) ctx.fillRect(x + 2 + Math.floor(rand() * 18), y + 2 + Math.floor(rand() * 18), 2, 2);
            ctx.fillStyle = isNightmare ? '#9a3412' : '#22c55e';
            ctx.fillRect(x + 4 + Math.floor(rand() * 14), y + 4 + Math.floor(rand() * 14), 1, 2);
            if (rand() > 0.72) { ctx.fillStyle = isNightmare ? '#f97316' : (rand() > 0.5 ? '#fde047' : '#f97316'); ctx.fillRect(x + 5 + Math.floor(rand() * 12), y + 5 + Math.floor(rand() * 12), 2, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(139,92,246,0.12)'; ctx.fillRect(x + 2, y + 2, T - 4, 1);
            ctx.fillStyle = rand() > 0.5 ? 'rgba(56,189,248,0.35)' : 'rgba(244,114,182,0.35)';
            ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 2, 1); ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 1, 2);
          } else if (mapDef.id === 'antarctica') {
            ctx.fillStyle = isNightmare ? 'rgba(148,163,184,0.16)' : 'rgba(255,255,255,0.16)';
            ctx.fillRect(x + 2 + Math.floor(rand() * 14), y + 3 + Math.floor(rand() * 14), 5, 2);
            ctx.fillRect(x + 4 + Math.floor(rand() * 12), y + 12 + Math.floor(rand() * 8), 3, 1);
          }
        }
      }
    }

    // Multi-tile connected landmarks for cohesive environmental storytelling!
    if (mapDef.id === 'sf_bridge') {
      // Continuous Golden Gate catenary suspension cables connecting towers at c=4, 9, 14 (row 1)!
      const spans = [[0, 4], [4, 9], [9, 14], [14, 17]];
      for (const [cA, cB] of spans) {
        const xA = cA * T + 12, xB = cB * T + 12;
        const len = Math.max(1, xB - xA);
        for (let px = xA; px <= xB; px += 2) {
          const u = (px - xA) / len;
          const sag = Math.round(Math.sin(u * Math.PI) * 14);
          const cy = 1 * T + 5 + sag;
          ctx.fillStyle = '#070a12'; ctx.fillRect(px, cy - 1, 2, 3);
          ctx.fillStyle = isNightmare ? '#f87171' : '#ef4444'; ctx.fillRect(px, cy, 2, 1);
          if (px % 8 === 0) {
            // Vertical steel suspender cables down to the bridge road deck!
            ctx.fillStyle = isNightmare ? 'rgba(248,113,113,0.42)' : 'rgba(251,146,60,0.45)';
            ctx.fillRect(px, cy + 1, 1, Math.max(2, 2 * T - cy));
          }
        }
      }
    } else if (mapDef.id === 'hongkong') {
      // Glowing neon skybridge conduits spanning between upper/lower cyberpunk towers!
      const c1 = isNightmare ? 'rgba(244,63,94,0.48)' : 'rgba(34,211,238,0.48)';
      const c2 = isNightmare ? 'rgba(251,191,36,0.42)' : 'rgba(244,114,182,0.45)';
      ctx.fillStyle = '#070a12'; ctx.fillRect(8 * T, 0 * T + 9, 6 * T, 4); ctx.fillRect(8 * T, 10 * T + 10, 6 * T, 4);
      ctx.fillStyle = c1; ctx.fillRect(8 * T, 0 * T + 10, 6 * T, 1);
      ctx.fillStyle = c2; ctx.fillRect(8 * T, 10 * T + 11, 6 * T, 1);
    } else if (mapDef.id === 'hollow') {
      // Subtle bioluminescent energy ley-lines connecting crystal spires & monoliths
      const links = [[6, 1, 10, 6], [2, 3, 6, 5], [10, 6, 15, 4], [11, 9, 15, 6]];
      for (const [c1, r1, c2, r2] of links) {
        const x1 = c1 * T + 12, y1 = r1 * T + 12, x2 = c2 * T + 12, y2 = r2 * T + 12;
        const steps = 22;
        for (let i = 2; i < steps - 1; i++) {
          const lx = Math.round(x1 + (x2 - x1) * (i / steps));
          const ly = Math.round(y1 + (y2 - y1) * (i / steps));
          ctx.fillStyle = isNightmare ? 'rgba(251,191,36,0.24)' : 'rgba(56,189,248,0.24)';
          ctx.fillRect(lx, ly, 2, 1);
        }
      }
    }

    // Draw Nightmare ground fissures baked into terrain (dynamic glow animated in render())
    if (isNightmare && mapDef.nightmare && mapDef.nightmare.fissures) {
      const fCol = mapDef.nightmare.weather === 'gravity_rift' ? '#c084fc' : (mapDef.nightmare.weather === 'blizzard_abyss' ? '#f59e0b' : '#f97316');
      for (const [fc, fr] of mapDef.nightmare.fissures) {
        const fx = fc * T, fy = fr * T;
        ctx.fillStyle = '#090b12';
        ctx.fillRect(fx + 3, fy + 10, 18, 4); ctx.fillRect(fx + 8, fy + 6, 4, 12);
        ctx.fillStyle = fCol;
        ctx.fillRect(fx + 4, fy + 11, 16, 2); ctx.fillRect(fx + 9, fy + 7, 2, 10);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(fx + 9, fy + 11, 4, 2);
      }
    }

    for (const d of mapDef.decor || []) {
      const x = d.c * T, y = d.r * T;
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(x + 3, y + 19, 20, 4);
      if (d.type === 'building') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 1, 20, 21); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 2, 18, 19); ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 2, 18, 5); ctx.fillStyle = '#334155'; ctx.fillRect(x + 5, y + 3, 5, 3); ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 17, y + 3, 2, 2);
        for (let wy = 9; wy <= 17; wy += 4) for (let wx = 5; wx <= 16; wx += 4) { const p = rand(); ctx.fillStyle = isNightmare ? (p > 0.72 ? '#ef4444' : '#0f172a') : (p > 0.65 ? '#38bdf8' : (p > 0.35 ? '#fde047' : (p > 0.15 ? '#f472b6' : '#0f172a'))); ctx.fillRect(x + wx, y + wy, 2, 2); }
      } else if (d.type === 'helipad') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 1, y + 1, 22, 21); ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 2, 20, 19); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 4, y + 4, 16, 14);
        ctx.fillStyle = '#eab308'; ctx.fillRect(x + 5, y + 5, 14, 1); ctx.fillRect(x + 5, y + 16, 14, 1); ctx.fillRect(x + 5, y + 5, 1, 12); ctx.fillRect(x + 18, y + 5, 1, 12);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 9, y + 7, 2, 8); ctx.fillRect(x + 13, y + 7, 2, 8); ctx.fillRect(x + 9, y + 10, 6, 2);
      } else if (d.type === 'billboard') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 2, 20, 20); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 3, 18, 18);
        ctx.fillStyle = isNightmare ? '#991b1b' : '#db2777'; ctx.fillRect(x + 4, y + 4, 16, 7); ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x + 6, y + 6, 5, 2); ctx.fillRect(x + 13, y + 6, 5, 2);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 5, y + 13, 14, 5); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 14, 10, 3); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 8, y + 15, 8, 1);
      } else if (d.type === 'tokyo_tower') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 10, y + 1, 4, 7); ctx.fillRect(x + 8, y + 7, 8, 7); ctx.fillRect(x + 5, y + 13, 14, 9);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 11, y + 2, 2, 5); ctx.fillRect(x + 9, y + 10, 6, 4); ctx.fillRect(x + 6, y + 17, 12, 4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 9, y + 7, 6, 3); ctx.fillRect(x + 7, y + 14, 10, 3);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 18, 6, 4); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 1, 2, 1);
      } else if (d.type === 'golden_gate') {
        // Iconic Red Art-Deco Golden Gate Tower Pillar!
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 4, y + 1, 16, 21);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(x + 5, y + 2, 4, 19); ctx.fillRect(x + 15, y + 2, 4, 19);
        ctx.fillRect(x + 5, y + 5, 14, 3); ctx.fillRect(x + 5, y + 12, 14, 3);
        ctx.fillStyle = '#f87171'; ctx.fillRect(x + 6, y + 2, 1, 19); ctx.fillRect(x + 16, y + 2, 1, 19);
        ctx.fillStyle = '#fb923c'; ctx.fillRect(x + 1, y + 8, 4, 1); ctx.fillRect(x + 19, y + 8, 4, 1);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 6, y + 1, 2, 1); ctx.fillRect(x + 16, y + 1, 2, 1);
      } else if (d.type === 'carrier') {
        // Monarch Naval Aircraft Carrier at Dock!
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 1, y + 4, 22, 15);
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 2, y + 5, 20, 13);
        ctx.fillStyle = '#334155'; ctx.fillRect(x + 3, y + 6, 18, 11);
        ctx.fillStyle = '#eab308'; ctx.fillRect(x + 4, y + 11, 15, 1);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 14, y + 6, 5, 4);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 16, y + 7, 2, 2);
      } else if (d.type === 'lighthouse') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 2, 8, 20);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 9, y + 6, 6, 15);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(x + 9, y + 9, 6, 3); ctx.fillRect(x + 9, y + 15, 6, 3);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 10, y + 3, 4, 3);
      } else if (d.type === 'hk_tower') {
        // Cyberpunk Hong Kong Skyscraper with vertical neon stripes!
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 1, 20, 21);
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(x + 3, y + 2, 18, 19);
        ctx.fillStyle = isNightmare ? '#991b1b' : '#312e81'; ctx.fillRect(x + 4, y + 2, 16, 4);
        const neo1 = isNightmare ? '#ef4444' : '#22d3ee', neo2 = isNightmare ? '#f59e0b' : '#f472b6';
        ctx.fillStyle = neo1; ctx.fillRect(x + 4, y + 4, 2, 16);
        ctx.fillStyle = neo2; ctx.fillRect(x + 18, y + 4, 2, 16);
        for (let wy = 7; wy <= 17; wy += 3) {
          ctx.fillStyle = rand() > 0.4 ? neo1 : (rand() > 0.4 ? '#fde047' : neo2);
          ctx.fillRect(x + 8, y + wy, 3, 2); ctx.fillRect(x + 13, y + wy, 3, 2);
        }
      } else if (d.type === 'neon_sign') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 3, 20, 17);
        ctx.fillStyle = '#1e1b4b'; ctx.fillRect(x + 3, y + 4, 18, 15);
        ctx.fillStyle = isNightmare ? '#f43f5e' : '#06b6d4'; ctx.fillRect(x + 4, y + 5, 16, 5);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6, y + 7, 12, 1);
        ctx.fillStyle = isNightmare ? '#fbbf24' : '#ec4899'; ctx.fillRect(x + 4, y + 12, 16, 5);
        ctx.fillStyle = '#fef08a'; ctx.fillRect(x + 7, y + 14, 10, 1);
      } else if (d.type === 'ice_spire') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 2, 12, 19);
        ctx.fillStyle = isNightmare ? '#334155' : '#38bdf8'; ctx.fillRect(x + 7, y + 4, 10, 16);
        ctx.fillStyle = isNightmare ? '#94a3b8' : '#bae6fd'; ctx.fillRect(x + 8, y + 3, 5, 15);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 9, y + 4, 2, 10);
      } else if (d.type === 'polar_radar') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 4, y + 4, 16, 17);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x + 5, y + 5, 14, 12);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 6, y + 13, 12, 7);
        ctx.fillStyle = isNightmare ? '#ef4444' : '#0ea5e9'; ctx.fillRect(x + 9, y + 7, 6, 4);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 2, 2, 3);
      } else if (d.type === 'monarch_camp') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 5, 20, 15);
        ctx.fillStyle = '#ea580c'; ctx.fillRect(x + 3, y + 6, 18, 13);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 4, y + 7, 16, 6);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 6, y + 14, 5, 3); ctx.fillRect(x + 13, y + 14, 5, 3);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 10, y + 8, 4, 2);
      } else if (d.type === 'frozen_titan') {
        // Golden King Ghidorah silhouette frozen deep inside Antarctica glacier!
        ctx.fillStyle = isNightmare ? 'rgba(245,158,11,0.34)' : 'rgba(125,211,252,0.35)'; ctx.fillRect(x + 1, y + 1, 22, 22);
        ctx.fillStyle = '#0c4a6e'; ctx.fillRect(x + 2, y + 2, 20, 20);
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(x + 5, y + 5, 3, 6); ctx.fillRect(x + 10, y + 3, 4, 8); ctx.fillRect(x + 16, y + 5, 3, 6);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(x + 6, y + 11, 12, 8);
        ctx.fillStyle = isNightmare ? '#ef4444' : '#fde047'; ctx.fillRect(x + 6, y + 6, 1, 1); ctx.fillRect(x + 11, y + 4, 2, 1); ctx.fillRect(x + 17, y + 6, 1, 1);
        ctx.fillStyle = 'rgba(224,242,254,0.45)'; ctx.fillRect(x + 3, y + 4, 18, 2); ctx.fillRect(x + 4, y + 15, 16, 2);
      } else if (d.type === 'rubble') {
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 12, 8, 7); ctx.fillRect(x + 12, y + 8, 9, 10); ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 4, y + 12, 5, 2); ctx.fillRect(x + 13, y + 9, 6, 2); ctx.fillStyle = '#f97316'; ctx.fillRect(x + 14, y + 13, 3, 2); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 15, y + 13, 1, 1);
      } else if (d.type === 'park') {
        ctx.fillStyle = isNightmare ? '#3b150e' : '#14532d'; ctx.fillRect(x + 2, y + 2, 20, 20); ctx.fillStyle = isNightmare ? '#5c2014' : '#15803d'; ctx.fillRect(x + 3, y + 3, 8, 8); ctx.fillRect(x + 13, y + 12, 8, 8); ctx.fillStyle = isNightmare ? '#9a3412' : '#22c55e'; ctx.fillRect(x + 4, y + 4, 5, 4); ctx.fillStyle = '#0284c7'; ctx.fillRect(x + 12, y + 4, 7, 7); ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 14, y + 6, 3, 3);
      } else if (d.type === 'tree') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 13, 6, 9); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 10, y + 14, 4, 7); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 3, 20, 13);
        ctx.fillStyle = isNightmare ? '#451a03' : '#14532d'; ctx.fillRect(x + 3, y + 4, 18, 11);
        ctx.fillStyle = isNightmare ? '#7c2d12' : '#15803d'; ctx.fillRect(x + 4, y + 5, 16, 8);
        ctx.fillStyle = isNightmare ? '#ea580c' : '#22c55e'; ctx.fillRect(x + 5, y + 5, 11, 4);
        ctx.fillStyle = isNightmare ? '#fde047' : '#86efac'; ctx.fillRect(x + 7, y + 6, 5, 2);
      } else if (d.type === 'skull') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 3, y + 3, 18, 17); ctx.fillStyle = '#a8a29e'; ctx.fillRect(x + 4, y + 4, 16, 12); ctx.fillStyle = '#e7e5e4'; ctx.fillRect(x + 5, y + 5, 14, 9); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6, y + 5, 11, 3); ctx.fillStyle = isNightmare ? '#7c2d12' : '#15803d'; ctx.fillRect(x + 4, y + 4, 4, 3); ctx.fillRect(x + 15, y + 7, 3, 3);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 9, 4, 4); ctx.fillRect(x + 14, y + 9, 4, 4); ctx.fillRect(x + 11, y + 13, 2, 2); ctx.fillRect(x + 6, y + 16, 2, 3); ctx.fillRect(x + 11, y + 16, 2, 3); ctx.fillRect(x + 16, y + 16, 2, 3); ctx.fillStyle = isNightmare ? '#ef4444' : '#f97316'; ctx.fillRect(x + 7, y + 11, 2, 1); ctx.fillRect(x + 15, y + 11, 2, 1);
      } else if (d.type === 'totem') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 3, 10, 19); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 8, y + 4, 8, 17); ctx.fillStyle = '#9a5b32'; ctx.fillRect(x + 9, y + 5, 6, 15); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 9, y + 8, 2, 2); ctx.fillRect(x + 13, y + 8, 2, 2); ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 9, y + 13, 6, 2); ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 10, y + 16, 4, 2); ctx.fillStyle = '#f97316'; ctx.fillRect(x + 9, y + 1, 6, 4); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 10, y + 2, 4, 2);
      } else if (d.type === 'ruins') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 4, 20, 17); ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 5, 18, 15); ctx.fillStyle = '#64748b'; ctx.fillRect(x + 4, y + 6, 16, 4); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 11, 8, 9); ctx.fillStyle = isNightmare ? '#9a3412' : '#15803d'; ctx.fillRect(x + 3, y + 5, 7, 3); ctx.fillRect(x + 15, y + 12, 5, 4);
      } else if (d.type === 'bones') {
        ctx.fillStyle = '#d6d3d1'; ctx.fillRect(x + 4, y + 14, 16, 3); ctx.fillRect(x + 5, y + 6, 2, 9); ctx.fillRect(x + 10, y + 5, 2, 10); ctx.fillRect(x + 15, y + 7, 2, 8); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 6, 1, 5); ctx.fillRect(x + 10, y + 5, 1, 5);
      } else if (d.type === 'crystal' || d.type === 'crystal_pink') {
        const mainC = d.type === 'crystal' ? (isNightmare ? '#f59e0b' : '#0ea5e9') : '#db2777';
        const hiC = d.type === 'crystal' ? (isNightmare ? '#fef08a' : '#a5f3fc') : '#fbcfe8';
        const sideC = d.type === 'crystal' ? '#db2777' : '#38bdf8';
        ctx.fillStyle = d.type === 'crystal' ? 'rgba(56,189,248,0.22)' : 'rgba(244,114,182,0.22)'; ctx.fillRect(x + 1, y + 1, 22, 22);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 2, 8, 19); ctx.fillRect(x + 3, y + 9, 6, 12); ctx.fillRect(x + 15, y + 8, 6, 13);
        ctx.fillStyle = mainC; ctx.fillRect(x + 9, y + 3, 6, 17); ctx.fillStyle = hiC; ctx.fillRect(x + 10, y + 4, 2, 13); ctx.fillRect(x + 11, y + 3, 1, 3);
        ctx.fillStyle = sideC; ctx.fillRect(x + 4, y + 10, 4, 10); ctx.fillRect(x + 16, y + 9, 4, 11); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 11, 1, 5); ctx.fillRect(x + 17, y + 10, 1, 5);
      } else if (d.type === 'monolith') {
        ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(x + 2, y + 1, 20, 22); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 2, 12, 20); ctx.fillStyle = '#312e81'; ctx.fillRect(x + 7, y + 3, 10, 18); ctx.fillStyle = '#4c1d95'; ctx.fillRect(x + 8, y + 4, 8, 16); ctx.fillStyle = isNightmare ? '#fbbf24' : '#38bdf8'; ctx.fillRect(x + 11, y + 5, 2, 12); ctx.fillRect(x + 9, y + 7, 6, 3); ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 11, y + 6, 2, 4);
      } else if (d.type === 'rune_stone') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 4, y + 6, 16, 14); ctx.fillStyle = '#3b245e'; ctx.fillRect(x + 5, y + 7, 14, 12); ctx.fillStyle = '#e879f9'; ctx.fillRect(x + 7, y + 9, 10, 2); ctx.fillRect(x + 9, y + 13, 6, 2); ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 11, y + 11, 2, 2);
      }
    }

    // Draw invasion portals for ALL paths on the map!
    const paths = MKD.getMapPaths(mapDef);
    paths.forEach((wps, idx) => {
      const sp = wps[0];
      ctx.fillStyle = isNightmare ? 'rgba(220,38,38,0.52)' : 'rgba(239,68,68,0.38)';
      ctx.fillRect(sp[0] * T, sp[1] * T, T, T);
      ctx.fillStyle = '#991b1b'; ctx.fillRect(sp[0] * T, sp[1] * T + 2, 5, T - 4);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(sp[0] * T + 1, sp[1] * T + 4, 3, T - 8);
      ctx.fillStyle = '#fde047'; ctx.fillRect(sp[0] * T + 2, sp[1] * T + 7, 1, T - 14);
      if (paths.length > 1) {
        ctx.fillStyle = '#090b12'; ctx.fillRect(sp[0] * T + 7, sp[1] * T + 6, 11, 11);
        ctx.fillStyle = idx === 0 ? '#fde047' : '#38bdf8';
        ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center';
        ctx.fillText(idx === 0 ? 'A' : 'B', sp[0] * T + 13, sp[1] * T + 15);
      }
    });

    return canvas;
  };
})(window);
