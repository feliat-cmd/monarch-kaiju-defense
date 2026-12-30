# MONARCH: Kaiju Defense v3.0.0 (Android — Pixel Art Tower Defense)

Jogo Tower Defense em **pixel art** com temática **Godzilla e Monsterverso**, **6 Torres Humanas Monarch com evoluções ramificadas no Nv.3**, **4 Titãs Heróis jogáveis e móveis**, mapas ricos e chefões colossais — desenvolvido para **Android** (`minSdk 21` / Android 5.0+ até Android 15 / `targetSdk 35`).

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

## Conteúdo da Versão 3.0 (Hero Edition)

### 4 Titãs Heróis (Escolha 1 antes de iniciar o mapa!)
Cada Titã atua como uma **tropa móvel** comandada por você (`⚑ MOVER` ou tocando diretamente no Titã), enfrenta hordas de monstros, sofre dano em combate, regenera fora de luta, entra em **cooldown de renascimento** se for abatido e possui uma **Habilidade Especial ativa**:
- **Godzilla** (`860 HP`) — Brawler linha de frente • Especial: **Sopro Atômico** (feixe perfurante termonuclear).
- **Kong** (`780 HP`) — Guerreiro veloz com Machado Dorsal + Manopla B.E.A.S.T • Especial: **Impacto Sísmico** (salto + dano em área + atordoamento).
- **Shimo** (`1040 HP`) — Tanque glacial primordial • Especial: **Era Glacial** (congela todos os Kaijus próximos em blocos de gelo).
- **Mothra** (`580 HP`) — Voadora à distância antiaérea • Especial: **Luz Divina** (dano em área + cura 40% HP + sobrecarga de +55% velocidade nas torres).

### 6 Torres Humanas Monarch (Cada uma com 2 escolhas distintas no Nv.3!)
1. **Bateria Maser (`60⚡`)** → **3A Arco Tesla** (raio salta para 3 alvos) **OU** **3B Foco Alfa** (cadência extrema em alvo único).
2. **Posto Cryo-32 (`85⚡`)** → **3A Zero Absoluto** (congela inimigos) **OU** **3B Quebra-Gelo** (área gigante + +35% dano recebido).
3. **Artilharia ORCA (`110⚡`)** → **3A Salva Dupla** (dispara 2 projéteis simultâneos) **OU** **3B Morteiro O₂** (projétil colossal com dano/área massivos e cadência menor).
4. **Bunker Railgun (`130⚡`)** → **3A Railgun Perfurante** (atravessa toda a linha ignorando armadura) **OU** **3B Gauss Tripla** (rajadas rápidas de 3 tiros AP).
5. **Bateria SAM Antiaérea (`95⚡`)** → **3A Enxame Stinger** (4 mísseis simultâneos) **OU** **3B Caça-Titã EMP** (dano extremo em voadores + bloqueia regeneração).
6. **Radar Monarch (`135⚡`)** → **3A Comando ORCA** (aura gigante +42% vel / +16 alcance + marca alvo) **OU** **3B Reator Hollow** (+65⚡ por onda + canhão de plasma).

### 11 Ameaças Kaiju, 4 Chefões Colossais & Dossiê Monarch (3 Abas)
- **Chefões**: **Mechagodzilla** (Onda 6), **Gigan** (Onda 9), **King Ghidorah** (Onda 12) e **Destoroyah Forma Final** (Onda 15) + Modo Infinito.
- **3 Mapas ricos**: Baía de Tóquio, Ilha da Caveira e Terra Oca.
- **📖 Dossiê Monarch**: 3 abas (*Titãs Heróis*, *Torres Monarch* e *Ameaças Kaiju*) com sprites ampliados e registro de abates.

## Como Recompilar
```bash
./build_apk.sh
```
Ou abra a pasta raiz diretamente no **Android Studio**.
