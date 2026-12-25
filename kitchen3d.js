/* ==========================================================================
   SOFIA 3D ARCHITECTURAL KITCHEN STUDIO — HIGH-DETAIL REALISTIC INTERIOR
   - Procedural studio PMREM reflection environment + bump-mapped PBR materials
   - Articulated 2-part Blum-style concealed cup hinges (mounting plate, soft-close
     arm, Ø35mm door cup & swinging linkage) + recessed under-sink siphon & shelves
   - Double-wall Tandembox drawers with synchronized telescopic slides & cutlery tray
   - True recessed undermount sink basin, mixer faucet with lever, induction glass UI
   - Sculpted LatheGeometry stoneware vase + organic curved olive/eucalyptus branches
   - Designer fluted dining table, curved ergonomic chairs & wave-pleated curtains
   ========================================================================== */

(function () {
  "use strict";

  const COLLECTIONS = {
    econom: {
      name: "Коллекция «Эконом»",
      price: "от 50 000 ₽ / п.м.",
      desc: "Скандинавский модерн: тёплые кашемировые фасады МДФ и светлый дуб на контрасте с тёмной сланцевой столешницей и стенами оттенка тёплого шалфея.",
      roomBg: 0x8b8f84,
      wallHex: "#8d9286",
      wallAccent: "#777c70",
      floorType: "oak",
      floorBase: "#b08960",
      floorLine: "#8d6a45",
      ceilingColor: 0xe6e1d7,
      skirtingColor: 0xd9d2c7,
      curtainColor: 0xf0ebe1,
      moldings: false,
      classicFrames: false,
      facadeColor: 0xe2dacd,
      facadeRough: 0.46,
      facadeMetal: 0.04,
      upperWood: "#b78d63",
      carcassColor: 0x4b4843,
      stoneBase: "#393836",
      stoneVein: "#615e58",
      backsplashBase: "#dcd6cb",
      backsplashVein: "#b8b0a3",
      metalColor: 0x262523,
      faucetColor: 0x2c2b29,
      stoolSeat: 0x5c6055,
      fluted: false,
      glassOpacity: 0.28,
      sunColor: 0xfff4e4,
      sunIntensity: 1.38,
      hemiSky: 0xfffaf2,
      hemiGround: 0x5b5347,
      lampGlow: 0xfff0d4,
    },
    prestige: {
      name: "Коллекция «Престиж»",
      price: "от 60 000 ₽ / п.м.",
      desc: "Архитектурный минимализм: глубокий шёлковый графит, рифлёный шпон американского ореха, мраморная столешница и латунный профиль Gola в светлом зале из микроцемента.",
      roomBg: 0xb4aa9c,
      wallHex: "#bfb5a7",
      wallAccent: "#a49989",
      floorType: "walnut",
      floorBase: "#7a5e48",
      floorLine: "#563f2e",
      ceilingColor: 0xe9e3d9,
      skirtingColor: 0x35322f,
      curtainColor: 0xe8e0d3,
      moldings: false,
      classicFrames: false,
      facadeColor: 0x2b2a28,
      facadeRough: 0.34,
      facadeMetal: 0.12,
      upperWood: "#7b5336",
      carcassColor: 0x211f1d,
      stoneBase: "#e5ddd2",
      stoneVein: "#9b8f80",
      backsplashBase: "#dfd6c9",
      backsplashVein: "#948879",
      metalColor: 0xc89b5a,
      faucetColor: 0xc89b5a,
      stoolSeat: 0x8b5a3c,
      fluted: true,
      glassOpacity: 0.34,
      sunColor: 0xffecd2,
      sunIntensity: 1.44,
      hemiSky: 0xfff5e8,
      hemiGround: 0x574c41,
      lampGlow: 0xffd79e,
    },
    italy: {
      name: "Коллекция «Италия»",
      price: "от 80 000 ₽ / п.м.",
      desc: "Итальянская неоклассика: рамочные фасады из массива благородного ореха, тёплый травертин, тонированная витрина и классические молдинги на стенах оттенка тауп.",
      roomBg: 0x9b9084,
      wallHex: "#a09589",
      wallAccent: "#877c70",
      floorType: "travertine",
      floorBase: "#d3c3ad",
      floorLine: "#aa9880",
      ceilingColor: 0xebe4d8,
      skirtingColor: 0xe0d6c6,
      curtainColor: 0xefe7da,
      moldings: true,
      classicFrames: true,
      facadeColor: 0x5c3e2a,
      facadeRough: 0.4,
      facadeMetal: 0.06,
      upperWood: "#5c3e2a",
      carcassColor: 0x3b291d,
      stoneBase: "#e4d7c4",
      stoneVein: "#a18b70",
      backsplashBase: "#e4d7c4",
      backsplashVein: "#a18b70",
      metalColor: 0xb68649,
      faucetColor: 0xb68649,
      stoolSeat: 0xd8ccb8,
      fluted: false,
      glassOpacity: 0.36,
      sunColor: 0xffe8c7,
      sunIntensity: 1.46,
      hemiSky: 0xfff4e4,
      hemiGround: 0x625242,
      lampGlow: 0xffd89c,
    },
  };

  /* ------------------------------------------------------------------------
     PROCEDURAL ARCHITECTURAL TEXTURES
     ------------------------------------------------------------------------ */

  function makeEnvMap(renderer) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#f7efe3");
    grad.addColorStop(0.32, "#d4c8b8");
    grad.addColorStop(0.52, "#756a5e");
    grad.addColorStop(1, "#26211c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = "rgba(255,250,238,0.95)";
    ctx.fillRect(46, 48, 96, 82);
    ctx.fillStyle = "rgba(255,232,194,0.8)";
    ctx.fillRect(200, 20, 150, 26);
    ctx.fillStyle = "rgba(255,244,225,0.5)";
    ctx.fillRect(386, 66, 76, 68);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.PMREMGenerator) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromEquirectangular(tex);
      tex.dispose();
      pmrem.dispose();
      return envRT.texture;
    }
    return tex;
  }

  function makePlasterTexture(baseHex, accentHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 180; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 18 + Math.random() * 84;
      const g = ctx.createRadialGradient(x, y, 3, x, y, r);
      g.addColorStop(0, accentHex);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.085;
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.2, 1.4);
    return tex;
  }

  function makeFloorTexture(type, baseHex, lineHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    if (type === "travertine") {
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 2; col++) {
          ctx.fillStyle = (row + col) % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
          ctx.fillRect(col * 256, row * 256, 256, 256);
        }
      }
      ctx.strokeStyle = lineHex;
      ctx.lineWidth = 3;
      for (let i = 0; i <= 512; i += 256) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
      }
      ctx.globalAlpha = 0.2;
      for (let v = 0; v < 24; v++) {
        ctx.lineWidth = 1 + Math.random() * 2;
        ctx.beginPath();
        let x = 0, y = Math.random() * 512;
        ctx.moveTo(x, y);
        while (x < 512) { x += 32; y += (Math.random() - 0.5) * 18; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      const plankH = 64;
      for (let row = 0; row < 8; row++) {
        const y = row * plankH;
        const tint = ((row * 37) % 3) * 0.03;
        ctx.fillStyle = row % 2 === 0 ? `rgba(255,245,230,${tint})` : `rgba(20,10,5,${tint + 0.03})`;
        ctx.fillRect(0, y, 512, plankH);
        ctx.strokeStyle = lineHex;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
        const joint = ((row * 197) % 380) + 60;
        ctx.beginPath(); ctx.moveTo(joint, y); ctx.lineTo(joint, y + plankH); ctx.stroke();
        ctx.fillStyle = "rgba(25,12,5,0.075)";
        for (let g = 0; g < 22; g++) {
          ctx.fillRect(0, y + Math.random() * plankH, 512, 1.2);
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.5, 3.5);
    return tex;
  }

  function makeWoodTexture(hexBase, fluted) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = hexBase;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 440; i++) {
      const y = Math.random() * 512;
      const alpha = 0.045 + Math.random() * 0.085;
      ctx.fillStyle = i % 2 === 0 ? `rgba(18,10,5,${alpha})` : `rgba(255,235,210,${alpha * 0.45})`;
      ctx.fillRect(0, y, 512, 1 + Math.random() * 2.2);
    }
    if (fluted) {
      for (let x = 0; x < 512; x += 20) {
        const g = ctx.createLinearGradient(x, 0, x + 20, 0);
        g.addColorStop(0, "rgba(0,0,0,0.42)");
        g.addColorStop(0.32, "rgba(255,244,225,0.16)");
        g.addColorStop(0.7, "rgba(0,0,0,0.08)");
        g.addColorStop(1, "rgba(0,0,0,0.45)");
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 20, 512);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeStoneTexture(baseHex, veinHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 48; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, r = 28 + Math.random() * 82;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, "rgba(255,255,255,0.06)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.strokeStyle = veinHex;
    ctx.globalAlpha = 0.28;
    for (let v = 0; v < 16; v++) {
      ctx.lineWidth = 0.8 + Math.random() * 2.3;
      ctx.beginPath();
      let x = 0, y = Math.random() * 512;
      ctx.moveTo(x, y);
      while (x < 512) {
        x += 30 + Math.random() * 24;
        y += (Math.random() - 0.5) * 34;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeCeramicSpeckleTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#e6ddd0";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = 0.4 + Math.random() * 1.1;
      ctx.fillStyle = i % 3 === 0 ? "rgba(95,82,68,0.22)" : "rgba(145,130,112,0.16)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function makeCooktopTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#101114";
    ctx.fillRect(0, 0, 512, 512);
    // Subtle dark glass reflection sheen
    const sheen = ctx.createLinearGradient(0, 0, 512, 512);
    sheen.addColorStop(0, "rgba(255,255,255,0.05)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.04)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, 512, 512);

    // 4 Induction cooking zones with architectural thin rings & crosshairs
    const zones = [
      { x: 140, y: 152, r: 78 },
      { x: 372, y: 152, r: 64 },
      { x: 140, y: 332, r: 64 },
      { x: 372, y: 332, r: 82 },
    ];
    ctx.strokeStyle = "rgba(218, 210, 198, 0.55)";
    zones.forEach((z) => {
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.r * 0.58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Center + crosshair
      ctx.beginPath();
      ctx.moveTo(z.x - 10, z.y); ctx.lineTo(z.x + 10, z.y);
      ctx.moveTo(z.x, z.y - 10); ctx.lineTo(z.x, z.y + 10);
      ctx.stroke();
    });

    // Touch slider control bar along front edge
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(102, 444, 308, 34);
    ctx.fillStyle = "rgba(235, 195, 140, 0.85)";
    ctx.font = "600 13px monospace";
    ctx.textAlign = "center";
    ctx.fillText("0  1  2  3  4  5  6  7  8  9  P", 256, 466);
    ctx.fillStyle = "rgba(255, 120, 90, 0.9)";
    ctx.beginPath();
    ctx.arc(120, 461, 4, 0, Math.PI * 2);
    ctx.fill();

    return new THREE.CanvasTexture(c);
  }


  function makeOvenDisplayTexture(clockText) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#121214";
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 504, 120);
    // Digital LED clock center
    ctx.fillStyle = "#ffe2bc";
    ctx.font = "500 36px monospace";
    ctx.textAlign = "center";
    ctx.fillText(clockText, 256, 76);
    // Subtle touch icons left & right
    ctx.fillStyle = "rgba(235, 225, 212, 0.6)";
    [92, 144, 368, 420].forEach((ix) => {
      ctx.beginPath();
      ctx.arc(ix, 64, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ix, 64, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    return new THREE.CanvasTexture(c);
  }


  function makeWindowDaylightTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#e9f0f5");
    g.addColorStop(0.55, "#f7f1e6");
    g.addColorStop(0.82, "#e5decb");
    g.addColorStop(1, "#c8ccb8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);
    // Soft out-of-focus garden canopy bokeh at lower edge
    for (let i = 0; i < 18; i++) {
      const x = Math.random() * 256;
      const y = 360 + Math.random() * 140;
      const r = 28 + Math.random() * 48;
      const bg = ctx.createRadialGradient(x, y, 4, x, y, r);
      bg.addColorStop(0, "rgba(116, 134, 104, 0.24)");
      bg.addColorStop(1, "rgba(116, 134, 104, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    return new THREE.CanvasTexture(c);
  }

  function makePaintingTexture(kind) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 700;
    const ctx = c.getContext("2d");

    // Subtle woven canvas texture helper
    function addCanvasGrain(alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      for (let i = 0; i < 900; i++) {
        const gx = Math.random() * 512;
        const gy = Math.random() * 700;
        ctx.fillStyle = i % 2 === 0 ? "#241d17" : "#ffffff";
        ctx.fillRect(gx, gy, i % 3 === 0 ? 12 : 2, i % 3 === 0 ? 1 : 9);
      }
      ctx.restore();
    }

    if (kind === "econom_left") {
      // Scandinavian minimalist culinary still-life: ceramic pitcher + olive sprig
      ctx.fillStyle = "#efe9de";
      ctx.fillRect(0, 0, 512, 700);
      // Warm sunlit arch backdrop
      ctx.fillStyle = "#dfe0d4";
      ctx.beginPath();
      ctx.arc(256, 310, 175, Math.PI, 0);
      ctx.lineTo(431, 560);
      ctx.lineTo(81, 560);
      ctx.closePath();
      ctx.fill();
      // Linen table plane
      ctx.fillStyle = "#d9cfbf";
      ctx.fillRect(0, 510, 512, 190);
      // Soft cast shadow
      ctx.fillStyle = "rgba(65, 58, 48, 0.16)";
      ctx.beginPath();
      ctx.ellipse(278, 535, 118, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Sculpted terracotta pitcher
      const pg = ctx.createLinearGradient(170, 290, 315, 530);
      pg.addColorStop(0, "#c58964");
      pg.addColorStop(0.55, "#a96b47");
      pg.addColorStop(1, "#7c4b30");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(215, 320);
      ctx.bezierCurveTo(170, 385, 165, 485, 200, 532);
      ctx.lineTo(298, 532);
      ctx.bezierCurveTo(330, 485, 322, 385, 275, 320);
      ctx.lineTo(282, 278);
      ctx.lineTo(208, 278);
      ctx.closePath();
      ctx.fill();
      // Pitcher handle
      ctx.strokeStyle = "#8d5638";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(296, 365, 38, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      // Delicate olive branch rising from pitcher
      ctx.strokeStyle = "#565043";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(246, 285);
      ctx.quadraticCurveTo(232, 210, 186, 148);
      ctx.moveTo(248, 285);
      ctx.quadraticCurveTo(275, 205, 328, 162);
      ctx.stroke();
      const leaves = [
        [218, 222, -0.8], [202, 190, -1.1], [234, 198, 0.5], [186, 152, -0.7],
        [278, 225, 0.7], [302, 196, 0.9], [286, 180, -0.3], [326, 164, 0.6],
      ];
      ctx.fillStyle = "#627356";
      leaves.forEach(([lx, ly, ang]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      // Small ceramic bowl beside pitcher
      ctx.fillStyle = "#ede6da";
      ctx.beginPath();
      ctx.arc(348, 502, 54, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      addCanvasGrain(0.06);
    } else if (kind === "econom_right") {
      // Scandinavian minimalist stoneware bowls & coffee carafe composition
      ctx.fillStyle = "#efe9de";
      ctx.fillRect(0, 0, 512, 700);
      ctx.fillStyle = "#e3d9c8";
      ctx.fillRect(58, 86, 396, 528);
      ctx.fillStyle = "#cec3b0";
      ctx.fillRect(58, 468, 396, 146);
      // Organic muted sage backdrop circle
      ctx.fillStyle = "#9ca391";
      ctx.beginPath();
      ctx.arc(256, 290, 128, 0, Math.PI * 2);
      ctx.fill();
      // Matte espresso carafe silhouette
      ctx.fillStyle = "#3a3834";
      ctx.beginPath();
      ctx.moveTo(212, 290);
      ctx.lineTo(188, 495);
      ctx.lineTo(318, 495);
      ctx.lineTo(294, 290);
      ctx.closePath();
      ctx.fill();
      // Cream glaze top collar
      ctx.fillStyle = "#f2ece1";
      ctx.fillRect(206, 268, 94, 34);
      // Stacked ceramic bowls in foreground
      ctx.fillStyle = "#b87a52";
      ctx.beginPath();
      ctx.arc(335, 474, 58, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f3ede2";
      ctx.beginPath();
      ctx.arc(178, 488, 46, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      // Minimal fine botanical stem line
      ctx.strokeStyle = "#35332f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(155, 490);
      ctx.bezierCurveTo(130, 355, 178, 220, 265, 145);
      ctx.stroke();
      addCanvasGrain(0.06);
    } else if (kind === "prestige_left") {
      // Architectural gallery relief abstract: travertine arch, charcoal fold & ochre stroke
      const bg = ctx.createLinearGradient(0, 0, 512, 700);
      bg.addColorStop(0, "#d8cfc2");
      bg.addColorStop(1, "#bfb3a2");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 700);
      // Warm raw-plaster sweeping arch
      ctx.fillStyle = "#ebe3d6";
      ctx.beginPath();
      ctx.arc(210, 375, 195, Math.PI * 0.9, Math.PI * 2.15);
      ctx.lineTo(395, 620);
      ctx.lineTo(68, 620);
      ctx.closePath();
      ctx.fill();
      // Deep architectural graphite monolith
      const mg = ctx.createLinearGradient(220, 180, 420, 600);
      mg.addColorStop(0, "#2c2926");
      mg.addColorStop(1, "#191715");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.moveTo(265, 195);
      ctx.bezierCurveTo(385, 220, 428, 395, 372, 575);
      ctx.lineTo(222, 575);
      ctx.bezierCurveTo(255, 445, 232, 310, 265, 195);
      ctx.closePath();
      ctx.fill();
      // Warm burnt-sienna brass-ochre brushstroke accent
      ctx.strokeStyle = "#a86b3e";
      ctx.lineWidth = 34;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(118, 495);
      ctx.quadraticCurveTo(245, 365, 382, 305);
      ctx.stroke();
      // Delicate gold leaf line
      ctx.strokeStyle = "rgba(214, 174, 112, 0.78)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(112, 238);
      ctx.quadraticCurveTo(252, 290, 398, 224);
      ctx.stroke();
      addCanvasGrain(0.09);
    } else if (kind === "prestige_right") {
      // Complementary Poliform/Boffi architectural abstract diptych
      const bg = ctx.createLinearGradient(0, 0, 512, 700);
      bg.addColorStop(0, "#cfc5b7");
      bg.addColorStop(1, "#b4a795");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 700);
      // Warm travertine vertical slab
      ctx.fillStyle = "#e6ddd0";
      ctx.fillRect(182, 85, 248, 470);
      // Dark espresso sculptural half-moon
      ctx.fillStyle = "#24211e";
      ctx.beginPath();
      ctx.arc(218, 380, 152, Math.PI * 0.45, Math.PI * 1.55);
      ctx.closePath();
      ctx.fill();
      // Terracotta / walnut vertical accent bar
      ctx.fillStyle = "#8c5634";
      ctx.fillRect(284, 165, 76, 365);
      // Subtle gold architectural arc
      ctx.strokeStyle = "rgba(214, 174, 112, 0.85)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(290, 360, 145, -Math.PI * 0.35, Math.PI * 0.42);
      ctx.stroke();
      addCanvasGrain(0.09);
    } else if (kind === "italy_left") {
      // Classical Italian oil still-life: amphora, Amalfi lemons & olive branch on linen table
      const bg = ctx.createRadialGradient(210, 260, 35, 256, 350, 420);
      bg.addColorStop(0, "#685848");
      bg.addColorStop(0.65, "#42362b");
      bg.addColorStop(1, "#272019");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 700);
      // Draped sunlit linen tablecloth
      const tg = ctx.createLinearGradient(0, 470, 512, 700);
      tg.addColorStop(0, "#d7cbb8");
      tg.addColorStop(0.55, "#b3a28c");
      tg.addColorStop(1, "#7c6c59");
      ctx.fillStyle = tg;
      ctx.fillRect(0, 478, 512, 222);
      // Deep shadow on table
      ctx.fillStyle = "rgba(24, 18, 12, 0.35)";
      ctx.beginPath();
      ctx.ellipse(275, 526, 158, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      // Glazed Tuscan terracotta pitcher
      const vg = ctx.createLinearGradient(145, 225, 315, 515);
      vg.addColorStop(0, "#dcb88c");
      vg.addColorStop(0.45, "#a97149");
      vg.addColorStop(1, "#573520");
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.moveTo(205, 275);
      ctx.bezierCurveTo(138, 348, 142, 468, 195, 522);
      ctx.lineTo(295, 522);
      ctx.bezierCurveTo(345, 468, 342, 348, 278, 275);
      ctx.lineTo(286, 222);
      ctx.lineTo(196, 222);
      ctx.closePath();
      ctx.fill();
      // Soft painterly specular highlight on amphora shoulder
      ctx.fillStyle = "rgba(255, 240, 215, 0.25)";
      ctx.beginPath();
      ctx.ellipse(202, 365, 18, 56, -0.18, 0, Math.PI * 2);
      ctx.fill();
      // Golden Amalfi lemons in foreground
      [
        { x: 335, y: 525, rx: 38, ry: 27, rot: 0.22 },
        { x: 275, y: 545, rx: 35, ry: 25, rot: -0.18 },
        { x: 158, y: 536, rx: 34, ry: 24, rot: 0.12 },
      ].forEach((lm) => {
        ctx.save();
        ctx.translate(lm.x, lm.y);
        ctx.rotate(lm.rot);
        const lg = ctx.createRadialGradient(-10, -8, 4, 0, 0, 42);
        lg.addColorStop(0, "#f5dc78");
        lg.addColorStop(0.6, "#cfa138");
        lg.addColorStop(1, "#7d5b18");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.ellipse(0, 0, lm.rx, lm.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      // Olive sprigs emerging from amphora
      ctx.strokeStyle = "#4d4535";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(240, 230);
      ctx.quadraticCurveTo(212, 165, 165, 118);
      ctx.moveTo(244, 230);
      ctx.quadraticCurveTo(286, 152, 345, 128);
      ctx.stroke();
      ctx.fillStyle = "#7a8668";
      [[192, 162, -0.7], [168, 125, -0.9], [288, 164, 0.6], [335, 134, 0.8], [248, 152, 0.2]].forEach(([lx, ly, a]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(0, 0, 24, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      addCanvasGrain(0.08);
    } else {
      // italy_right: Warm painterly Tuscan sunlit travertine arch & cypress hills
      const sky = ctx.createLinearGradient(0, 0, 0, 420);
      sky.addColorStop(0, "#c8baa4");
      sky.addColorStop(0.55, "#e6d4b8");
      sky.addColorStop(1, "#f2dfc0");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 512, 700);
      // Distant golden Tuscan hills
      ctx.fillStyle = "#b5a07f";
      ctx.beginPath();
      ctx.moveTo(0, 425);
      ctx.quadraticCurveTo(165, 355, 310, 405);
      ctx.quadraticCurveTo(420, 365, 512, 395);
      ctx.lineTo(512, 560);
      ctx.lineTo(0, 560);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#877a58";
      ctx.beginPath();
      ctx.moveTo(0, 470);
      ctx.quadraticCurveTo(190, 420, 365, 455);
      ctx.quadraticCurveTo(455, 440, 512, 460);
      ctx.lineTo(512, 600);
      ctx.lineTo(0, 600);
      ctx.closePath();
      ctx.fill();
      // Painterly cypress tree silhouettes
      [[185, 445, 92], [218, 455, 76], [312, 438, 108], [340, 448, 82]].forEach(([cx, cy, ch]) => {
        ctx.fillStyle = "#3f4a36";
        ctx.beginPath();
        ctx.moveTo(cx, cy - ch);
        ctx.quadraticCurveTo(cx + 14, cy - ch * 0.4, cx + 9, cy);
        ctx.lineTo(cx - 9, cy);
        ctx.quadraticCurveTo(cx - 14, cy - ch * 0.4, cx, cy - ch);
        ctx.closePath();
        ctx.fill();
      });
      // Sunlit travertine villa archway framing the landscape
      const archGrad = ctx.createLinearGradient(0, 0, 512, 0);
      archGrad.addColorStop(0, "#7c6a57");
      archGrad.addColorStop(0.5, "#9c8871");
      archGrad.addColorStop(1, "#6a5a49");
      ctx.fillStyle = archGrad;
      ctx.beginPath();
      ctx.rect(0, 0, 512, 700);
      ctx.moveTo(106, 565);
      ctx.lineTo(106, 265);
      ctx.arc(256, 265, 150, Math.PI, 0, false);
      ctx.lineTo(406, 565);
      ctx.closePath();
      ctx.fill("evenodd");
      // Warm stone terrace ledge
      ctx.fillStyle = "#c8b59a";
      ctx.fillRect(0, 545, 512, 155);
      // Small terracotta planter on stone ledge
      ctx.fillStyle = "#a36341";
      ctx.beginPath();
      ctx.moveTo(132, 500);
      ctx.lineTo(192, 500);
      ctx.lineTo(182, 558);
      ctx.lineTo(142, 558);
      ctx.closePath();
      ctx.fill();
      addCanvasGrain(0.08);
    }

    return new THREE.CanvasTexture(c);
  }

  /* ------------------------------------------------------------------------
     GEOMETRY BUILDERS (REALISTIC FURNITURE, HINGES, BOTANICALS, DRAPES)
     ------------------------------------------------------------------------ */

  function createRoundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  function createLeafGeometry() {
    // Organic pointed eucalyptus/olive leaf with gentle 3D arch
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.014, 0.012, 0.015, 0.042, 0, 0.064);
    s.bezierCurveTo(-0.015, 0.042, -0.014, 0.012, 0, 0);
    const geo = new THREE.ShapeGeometry(s, 7);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      // Slight cup across width + natural downward droop along length
      const arch = Math.sin((ly / 0.064) * Math.PI) * 0.0055 - (ly * ly) * 1.1;
      const cup = Math.abs(lx) * 0.18;
      pos.setZ(i, arch + cup);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createPleatedCurtainGeometry(width, height) {
    const geo = new THREE.PlaneGeometry(width, height, 24, 18);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = (x + width / 2) / width; // 0..1 across width
      const drop = (height / 2 - y) / height; // 0 at top, 1 at floor
      // Soft S-wave fabric pleats that relax slightly toward the bottom hem
      const wave = Math.sin(t * Math.PI * 5.5) * (0.042 + drop * 0.012);
      const micro = Math.sin(t * Math.PI * 11 + drop * 1.4) * 0.006;
      pos.setZ(i, wave + micro);
      pos.setX(i, x * (1 + drop * 0.04));
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createCurvedChairBackGeometry(radius, arcAngle, height, thickness) {
    const shape = new THREE.Shape();
    const rOut = radius + thickness / 2;
    const rIn = radius - thickness / 2;
    const start = -arcAngle / 2;
    const end = arcAngle / 2;
    const segs = 20;
    for (let i = 0; i <= segs; i++) {
      const a = start + (end - start) * (i / segs);
      const px = Math.sin(a) * rOut;
      const py = Math.cos(a) * rOut;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    for (let i = segs; i >= 0; i--) {
      const a = start + (end - start) * (i / segs);
      shape.lineTo(Math.sin(a) * rIn, Math.cos(a) * rIn);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.005,
      bevelSegments: 3,
      curveSegments: 16,
    });
    // Orient upright along Y, curving around +Z (chair back) and opening toward -Z (table/seat)
    geo.rotateX(Math.PI / 2);
    geo.translate(0, height / 2, 0);
    return geo;
  }

  /* ------------------------------------------------------------------------
     MAIN INITIALIZER
     ------------------------------------------------------------------------ */

  window.initSofiaKitchen3D = function initSofiaKitchen3D() {
    const canvas = document.getElementById("kitchen3dCanvas");
    if (!canvas || typeof THREE === "undefined") return;

    const wrapEl = canvas.parentElement;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xb4aa9c);
    scene.environment = makeEnvMap(renderer);

    const camera = new THREE.PerspectiveCamera(window.innerWidth <= 640 ? 40 : 35, 16 / 10, 0.1, 50);

    const controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.65;
    controls.maxDistance = 5.9;
    // Keep camera strictly inside room so walls/window never clip kitchen
    controls.minPolarAngle = 0.78;
    controls.maxPolarAngle = 1.48;
    controls.minAzimuthAngle = -0.34;
    controls.maxAzimuthAngle = 0.68;

    // Balanced architectural lighting
    const hemi = new THREE.HemisphereLight(0xfff5e8, 0x574c41, 0.74);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffecd2, 1.42);
    keyLight.position.set(3.2, 4.6, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    const d = 4.0;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.016;
    scene.add(keyLight);

    const winLight = new THREE.PointLight(0xfff1dc, 0.85, 7.5);
    winLight.position.set(-2.0, 1.9, 1.0);
    scene.add(winLight);

    const led1 = new THREE.PointLight(0xffcb8c, 0.85, 2.8);
    led1.position.set(-0.7, 1.44, -0.22);
    scene.add(led1);

    const led2 = new THREE.PointLight(0xffcb8c, 0.85, 2.8);
    led2.position.set(0.45, 1.44, -0.22);
    scene.add(led2);

    // Subtle interior cabinet fill light so hinges & drawer slides gleam realistically in Hardware view
    const hwFill = new THREE.PointLight(0xfff2e0, 0.55, 3.2);
    hwFill.position.set(-0.35, 0.65, 0.65);
    scene.add(hwFill);

    // PBR Materials
    const ceramicSpeckle = makeCeramicSpeckleTexture();
    const mats = {
      floor: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0.04, envMapIntensity: 0.55, bumpScale: 0.003 }),
      wall: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.01, envMapIntensity: 0.22, bumpScale: 0.002 }),
      ceiling: new THREE.MeshStandardMaterial({ color: 0xe9e3d9, roughness: 0.92 }),
      skirting: new THREE.MeshStandardMaterial({ color: 0x35322f, roughness: 0.65 }),
      curtain: new THREE.MeshStandardMaterial({ color: 0xe8e0d3, roughness: 0.88, transparent: true, opacity: 0.88, side: THREE.DoubleSide }),
      windowFrame: new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.36, metalness: 0.58 }),
      windowSky: new THREE.MeshBasicMaterial({ map: makeWindowDaylightTexture() }),
      plinth: new THREE.MeshStandardMaterial({ color: 0x171513, roughness: 0.68, metalness: 0.14 }),
      carcass: new THREE.MeshStandardMaterial({ color: 0x211f1d, roughness: 0.66, metalness: 0.04 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xc9c4bc, roughness: 0.22, metalness: 0.9, envMapIntensity: 1.25 }),
      steelDark: new THREE.MeshStandardMaterial({ color: 0x454340, roughness: 0.32, metalness: 0.84, envMapIntensity: 1.0 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xdedbd5, roughness: 0.14, metalness: 0.95, envMapIntensity: 1.35 }),
      sinkSteel: new THREE.MeshStandardMaterial({ color: 0x52504c, roughness: 0.28, metalness: 0.78, envMapIntensity: 1.1 }),
      metalAccent: new THREE.MeshStandardMaterial({ color: 0xc89b5a, roughness: 0.26, metalness: 0.86, envMapIntensity: 1.2 }),
      faucet: new THREE.MeshStandardMaterial({ color: 0xc89b5a, roughness: 0.22, metalness: 0.9, envMapIntensity: 1.25 }),
      facadeLower: new THREE.MeshStandardMaterial({ color: 0x2b2a28, roughness: 0.36, metalness: 0.1, envMapIntensity: 0.72 }),
      facadeUpper: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.44, metalness: 0.05, envMapIntensity: 0.58, bumpScale: 0.004 }),
      frameTrim: new THREE.MeshStandardMaterial({ color: 0x3f2a1c, roughness: 0.44, metalness: 0.05 }),
      stone: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.32, metalness: 0.05, envMapIntensity: 0.78, bumpScale: 0.002 }),
      backsplash: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.04, envMapIntensity: 0.68 }),
      glassDark: new THREE.MeshPhysicalMaterial({
        color: 0x1a1511,
        roughness: 0.08,
        metalness: 0.18,
        transparent: true,
        opacity: 0.34,
        envMapIntensity: 1.3,
      }),
      crystalGlass: new THREE.MeshPhysicalMaterial({
        color: 0xf7f5f0,
        roughness: 0.06,
        metalness: 0.1,
        transparent: true,
        opacity: 0.42,
        envMapIntensity: 1.5,
      }),
      bottleGlass: new THREE.MeshPhysicalMaterial({
        color: 0x2b361e,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.86,
        envMapIntensity: 1.35,
      }),
      ledGlow: new THREE.MeshBasicMaterial({ color: 0xffddb0 }),
      cooktopTop: new THREE.MeshStandardMaterial({ map: makeCooktopTexture(), roughness: 0.12, metalness: 0.3, envMapIntensity: 1.2 }),
      cooktopSide: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.2, metalness: 0.5 }),
      ovenGlass: new THREE.MeshStandardMaterial({ color: 0x111011, roughness: 0.1, metalness: 0.5, envMapIntensity: 1.25 }),
      ovenPanel: new THREE.MeshStandardMaterial({ map: makeOvenDisplayTexture("12:40"), roughness: 0.14, metalness: 0.4 }),
      mwPanel: new THREE.MeshStandardMaterial({ map: makeOvenDisplayTexture("12:40"), roughness: 0.14, metalness: 0.4 }),
      ceramic: new THREE.MeshStandardMaterial({ map: ceramicSpeckle, color: 0xffffff, roughness: 0.52, metalness: 0.03, envMapIntensity: 0.45 }),
      ceramicDark: new THREE.MeshStandardMaterial({ color: 0x2c2926, roughness: 0.55, metalness: 0.05 }),
      woodProp: new THREE.MeshStandardMaterial({ color: 0x9b7048, roughness: 0.54 }),
      stoolSeat: new THREE.MeshStandardMaterial({ color: 0x8b5a3c, roughness: 0.76 }),
      stoolLeg: new THREE.MeshStandardMaterial({ color: 0x1a1918, roughness: 0.38, metalness: 0.72 }),
      stemWood: new THREE.MeshStandardMaterial({ color: 0x524637, roughness: 0.85 }),
      leaf1: new THREE.MeshStandardMaterial({ color: 0x5d6d52, roughness: 0.62, side: THREE.DoubleSide }),
      leaf2: new THREE.MeshStandardMaterial({ color: 0x6f7f64, roughness: 0.58, side: THREE.DoubleSide }),
      leaf3: new THREE.MeshStandardMaterial({ color: 0x4b5942, roughness: 0.66, side: THREE.DoubleSide }),
      lampGlow: new THREE.MeshBasicMaterial({ color: 0xffd79e }),
      artFrame: new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.42, metalness: 0.25, envMapIntensity: 0.8 }),
      artMatBoard: new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.92 }),
      artLeft: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.02 }),
      artRight: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.02 }),
    };

    function addBox(parent, w, h, dep, mat, x, y, z) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, dep), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    function addCyl(parent, rt, rb, h, segs, mat, x, y, z, rx, ry, rz) {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
      mesh.position.set(x, y, z);
      if (rx) mesh.rotation.x = rx;
      if (ry) mesh.rotation.y = ry;
      if (rz) mesh.rotation.z = rz;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    // ========================================================================
    // 1. COMPLETE ARCHITECTURAL ROOM SHELL
    // ========================================================================
    const room = new THREE.Group();
    scene.add(room);

    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 8.0), mats.floor);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0.3, 0, 1.8);
    floorMesh.receiveShadow = true;
    room.add(floorMesh);

    addBox(room, 9.0, 3.15, 0.16, mats.wall, 0.3, 1.575, -0.71);
    addBox(room, 0.16, 3.15, 7.6, mats.wall, -2.55, 1.575, 2.2);

    // Recessed window niche on left wall + wave-pleated linen curtains
    const winGroup = new THREE.Group();
    winGroup.position.set(-2.465, 1.62, 1.45);
    winGroup.rotation.y = Math.PI / 2;
    const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 1.82), mats.windowSky);
    winGroup.add(skyPlane);
    // Window sill, jambs & slim black-steel mullions
    addBox(winGroup, 1.56, 0.042, 0.14, mats.skirting, 0, -0.92, 0.05);
    addBox(winGroup, 1.48, 0.04, 0.045, mats.windowFrame, 0, 0.92, 0.022);
    addBox(winGroup, 1.48, 0.04, 0.045, mats.windowFrame, 0, -0.9, 0.022);
    addBox(winGroup, 0.04, 1.86, 0.045, mats.windowFrame, -0.72, 0, 0.022);
    addBox(winGroup, 0.04, 1.86, 0.045, mats.windowFrame, 0.72, 0, 0.022);
    addBox(winGroup, 0.026, 1.82, 0.036, mats.windowFrame, 0, 0, 0.022);
    // Recessed ceiling curtain track rail
    addBox(winGroup, 2.25, 0.022, 0.03, mats.windowFrame, 0, 1.44, 0.11);
    // Wave-pleated linen drapery panels left & right
    const curtainGeo = createPleatedCurtainGeometry(0.46, 3.04);
    [-0.86, 0.86].forEach((cx) => {
      const drape = new THREE.Mesh(curtainGeo, mats.curtain);
      drape.position.set(cx, -0.1, 0.11);
      drape.castShadow = true;
      drape.receiveShadow = true;
      winGroup.add(drape);
    });
    room.add(winGroup);

    // Baseboard & ceiling
    addBox(room, 9.0, 0.095, 0.025, mats.skirting, 0.3, 0.048, -0.62);
    addBox(room, 0.025, 0.095, 7.6, mats.skirting, -2.46, 0.048, 2.2);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 8.0), mats.ceiling);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0.3, 3.08, 1.8);
    room.add(ceiling);

    // Suspended architectural linear pendant directly above kitchen worktop
    const lampGroup = new THREE.Group();
    addBox(lampGroup, 1.55, 0.032, 0.042, mats.metalAccent, -0.35, 2.52, -0.15);
    addBox(lampGroup, 1.48, 0.012, 0.028, mats.lampGlow, -0.35, 2.5, -0.15);
    [-0.95, 0.25].forEach((rx) => {
      addCyl(lampGroup, 0.0035, 0.0035, 0.56, 8, mats.metalAccent, rx, 2.8, -0.15);
      addCyl(lampGroup, 0.022, 0.022, 0.012, 16, mats.metalAccent, rx, 3.07, -0.15);
    });
    room.add(lampGroup);

    // Classical Italian wall moldings (visible on "Италия")
    const italianMoldings = new THREE.Group();
    [-1.92, 1.98].forEach((mx) => {
      addBox(italianMoldings, 0.78, 0.022, 0.018, mats.skirting, mx, 2.48, -0.622);
      addBox(italianMoldings, 0.78, 0.022, 0.018, mats.skirting, mx, 0.96, -0.622);
      addBox(italianMoldings, 0.022, 1.54, 0.018, mats.skirting, mx - 0.38, 1.72, -0.622);
      addBox(italianMoldings, 0.022, 1.54, 0.018, mats.skirting, mx + 0.38, 1.72, -0.622);
    });
    addBox(italianMoldings, 9.0, 0.075, 0.05, mats.skirting, 0.3, 3.04, -0.61);
    room.add(italianMoldings);

    // Framed kitchen-themed fine-art paintings flanking the kitchen (centered cleanly inside moldings!)
    function addWallPainting(x, y, artMat) {
      const pg = new THREE.Group();
      pg.position.set(x, y, -0.624);
      const pw = 0.56, ph = 0.78, border = 0.022, depth = 0.028;
      // 3D mitered gallery frame bars
      addBox(pg, pw, border, depth, mats.artFrame, 0, ph / 2 - border / 2, depth / 2);
      addBox(pg, pw, border, depth, mats.artFrame, 0, -ph / 2 + border / 2, depth / 2);
      addBox(pg, border, ph - border * 2, depth, mats.artFrame, -pw / 2 + border / 2, 0, depth / 2);
      addBox(pg, border, ph - border * 2, depth, mats.artFrame, pw / 2 - border / 2, 0, depth / 2);
      // Museum passepartout mat board recessed inside frame
      addBox(pg, pw - border * 2, ph - border * 2, 0.008, mats.artMatBoard, 0, 0, 0.01);
      // Fine-art canvas inset
      const canvasMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.58), artMat);
      canvasMesh.position.set(0, 0, 0.0155);
      canvasMesh.receiveShadow = true;
      pg.add(canvasMesh);
      // Thin protective gallery glass sheen
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(pw - border * 2, ph - border * 2), mats.crystalGlass);
      glass.position.set(0, 0, 0.021);
      pg.add(glass);
      room.add(pg);
    }
    addWallPainting(-1.92, 1.74, mats.artLeft);
    addWallPainting(1.98, 1.74, mats.artRight);

    // ========================================================================
    // 2. DINING NOOK BY LEFT WINDOW — FLUTED TABLE, CURVED CHAIRS & OLIVE VASE
    // ========================================================================
    const islandGroup = new THREE.Group();
    islandGroup.position.set(-1.68, 0, 1.65);

    // Fluted architectural pedestal base + brushed brass plinth ring
    addCyl(islandGroup, 0.165, 0.21, 0.70, 28, mats.plinth, 0, 0.365, 0);
    addCyl(islandGroup, 0.235, 0.245, 0.02, 32, mats.metalAccent, 0, 0.01, 0);
    for (let fl = 0; fl < 16; fl++) {
      const a = (fl / 16) * Math.PI * 2;
      const flute = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.021, 0.69, 10), mats.plinth);
      flute.position.set(Math.cos(a) * 0.172, 0.365, Math.sin(a) * 0.172);
      flute.rotation.z = -Math.cos(a) * 0.055;
      flute.rotation.x = Math.sin(a) * 0.055;
      flute.castShadow = true;
      flute.receiveShadow = true;
      islandGroup.add(flute);
    }

    // Chamfered round stone tabletop (LatheGeometry with architectural beveled underside)
    const tableProfile = [
      new THREE.Vector2(0.0, 0.715),
      new THREE.Vector2(0.455, 0.715),
      new THREE.Vector2(0.485, 0.732),
      new THREE.Vector2(0.488, 0.752),
      new THREE.Vector2(0.482, 0.756),
      new THREE.Vector2(0.0, 0.756),
    ];
    const tableTop = new THREE.Mesh(new THREE.LatheGeometry(tableProfile, 40), mats.stone);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    islandGroup.add(tableTop);

    // Sculpted ceramic amphora vase (LatheGeometry with organic profile + hollow rim)
    const vaseGroup = new THREE.Group();
    vaseGroup.position.set(-0.07, 0.756, -0.04);
    const vasePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.046, 0.0),
      new THREE.Vector2(0.058, 0.028),
      new THREE.Vector2(0.074, 0.085),
      new THREE.Vector2(0.069, 0.145),
      new THREE.Vector2(0.042, 0.195),
      new THREE.Vector2(0.028, 0.228),
      new THREE.Vector2(0.034, 0.244),
      new THREE.Vector2(0.028, 0.246),
      new THREE.Vector2(0.022, 0.215),
      new THREE.Vector2(0.02, 0.15),
    ];
    const vaseMesh = new THREE.Mesh(new THREE.LatheGeometry(vasePts, 32), mats.ceramic);
    vaseMesh.castShadow = true;
    vaseMesh.receiveShadow = true;
    vaseGroup.add(vaseMesh);
    // Dark inner shadow disk inside vase mouth
    addCyl(vaseGroup, 0.023, 0.023, 0.004, 16, mats.ceramicDark, 0, 0.218, 0);

    // Natural organic Mediterranean olive / eucalyptus branches (curved TubeGeometry stems + sculpted tapered leaves)
    const leafGeo = createLeafGeometry();
    const leafMats = [mats.leaf1, mats.leaf2, mats.leaf3];
    const branchSpecs = [
      { pts: [[0, 0.21, 0], [-0.015, 0.29, 0.01], [-0.065, 0.37, 0.035], [-0.115, 0.43, 0.055]], leaves: 9 },
      { pts: [[0.004, 0.21, -0.003], [0.025, 0.30, -0.018], [0.078, 0.39, -0.045], [0.128, 0.44, -0.06]], leaves: 9 },
      { pts: [[-0.003, 0.21, 0.004], [-0.01, 0.31, -0.02], [-0.025, 0.41, -0.065], [-0.042, 0.49, -0.095]], leaves: 10 },
      { pts: [[0.002, 0.21, 0.004], [0.018, 0.29, 0.032], [0.055, 0.36, 0.075], [0.092, 0.40, 0.11]], leaves: 8 },
      { pts: [[0, 0.21, 0], [0.006, 0.32, 0.004], [0.016, 0.43, 0.018], [0.035, 0.51, 0.03]], leaves: 8 },
    ];
    branchSpecs.forEach((spec, bIdx) => {
      const curve = new THREE.CatmullRomCurve3(spec.pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      const stemMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0024, 6, false), mats.stemWood);
      stemMesh.castShadow = true;
      vaseGroup.add(stemMesh);

      for (let l = 0; l < spec.leaves; l++) {
        const t = 0.34 + (l / Math.max(1, spec.leaves - 1)) * 0.65;
        const pos = curve.getPoint(t);
        const tangent = curve.getTangent(t);
        const side = l % 2 === 0 ? 1 : -1;
        const leaf = new THREE.Mesh(leafGeo, leafMats[(bIdx + l) % leafMats.length]);
        leaf.position.copy(pos);
        // Orient leaf naturally outward along branch tangent
        const yaw = Math.atan2(tangent.x, tangent.z) + side * (0.72 + (l % 3) * 0.18);
        leaf.rotation.set(0.55 + t * 0.42, yaw, side * 0.32);
        const sc = 0.72 + (1 - Math.abs(t - 0.65)) * 0.45;
        leaf.scale.setScalar(sc);
        leaf.castShadow = true;
        vaseGroup.add(leaf);
      }
    });
    islandGroup.add(vaseGroup);

    // Companion matte ceramic espresso cup + saucer on dining table
    const cupGroup = new THREE.Group();
    cupGroup.position.set(0.14, 0.756, 0.11);
    const saucerPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.038, 0.0),
      new THREE.Vector2(0.056, 0.008),
      new THREE.Vector2(0.053, 0.011),
      new THREE.Vector2(0.03, 0.005),
      new THREE.Vector2(0.0, 0.005),
    ];
    const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 24), mats.ceramic);
    saucer.castShadow = true;
    saucer.receiveShadow = true;
    cupGroup.add(saucer);
    const cupPts = [
      new THREE.Vector2(0.0, 0.006),
      new THREE.Vector2(0.022, 0.006),
      new THREE.Vector2(0.031, 0.054),
      new THREE.Vector2(0.028, 0.056),
      new THREE.Vector2(0.026, 0.018),
      new THREE.Vector2(0.0, 0.016),
    ];
    const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 24), mats.ceramic);
    cup.castShadow = true;
    cupGroup.add(cup);
    const cupEar = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0028, 8, 16, Math.PI * 1.15), mats.ceramic);
    cupEar.position.set(0.03, 0.034, 0);
    cupEar.rotation.z = -Math.PI / 2;
    cupGroup.add(cupEar);
    islandGroup.add(cupGroup);

    // 2 Designer Scandinavian/Italian dining chairs (splayed tapered legs + cushioned seat + curved wrap backrest)
    const seatShape = createRoundedRectShape(0.39, 0.38, 0.065);
    const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.013,
      bevelSize: 0.012,
      bevelSegments: 4,
    });
    seatGeo.rotateX(Math.PI / 2);
    const backGeo = createCurvedChairBackGeometry(0.205, Math.PI * 0.84, 0.19, 0.032);

    [
      { x: 0.02, z: -0.56, rot: Math.PI + 0.14 },
      { x: 0.02, z: 0.56, rot: -0.14 },
    ].forEach(({ x, z, rot }) => {
      const ch = new THREE.Group();
      ch.position.set(x, 0, z);
      ch.rotation.y = rot;
      // 4 Splayed tapered legs
      [
        { lx: -0.145, lz: -0.14, sx: -0.07, sz: -0.07 },
        { lx: 0.145, lz: -0.14, sx: 0.07, sz: -0.07 },
        { lx: -0.145, lz: 0.14, sx: -0.07, sz: 0.07 },
        { lx: 0.145, lz: 0.14, sx: 0.07, sz: 0.07 },
      ].forEach(({ lx, lz, sx, sz }) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.0085, 0.455, 12), mats.stoolLeg);
        leg.position.set(lx + sx * 0.22, 0.225, lz + sz * 0.22);
        leg.rotation.z = sx;
        leg.rotation.x = -sz;
        leg.castShadow = true;
        ch.add(leg);
      });
      // Under-seat cross frame
      addBox(ch, 0.29, 0.016, 0.016, mats.stoolLeg, 0, 0.432, 0);
      addBox(ch, 0.016, 0.016, 0.28, mats.stoolLeg, 0, 0.432, 0);
      // Upholstered rounded cushion seat
      const seat = new THREE.Mesh(seatGeo, mats.stoolSeat);
      seat.position.set(0, 0.478, 0);
      seat.castShadow = true;
      seat.receiveShadow = true;
      ch.add(seat);
      // Slim angled backrest uprights terminating cleanly into bottom of curved backrest
      [-0.12, 0.12].forEach((ux) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.01, 0.19, 10), mats.stoolLeg);
        post.position.set(ux, 0.555, 0.158);
        post.rotation.x = 0.12;
        post.castShadow = true;
        ch.add(post);
      });
      // Curved wrap-around ergonomic backrest hugging the back of the seat
      const back = new THREE.Mesh(backGeo, mats.stoolSeat);
      back.position.set(0, 0.615, -0.012);
      back.castShadow = true;
      back.receiveShadow = true;
      ch.add(back);

      islandGroup.add(ch);
    });
    scene.add(islandGroup);

    // ========================================================================
    // 3. SIX DISASSEMBLABLE MAIN KITCHEN LAYERS
    // ========================================================================
    const root = new THREE.Group();
    scene.add(root);

    const layers = {
      plinth: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0, -0.22, 0.16) },
      carcass: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0, 0, -0.24) },
      hardware: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0, -0.02, 0.44) },
      countertop: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0, 0.46, 0.06) },
      facades: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0, 0.04, 0.78) },
      appliances: { group: new THREE.Group(), base: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(0.46, 0.12, 0.34) },
    };
    Object.values(layers).forEach((l) => root.add(l.group));

    // LAYER 1: PLINTH & ADJUSTABLE LEGS
    addBox(layers.plinth.group, 2.82, 0.11, 0.5, mats.plinth, 0.01, 0.055, -0.33);
    addBox(layers.plinth.group, 2.76, 0.012, 0.015, mats.ledGlow, 0.01, 0.105, -0.075);
    const legGeo = new THREE.CylinderGeometry(0.02, 0.026, 0.12, 12);
    [-1.3, -0.65, 0.0, 0.65, 1.32].forEach((lx) => {
      [-0.52, -0.14].forEach((lz) => {
        const leg = new THREE.Mesh(legGeo, mats.steelDark);
        leg.position.set(lx, 0.06, lz);
        leg.castShadow = true;
        layers.plinth.group.add(leg);
      });
    });

    // LAYER 2: CARCASS (EGGER 18MM + INTERNAL SHELF + UNDER-SINK PLUMBING + VITRINE PROPS)
    const modX = [-1.05, -0.35, 0.35];
    modX.forEach((cx, idx) => {
      addBox(layers.carcass.group, 0.022, 0.74, 0.56, mats.carcass, cx - 0.339, 0.49, -0.31);
      addBox(layers.carcass.group, 0.022, 0.74, 0.56, mats.carcass, cx + 0.339, 0.49, -0.31);
      addBox(layers.carcass.group, 0.66, 0.022, 0.56, mats.carcass, cx, 0.131, -0.31);
      addBox(layers.carcass.group, 0.66, 0.72, 0.016, mats.carcass, cx, 0.49, -0.585);
      addBox(layers.carcass.group, 0.66, 0.024, 0.06, mats.steel, cx, 0.848, -0.06);
      addBox(layers.carcass.group, 0.66, 0.024, 0.06, mats.steel, cx, 0.848, -0.54);

      // Left cabinet (under sink): protective aluminum tray + stainless sink underside + chrome P-trap siphon!
      if (idx === 0) {
        addBox(layers.carcass.group, 0.648, 0.004, 0.53, mats.steel, cx, 0.144, -0.31);
        // Under-sink chrome bottle trap & drain pipe to back wall
        addCyl(layers.carcass.group, 0.024, 0.024, 0.19, 16, mats.chrome, cx, 0.61, -0.31);
        addCyl(layers.carcass.group, 0.036, 0.036, 0.085, 18, mats.chrome, cx, 0.49, -0.31);
        addCyl(layers.carcass.group, 0.018, 0.018, 0.27, 14, mats.chrome, cx, 0.51, -0.445, Math.PI / 2, 0, 0);
        // Wall rosette escutcheon
        addCyl(layers.carcass.group, 0.032, 0.032, 0.008, 16, mats.chrome, cx, 0.51, -0.574, Math.PI / 2, 0, 0);
        // Hot & cold braided supply hoses curving to shutoff valves
        [-0.08, 0.08].forEach((vx) => {
          const hoseCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(cx + vx * 0.25, 0.83, -0.52),
            new THREE.Vector3(cx + vx * 0.75, 0.66, -0.51),
            new THREE.Vector3(cx + vx, 0.44, -0.555),
          ]);
          const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 12, 0.006, 8, false), mats.steel);
          layers.carcass.group.add(hose);
          addCyl(layers.carcass.group, 0.014, 0.014, 0.024, 12, mats.chrome, cx + vx, 0.44, -0.568, Math.PI / 2, 0, 0);
        });
      }

      // Right base cabinet: adjustable shelf resting on 4 steel shelf-support pins
      if (idx === 2) {
        addBox(layers.carcass.group, 0.654, 0.018, 0.50, mats.carcass, cx, 0.47, -0.33);
        [cx - 0.324, cx + 0.324].forEach((px) => {
          [-0.14, -0.49].forEach((pz) => {
            addCyl(layers.carcass.group, 0.0045, 0.0045, 0.016, 10, mats.chrome, px, 0.456, pz, 0, 0, Math.PI / 2);
          });
        });
      }
    });

    // Tall appliance column carcass
    addBox(layers.carcass.group, 0.024, 2.18, 0.58, mats.carcass, 0.72, 1.21, -0.3);
    addBox(layers.carcass.group, 0.024, 2.18, 0.58, mats.carcass, 1.43, 1.21, -0.3);
    addBox(layers.carcass.group, 0.7, 0.024, 0.58, mats.carcass, 1.075, 0.132, -0.3);
    addBox(layers.carcass.group, 0.7, 0.024, 0.58, mats.carcass, 1.075, 2.288, -0.3);
    addBox(layers.carcass.group, 0.7, 2.16, 0.018, mats.carcass, 1.075, 1.21, -0.585);
    addBox(layers.carcass.group, 0.69, 0.022, 0.54, mats.carcass, 1.075, 0.86, -0.31);
    addBox(layers.carcass.group, 0.69, 0.022, 0.54, mats.carcass, 1.075, 1.72, -0.31);
    addBox(layers.carcass.group, 0.69, 0.018, 0.51, mats.carcass, 1.075, 0.49, -0.32);

    // Upper wall cabinet carcasses + illuminated vitrine with real lathe-turned glassware & plates
    const wineGlassPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.028, 0.0),
      new THREE.Vector2(0.028, 0.004),
      new THREE.Vector2(0.004, 0.008),
      new THREE.Vector2(0.0035, 0.078),
      new THREE.Vector2(0.032, 0.105),
      new THREE.Vector2(0.035, 0.145),
      new THREE.Vector2(0.029, 0.182),
      new THREE.Vector2(0.027, 0.182),
      new THREE.Vector2(0.031, 0.142),
      new THREE.Vector2(0.026, 0.105),
      new THREE.Vector2(0.0, 0.088),
    ];
    const wineGlassGeo = new THREE.LatheGeometry(wineGlassPts, 20);
    const pitcherPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.044, 0.0),
      new THREE.Vector2(0.056, 0.065),
      new THREE.Vector2(0.046, 0.145),
      new THREE.Vector2(0.036, 0.19),
      new THREE.Vector2(0.042, 0.21),
      new THREE.Vector2(0.037, 0.21),
      new THREE.Vector2(0.032, 0.18),
    ];
    const pitcherGeo = new THREE.LatheGeometry(pitcherPts, 22);

    modX.forEach((cx, idx) => {
      addBox(layers.carcass.group, 0.02, 0.78, 0.36, mats.carcass, cx - 0.339, 1.91, -0.41);
      addBox(layers.carcass.group, 0.02, 0.78, 0.36, mats.carcass, cx + 0.339, 1.91, -0.41);
      addBox(layers.carcass.group, 0.66, 0.02, 0.36, mats.carcass, cx, 1.53, -0.41);
      addBox(layers.carcass.group, 0.66, 0.02, 0.36, mats.carcass, cx, 2.29, -0.41);
      addBox(layers.carcass.group, 0.66, 0.76, 0.016, mats.carcass, cx, 1.91, -0.585);
      addBox(layers.carcass.group, 0.65, 0.016, 0.31, idx === 2 ? mats.glassDark : mats.carcass, cx, 1.91, -0.42);
      if (idx === 2) {
        // Lower vitrine shelf: stacked porcelain plates + stoneware pitcher
        for (let p = 0; p < 4; p++) {
          addCyl(layers.carcass.group, 0.095, 0.075, 0.012, 22, mats.ceramic, cx - 0.14, 1.548 + p * 0.015, -0.42);
        }
        const pitcher = new THREE.Mesh(pitcherGeo, mats.ceramic);
        pitcher.position.set(cx + 0.12, 1.54, -0.43);
        layers.carcass.group.add(pitcher);
        // Upper vitrine shelf: 3 crystal wine glasses
        [-0.14, -0.02, 0.1].forEach((gx) => {
          const wg = new THREE.Mesh(wineGlassGeo, mats.crystalGlass);
          wg.position.set(cx + gx, 1.918, -0.42);
          layers.carcass.group.add(wg);
        });
        addBox(layers.carcass.group, 0.01, 0.72, 0.01, mats.ledGlow, cx - 0.32, 1.91, -0.26);
      }
    });
    addBox(layers.carcass.group, 2.06, 0.012, 0.02, mats.ledGlow, -0.35, 1.515, -0.34);

    // ========================================================================
    // LAYER 3: EUROPEAN HARDWARE — ARTICULATED BLUM HINGES & TANDEMBOX SLIDES
    // ========================================================================
    const movableDrawers = [];
    const drawerYs = [0.252, 0.506, 0.734];
    const drawerHs = [0.19, 0.19, 0.125];

    drawerYs.forEach((dy, idx) => {
      const dh = drawerHs[idx];
      const dg = new THREE.Group();
      dg.position.set(-0.35, dy, -0.31);
      // Slim double-wall Legrabox/Tandembox brushed steel drawer sides with beveled top trim
      addBox(dg, 0.013, dh, 0.48, mats.steel, -0.308, 0, 0.01);
      addBox(dg, 0.013, dh, 0.48, mats.steel, 0.308, 0, 0.01);
      addBox(dg, 0.016, 0.01, 0.482, mats.chrome, -0.308, dh / 2 + 0.002, 0.01);
      addBox(dg, 0.016, 0.01, 0.482, mats.chrome, 0.308, dh / 2 + 0.002, 0.01);
      addBox(dg, 0.606, dh, 0.014, mats.steel, 0, 0, -0.23);
      addBox(dg, 0.606, 0.014, 0.48, mats.carcass, 0, -dh / 2 + 0.01, 0.01);
      // Moving inner telescopic slide rails attached to drawer bottom sides
      addBox(dg, 0.011, 0.022, 0.48, mats.chrome, -0.318, -dh / 2 + 0.018, 0.005);
      addBox(dg, 0.011, 0.022, 0.48, mats.chrome, 0.318, -dh / 2 + 0.018, 0.005);
      // Top cutlery drawer oak/brass modular organizer tray
      if (idx === 2) {
        addBox(dg, 0.59, 0.01, 0.45, mats.woodProp, 0, -dh / 2 + 0.02, 0.01);
        [-0.19, -0.06, 0.06, 0.19].forEach((ox) => {
          addBox(dg, 0.01, 0.052, 0.44, mats.woodProp, ox, -0.015, 0.01);
        });
        addBox(dg, 0.59, 0.052, 0.01, mats.woodProp, 0, -0.015, -0.08);
      }

      // Fixed outer C-channel cabinet rails + soft-close hydraulic damper cartridge
      [-0.324, 0.324].forEach((sx) => {
        const railY = dy - dh / 2 + 0.018;
        addBox(layers.hardware.group, 0.012, 0.032, 0.51, mats.steelDark, -0.35 + sx, railY, -0.315);
        addBox(layers.hardware.group, 0.006, 0.016, 0.49, mats.chrome, -0.35 + sx * 0.97, railY, -0.315);
        // Soft-close damper cylinder
        addCyl(layers.hardware.group, 0.006, 0.006, 0.14, 10, mats.steel, -0.35 + sx * 0.96, railY + 0.018, -0.44, Math.PI / 2, 0, 0);
      });

      layers.hardware.group.add(dg);
      movableDrawers.push({ group: dg, baseZ: -0.31, pull: 0.34 - idx * 0.05 });
    });

    // Helper: Build realistic 2-part Blum CLIP top BLUMOTION concealed cup hinge
    // Part 1: Cruciform mounting plate + brushed nickel arm + adjustment cams + damper on cabinet wall
    function addBlumWallHinge(wallInnerX, y, frontZ, isLeft) {
      const dir = isLeft ? 1 : -1;
      const hg = new THREE.Group();
      hg.position.set(wallInnerX, y, frontZ);
      // Cruciform mounting plate flush on cabinet inner wall
      addBox(hg, 0.005, 0.058, 0.02, mats.steel, dir * 0.0025, 0, -0.042);
      addBox(hg, 0.007, 0.022, 0.054, mats.steel, dir * 0.0035, 0, -0.042);
      // 2 Mounting screws (top & bottom wings)
      [-0.021, 0.021].forEach((sy) => {
        addCyl(hg, 0.0038, 0.0038, 0.005, 10, mats.steelDark, dir * 0.006, sy, -0.042, 0, 0, Math.PI / 2);
      });
      // Main stepped brushed-nickel hinge arm body extending forward to door plane
      addBox(hg, 0.014, 0.017, 0.068, mats.chrome, dir * 0.013, 0, -0.036);
      // Side & depth adjustment cam screws on arm
      addCyl(hg, 0.0035, 0.0035, 0.004, 10, mats.steelDark, dir * 0.021, 0, -0.052, 0, 0, Math.PI / 2);
      addCyl(hg, 0.0035, 0.0035, 0.004, 10, mats.steelDark, dir * 0.021, 0, -0.026, 0, 0, Math.PI / 2);
      // Integrated soft-close damper piston housing along lower arm edge
      addCyl(hg, 0.0045, 0.0045, 0.044, 10, mats.steelDark, dir * 0.014, -0.011, -0.044, Math.PI / 2, 0, 0);
      // Dual vertical pivot knuckle pins at front tip
      addCyl(hg, 0.0038, 0.0038, 0.022, 10, mats.chrome, dir * 0.015, 0, -0.003);
      addCyl(hg, 0.0032, 0.0032, 0.022, 10, mats.steelDark, dir * 0.009, 0, 0.006);
      layers.hardware.group.add(hg);
    }

    // Part 2: Door-mounted Ø35mm circular hinge cup + flange + screws + swinging scissor crank arm
    function addBlumDoorCup(doorPivot, localY, isLeft) {
      const dir = isLeft ? 1 : -1;
      const cg = new THREE.Group();
      // Back face of door panel sits at local z = -0.011; cup center is ~34mm from hinge edge
      cg.position.set(dir * 0.034, localY, -0.011);
      // Mortised Ø35mm circular hinge cup
      addCyl(cg, 0.0175, 0.0175, 0.005, 22, mats.chrome, 0, 0, -0.002, Math.PI / 2, 0, 0);
      // Inner recessed cup rim
      addCyl(cg, 0.013, 0.013, 0.006, 18, mats.steelDark, 0, 0, -0.0025, Math.PI / 2, 0, 0);
      // Vertical mounting flange + 2 screws on back of door
      addBox(cg, 0.014, 0.056, 0.003, mats.steel, dir * 0.006, 0, -0.0015);
      [-0.022, 0.022].forEach((sy) => {
        addCyl(cg, 0.0035, 0.0035, 0.004, 10, mats.steelDark, dir * 0.006, sy, -0.0035, Math.PI / 2, 0, 0);
      });
      // Swinging double-bar articulated linkage bridging from cup back to cabinet hinge knuckle
      const link1 = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.012, 0.0045), mats.chrome);
      link1.position.set(-dir * 0.015, 0.003, -0.012);
      link1.rotation.y = dir * 0.42;
      cg.add(link1);
      const link2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.008, 0.004), mats.steel);
      link2.position.set(-dir * 0.014, -0.006, -0.008);
      link2.rotation.y = dir * 0.28;
      cg.add(link2);
      // Cup-side pivot pin
      addCyl(cg, 0.0035, 0.0035, 0.02, 10, mats.chrome, -dir * 0.003, 0, -0.007);
      doorPivot.add(cg);
    }

    // Install wall-side Blum hinges on left & right base cabinets + upper cabinets + tall column
    [0.26, 0.70].forEach((hy) => {
      addBlumWallHinge(-1.378, hy, -0.028, true);  // Left base door
      addBlumWallHinge(0.678, hy, -0.028, false);  // Right base door
      addBlumWallHinge(1.418, hy, -0.022, false);  // Tall column lower door
    });
    [1.68, 2.14].forEach((hy) => {
      addBlumWallHinge(-1.379, hy, -0.232, true);  // Upper left door
      addBlumWallHinge(-0.679, hy, -0.232, true);  // Upper mid door
      addBlumWallHinge(0.679, hy, -0.232, false);  // Upper vitrine door
    });

    // Brushed Gola recessed handle profile channel
    addBox(layers.hardware.group, 2.09, 0.036, 0.028, mats.metalAccent, -0.35, 0.84, -0.025);

    // ========================================================================
    // LAYER 4: COUNTERTOP WITH TRUE RECESSED UNDERMOUNT SINK, MIXER FAUCET,
    //          INDUCTION GLASS & REALISTIC WORKTOP PROPS
    // ========================================================================
    // Countertop composed of 4 flush stone sections around true sink cutout (x = -1.05, w = 0.48, d = 0.36)
    // Total span: x = -1.415 .. +0.715 (w=2.13), z = -0.60 .. +0.02 (d=0.62), y = 0.881 (h=0.042)
    addBox(layers.countertop.group, 0.125, 0.042, 0.62, mats.stone, -1.3525, 0.881, -0.29); // Left of sink
    addBox(layers.countertop.group, 1.525, 0.042, 0.62, mats.stone, -0.0475, 0.881, -0.29); // Right of sink
    addBox(layers.countertop.group, 0.48, 0.042, 0.11, mats.stone, -1.05, 0.881, -0.545);   // Behind sink
    addBox(layers.countertop.group, 0.48, 0.042, 0.15, mats.stone, -1.05, 0.881, -0.055);   // In front of sink

    // Stone backsplash
    addBox(layers.countertop.group, 2.13, 0.62, 0.022, mats.backsplash, -0.35, 1.21, -0.585);

    // True recessed undermount stainless-steel sink basin (depth 18cm below stone!)
    const sinkG = new THREE.Group();
    sinkG.position.set(-1.05, 0.86, -0.31);
    addBox(sinkG, 0.48, 0.012, 0.36, mats.sinkSteel, 0, -0.17, 0);          // Basin floor
    addBox(sinkG, 0.48, 0.18, 0.01, mats.sinkSteel, 0, -0.08, -0.175);      // Back wall
    addBox(sinkG, 0.48, 0.18, 0.01, mats.sinkSteel, 0, -0.08, 0.175);       // Front wall
    addBox(sinkG, 0.01, 0.18, 0.36, mats.sinkSteel, -0.235, -0.08, 0);      // Left wall
    addBox(sinkG, 0.01, 0.18, 0.36, mats.sinkSteel, 0.235, -0.08, 0);       // Right wall
    // Thin brushed rim lip flush at cutout edge
    addBox(sinkG, 0.505, 0.005, 0.014, mats.chrome, 0, 0.043, -0.185);
    addBox(sinkG, 0.505, 0.005, 0.014, mats.chrome, 0, 0.043, 0.185);
    addBox(sinkG, 0.014, 0.005, 0.384, mats.chrome, -0.246, 0.043, 0);
    addBox(sinkG, 0.014, 0.005, 0.384, mats.chrome, 0.246, 0.043, 0);
    // Stainless basket strainer drain + rear overflow slot
    addCyl(sinkG, 0.044, 0.042, 0.008, 22, mats.chrome, 0, -0.162, 0);
    addCyl(sinkG, 0.024, 0.024, 0.01, 16, mats.plinth, 0, -0.16, 0);
    addBox(sinkG, 0.042, 0.012, 0.005, mats.chrome, 0, -0.025, -0.169);
    layers.countertop.group.add(sinkG);

    // Architectural gooseneck mixer faucet (escutcheon + body + single-lever handle + curved TubeGeometry spout + aerator)
    const faucetG = new THREE.Group();
    faucetG.position.set(-1.05, 0.902, -0.535);
    addCyl(faucetG, 0.027, 0.029, 0.01, 22, mats.faucet, 0, 0.005, 0);       // Base escutcheon ring
    addCyl(faucetG, 0.02, 0.021, 0.12, 20, mats.faucet, 0, 0.065, 0);       // Lower mixer body
    // Side single-lever mixer handle (right side)
    addCyl(faucetG, 0.015, 0.015, 0.028, 16, mats.faucet, 0.024, 0.072, 0, 0, 0, Math.PI / 2);
    addCyl(faucetG, 0.0045, 0.006, 0.072, 12, mats.faucet, 0.036, 0.102, 0.016, 0.32, 0, -0.12);
    // High-arc curved gooseneck spout
    const spoutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.11, 0),
      new THREE.Vector3(0, 0.255, 0.002),
      new THREE.Vector3(0, 0.335, 0.058),
      new THREE.Vector3(0, 0.33, 0.145),
      new THREE.Vector3(0, 0.268, 0.185),
      new THREE.Vector3(0, 0.235, 0.19),
    ]);
    const spoutMesh = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 24, 0.0105, 14, false), mats.faucet);
    spoutMesh.castShadow = true;
    faucetG.add(spoutMesh);
    // Machined aerator tip
    addCyl(faucetG, 0.012, 0.0115, 0.018, 16, mats.faucet, 0, 0.232, 0.19);
    layers.countertop.group.add(faucetG);

    // Photorealistic beveled induction cooktop with CanvasTexture graphics
    const cooktopMats = [
      mats.cooktopSide, mats.cooktopSide,
      mats.cooktopTop, mats.cooktopSide,
      mats.cooktopSide, mats.cooktopSide,
    ];
    const cooktopMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.009, 0.48), cooktopMats);
    cooktopMesh.position.set(0.35, 0.906, -0.3);
    cooktopMesh.castShadow = true;
    cooktopMesh.receiveShadow = true;
    layers.countertop.group.add(cooktopMesh);

    // Rounded oak butcher block cutting board (ExtrudeGeometry)
    const boardGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.28, 0.2, 0.018), {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 3,
    });
    boardGeo.rotateX(Math.PI / 2);
    const boardMesh = new THREE.Mesh(boardGeo, mats.woodProp);
    boardMesh.position.set(-0.42, 0.922, -0.29);
    boardMesh.castShadow = true;
    boardMesh.receiveShadow = true;
    layers.countertop.group.add(boardMesh);

    // Hollow lathe-turned stoneware bowl + dark-glass olive oil bottle with brass pourer
    const bowlPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.052, 0.0),
      new THREE.Vector2(0.088, 0.036),
      new THREE.Vector2(0.094, 0.068),
      new THREE.Vector2(0.086, 0.07),
      new THREE.Vector2(0.078, 0.038),
      new THREE.Vector2(0.044, 0.012),
      new THREE.Vector2(0.0, 0.01),
    ];
    const bowlMesh = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 28), mats.ceramic);
    bowlMesh.position.set(-0.18, 0.902, -0.43);
    bowlMesh.castShadow = true;
    bowlMesh.receiveShadow = true;
    layers.countertop.group.add(bowlMesh);

    // Olive oil glass bottle with brass spout next to bowl
    const bottlePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.032, 0.0),
      new THREE.Vector2(0.034, 0.135),
      new THREE.Vector2(0.013, 0.175),
      new THREE.Vector2(0.013, 0.215),
      new THREE.Vector2(0.015, 0.22),
      new THREE.Vector2(0.01, 0.22),
    ];
    const bottle = new THREE.Mesh(new THREE.LatheGeometry(bottlePts, 20), mats.bottleGlass);
    bottle.position.set(-0.34, 0.902, -0.47);
    bottle.castShadow = true;
    layers.countertop.group.add(bottle);
    addCyl(layers.countertop.group, 0.008, 0.012, 0.022, 12, mats.metalAccent, -0.34, 1.132, -0.47);
    addCyl(layers.countertop.group, 0.003, 0.0035, 0.026, 8, mats.metalAccent, -0.334, 1.15, -0.47, 0, 0, -0.35);

    // ========================================================================
    // LAYER 5: FACADES WITH CRISP SHADOW GAPS, STANDOFF HANDLES & DOOR HINGE CUPS
    // ========================================================================
    const hingedDoors = [];
    const facadeDrawers = [];
    const classicFramesGroup = [];

    function addDoorPanel(parent, w, h, mat, x, y, z, handleSide) {
      const panel = addBox(parent, w - 0.014, h - 0.012, 0.022, mat, x, y, z);
      // Machined standoff bar handle (physically mounted via 2 posts, never floating!)
      if (handleSide) {
        const hx = handleSide === "left" ? x - w / 2 + 0.045 : handleSide === "right" ? x + w / 2 - 0.045 : x;
        const hy = handleSide === "top" ? y + h / 2 - 0.032 : y + h / 2 - 0.14;
        if (handleSide === "top") {
          addBox(parent, 0.18, 0.01, 0.01, mats.metalAccent, hx, hy, z + 0.026);
          [-0.07, 0.07].forEach((ox) => {
            addCyl(parent, 0.004, 0.004, 0.018, 10, mats.metalAccent, hx + ox, hy, z + 0.016, Math.PI / 2, 0, 0);
          });
        } else {
          addBox(parent, 0.01, 0.18, 0.01, mats.metalAccent, hx, hy, z + 0.026);
          [-0.07, 0.07].forEach((oy) => {
            addCyl(parent, 0.004, 0.004, 0.018, 10, mats.metalAccent, hx, hy + oy, z + 0.016, Math.PI / 2, 0, 0);
          });
        }
      }
      // Classical raised 3D shaker frame (shown only in "Италия")
      const fr = new THREE.Group();
      const fw = w - 0.075, fh = h - 0.075;
      addBox(fr, fw, 0.024, 0.01, mats.frameTrim, x, y + fh / 2, z + 0.013);
      addBox(fr, fw, 0.024, 0.01, mats.frameTrim, x, y - fh / 2, z + 0.013);
      addBox(fr, 0.024, fh + 0.024, 0.01, mats.frameTrim, x - fw / 2, y, z + 0.013);
      addBox(fr, 0.024, fh + 0.024, 0.01, mats.frameTrim, x + fw / 2, y, z + 0.013);
      parent.add(fr);
      classicFramesGroup.push(fr);
      return panel;
    }

    // Left base door + 2 mortised Ø35mm Blum hinge cups matching wall hinges at y=0.26, 0.70
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-1.39, 0.48, -0.012);
    addDoorPanel(leftDoorPivot, 0.69, 0.72, mats.facadeLower, 0.345, 0, 0, "right");
    addBlumDoorCup(leftDoorPivot, 0.26 - 0.48, true);
    addBlumDoorCup(leftDoorPivot, 0.70 - 0.48, true);
    layers.facades.group.add(leftDoorPivot);
    hingedDoors.push({ pivot: leftDoorPivot, openAngle: -1.15 });

    // 3 Center drawer fronts (flush-aligned to millimeter with side doors: 0.130..0.831)
    drawerYs.forEach((dy, idx) => {
      const dh = idx === 2 ? 0.206 : 0.256;
      const g = new THREE.Group();
      g.position.set(-0.35, dy, -0.012);
      addDoorPanel(g, 0.69, dh, mats.facadeLower, 0, 0, 0, "top");
      layers.facades.group.add(g);
      facadeDrawers.push({ mesh: g, baseZ: -0.012, pull: 0.34 - idx * 0.05 });
    });

    // Right base door + 2 mortised Ø35mm Blum hinge cups
    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(0.69, 0.48, -0.012);
    addDoorPanel(rightDoorPivot, 0.69, 0.72, mats.facadeLower, -0.345, 0, 0, "left");
    addBlumDoorCup(rightDoorPivot, 0.26 - 0.48, false);
    addBlumDoorCup(rightDoorPivot, 0.70 - 0.48, false);
    layers.facades.group.add(rightDoorPivot);
    hingedDoors.push({ pivot: rightDoorPivot, openAngle: 1.15 });

    // Upper wall doors + Blum hinge cups
    [-1.05, -0.35].forEach((cx) => {
      const p = new THREE.Group();
      p.position.set(cx - 0.345, 1.91, -0.22);
      addDoorPanel(p, 0.69, 0.78, mats.facadeUpper, 0.345, 0, 0, null);
      addBlumDoorCup(p, 1.68 - 1.91, true);
      addBlumDoorCup(p, 2.14 - 1.91, true);
      layers.facades.group.add(p);
      hingedDoors.push({ pivot: p, openAngle: -1.0 });
    });

    // Glass vitrine door + hinge cups
    const vitrinePivot = new THREE.Group();
    vitrinePivot.position.set(0.69, 1.91, -0.22);
    addBox(vitrinePivot, 0.66, 0.75, 0.01, mats.glassDark, -0.34, 0, 0);
    addBox(vitrinePivot, 0.68, 0.022, 0.022, mats.plinth, -0.34, 0.375, 0);
    addBox(vitrinePivot, 0.68, 0.022, 0.022, mats.plinth, -0.34, -0.375, 0);
    addBox(vitrinePivot, 0.022, 0.77, 0.022, mats.plinth, -0.67, 0, 0);
    addBox(vitrinePivot, 0.022, 0.77, 0.022, mats.plinth, -0.01, 0, 0);
    addBlumDoorCup(vitrinePivot, 1.68 - 1.91, false);
    addBlumDoorCup(vitrinePivot, 2.14 - 1.91, false);
    layers.facades.group.add(vitrinePivot);
    hingedDoors.push({ pivot: vitrinePivot, openAngle: 1.05 });

    // Tall column lower & upper doors
    const towerLowPivot = new THREE.Group();
    towerLowPivot.position.set(1.42, 0.49, -0.008);
    addDoorPanel(towerLowPivot, 0.72, 0.73, mats.facadeLower, -0.36, 0, 0, "left");
    addBlumDoorCup(towerLowPivot, 0.26 - 0.49, false);
    addBlumDoorCup(towerLowPivot, 0.70 - 0.49, false);
    layers.facades.group.add(towerLowPivot);
    hingedDoors.push({ pivot: towerLowPivot, openAngle: 1.1 });

    const towerHighPivot = new THREE.Group();
    towerHighPivot.position.set(1.42, 2.01, -0.008);
    addDoorPanel(towerHighPivot, 0.72, 0.56, mats.facadeUpper, -0.36, 0, 0, null);
    layers.facades.group.add(towerHighPivot);
    hingedDoors.push({ pivot: towerHighPivot, openAngle: 1.0 });

    // ========================================================================
    // LAYER 6: REALISTIC BUILT-IN OVEN & MICROWAVE (BEZEL, DISPLAY, STANDOFF HANDLE)
    // ========================================================================
    // Oven carcass & glass front
    addBox(layers.appliances.group, 0.66, 0.54, 0.52, mats.plinth, 1.075, 1.15, -0.29);
    addBox(layers.appliances.group, 0.65, 0.51, 0.02, mats.steelDark, 1.075, 1.15, -0.024);
    // Upper control display strip with digital clock
    addBox(layers.appliances.group, 0.63, 0.095, 0.012, mats.ovenPanel, 1.075, 1.355, -0.012);
    // Oven glass viewing door
    addBox(layers.appliances.group, 0.63, 0.39, 0.014, mats.ovenGlass, 1.075, 1.102, -0.012);
    // Subtle brushed inner window frame line
    addBox(layers.appliances.group, 0.48, 0.004, 0.004, mats.steelDark, 1.075, 1.24, -0.004);
    addBox(layers.appliances.group, 0.48, 0.004, 0.004, mats.steelDark, 1.075, 0.96, -0.004);
    // Pro-grade tubular oven handle with 2 real standoffs
    addCyl(layers.appliances.group, 0.009, 0.009, 0.52, 14, mats.metalAccent, 1.075, 1.28, 0.028, 0, 0, Math.PI / 2);
    [-0.22, 0.22].forEach((ox) => {
      addCyl(layers.appliances.group, 0.007, 0.008, 0.036, 12, mats.metalAccent, 1.075 + ox, 1.28, 0.008, Math.PI / 2, 0, 0);
    });

    // Built-in microwave above oven
    addBox(layers.appliances.group, 0.66, 0.26, 0.44, mats.plinth, 1.075, 1.585, -0.25);
    addBox(layers.appliances.group, 0.65, 0.25, 0.018, mats.steelDark, 1.075, 1.585, -0.024);
    addBox(layers.appliances.group, 0.46, 0.21, 0.012, mats.ovenGlass, 1.01, 1.585, -0.013);
    addBox(layers.appliances.group, 0.14, 0.21, 0.012, mats.mwPanel, 1.32, 1.585, -0.013);

    // ========================================================================
    // CAMERAS, COLLECTIONS & INTERACTION
    // ========================================================================
    function getCameras() {
      const compact = window.innerWidth <= 640;
      const zScale = compact ? 0.84 : 1.0;
      return {
        overview: {
          pos: new THREE.Vector3(2.35 * zScale, 1.75, 4.15 * zScale),
          look: new THREE.Vector3(-0.08, 1.08, 0.25),
        },
        exploded: {
          pos: new THREE.Vector3(2.95 * zScale, 2.1, 4.6 * zScale),
          look: new THREE.Vector3(0.0, 1.08, 0.15),
        },
        hardware: {
          pos: new THREE.Vector3(-0.35, 1.04, 2.05 * zScale),
          look: new THREE.Vector3(-0.35, 0.56, -0.18),
        },
        worktop: {
          pos: new THREE.Vector3(-1.28 * zScale, 1.66, 2.02 * zScale),
          look: new THREE.Vector3(-0.38, 1.0, -0.3),
        },
      };
    }

    const initCam = getCameras().overview;
    camera.position.copy(initCam.pos);
    controls.target.copy(initCam.look);

    const state = {
      targetExplode: 0.0,
      currentExplode: 0.0,
      targetOpen: 0,
      currentOpen: 0,
      activeLayer: null,
      assembling: false,
      assembleStart: 0,
      targetCamPos: initCam.pos.clone(),
      targetLookAt: initCam.look.clone(),
      camLerping: false,
    };

    function applyCollection(key) {
      const col = COLLECTIONS[key] || COLLECTIONS.prestige;

      scene.background = new THREE.Color(col.roomBg);

      const plasterTex = makePlasterTexture(col.wallHex, col.wallAccent);
      mats.wall.map = plasterTex;
      mats.wall.bumpMap = plasterTex;
      mats.wall.needsUpdate = true;

      const floorTex = makeFloorTexture(col.floorType, col.floorBase, col.floorLine);
      mats.floor.map = floorTex;
      mats.floor.bumpMap = floorTex;
      mats.floor.needsUpdate = true;

      mats.ceiling.color.setHex(col.ceilingColor);
      mats.skirting.color.setHex(col.skirtingColor);
      mats.curtain.color.setHex(col.curtainColor);
      mats.stoolSeat.color.setHex(col.stoolSeat);
      mats.lampGlow.color.setHex(col.lampGlow);
      italianMoldings.visible = col.moldings;
      classicFramesGroup.forEach((fr) => { fr.visible = col.classicFrames; });

      keyLight.color.setHex(col.sunColor);
      keyLight.intensity = col.sunIntensity;
      hemi.color.setHex(col.hemiSky);
      hemi.groundColor.setHex(col.hemiGround);

      mats.facadeLower.color.setHex(col.facadeColor);
      mats.facadeLower.roughness = col.facadeRough;
      mats.facadeLower.metalness = col.facadeMetal;
      mats.frameTrim.color.setHex(col.facadeColor);
      mats.carcass.color.setHex(col.carcassColor);
      mats.metalAccent.color.setHex(col.metalColor);
      mats.faucet.color.setHex(col.faucetColor);
      mats.glassDark.opacity = col.glassOpacity;

      const woodTex = makeWoodTexture(col.upperWood, col.fluted);
      mats.facadeUpper.map = woodTex;
      mats.facadeUpper.bumpMap = woodTex;
      mats.facadeUpper.color.setHex(0xffffff);
      mats.facadeUpper.needsUpdate = true;

      const stoneTex = makeStoneTexture(col.stoneBase, col.stoneVein);
      mats.stone.map = stoneTex;
      mats.stone.bumpMap = stoneTex;
      mats.stone.needsUpdate = true;

      const bsTex = makeStoneTexture(col.backsplashBase, col.backsplashVein);
      mats.backsplash.map = bsTex;
      mats.backsplash.needsUpdate = true;

      // Update framed paintings & gallery frame finish to match collection style
      const artKey = COLLECTIONS[key] ? key : "prestige";
      mats.artLeft.map = makePaintingTexture(`${artKey}_left`);
      mats.artLeft.needsUpdate = true;
      mats.artRight.map = makePaintingTexture(`${artKey}_right`);
      mats.artRight.needsUpdate = true;
      if (artKey === "econom") {
        mats.artFrame.color.setHex(0x8f6b47);
        mats.artFrame.metalness = 0.08;
      } else if (artKey === "prestige") {
        mats.artFrame.color.setHex(0x262422);
        mats.artFrame.metalness = 0.45;
      } else {
        mats.artFrame.color.setHex(0x8e693a);
        mats.artFrame.metalness = 0.65;
      }

      const nEl = document.getElementById("panelColName");
      const pEl = document.getElementById("panelColPrice");
      const dEl = document.getElementById("panelColDesc");
      if (nEl) nEl.textContent = col.name;
      if (pEl) pEl.textContent = col.price;
      if (dEl) dEl.textContent = col.desc;

      document.querySelectorAll(".col-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.collection === key);
      });

      if (window.sofiaCookies && typeof window.sofiaCookies.set === "function") {
        window.sofiaCookies.set("sofia_3d_collection", key, 30);
      }
    }

    const slider = document.getElementById("explodeSlider");
    const explodeVal = document.getElementById("explodeValue");
    const btnAssemble = document.getElementById("btnAnimateAssembly");
    const btnOpen = document.getElementById("btnToggleOpen");

    function setExplodeUI(val01) {
      const pct = Math.round(val01 * 100);
      if (slider) slider.value = String(pct);
      if (explodeVal) explodeVal.textContent = `${pct}%`;
    }

    if (slider) {
      slider.addEventListener("input", () => {
        state.assembling = false;
        state.targetExplode = Number(slider.value) / 100;
        if (explodeVal) explodeVal.textContent = `${slider.value}%`;
      });
    }

    if (btnAssemble) {
      btnAssemble.addEventListener("click", () => {
        state.assembling = true;
        state.assembleStart = performance.now();
        state.targetOpen = 0;
        if (btnOpen) btnOpen.textContent = "Открыть ящики и фасады";
      });
    }

    if (btnOpen) {
      btnOpen.addEventListener("click", () => {
        state.assembling = false;
        state.targetOpen = state.targetOpen > 0.5 ? 0 : 1;
        btnOpen.textContent = state.targetOpen > 0.5 ? "Закрыть фасады" : "Открыть ящики и фасады";
        if (state.targetOpen > 0.5 && state.targetExplode > 0.15) {
          state.targetExplode = 0;
          setExplodeUI(0);
        }
      });
    }

    document.querySelectorAll(".col-tab").forEach((btn) => {
      btn.addEventListener("click", () => applyCollection(btn.dataset.collection));
    });

    document.querySelectorAll(".cam-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = getCameras()[btn.dataset.cam];
        if (!preset) return;
        state.targetCamPos.copy(preset.pos);
        state.targetLookAt.copy(preset.look);
        state.camLerping = true;
        document.querySelectorAll(".cam-btn").forEach((b) => b.classList.toggle("active", b === btn));
        if (btn.dataset.cam === "exploded") {
          state.assembling = false;
          state.targetExplode = 0.82;
          setExplodeUI(0.82);
        } else if (btn.dataset.cam === "hardware") {
          state.assembling = false;
          state.targetExplode = 0;
          state.targetOpen = 1;
          setExplodeUI(0);
          if (btnOpen) btnOpen.textContent = "Закрыть фасады";
        } else if (btn.dataset.cam === "overview") {
          state.assembling = false;
          state.targetExplode = 0;
          state.targetOpen = 0;
          setExplodeUI(0);
          if (btnOpen) btnOpen.textContent = "Открыть ящики и фасады";
        }
      });
    });

    controls.addEventListener("start", () => {
      state.camLerping = false;
    });

    document.querySelectorAll(".layer-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.layer;
        const already = state.activeLayer === key;
        state.activeLayer = already ? null : key;
        document.querySelectorAll(".layer-item").forEach((b) => b.classList.toggle("active", !already && b === btn));
        if (!already && state.targetExplode < 0.5) {
          state.assembling = false;
          state.targetExplode = 0.68;
          setExplodeUI(0.68);
        }
      });
    });

    document.querySelectorAll("[data-select-3d]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyCollection(btn.dataset.select3d);
        const lab = document.getElementById("lab3d");
        if (lab) lab.scrollIntoView({ behavior: "smooth" });
      });
    });

    function resize() {
      const isCompact = window.innerWidth <= 640;
      const w = Math.max(240, wrapEl.clientWidth || 320);
      const h = isCompact ? 340 : Math.max(360, wrapEl.clientHeight || 430);
      camera.fov = isCompact ? 40 : 35;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener("resize", resize);
    resize();

    const savedCol =
      window.sofiaCookies && typeof window.sofiaCookies.get === "function"
        ? window.sofiaCookies.get("sofia_3d_collection")
        : "";
    applyCollection(COLLECTIONS[savedCol] ? savedCol : "prestige");
    setExplodeUI(state.targetExplode);

    const order = ["plinth", "carcass", "hardware", "countertop", "appliances", "facades"];

    function animate(now) {
      requestAnimationFrame(animate);

      if (state.assembling) {
        const elapsed = (now - state.assembleStart) / 1000;
        const duration = 5.2;
        if (elapsed < 0.85) {
          state.targetExplode = Math.min(1, elapsed / 0.8);
          setExplodeUI(state.targetExplode);
        } else if (elapsed < duration) {
          const p = (elapsed - 0.85) / (duration - 0.85);
          setExplodeUI(1 - p);
          order.forEach((k, i) => {
            const segStart = i / order.length;
            const segEnd = (i + 1) / order.length;
            const localP = Math.max(0, Math.min(1, (p - segStart) / (segEnd - segStart)));
            const eased = 1 - Math.pow(1 - localP, 3);
            layers[k].group.position.copy(layers[k].base).addScaledVector(layers[k].offset, 1 - eased);
          });
          const activeKey = order[Math.min(order.length - 1, Math.floor(p * order.length))];
          document.querySelectorAll(".layer-item").forEach((b) => {
            b.classList.toggle("active", b.dataset.layer === activeKey);
          });
        } else {
          state.assembling = false;
          state.targetExplode = 0;
          state.currentExplode = 0;
          setExplodeUI(0);
          document.querySelectorAll(".layer-item").forEach((b) => b.classList.remove("active"));
        }
      }

      if (!state.assembling) {
        state.currentExplode += (state.targetExplode - state.currentExplode) * 0.085;
        order.forEach((k) => {
          const boost = state.activeLayer === k ? 1.24 : 1.0;
          layers[k].group.position
            .copy(layers[k].base)
            .addScaledVector(layers[k].offset, state.currentExplode * boost);
        });
      }

      state.currentOpen += (state.targetOpen - state.currentOpen) * 0.09;
      hingedDoors.forEach((d) => {
        d.pivot.rotation.y = d.openAngle * state.currentOpen;
      });
      movableDrawers.forEach((dr) => {
        dr.group.position.z = dr.baseZ + dr.pull * state.currentOpen;
      });
      facadeDrawers.forEach((fd) => {
        fd.mesh.position.z = fd.baseZ + fd.pull * state.currentOpen;
      });

      if (state.camLerping) {
        camera.position.lerp(state.targetCamPos, 0.075);
        controls.target.lerp(state.targetLookAt, 0.075);
        if (camera.position.distanceTo(state.targetCamPos) < 0.03) {
          state.camLerping = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
  };
})();
