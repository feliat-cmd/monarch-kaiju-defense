# MONARCH: Kaiju Defense v5.0.0 (Android — Pixel Art Tower Defense)

Jogo Tower Defense em **pixel art** com temática **Godzilla e Monsterverso**, **6 fases (2 por dificuldade, 3 com rotas duplas)**, **Modo Nightmare em todos os setores (HP +65%, 5 mutações únicas de inimigos e 6 cataclismos ambientais)**, torres humanas destrutíveis e **4 Titãs Heróis com evolução Nv.1 → Nv.10** — desenvolvido para **Android** (`minSdk 21` / Android 5.0+ até Android 15 / `targetSdk 35`).

## Como Instalar o APK no Android / Tablet

O APK já está compilado, alinhado (`zipalign`) e assinado com os esquemas **v1 + v2 + v3** (`SHA256withRSA`, certificado válido 2024–2051) em:

```
dist/monarch-kaiju-defense.apk
```

### Via ADB (USB)
```bash
adb install -r dist/monarch-kaiju-defense.apk
```

### Instalação direta no tablet / celular
1. Baixe `dist/monarch-kaiju-defense.apk` no seu tablet Android.
2. Abra o arquivo pelo gerenciador de arquivos e autorize **"Instalar apps desconhecidos"**.
3. Se o **Google Play Protect** exibir aviso de app fora da Play Store, toque em **"Mais detalhes" → "Instalar assim mesmo"**.
4. Em tablets **Samsung (One UI 6+)**, se o botão de instalar aparecer bloqueado, desative temporariamente o **Bloqueador Automático** em *Configurações → Segurança e privacidade → Bloqueador automático*.

## Conteúdo da Versão 5.0 (Nightmare & Dual-Lane Edition)

### 6 Setores Monarch (2 por Dificuldade — 3 com Rotas Duplas!)
- **Normal**:
  1. **Baía de Tóquio** (*1 Rota*) — Nightmare: **🌧 Tempestade Torrencial EMP** (chuva intensa + relâmpagos ramificados).
  2. **Ponte Golden Gate** (*2 Rotas — A & B*) — Nightmare: **☄ Chuva de Meteoros Carmesim** (céu vermelho-sangue + meteoros caindo com alerta e crateras fumegantes).
- **Difícil**:
  3. **Ilha da Caveira** (*1 Rota*) — Nightmare: **🌋 Erupção & Fissuras de Lava** (rachaduras incandescentes no chão jorrando magma + cinzas vulcânicas).
  4. **Hong Kong Neon** (*2 Rotas — A & B*) — Nightmare: **⚡ Apagão & Tempestade de Plasma** (curto-circuito geral, arcos de plasma e chuva ácida neon).
- **Titã (Extremo)**:
  5. **Terra Oca** (*1 Rota*) — Nightmare: **🌀 Colapso Gravitacional** (fendas de antimatéria + fragmentos de rocha levitando).
  6. **Posto 32: Antártida** (*2 Rotas — A & B*) — Nightmare: **❄ Zero Absoluto & Fissuras Abissais** (nevasca horizontal, aurora boreal sangrenta e rachaduras douradas sob o gelo).

### ☠ Modo Nightmare (Disponível em todas as 6 fases!)
- Inimigos com **+65% HP**, **+10% velocidade**, **+20% dano em torres**, iluminação de urgência com vinheta carmesim pulsante, HUD em alerta vermelho, recordes separados e **+50% de pontuação**.
- **5 Mutações Únicas de Inimigos Nightmare**:
  1. **🔥 Fúria Alfa (< 40% HP)**: +38% velocidade e +35% cadência de ataque contra torres e Herói.
  2. **🛡️ Escudo Termonuclear**: elites e chefões chegam com barreira roxa absorvedora (22–30% HP) que bloqueia lentidão/congelamento; chefões recarregam 40% do escudo periodicamente!
  3. **☢️ Ruptura Radioativa**: inimigos voláteis detonam onda radioativa ao morrer, danificando torres próximas e o Titã Herói.
  4. **🥚 Enxame Parasita**: MUTO Fêmea e Skar King liberam 2 parasitas rápidos ao morrer; King Ghidorah convoca Warbats aos 50% de HP.
  5. **⚡ Interferência EMP**: elites e chefões disparam faíscas EMP que paralisam temporariamente torres próximas.

### Destruição Monsterverso, 4 Titãs Heróis (Nv.1 → Nv.10) & 6 Torres Humanas
- **Torres destrutíveis**: Kaijus atacam e destroem torres deixando ruínas fumegantes (com **🔧 REPARAR** e **🔧 RECONSTRUIR** mantendo evoluções e ramo Nv.3!).
- **4 Titãs Heróis com 4 formas visuais (Nv.1 / Nv.3 / Nv.6 / Nv.10★) e 2 habilidades selecionáveis antes do mapa**: **Godzilla**, **Kong**, **Shimo** e **Mothra**.
- **6 Torres Humanas com 2 especializações no Nv.3**: Maser, Cryo-32, Artilharia ORCA, Bunker Railgun, Bateria SAM e Radar Monarch.
- **📖 Dossiê Monarch (4 Abas)**: *Titãs Heróis*, *Torres Monarch*, *Ameaças Kaiju (11 + 4 Chefes)* e *☠ Nightmare (5 Mutações & 6 Cataclismos)*.

## Como Recompilar
```bash
./build_apk.sh
```
Ou abra a pasta raiz diretamente no **Android Studio**.
