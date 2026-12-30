# MONARCH: Kaiju Defense v4.0.0 (Android — Pixel Art Tower Defense)

Jogo Tower Defense em **pixel art** com temática **Godzilla e Monsterverso**, **torres humanas destrutíveis com reconstrução/reparo**, **4 Titãs Heróis com evolução Nv.1 → Nv.10 (4 formas visuais cada)** e **2 habilidades selecionáveis antes do mapa** — desenvolvido para **Android** (`minSdk 21` / Android 5.0+ até Android 15 / `targetSdk 35`).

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

## Conteúdo da Versão 4.0 (Destruction & Evolution Edition)

### Destruição Monsterverso: Torres Atacadas, Ruínas & Reconstrução
- Os Kaijus atacam as torres humanas próximas durante a invasão (com alertas visuais, barras de vida e partículas de impacto).
- **🔧 REPARAR**: Restaure torres danificadas pagando um custo proporcional ao dano sofrido.
- **🔥 RUÍNAS & 🔧 RECONSTRUIR**: Torres destruídas deixam destroços fumegantes no terreno. Você pode **reconstruí-las** por **45% do valor total investido** (preservando todas as evoluções e o ramo Nv.3 escolhido!) ou **limpar** os escombros recuperando 25% de sucata.

### 4 Titãs Heróis com Evolução Nv.1 → Nv.10 (4 Formas Visuais) & 2 Habilidades Selecionáveis
Antes de iniciar o setor, escolha **1 Titã Herói** e **1 entre 2 Habilidades Ativas**. Todo Titã começa o mapa no **Nível 1**, ganha XP eliminando inimigos e evolui automaticamente até o **Nível 10**, transformando seu visual em pixel art nos níveis **1, 3, 6 e 10 (Forma Suprema)**:
- **Godzilla** (Predador → Atômico → Evoluído Rosa → **Burning Godzilla**):
  - *Hab. A*: **Sopro Atômico** (feixe perfurante que ignora 100% da armadura)
  - *Hab. B*: **Pulso Termonuclear** (explosão 360° + +35% vulnerabilidade nos sobreviventes)
- **Kong** (Ilha da Caveira → Machado Ósseo → Manopla B.E.A.S.T → **Rei Imperial**):
  - *Hab. A*: **Impacto Sísmico** (salto + dano em área + atordoamento)
  - *Hab. B*: **Fúria B.E.A.S.T** (arremesso de machado perfurante + fúria com +75% vel e roubo de vida)
- **Shimo** (Geada → Espinhos de Gelo → Cristais Neon → **Era Glacial Suprema**):
  - *Hab. A*: **Era Glacial 360°** (congela todos os Kaijus próximos em gelo sólido)
  - *Hab. B*: **Sopro Glacial** (feixe perfurante que congela fileiras + aplica Quebra-Gelo)
- **Mothra** (Asas Primordiais → Olhos Cianos → Rainha Radiante → **Forma Celestial**):
  - *Hab. A*: **Luz Divina** (dano em área + cura 45% HP + +55% vel nas torres)
  - *Hab. B*: **Teia & Reconstrução** (imobiliza Kaijus em área + **repara +45% do HP de todas as torres humanas**!)

### 6 Torres Humanas Monarch (Cada uma com HP próprio e 2 escolhas distintas no Nv.3!)
1. **Bateria Maser (`60⚡`)** → **3A Arco Tesla** (raio salta para 3 alvos) **OU** **3B Foco Alfa** (cadência extrema em alvo único).
2. **Posto Cryo-32 (`85⚡`)** → **3A Zero Absoluto** (congela inimigos) **OU** **3B Quebra-Gelo** (área gigante + +35% dano recebido).
3. **Artilharia ORCA (`110⚡`)** → **3A Salva Dupla** (dispara 2 projéteis simultâneos) **OU** **3B Morteiro O₂** (projétil colossal com dano/área massivos e cadência menor).
4. **Bunker Railgun (`130⚡`)** → **3A Railgun Perfurante** (atravessa toda a linha ignorando armadura) **OU** **3B Gauss Tripla** (rajadas rápidas de 3 tiros AP).
5. **Bateria SAM Antiaérea (`95⚡`)** → **3A Enxame Stinger** (4 mísseis simultâneos) **OU** **3B Caça-Titã EMP** (dano extremo em voadores + bloqueia regeneração).
6. **Radar Monarch (`135⚡`)** → **3A Comando ORCA** (aura gigante +42% vel / +16 alcance + marca alvo) **OU** **3B Reator Hollow** (+65⚡ por onda + canhão de plasma).

### 11 Ameaças Kaiju, 4 Chefões Colossais & Dossiê Monarch (3 Abas)
- **Chefões**: **Mechagodzilla** (Onda 6), **Gigan** (Onda 9), **King Ghidorah** (Onda 12) e **Destoroyah Forma Final** (Onda 15) + Modo Infinito.
- **3 Mapas ricos**: Baía de Tóquio, Ilha da Caveira e Terra Oca.
- **📖 Dossiê Monarch**: 3 abas (*Titãs Heróis 4×4 Formas*, *Torres Monarch* e *Ameaças Kaiju*) com sprites ampliados e registro de abates.

## Como Recompilar
```bash
./build_apk.sh
```
Ou abra a pasta raiz diretamente no **Android Studio**.
