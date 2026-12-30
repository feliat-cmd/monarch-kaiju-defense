/* ==========================================================================
   MONARCH: KAIJU DEFENSE (v3.0) — 6 Human Towers (Dual Lv3 Branches),
   4 Playable Allied Titan Heroes, 11 Kaiju & 15 Waves + 3 Rich Maps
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

  // ==================== 6 HUMAN MONARCH TOWERS (DUAL LV3 BRANCHES!) ====================
  MKD.TOWERS = {
    maser: {
      id: 'maser',
      name: 'Bateria Maser',
      short: 'MASER',
      cost: 60,
      color: '#38bdf8',
      desc: 'Canhão elétrico versátil da Monarch. Atinge terra e ar.',
      canAir: true,
      dossier: {
        code: 'MONARCH-M70 MASER',
        role: 'Defesa Elétrica Versátil',
        lore: 'Torre clássica de feixe de micro-ondas amplificado usada pela Monarch para contenção rápida terrestre e antiaérea.',
        branchA: 'Arco Tesla: o raio salta em cadeia atingindo até 3 inimigos próximos.',
        branchB: 'Feixe Foco Alfa: tiro ultrarrápido de altíssimo DPS contra alvo único.',
      },
      levels: [
        { dmg: 16, range: 66, rate: 0.50, upgradeCost: 55, title: 'Maser Mk-I' },
        { dmg: 26, range: 76, rate: 0.40, upgradeCost: 110, title: 'Maser Mk-II' },
      ],
      branches: {
        a: {
          title: 'Arco Tesla',
          short: 'ARCO TESLA',
          badge: 'Cadeia 3x',
          desc: 'Raio salta para até 3 inimigos',
          cost: 115,
          dmg: 34,
          range: 86,
          rate: 0.42,
          chain: 3,
          chainRange: 44,
        },
        b: {
          title: 'Maser Foco Alfa',
          short: 'FOCO ALFA',
          badge: 'DPS Máx',
          desc: 'Cadência extrema em alvo único',
          cost: 115,
          dmg: 44,
          range: 92,
          rate: 0.22,
        },
      },
    },
    cryo: {
      id: 'cryo',
      name: 'Posto Cryo-32',
      short: 'CRYO-32',
      cost: 85,
      color: '#7dd3fc',
      desc: 'Emissor criogênico em área que retarda hordas terrestres e aéreas.',
      canAir: true,
      dossier: {
        code: 'OUTPOST-32 CRYO',
        role: 'Controle de Multidão (Área)',
        lore: 'Adaptado dos geradores de contenção da Antártida. Dispara cápsulas criogênicas que desaceleram bandos inteiros.',
        branchA: 'Zero Absoluto: congela inimigos completamente no lugar em blocos de gelo.',
        branchB: 'Quebra-Gelo: área maior e inimigos atingidos sofrem +35% de dano extra.',
      },
      levels: [
        { dmg: 12, range: 62, rate: 1.05, slow: 0.42, slowDur: 2.2, splash: 26, upgradeCost: 70, title: 'Cryo Emissor' },
        { dmg: 20, range: 72, rate: 0.92, slow: 0.52, slowDur: 2.8, splash: 32, upgradeCost: 120, title: 'Torre Antártica' },
      ],
      branches: {
        a: {
          title: 'Zero Absoluto',
          short: 'ZERO ABS.',
          badge: 'Congela',
          desc: 'Congela inimigos + 65% lentidão',
          cost: 125,
          dmg: 32,
          range: 82,
          rate: 0.95,
          slow: 0.65,
          slowDur: 3.4,
          freezeDur: 0.75,
          splash: 38,
        },
        b: {
          title: 'Cryo Quebra-Gelo',
          short: 'QUEBRA-GELO',
          badge: '+35% Dano',
          desc: 'Área gigante + vulnerabilidade',
          cost: 125,
          dmg: 38,
          range: 88,
          rate: 0.85,
          slow: 0.5,
          slowDur: 3.2,
          vuln: 0.35,
          vulnDur: 4.0,
          splash: 48,
        },
      },
    },
    orca: {
      id: 'orca',
      name: 'Artilharia ORCA',
      short: 'ORCA',
      cost: 110,
      color: '#f97316',
      desc: 'Morteiros e mísseis pesados explosivos contra hordas terrestres.',
      canAir: false,
      dossier: {
        code: 'PROJETO ORCA-X',
        role: 'Artilharia Explosiva Terrestre',
        lore: 'Plataforma de lançamento de ogivas pesadas guiadas por sonar bioacústico ORCA para esmagar enxames terrestres.',
        branchA: 'Salva Dupla: dispara 2 projéteis simultâneos com cadência rápida.',
        branchB: 'Morteiro O₂: projétil colossal com dano e área massivos, porém tiro lento.',
      },
      levels: [
        { dmg: 42, range: 92, rate: 1.45, splash: 32, upgradeCost: 85, title: 'ORCA Mk-I' },
        { dmg: 74, range: 104, rate: 1.30, splash: 38, upgradeCost: 145, title: 'ORCA Salva' },
      ],
      branches: {
        a: {
          title: 'Salva Dupla ORCA',
          short: 'SALVA DUPLA',
          badge: '2x Tiros',
          desc: 'Dispara 2 projéteis ao mesmo tempo',
          cost: 145,
          dmg: 72,
          range: 112,
          rate: 1.12,
          splash: 34,
          multiShot: 2,
        },
        b: {
          title: 'Morteiro Destruidor',
          short: 'MORTEIRO O₂',
          badge: 'Mega Área',
          desc: 'Projétil colossal, dano/área enormes, lento',
          cost: 155,
          dmg: 185,
          range: 128,
          rate: 2.05,
          splash: 60,
          heavyShell: true,
        },
      },
    },
    railgun: {
      id: 'railgun',
      name: 'Bunker Railgun',
      short: 'RAILGUN',
      cost: 130,
      color: '#a5f3fc',
      desc: 'Canhão eletromagnético sniper de longo alcance que ignora armadura.',
      canAir: true,
      dossier: {
        code: 'G-FORCE RAILGUN',
        role: 'Sniper Anti-Blindagem',
        lore: 'Acelerador linear militar de alcance extremo projetado para perfurar a carapaça blindada de MUTOs, Mechagodzilla e Destoroyah.',
        branchA: 'Railgun Perfurante: feixe hipersônico atravessa toda a linha ignorando armadura.',
        branchB: 'Gauss Tripla: rajada rápida de 3 tiros perfurantes de médio alcance.',
      },
      levels: [
        { dmg: 64, range: 116, rate: 1.65, armorPierce: true, upgradeCost: 95, title: 'Railgun Mk-I' },
        { dmg: 110, range: 130, rate: 1.50, armorPierce: true, upgradeCost: 155, title: 'Railgun G-II' },
      ],
      branches: {
        a: {
          title: 'Railgun Perfurante',
          short: 'PERFURANTE',
          badge: 'Atravessa',
          desc: 'Raio perfura todos na linha (100% AP)',
          cost: 165,
          dmg: 175,
          range: 152,
          rate: 1.60,
          armorPierce: true,
          pierceLine: true,
        },
        b: {
          title: 'Gauss Tripla',
          short: 'GAUSS 3x',
          badge: 'Rajada 3x',
          desc: 'Dispara rajadas rápidas de 3 tiros AP',
          cost: 160,
          dmg: 58,
          range: 116,
          rate: 0.72,
          armorPierce: true,
          burst: 3,
        },
      },
    },
    sam: {
      id: 'sam',
      name: 'Bateria SAM',
      short: 'SAM AR',
      cost: 95,
      color: '#22c55e',
      desc: 'Mísseis teleguiados especialistas em abater Kaijus voadores (+100% AR).',
      canAir: true,
      dossier: {
        code: 'MONARCH SAM-9',
        role: 'Especialista Antiaéreo',
        lore: 'Bateria defensiva equipada com radares térmicos capazes de travar em Warbats, Rodan, King Ghidorah e Destoroyah em pleno voo.',
        branchA: 'Enxame Stinger: lança 4 micromísseis teleguiados simultâneos.',
        branchB: 'Caça-Titã EMP: míssil gigante que quebra regeneração e retarda voadores.',
      },
      levels: [
        { dmg: 24, range: 88, rate: 0.85, airBonus: 2.0, upgradeCost: 75, title: 'SAM Mk-I' },
        { dmg: 40, range: 100, rate: 0.75, airBonus: 2.1, upgradeCost: 130, title: 'SAM Interceptor' },
      ],
      branches: {
        a: {
          title: 'Enxame Stinger',
          short: 'STINGER 4x',
          badge: '4 Mísseis',
          desc: 'Lança 4 mísseis teleguiados por vez',
          cost: 140,
          dmg: 32,
          range: 108,
          rate: 0.92,
          airBonus: 2.0,
          multiShot: 4,
        },
        b: {
          title: 'Caça-Titã EMP',
          short: 'CAÇA-TITÃ',
          badge: 'Anti-Regen',
          desc: 'Dano extremo em voadores + anula cura',
          cost: 145,
          dmg: 92,
          range: 126,
          rate: 1.25,
          airBonus: 2.4,
          antiRegenDur: 5.0,
          slow: 0.35,
          slowDur: 2.5,
        },
      },
    },
    radar: {
      id: 'radar',
      name: 'Radar Monarch',
      short: 'RADAR',
      cost: 135,
      color: '#fde047',
      desc: 'Acelera torres vizinhas (+22%) e gera +20⚡ ao fim de cada onda.',
      canAir: true,
      dossier: {
        code: 'MONARCH C&C HUB',
        role: 'Suporte Tático & Economia',
        lore: 'Estação de comando e energia que coordena disparos das torres próximas e extrai energia geotérmica entre ondas.',
        branchA: 'Comando ORCA: aura gigante (+42% cadência e +16 alcance) + marca inimigos.',
        branchB: 'Reator Hollow: gera +65⚡ por onda e dispara feixes defensivos de plasma.',
      },
      levels: [
        { dmg: 10, range: 68, rate: 1.15, buffRange: 62, buffMult: 1.22, rangeBonus: 6, waveIncome: 20, upgradeCost: 95, title: 'Radar Tático' },
        { dmg: 16, range: 76, rate: 1.0, buffRange: 74, buffMult: 1.30, rangeBonus: 10, waveIncome: 35, upgradeCost: 145, title: 'Estação Monarch' },
      ],
      branches: {
        a: {
          title: 'Comando ORCA',
          short: 'COMANDO',
          badge: '+42% Buff',
          desc: 'Aura gigante (+42% vel, +16 alc) + Marca',
          cost: 150,
          dmg: 22,
          range: 92,
          rate: 0.85,
          buffRange: 96,
          buffMult: 1.42,
          rangeBonus: 16,
          waveIncome: 35,
          vuln: 0.25,
          vulnDur: 3.5,
        },
        b: {
          title: 'Reator Hollow',
          short: 'REATOR ⚡',
          badge: '+65⚡/Onda',
          desc: 'Gera +65⚡ por onda + Plasma defensivo',
          cost: 155,
          dmg: 48,
          range: 88,
          rate: 0.55,
          buffRange: 74,
          buffMult: 1.30,
          rangeBonus: 10,
          waveIncome: 65,
        },
      },
    },
  };

  MKD.TOWER_ORDER = ['maser', 'cryo', 'orca', 'railgun', 'sam', 'radar'];

  // ==================== 4 PLAYABLE ALLIED TITAN HEROES ====================
  MKD.HEROES = {
    godzilla: {
      id: 'godzilla',
      name: 'Godzilla',
      title: 'Rei dos Monstros',
      code: 'TITANUS GOJIRA',
      color: '#38bdf8',
      spriteKey: 'hero_godzilla',
      scale: 1.24,
      hp: 860,
      dmg: 54,
      rate: 0.92,
      range: 38,
      aggroRange: 95,
      speed: 44,
      flying: false,
      canAir: true,
      respawnCd: 18,
      abilityName: 'SOPRO ATÔMICO',
      abilityCd: 16,
      abilityDesc: 'Dispara um feixe termonuclear perfurante que atravessa e incinera toda uma fileira de Kaijus.',
      lore: 'O Predador Alfa supremo. Luta na linha de frente esmagando hordas e dispara o lendário Sopro Atômico sob seu comando.',
    },
    kong: {
      id: 'kong',
      name: 'Kong',
      title: 'Guardião da Terra Oca',
      code: 'TITANUS KONG',
      color: '#f59e0b',
      spriteKey: 'hero_kong',
      scale: 1.24,
      hp: 780,
      dmg: 62,
      rate: 0.88,
      range: 34,
      splash: 28,
      aggroRange: 105,
      speed: 58,
      flying: false,
      canAir: true,
      respawnCd: 16,
      abilityName: 'IMPACTO SÍSMICO',
      abilityCd: 14,
      abilityDesc: 'Salta sobre os inimigos esmagando o chão com o Machado Atômico + Manopla B.E.A.S.T, causando dano em área e atordoamento.',
      lore: 'Guerreiro veloz armado com o Machado Dorsal e a Manopla B.E.A.S.T. Intercepta rapidamente inimigos que escapam das torres.',
    },
    shimo: {
      id: 'shimo',
      name: 'Shimo',
      title: 'Titã do Gelo Primordial',
      code: 'TITANUS SHIMO',
      color: '#a5f3fc',
      spriteKey: 'hero_shimo',
      scale: 1.22,
      hp: 1040,
      dmg: 42,
      rate: 1.0,
      range: 42,
      slow: 0.5,
      slowDur: 2.5,
      aggroRange: 90,
      speed: 40,
      flying: false,
      canAir: true,
      respawnCd: 20,
      abilityName: 'ERA GLACIAL',
      abilityCd: 18,
      abilityDesc: 'Libera uma explosão glacial gigante ao seu redor, congelando totalmente todos os Kaijus próximos em blocos de gelo.',
      lore: 'A Titã mais resistente de todas. Segura chefões na linha de frente enquanto congela hordas inteiras com seu frio primordial.',
    },
    mothra: {
      id: 'mothra',
      name: 'Mothra',
      title: 'Rainha dos Monstros',
      code: 'TITANUS MOSURA',
      color: '#fde047',
      spriteKey: 'hero_mothra',
      scale: 1.18,
      hp: 580,
      dmg: 38,
      rate: 0.65,
      range: 74,
      airBonus: 1.75,
      aggroRange: 115,
      speed: 68,
      flying: true,
      canAir: true,
      respawnCd: 15,
      abilityName: 'LUZ DIVINA',
      abilityCd: 15,
      abilityDesc: 'Explosão bioluminescente que causa dano em área, restaura 40% da vida de Mothra e sobrecarrega torres próximas (+55% vel por 6s).',
      lore: 'Rainha alada que sobrevoa qualquer terreno, abate inimigos aéreos à distância e fortalece toda a linha de defesa humana.',
    },
  };

  MKD.HERO_ORDER = ['godzilla', 'kong', 'shimo', 'mothra'];

  // ==================== 11 ENEMIES & COLOSSAL KAIJU BOSSES ====================
  MKD.ENEMIES = {
    skullcrawler: {
      id: 'skullcrawler', name: 'Skullcrawler', hp: 58, speed: 38, reward: 12, damage: 1, heroDmg: 14, flying: false, size: 16, scale: 1,
      dossier: { code: 'CRANIUM REPTANT', threat: 'CLASSE I', color: '#94a3b8', traits: 'Terrestre • Rápido • Em Bando', weakness: 'Maser (Arco Tesla) e ORCA', lore: 'Predadores subterrâneos vorazes da Ilha da Caveira que atacam em enxames incessantes.' },
    },
    warbat: {
      id: 'warbat', name: 'Warbat', hp: 82, speed: 35, reward: 16, damage: 1, heroDmg: 16, flying: true, size: 16, scale: 1,
      dossier: { code: 'NOZUKIS / WARBAT', threat: 'CLASSE II', color: '#f97316', traits: 'Voador • Imune à ORCA', weakness: 'Bateria SAM e Mothra', lore: 'Serpentes aladas gigantes da Terra Oca que planam sobre obstáculos terrestres.' },
    },
    muto_male: {
      id: 'muto_male', name: 'MUTO Macho', hp: 108, speed: 44, reward: 20, damage: 2, heroDmg: 20, flying: true, emp: true, size: 16, scale: 1,
      dossier: { code: 'JINSHIN-MUSHI (M)', threat: 'CLASSE III', color: '#ef4444', traits: 'Voador • Pulso EMP (Atordoa Torres)', weakness: 'Bateria SAM (Stinger) e Cryo', lore: 'Parasita voador alimentado por radiação capaz de emitir pulsos eletromagnéticos que paralisam defesas próximas.' },
    },
    muto_female: {
      id: 'muto_female', name: 'MUTO Fêmea', hp: 245, speed: 23, reward: 28, damage: 3, heroDmg: 28, flying: false, armor: 0.22, size: 18, scale: 1.05,
      dossier: { code: 'JINSHIN-MUSHI (F)', threat: 'CLASSE III', color: '#dc2626', traits: 'Blindagem 22% • Alta Vida', weakness: 'Bunker Railgun (Ignora Armadura)', lore: 'Colosso terrestre blindado que avança pesadamente protegendo os enxames menores.' },
    },
    rodan: {
      id: 'rodan', name: 'Rodan', hp: 195, speed: 52, reward: 35, damage: 3, heroDmg: 30, flying: true, fireTrail: true, size: 18, scale: 1.1,
      dossier: { code: 'TITANUS RODAN', threat: 'CLASSE IV', color: '#f97316', traits: 'Voador Supersônico • Rastro Vulcânico', weakness: 'SAM Caça-Titã + Cryo-32', lore: 'O Demônio de Fogo nascido do vulcão Isla de Mara. Sua velocidade extrema exige congelamento e mísseis SAM.' },
    },
    skar_king: {
      id: 'skar_king', name: 'Skar King', hp: 390, speed: 34, reward: 48, damage: 4, heroDmg: 38, flying: false, size: 18, scale: 1.12,
      dossier: { code: 'TIRANO DA TERRA OCA', threat: 'CLASSE IV', color: '#ef4444', traits: 'Ágil • Forte contra Heróis', weakness: 'Kong + Cryo Quebra-Gelo + Railgun', lore: 'Líder cruel dos Grandes Símios exilados nas profundezas da Terra Oca, mestre em combate brutal.' },
    },
    destoroyah_agg: {
      id: 'destoroyah_agg', name: 'Destoroyah Agregado', hp: 180, speed: 48, reward: 24, damage: 2, heroDmg: 24, flying: false, size: 16, scale: 1,
      dossier: { code: 'MICRO-OXYGEN AGREGADO', threat: 'CLASSE IV', color: '#db2777', traits: 'Enxame Veloz • Gerado por Destoroyah', weakness: 'ORCA Salva Dupla e Shimo', lore: 'Colônias crustáceas mutantes nascidas do Destruidor de Oxigênio. Emergem quando Destoroyah sofre dano crítico.' },
    },
    gigan: {
      id: 'gigan', name: 'GIGAN', hp: 980, speed: 35, reward: 140, damage: 6, heroDmg: 52, flying: false, boss: true, giganLaser: true, armor: 0.18, size: 32, scale: 1.18,
      dossier: { code: 'CYBER-KAIJU GIGAN', threat: 'CLASSE V • MINI-CHEFE', color: '#14b8a6', traits: 'Colossal • Serra Abdominal • Visor Laser', weakness: 'Cryo Zero Absoluto + Railgun', lore: 'Assassino cibernético alienígena equipado com foices cromadas, serra abdominal giratória e visor laser que desativa torres.' },
    },
    mechagodzilla: {
      id: 'mechagodzilla', name: 'MECHAGODZILLA', hp: 1350, speed: 20, reward: 165, damage: 8, heroDmg: 62, flying: false, boss: true, emp: true, armor: 0.25, size: 36, scale: 1.2,
      dossier: { code: 'APEX MECHA-01', threat: 'CLASSE V • CHEFE', color: '#cbd5e1', traits: 'Blindagem 25% • Proton Scream (Atordoa)', weakness: 'Railgun Perfurante + Godzilla/Kong', lore: 'Construído pela Apex Cybernetics com a rede neural de Ghidorah. Dispara rajadas Proton Scream capazes de paralisar defesas.' },
    },
    ghidorah: {
      id: 'ghidorah', name: 'KING GHIDORAH (MONSTRO ZERO)', hp: 2900, speed: 17, reward: 320, damage: 15, heroDmg: 75, flying: true, boss: true, regen: 18, size: 48, scale: 1.2,
      dossier: { code: 'MONSTRO ZERO', threat: 'CLASSE ÔMEGA • CHEFE', color: '#f59e0b', traits: 'Colossal Voador • 3 Cabeças • Regeneração', weakness: 'SAM Caça-Titã (Anula Cura) + Maser Foco', lore: 'Dragão tricéfalo extraterrestre que carrega tempestades categoria 6. Use SAM Caça-Titã para bloquear sua regeneração!' },
    },
    destoroyah: {
      id: 'destoroyah', name: 'DESTOROYAH (FORMA FINAL)', hp: 4600, speed: 16, reward: 500, damage: 20, heroDmg: 90, flying: true, boss: true, armor: 0.24, microOxygen: true, splitOnHalf: true, size: 48, scale: 1.25,
      dossier: { code: 'DEMÔNIO DO MICRO-OXIGÊNIO', threat: 'CLASSE ÔMEGA+ • CHEFE FINAL', color: '#f43f5e', traits: 'Colossal • Blindagem 24% • Aura Micro-O₂ • Divide aos 50% HP', weakness: 'Railgun + Cryo Quebra-Gelo + Habilidade do Titã', lore: 'A encarnação viva do Destruidor de Oxigênio de 1954. Pulsa energia destrutiva em torres e libera Agregados ao atingir metade da vida.' },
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
      id: 'tokyo', name: 'Baía de Tóquio', subtitle: 'Noite Neon • Dificuldade: Normal', startEnergy: 190, startLives: 20,
      theme: { bg: '#0b1220', ground1: '#1a2538', ground2: '#141d2e', path1: '#2d3748', path2: '#374151', pathBorder: '#0ea5e9', water: '#082f49', waterHi: '#0284c7', accent: '#38bdf8' },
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
      id: 'skull', name: 'Ilha da Caveira', subtitle: 'Selva Tempestuosa • Dificuldade: Difícil', startEnergy: 205, startLives: 18,
      theme: { bg: '#08180e', ground1: '#143321', ground2: '#1a3f28', path1: '#4d3623', path2: '#5c422c', pathBorder: '#785a40', water: '#0c3b3a', waterHi: '#14b8a6', accent: '#22c55e' },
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
      id: 'hollow', name: 'Terra Oca', subtitle: 'Cristais de Energia • Dificuldade: Titã', startEnergy: 225, startLives: 16,
      theme: { bg: '#100820', ground1: '#1d1336', ground2: '#251845', path1: '#352059', path2: '#442870', pathBorder: '#e879f9', water: '#0c3b66', waterHi: '#38bdf8', accent: '#f472b6' },
      waypoints: [[0,1],[4,1],[4,5],[1,5],[1,9],[8,9],[8,3],[13,3],[13,8],[17,8],[17,5],[19,5]],
      heroSpawn: [8, 6],
      waterTiles: [[10,0],[11,0],[12,0],[11,1],[15,0],[16,0],[16,1]],
      decor: [
        { type: 'monolith', c: 6, r: 1 }, { type: 'monolith', c: 10, r: 6 }, { type: 'crystal', c: 5, r: 7 }, { type: 'crystal', c: 15, r: 4 },
        { type: 'crystal', c: 18, r: 2 }, { type: 'crystal', c: 2, r: 3 }, { type: 'crystal_pink', c: 11, r: 9 }, { type: 'crystal_pink', c: 18, r: 9 },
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

    for (let r = 0; r < MKD.ROWS; r++) {
      for (let c = 0; c < MKD.COLS; c++) {
        const x = c * T, y = r * T, cell = grid[r][c];
        const upPath = r > 0 && grid[r - 1][c] === 1;
        const dnPath = r < MKD.ROWS - 1 && grid[r + 1][c] === 1;
        const lfPath = c > 0 && grid[r][c - 1] === 1;
        const rtPath = c < MKD.COLS - 1 && grid[r][c + 1] === 1;

        if (cell === 1) {
          ctx.fillStyle = (r + c) % 2 === 0 ? th.path1 : th.path2;
          ctx.fillRect(x, y, T, T);
          for (let i = 0; i < 10; i++) {
            ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.24)' : 'rgba(255,255,255,0.06)';
            ctx.fillRect(x + 2 + Math.floor(rand() * (T - 4)), y + 2 + Math.floor(rand() * (T - 4)), 2, 1);
          }
          if (mapDef.id === 'tokyo') {
            const isCorner = (upPath || dnPath) && (lfPath || rtPath);
            if (isCorner) {
              ctx.fillStyle = 'rgba(226,232,240,0.35)';
              for (let z = 4; z < 20; z += 4) ctx.fillRect(x + z, y + 4, 2, 16);
            } else if (lfPath || rtPath) {
              ctx.fillStyle = '#eab308'; ctx.fillRect(x + 3, y + 11, 6, 2); ctx.fillRect(x + 15, y + 11, 6, 2);
            } else {
              ctx.fillStyle = '#eab308'; ctx.fillRect(x + 11, y + 3, 2, 6); ctx.fillRect(x + 11, y + 15, 2, 6);
            }
            ctx.fillStyle = '#0f172a';
            if (!upPath) ctx.fillRect(x, y, T, 2);
            if (!dnPath) ctx.fillRect(x, y + T - 2, T, 2);
            if (!lfPath) ctx.fillRect(x, y, 2, T);
            if (!rtPath) ctx.fillRect(x + T - 2, y, 2, T);
          } else if (mapDef.id === 'skull') {
            ctx.fillStyle = '#3b2617'; ctx.fillRect(x + 5, y + 7, 3, 2); ctx.fillRect(x + 14, y + 15, 4, 2);
            if ((r + c) % 3 === 0) {
              ctx.fillStyle = 'rgba(0,0,0,0.32)';
              ctx.fillRect(x + 8, y + 9, 7, 6); ctx.fillRect(x + 7, y + 7, 2, 2); ctx.fillRect(x + 11, y + 6, 2, 2); ctx.fillRect(x + 14, y + 7, 2, 2);
            }
            ctx.fillStyle = '#15803d';
            if (!upPath) { ctx.fillRect(x + 2, y, 5, 2); ctx.fillRect(x + 14, y, 6, 2); }
            if (!dnPath) { ctx.fillRect(x + 4, y + T - 2, 7, 2); ctx.fillRect(x + 16, y + T - 2, 5, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(15,10,30,0.45)'; ctx.fillRect(x, y + 12, T, 1); ctx.fillRect(x + 12, y, 1, T);
            ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(244,114,182,0.45)';
            ctx.fillRect(x + 9, y + 9, 6, 6); ctx.fillStyle = '#1d1336'; ctx.fillRect(x + 10, y + 10, 4, 4); ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x + 11, y + 11, 2, 2);
          }
          ctx.fillStyle = th.pathBorder;
          if (!upPath) ctx.fillRect(x, y, T, 1);
          if (!dnPath) ctx.fillRect(x, y + T - 1, T, 1);
          if (!lfPath) ctx.fillRect(x, y, 1, T);
          if (!rtPath) ctx.fillRect(x + T - 1, y, 1, T);
        } else if (cell === 2) {
          ctx.fillStyle = th.water; ctx.fillRect(x, y, T, T);
          ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x, y, T, 3);
          ctx.fillStyle = th.waterHi;
          ctx.fillRect(x + 3, y + 6, 7, 1); ctx.fillRect(x + 12, y + 13, 8, 1); ctx.fillRect(x + 5, y + 19, 6, 1);
          if (mapDef.id === 'tokyo') {
            if (r > 0 && grid[r - 1][c] !== 2) { ctx.fillStyle = '#334155'; ctx.fillRect(x, y, T, 3); ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 2, y + 1, 4, 1); ctx.fillRect(x + 14, y + 1, 4, 1); }
            if ((r + c) % 3 === 0) { ctx.fillStyle = 'rgba(244,114,182,0.35)'; ctx.fillRect(x + 8, y + 10, 6, 2); }
          } else if (mapDef.id === 'skull' && rand() > 0.45) {
            ctx.fillStyle = '#15803d'; ctx.fillRect(x + 6, y + 9, 6, 5); ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 7, y + 10, 4, 3); ctx.fillStyle = th.water; ctx.fillRect(x + 10, y + 11, 2, 1);
            if (rand() > 0.5) { ctx.fillStyle = '#f472b6'; ctx.fillRect(x + 8, y + 10, 2, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(165,243,252,0.45)'; ctx.fillRect(x + 4, y + 10, 12, 2); ctx.fillStyle = 'rgba(244,114,182,0.35)'; ctx.fillRect(x + 8, y + 16, 10, 1);
          }
        } else {
          ctx.fillStyle = (r + c) % 2 === 0 ? th.ground1 : th.ground2; ctx.fillRect(x, y, T, T);
          if (mapDef.id === 'tokyo') {
            ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(x, y, T, 1); ctx.fillRect(x, y, 1, T);
            ctx.fillStyle = 'rgba(0,0,0,0.22)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 3 + Math.floor(rand() * 17), y + 3 + Math.floor(rand() * 17), 2, 1);
            if ((upPath || dnPath) && c % 3 === 1 && cell === 0) {
              ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.fillRect(x + 8, y + (upPath ? 1 : 17), 8, 5);
              ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 11, y + (upPath ? 2 : 19), 2, 2);
            }
          } else if (mapDef.id === 'skull') {
            ctx.fillStyle = '#15803d'; for (let i = 0; i < 5; i++) ctx.fillRect(x + 2 + Math.floor(rand() * 18), y + 2 + Math.floor(rand() * 18), 2, 2);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 4 + Math.floor(rand() * 14), y + 4 + Math.floor(rand() * 14), 1, 2);
            if (rand() > 0.72) { ctx.fillStyle = rand() > 0.5 ? '#fde047' : '#f97316'; ctx.fillRect(x + 5 + Math.floor(rand() * 12), y + 5 + Math.floor(rand() * 12), 2, 2); }
          } else if (mapDef.id === 'hollow') {
            ctx.fillStyle = 'rgba(139,92,246,0.12)'; ctx.fillRect(x + 2, y + 2, T - 4, 1);
            ctx.fillStyle = rand() > 0.5 ? 'rgba(56,189,248,0.35)' : 'rgba(244,114,182,0.35)';
            ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 2, 1);
            ctx.fillRect(x + 4 + Math.floor(rand() * 16), y + 4 + Math.floor(rand() * 16), 1, 2);
          }
          if (cell === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.09)';
            ctx.fillRect(x + 2, y + 2, 3, 1); ctx.fillRect(x + 2, y + 2, 1, 3);
            ctx.fillRect(x + T - 5, y + T - 3, 3, 1); ctx.fillRect(x + T - 3, y + T - 5, 1, 3);
          }
        }
      }
    }

    for (const d of mapDef.decor || []) {
      const x = d.c * T, y = d.r * T;
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(x + 3, y + 19, 20, 4);
      if (d.type === 'building') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 1, 20, 21); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 2, 18, 19);
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 2, 18, 5); ctx.fillStyle = '#334155'; ctx.fillRect(x + 5, y + 3, 5, 3); ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 17, y + 3, 2, 2);
        for (let wy = 9; wy <= 17; wy += 4) for (let wx = 5; wx <= 16; wx += 4) { const p = rand(); ctx.fillStyle = p > 0.65 ? '#38bdf8' : (p > 0.35 ? '#fde047' : (p > 0.15 ? '#f472b6' : '#0f172a')); ctx.fillRect(x + wx, y + wy, 2, 2); }
      } else if (d.type === 'helipad') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 1, y + 1, 22, 21); ctx.fillStyle = '#334155'; ctx.fillRect(x + 2, y + 2, 20, 19); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 4, y + 4, 16, 14);
        ctx.fillStyle = '#eab308'; ctx.fillRect(x + 5, y + 5, 14, 1); ctx.fillRect(x + 5, y + 16, 14, 1); ctx.fillRect(x + 5, y + 5, 1, 12); ctx.fillRect(x + 18, y + 5, 1, 12);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 9, y + 7, 2, 8); ctx.fillRect(x + 13, y + 7, 2, 8); ctx.fillRect(x + 9, y + 10, 6, 2);
      } else if (d.type === 'billboard') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 2, 20, 20); ctx.fillStyle = '#1e293b'; ctx.fillRect(x + 3, y + 3, 18, 18);
        ctx.fillStyle = '#db2777'; ctx.fillRect(x + 4, y + 4, 16, 7); ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x + 6, y + 6, 5, 2); ctx.fillRect(x + 13, y + 6, 5, 2);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 5, y + 13, 14, 5); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 14, 10, 3); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 8, y + 15, 8, 1);
      } else if (d.type === 'tokyo_tower') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 10, y + 1, 4, 7); ctx.fillRect(x + 8, y + 7, 8, 7); ctx.fillRect(x + 5, y + 13, 14, 9);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 11, y + 2, 2, 5); ctx.fillRect(x + 9, y + 10, 6, 4); ctx.fillRect(x + 6, y + 17, 12, 4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 9, y + 7, 6, 3); ctx.fillRect(x + 7, y + 14, 10, 3);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 18, 6, 4); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 1, 2, 1);
      } else if (d.type === 'rubble') {
        ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 12, 8, 7); ctx.fillRect(x + 12, y + 8, 9, 10);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(x + 4, y + 12, 5, 2); ctx.fillRect(x + 13, y + 9, 6, 2);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 14, y + 13, 3, 2); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 15, y + 13, 1, 1);
      } else if (d.type === 'park') {
        ctx.fillStyle = '#14532d'; ctx.fillRect(x + 2, y + 2, 20, 20); ctx.fillStyle = '#15803d'; ctx.fillRect(x + 3, y + 3, 8, 8); ctx.fillRect(x + 13, y + 12, 8, 8);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 4, y + 4, 5, 4); ctx.fillStyle = '#0284c7'; ctx.fillRect(x + 12, y + 4, 7, 7); ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 14, y + 6, 3, 3);
      } else if (d.type === 'tree') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 9, y + 13, 6, 9); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 10, y + 14, 4, 7);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 3, 20, 13); ctx.fillStyle = '#14532d'; ctx.fillRect(x + 3, y + 4, 18, 11);
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 4, y + 5, 16, 8); ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 5, y + 5, 11, 4); ctx.fillStyle = '#86efac'; ctx.fillRect(x + 7, y + 6, 5, 2); ctx.fillStyle = '#f97316'; ctx.fillRect(x + 15, y + 10, 2, 2);
      } else if (d.type === 'skull') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 3, y + 3, 18, 17); ctx.fillStyle = '#a8a29e'; ctx.fillRect(x + 4, y + 4, 16, 12);
        ctx.fillStyle = '#e7e5e4'; ctx.fillRect(x + 5, y + 5, 14, 9); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6, y + 5, 11, 3);
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 4, y + 4, 4, 3); ctx.fillRect(x + 15, y + 7, 3, 3);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 9, 4, 4); ctx.fillRect(x + 14, y + 9, 4, 4); ctx.fillRect(x + 11, y + 13, 2, 2);
        ctx.fillRect(x + 6, y + 16, 2, 3); ctx.fillRect(x + 11, y + 16, 2, 3); ctx.fillRect(x + 16, y + 16, 2, 3);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 7, y + 11, 2, 1); ctx.fillRect(x + 15, y + 11, 2, 1);
      } else if (d.type === 'totem') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 7, y + 3, 10, 19); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 8, y + 4, 8, 17); ctx.fillStyle = '#9a5b32'; ctx.fillRect(x + 9, y + 5, 6, 15);
        ctx.fillStyle = '#fde047'; ctx.fillRect(x + 9, y + 8, 2, 2); ctx.fillRect(x + 13, y + 8, 2, 2); ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 9, y + 13, 6, 2); ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 10, y + 16, 4, 2);
        ctx.fillStyle = '#f97316'; ctx.fillRect(x + 9, y + 1, 6, 4); ctx.fillStyle = '#fde047'; ctx.fillRect(x + 10, y + 2, 4, 2);
      } else if (d.type === 'ruins') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 2, y + 4, 20, 17); ctx.fillStyle = '#475569'; ctx.fillRect(x + 3, y + 5, 18, 15);
        ctx.fillStyle = '#64748b'; ctx.fillRect(x + 4, y + 6, 16, 4); ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 11, 8, 9);
        ctx.fillStyle = '#15803d'; ctx.fillRect(x + 3, y + 5, 7, 3); ctx.fillRect(x + 15, y + 12, 5, 4);
      } else if (d.type === 'bones') {
        ctx.fillStyle = '#d6d3d1'; ctx.fillRect(x + 4, y + 14, 16, 3);
        ctx.fillRect(x + 5, y + 6, 2, 9); ctx.fillRect(x + 10, y + 5, 2, 10); ctx.fillRect(x + 15, y + 7, 2, 8);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 6, 1, 5); ctx.fillRect(x + 10, y + 5, 1, 5);
      } else if (d.type === 'crystal' || d.type === 'crystal_pink') {
        const mainC = d.type === 'crystal' ? '#0ea5e9' : '#db2777', hiC = d.type === 'crystal' ? '#a5f3fc' : '#fbcfe8', sideC = d.type === 'crystal' ? '#db2777' : '#38bdf8';
        ctx.fillStyle = d.type === 'crystal' ? 'rgba(56,189,248,0.22)' : 'rgba(244,114,182,0.22)'; ctx.fillRect(x + 1, y + 1, 22, 22);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 8, y + 2, 8, 19); ctx.fillRect(x + 3, y + 9, 6, 12); ctx.fillRect(x + 15, y + 8, 6, 13);
        ctx.fillStyle = mainC; ctx.fillRect(x + 9, y + 3, 6, 17); ctx.fillStyle = hiC; ctx.fillRect(x + 10, y + 4, 2, 13); ctx.fillRect(x + 11, y + 3, 1, 3);
        ctx.fillStyle = sideC; ctx.fillRect(x + 4, y + 10, 4, 10); ctx.fillRect(x + 16, y + 9, 4, 11);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 5, y + 11, 1, 5); ctx.fillRect(x + 17, y + 10, 1, 5);
      } else if (d.type === 'monolith') {
        ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(x + 2, y + 1, 20, 22);
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 6, y + 2, 12, 20); ctx.fillStyle = '#312e81'; ctx.fillRect(x + 7, y + 3, 10, 18); ctx.fillStyle = '#4c1d95'; ctx.fillRect(x + 8, y + 4, 8, 16);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 11, y + 5, 2, 12); ctx.fillRect(x + 9, y + 7, 6, 3); ctx.fillStyle = '#a5f3fc'; ctx.fillRect(x + 11, y + 6, 2, 4);
      } else if (d.type === 'rune_stone') {
        ctx.fillStyle = '#090b12'; ctx.fillRect(x + 4, y + 6, 16, 14); ctx.fillStyle = '#3b245e'; ctx.fillRect(x + 5, y + 7, 14, 12);
        ctx.fillStyle = '#e879f9'; ctx.fillRect(x + 7, y + 9, 10, 2); ctx.fillRect(x + 9, y + 13, 6, 2); ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 11, y + 11, 2, 2);
      }
    }

    const sp = mapDef.waypoints[0];
    ctx.fillStyle = 'rgba(239,68,68,0.38)'; ctx.fillRect(sp[0] * T, sp[1] * T, T, T);
    ctx.fillStyle = '#991b1b'; ctx.fillRect(sp[0] * T, sp[1] * T + 2, 5, T - 4);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(sp[0] * T + 1, sp[1] * T + 4, 3, T - 8);
    ctx.fillStyle = '#fde047'; ctx.fillRect(sp[0] * T + 2, sp[1] * T + 7, 1, T - 14);
    return canvas;
  };
})(window);
