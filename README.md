# MONARCH: Kaiju Defense v2.1.0 (Android — Pixel Art Tower Defense)

Jogo Tower Defense em **pixel art** com temática **Godzilla e Monsterverso**, mapas ricos com marcos temáticos e chefões colossais detalhados, desenvolvido para **Android** (`minSdk 21` / Android 5.0+ até Android 15 / `targetSdk 35`).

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
2. Abra o arquivo pelo gerenciador de arquivos e autorize **"Instalar apps desconhecidos"** para o navegador ou gerenciador de arquivos.
3. Se o **Google Play Protect** exibir aviso de app fora da Play Store, toque em **"Mais detalhes" → "Instalar assim mesmo"**.
4. Em tablets **Samsung (One UI 6+)**, se o botão de instalar aparecer bloqueado, desative temporariamente o **Bloqueador Automático** em *Configurações → Segurança e privacidade → Bloqueador automático*.

## Como Recompilar

### Script rápido offline (Android SDK CLI)
```bash
./build_apk.sh
```

### Android Studio / Gradle
Abra a pasta raiz do repositório no Android Studio e execute **Run** ou **Build APK(s)**.

## Conteúdo da Versão 2.0
- **7 Defesas & Titãs Aliados** (com 3 níveis de evolução cada):
  - **Bateria Maser** (Monarch)
  - **Posto Cryo-32** (emissor criogênico em área)
  - **Artilharia ORCA** (mísseis explosivos terrestres)
  - **Mothra** (dano aéreo bônus + buff de velocidade para torres vizinhas)
  - **Kong** (Machado Atômico → Manopla B.E.A.S.T no Nv.3)
  - **Shimo** (Titã Primordial do Gelo — Sopro Glacial perfurante que congela inimigos!)
  - **Godzilla Alfa** (Sopro Atômico perfurante → **Godzilla Evoluído Rosa** no Nv.3)
- **11 Ameaças Kaiju & 4 Chefões (15 Ondas + Modo Infinito)**:
  - Skullcrawler, Warbat, MUTO Macho (EMP), MUTO Fêmea, Rodan, Skar King, Destoroyah Agregado
  - **Mechagodzilla** (Chefe da Onda 6)
  - **Gigan** (Mini-Chefe Cibernético da Onda 9 — Visor Laser e serra abdominal)
  - **King Ghidorah** (Chefe Ômega da Onda 12 — regeneração e tempestade elétrica)
  - **Destoroyah Forma Final** (Chefe Final da Onda 15 — Aura Micro-Oxigênio e divisão em Agregados aos 50% de HP!)
- **📖 Dossiê Monarch (Bestiário Completo)**:
  - Acessível pelo menu principal, pelo HUD em combate ou pela pausa.
  - Exibe sprites pixel art ampliados, códigos de classificação Monarch, atributos, fraquezas táticas, lore e contador persistente de abates por espécie.
- **3 Mapas**: Baía de Tóquio, Ilha da Caveira e Terra Oca.
- **Habilidade Especial**: Ataque Aéreo Termonuclear do **USS Argo**.
- **Integração Nativa Android**: Modo imersivo fullscreen, orientação `sensorLandscape`, vibração háptica (`AndroidBridge.vibrate`), persistência via `SharedPreferences` e controle nativo do botão Voltar.
