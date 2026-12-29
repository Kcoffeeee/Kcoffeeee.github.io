// Interactive 3D Sony Cyber-shot DSC-T9 viewer with full-spin showcase,
// live 4:3 LCD chapter-cover playback, and glowing 3D-projected D-pad controls.
window.initT9Viewer = function ({
  mountMesh, studio, mat4Mul: mul, mat4RotX: rx,
  mat4RotY: ry, mat4RotZ: rz, reducedMotion, chapters = [], enter,
}) {
  const canvas = document.getElementById("t9Canvas");
  const orbit = canvas.parentElement;
  const slot = orbit.parentElement;
  const viewer = document.getElementById("t9Viewer");
  const stage = viewer.querySelector(".t9-stage");
  const flip = viewer.querySelector("[data-flip]");
  const enterBtn = viewer.querySelector("[data-enter]");
  const guideEl = document.getElementById("t9GuideHint");
  const chapterPill = document.getElementById("t9ChapterBadge");
  const zoom = document.querySelector(".t9-zoom");

  const chapterList = Array.isArray(chapters) && chapters.length ? chapters : [
    { id: "snow-winter", titleEn: "鸟市的雪", titleCn: "SNOW & WINTER", cover: "assets/albums/urumqi-hs/snow-winter-11.jpg", count: 12 },
    { id: "classroom-desk", titleEn: "教室&自习", titleCn: "CLASSROOM & STUDY", cover: "assets/albums/urumqi-hs/classroom-desk-05.jpg", count: 23 },
    { id: "campus-courtyard", titleEn: "校园&学校路上", titleCn: "CAMPUS & WALK", cover: "assets/albums/urumqi-hs/campus-courtyard-04.jpg", count: 19 },
    { id: "sunset-dusk", titleEn: "晚霞", titleCn: "22:00 SUNSET", cover: "assets/albums/urumqi-hs/dusk-night-05.jpg", count: 3 },
    { id: "night-moon", titleEn: "晚风/月亮", titleCn: "NIGHT BREEZE & MOON", cover: "assets/albums/urumqi-hs/dusk-night-03.jpg", count: 5 },
    { id: "friends", titleEn: "和朋友们", titleCn: "WITH FRIENDS", cover: "assets/albums/urumqi-hs/friends-01.jpg", count: 14 },
  ];

  // Create exact 3D-projected glowing D-pad hotspot overlay inside .t9-stage
  const hudLayer = document.createElement("div");
  hudLayer.className = "t9-dpad-layer";
  hudLayer.hidden = true;
  hudLayer.innerHTML = `
    <div class="t9-lcd-fallback" hidden>
      <img class="t9-lcd-fallback-img" alt="" />
      <div class="t9-lcd-fallback-osd"></div>
    </div>
    <button type="button" class="t9-hw-btn t9-hw-btn--left" data-dpad="prev" aria-label="上一张小相册封面" title="切换上一张封面 (◀)">
      <span class="t9-hw-ring" aria-hidden="true"></span>
    </button>
    <button type="button" class="t9-hw-btn t9-hw-btn--right" data-dpad="next" aria-label="下一张小相册封面" title="切换下一张封面 (▶)">
      <span class="t9-hw-ring" aria-hidden="true"></span>
    </button>
    <button type="button" class="t9-hw-btn t9-hw-btn--enter" data-dpad="enter" aria-label="按下中间圆点进入详细相册" title="按中间圆点进入当前小相册 (●)">
      <span class="t9-hw-ring" aria-hidden="true"></span>
    </button>
  `;
  stage.appendChild(hudLayer);

  const btnLeft = hudLayer.querySelector('[data-dpad="prev"]');
  const btnRight = hudLayer.querySelector('[data-dpad="next"]');
  const btnEnter = hudLayer.querySelector('[data-dpad="enter"]');
  const lcdFallback = hudLayer.querySelector(".t9-lcd-fallback");
  const lcdFallbackImg = hudLayer.querySelector(".t9-lcd-fallback-img");
  const lcdFallbackOsd = hudLayer.querySelector(".t9-lcd-fallback-osd");

  const fragment = studio + `
    float grit(vec3 p){
      p=fract(p*vec3(.1137,.0973,.1267));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z)-.5;
    }
    vec3 reflections(vec3 v){
      float u=v.y+.48*v.x, w=v.x-.36*v.y;
      vec3 c=mix(vec3(.06,.08,.12),vec3(.68,.73,.81),smoothstep(-.35,.47,u));
      c+=vec3(.68,.69,.7)*(smoothstep(-.18,-.12,u)-smoothstep(.12,.17,u));
      c+=vec3(.69,.56,.43)*smoothstep(.38,.44,w);
      c-=vec3(.31,.3,.29)*(smoothstep(.22,.24,w)-smoothstep(.32,.35,w));
      c+=vec3(.85,.88,.98)*exp(-sq((w+.33)*18.));
      c+=vec3(.56,.53,.5)*exp(-sq((u+.48)*7.));
      return clamp(c,0.,1.1);
    }
    void main(){
      vec3 n=normalize(N), v=normalize(eye-R), r=reflect(-v,n);
      float m=floor(T.z+.5);
      float f=pow(1.-abs(dot(n,v)),3.);
      float key=dot(n,normalize(vec3(-.55,.74,.44)));
      float grain=grit(floor(P*41.));
      float brush=grit(floor(P*vec3(.21,53.,.88)));
      float stripe=.5+.5*sin(5.*r.x+1.9*r.y);
      vec3 gleam=light(r);
      vec3 c=vec3(.69,.731,.78)*(.86+.24*key+.12*stripe)+gleam*.24+f*.12;
      c+=vec3(.04,.025,.012)*smoothstep(.04,.9,-r.y);
      if(m==0.){
        c+=.038*smoothstep(-36.,44.,P.x);
        if(P.z>6.)c-=.19*exp(-abs(P.y+5.)*1.05);
      }
      if(m==1.) c=vec3(.074,.087,.112)+.055*key+.06*gleam;
      if(m==2.||m==15.){
        c=reflections(r)*.76+.1+gleam*.32;
        if(m==15.)c=c*.55+vec3(.38,.397,.42);
      }
      if(m==3.) {
        c+=.07*stripe-.09+brush*.045;
        c-=.24*exp(-max(0.,length(P.xy-vec2(27.6,11.28))-15.75)*1.7);
      }
      if(m==4.){
        vec2 uv=(P.xy-vec2(27.6,11.28))/15.5;
        vec3 env=normalize(r+vec3(uv*.89,0.));
        c=reflections(env)*.84+vec3(.035,.044,.048)+gleam*.07;
        c+=.08*exp(-sq((length(uv)-.985)*110.));
      }
      if(m==6.)c=vec3(.032,.041,.068)+.07*gleam+.035*stripe;
      if(m==8.)c=c*.6+.24*reflections(r);
      if(m==9.||m==10.){
        c=vec3(.61,.596,.566)*(.82+.35*key)+gleam*.06;
        if(m==9.)c+=.066*sin(T.y*100.+sin(T.x*2350.))+.034*sin(T.x*1730.-T.y*66.)+.08*grain;
      }
      if(m==14.)c=vec3(.27,.61,.49);
      c+=grain*.038;
      if(m==0.||m==3.||m==5.||m==6.||m==7.||m==8.||m==11.||m==12.||m==13.){
        vec4 ink=texture2D(sheet,T.xy);
        if(m==7.){
          float rows=sin(T.y*4280.)*.014;
          c=ink.rgb*vec3(.963,1.,1.045)+vec3(.018,.036,.067)+rows;
          c=mix(c,vec3(.43,.62,.89),f*.72)+.07*gleam+.04*stripe;
        }else{
          c=mix(c,ink.rgb*(.91+.095*key)+gleam*.11,ink.a);
        }
      }
      gl_FragColor=vec4(c,1.);
    }
  `;

  let mesh = null, visible = false, frame = 0, drag = null, moved = false;
  let yaw = 0.32, pitch = 0.16, roll = -0.066;
  let target = yaw, tilt = pitch, bank = roll;
  let spinAnim = null;
  let baseTextureImg = null;
  let atlasCanvas = null, atlasCtx = null;
  let activeChIdx = 0;
  let hasSwitchedOnce = false;
  let lcdFlashUntil = 0;
  let useHtmlLcdFallback = false;
  const coverCache = new Map();
  const pi = Math.PI;
  const rear = () => Math.cos(yaw) < -0.55;

  function preloadCovers() {
    chapterList.forEach((ch) => {
      if (!ch.cover || coverCache.has(ch.cover)) return;
      const img = new Image();
      img.onload = () => {
        coverCache.set(ch.cover, img);
        if (chapterList[activeChIdx] && chapterList[activeChIdx].cover === ch.cover) {
          redrawLcdTexture();
        }
      };
      img.src = ch.cover;
    });
  }

  function updateGuideUI() {
    const ch = chapterList[activeChIdx] || chapterList[0];
    if (chapterPill && ch) {
      chapterPill.textContent = `${String(activeChIdx + 1).padStart(2, "0")} / ${String(chapterList.length).padStart(2, "0")}  ·  ${ch.titleEn}`;
    }
    if (enterBtn && ch) {
      enterBtn.textContent = `进入「${ch.titleEn}」↗`;
    }
    if (guideEl && ch) {
      if (!rear()) {
        guideEl.textContent = "拖动旋转机身 · 点击「翻到背面」操作屏幕选图";
      } else if (!hasSwitchedOnce) {
        guideEl.innerHTML = `<span class="t9-guide-step">STEP 1</span> 按右侧发光的 <b>◀ ▶</b> 十字键切换 6 个小相册封面 · 按中间 <b>●</b> 直接进入`;
      } else {
        guideEl.innerHTML = `<span class="t9-guide-step is-ready">STEP 2</span> 按发光的中间圆点 <b>●</b> 进入「${ch.titleEn}」 · 也可继续按 ◀ ▶ 切图`;
      }
    }
    btnLeft.classList.toggle("is-guide", !hasSwitchedOnce);
    btnRight.classList.toggle("is-guide", !hasSwitchedOnce);
    btnLeft.classList.toggle("is-soft-lit", hasSwitchedOnce);
    btnRight.classList.toggle("is-soft-lit", hasSwitchedOnce);
    btnEnter.classList.toggle("is-enter-guide", hasSwitchedOnce);
    btnEnter.classList.toggle("is-soft-lit", !hasSwitchedOnce);
  }

  function redrawLcdTexture(flash = false) {
    const ch = chapterList[activeChIdx] || chapterList[0];
    updateGuideUI();

    if (lcdFallbackImg && ch) {
      lcdFallbackImg.src = ch.cover;
      if (lcdFallbackOsd) {
        lcdFallbackOsd.textContent = `${activeChIdx + 1}/${chapterList.length} · ${ch.titleEn}`;
      }
    }

    if (!mesh || !baseTextureImg || !atlasCanvas || !atlasCtx) return;
    const S = atlasCanvas.width;
    const mm = S / 160.0;
    const g = atlasCtx;

    // 1. Restore pristine camera body UV print
    g.clearRect(0, 0, S, S);
    g.drawImage(baseTextureImg, 0, 0, S, S);

    // 2. Redraw the exact 4:3 Clear Photo LCD area (from tools/t9-print.cjs: origin (50,96), offset (-38.6,-17.8), size 53.6x40.2mm)
    const lx = (50 - 38.6) * mm;
    const ly = (96 - 17.8) * mm;
    const lw = 53.6 * mm;
    const lh = 40.2 * mm;

    g.save();
    g.beginPath();
    g.rect(lx, ly, lw, lh);
    g.clip();
    g.fillStyle = "#080d14";
    g.fillRect(lx, ly, lw, lh);

    const covImg = ch ? coverCache.get(ch.cover) : null;
    if (covImg && covImg.complete && covImg.naturalWidth > 0) {
      // Aspect-preserving cover crop into 4:3 LCD
      const iw = covImg.naturalWidth, ih = covImg.naturalHeight;
      const targetAr = lw / lh, srcAr = iw / ih;
      let sx = 0, sy = 0, sw = iw, sh = ih;
      if (srcAr > targetAr) {
        sw = ih * targetAr;
        sx = (iw - sw) * 0.5;
      } else {
        sh = iw / targetAr;
        sy = (ih - sh) * 0.5;
      }
      g.drawImage(covImg, sx, sy, sw, sh, lx, ly, lw, lh);
    }

    // Subtle dark gradient bars top & bottom so Sony DSC-T9 playback OSD reads super crisp!
    const topGrad = g.createLinearGradient(lx, ly, lx, ly + lh * 0.28);
    topGrad.addColorStop(0, "rgba(4, 12, 24, 0.62)");
    topGrad.addColorStop(1, "rgba(4, 12, 24, 0)");
    g.fillStyle = topGrad;
    g.fillRect(lx, ly, lw, lh * 0.28);

    const botGrad = g.createLinearGradient(lx, ly + lh * 0.68, lx, ly + lh);
    botGrad.addColorStop(0, "rgba(4, 12, 24, 0)");
    botGrad.addColorStop(1, "rgba(4, 12, 24, 0.78)");
    g.fillStyle = botGrad;
    g.fillRect(lx, ly + lh * 0.68, lw, lh * 0.32);

    // Authentic Sony DSC-T9 640x480 playback HUD coordinate system
    g.translate(lx, ly);
    g.scale(lw / 640, lh / 480);
    g.shadowColor = "rgba(2, 28, 60, 0.92)";
    g.shadowBlur = 4;
    g.shadowOffsetX = 1;
    g.shadowOffsetY = 1;

    // Battery icon
    g.fillStyle = "#e0ffff";
    g.fillRect(28, 30, 52, 20);
    g.fillRect(80, 35, 5, 10);
    g.fillStyle = "#48749c";
    g.fillRect(31, 33, 46, 14);
    g.fillStyle = "#c8fff9";
    g.fillRect(33, 35, 38, 10);

    // Top status text
    g.fillStyle = "#e8ffff";
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.font = "600 20px Consolas, monospace";
    g.fillText("117min", 96, 41);
    g.textAlign = "right";
    g.font = "700 24px Consolas, monospace";
    g.fillText(`101  ${activeChIdx + 1}/${chapterList.length}`, 610, 44);
    g.font = "600 18px Consolas, monospace";
    g.fillStyle = "#aef6ff";
    g.fillText("6M  PLAY", 610, 72);

    // Bottom chapter title & hint inside the real 3D LCD!
    if (ch) {
      g.textAlign = "left";
      g.fillStyle = "#ffffff";
      g.font = '700 32px "Microsoft YaHei", "PingFang SC", sans-serif';
      g.fillText(ch.titleEn, 28, 396);
      g.fillStyle = "#baf4ff";
      g.font = "600 18px Consolas, monospace";
      g.fillText(`URUMQI · ${String(ch.count || 0).padStart(2, "0")} PHOTOS`, 28, 434);
    }
    g.textAlign = "right";
    g.fillStyle = hasSwitchedOnce ? "#ffe699" : "#c8faff";
    g.font = '600 19px Consolas, "Microsoft YaHei", monospace';
    g.fillText(hasSwitchedOnce ? "● 按中间圆点进入" : "◀ ▶ 切换封面", 612, 434);

    if (flash) {
      g.fillStyle = "rgba(225, 248, 255, 0.34)";
      g.fillRect(0, 0, 640, 480);
    }
    g.restore();

    try {
      mesh.texture(atlasCanvas);
      useHtmlLcdFallback = false;
    } catch {
      useHtmlLcdFallback = true;
    }
    schedule();
  }

  function projectPoint(mvp, x, y, z) {
    const cx = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
    const cy = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
    const cw = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15];
    if (Math.abs(cw) < 1e-5) return null;
    return {
      leftPct: (cx / cw * 0.5 + 0.5) * 100,
      topPct: (0.5 - cy / cw * 0.5) * 100,
    };
  }

  function syncDpadHotspots(mvp) {
    const showControls = viewer.open && mesh && mvp && Math.cos(yaw) < -0.72 && Math.abs(pitch) < 0.65 && !spinAnim;
    hudLayer.hidden = !showControls;
    if (!showControls) return;

    const pLeft = projectPoint(mvp, -25.4, -11.6, -9.05);
    const pCenter = projectPoint(mvp, -32.3, -11.6, -8.98);
    const pRight = projectPoint(mvp, -39.35, -11.6, -9.05);
    if (!pLeft || !pCenter || !pRight) return;

    // Exact projected mm-to-px scale right at the D-pad plane!
    const distPct = Math.hypot(pRight.leftPct - pLeft.leftPct, pRight.topPct - pLeft.topPct);
    const stageW = stage.clientWidth || 640;
    const stageH = stage.clientHeight || 460;
    const pxPerMm = (distPct / 100 * stageW) / (39.35 - 25.4);

    const place = (el, pt, wMm, hMm) => {
      el.style.left = `${pt.leftPct.toFixed(3)}%`;
      el.style.top = `${pt.topPct.toFixed(3)}%`;
      el.style.width = `${Math.max(26, wMm * pxPerMm).toFixed(1)}px`;
      el.style.height = `${Math.max(22, hMm * pxPerMm).toFixed(1)}px`;
    };

    place(btnLeft, pLeft, 7.6, 5.2);
    place(btnRight, pRight, 7.6, 5.2);
    place(btnEnter, pCenter, 6.2, 6.2);

    // Optional file:/// fallback LCD image strictly aligned to the 3D LCD corners
    if (lcdFallback) {
      lcdFallback.hidden = !useHtmlLcdFallback;
      if (useHtmlLcdFallback) {
        const tl = projectPoint(mvp, 11.8 + 26.76, -2.30 + 20.06, -9.42);
        const br = projectPoint(mvp, 11.8 - 26.76, -2.30 - 20.06, -9.42);
        if (tl && br) {
          const x0 = Math.min(tl.leftPct, br.leftPct);
          const y0 = Math.min(tl.topPct, br.topPct);
          lcdFallback.style.left = `${x0.toFixed(3)}%`;
          lcdFallback.style.top = `${y0.toFixed(3)}%`;
          lcdFallback.style.width = `${Math.abs(br.leftPct - tl.leftPct).toFixed(3)}%`;
          lcdFallback.style.height = `${Math.abs(br.topPct - tl.topPct).toFixed(3)}%`;
        }
      }
    }
  }

  function flashButton(btn) {
    btn.classList.remove("is-flash");
    void btn.offsetWidth;
    btn.classList.add("is-flash");
  }

  function stepCover(delta, btnEl) {
    if (btnEl) flashButton(btnEl);
    activeChIdx = (activeChIdx + delta + chapterList.length) % chapterList.length;
    hasSwitchedOnce = true;
    lcdFlashUntil = performance.now() + 125;
    redrawLcdTexture(true);
    setTimeout(() => {
      if (performance.now() >= lcdFlashUntil - 5) redrawLcdTexture(false);
    }, 130);
  }

  function enterSelectedChapter() {
    flashButton(btnEnter);
    const ch = chapterList[activeChIdx] || chapterList[0];
    setTimeout(() => {
      if (viewer.open) viewer.close();
      enter(ch ? ch.id : null);
    }, 150);
  }

  function paint() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    let mvp = null;
    if (mesh) {
      const rot = mul(rz(roll), mul(rx(pitch), ry(yaw)));
      const span = Math.max(87, 119 * h / w);
      const dist = viewer.open ? 256 : 276;
      mvp = mesh.draw(rot, [-4 * Math.cos(yaw), -6, dist], 2 * Math.atan(span / 552), 1, [0, 0, 0, 0]);
    } else {
      const index = (Math.round(yaw * 18 / pi) % 36 + 36) % 36;
      orbit.style.backgroundPosition = (index % 6) * 20 + "% " + Math.floor(index / 6) * 20 + "%";
    }
    syncDpadHotspots(mvp);
    flip.textContent = rear() ? "翻到正面" : "翻到背面";
  }

  function tick(now) {
    frame = 0;
    if (!visible && !viewer.open) return;

    if (spinAnim) {
      const elapsed = now - spinAnim.t0;
      const t = Math.min(1, elapsed / spinAnim.dur);
      // Silky cubic ease-out for full 360°+ cinematic turn to rear LCD
      const e = 1 - Math.pow(1 - t, 3.2);
      yaw = spinAnim.y0 + (spinAnim.y1 - spinAnim.y0) * e;
      pitch = spinAnim.p0 + (spinAnim.p1 - spinAnim.p0) * e;
      roll = spinAnim.r0 + (spinAnim.r1 - spinAnim.r0) * e;
      target = yaw; tilt = pitch; bank = roll;
      paint();
      if (t < 1) {
        schedule();
      } else {
        yaw = target = spinAnim.y1;
        pitch = tilt = spinAnim.p1;
        roll = bank = spinAnim.r1;
        spinAnim = null;
        paint();
        updateGuideUI();
      }
      return;
    }

    const k = drag || reducedMotion.matches ? 1 : 0.22;
    yaw += (target - yaw) * k;
    pitch += (tilt - pitch) * k;
    roll += (bank - roll) * k;
    paint();
    if (Math.abs(yaw - target) + Math.abs(pitch - tilt) + Math.abs(roll - bank) > 0.0004) {
      schedule();
    } else {
      updateGuideUI();
    }
  }

  function schedule() { if (!frame) frame = requestAnimationFrame(tick); }

  function resize() {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    const dpr = Math.min(2.5, Math.max(1.6, window.devicePixelRatio));
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    schedule();
  }

  function fallback() {
    mesh = null;
    orbit.classList.remove("has-mesh");
    orbit.style.backgroundImage = 'url("assets/sculptures/t9-orbit.webp")';
    orbit.style.backgroundSize = "600% 600%";
    paint();
  }

  function init() {
    if (!window.urumqiT9) return;
    const image = new Image();
    image.onload = () => {
      mesh = mountMesh(canvas, window.urumqiT9.mesh, fragment);
      if (!mesh) return fallback();
      baseTextureImg = image;
      atlasCanvas = document.createElement("canvas");
      atlasCanvas.width = image.naturalWidth || 2048;
      atlasCanvas.height = image.naturalHeight || 2048;
      atlasCtx = atlasCanvas.getContext("2d");
      mesh.texture(image);
      orbit.style.backgroundImage = "";
      orbit.classList.add("has-mesh");
      preloadCovers();
      redrawLcdTexture(false);
      resize();
    };
    image.onerror = fallback;
    image.src = window.urumqiT9.texture;
  }

  let loading = false;
  function load() {
    if (window.urumqiT9) { init(); return; }
    const file = document.createElement("script");
    file.src = "assets/sculptures/dsc-t9.js";
    file.onload = init;
    file.onerror = () => { loading = false; fallback(); };
    document.head.appendChild(file);
  }

  function activate() {
    visible = document.getElementById("flowerView").classList.contains("is-open") &&
      !document.getElementById("atlasMapStage").hidden;
    if (visible) {
      if (!loading) { loading = true; load(); }
      resize();
    }
  }

  function openCcdShowcase() {
    if (viewer.open) return;
    preloadCovers();
    hasSwitchedOnce = false;
    stage.prepend(orbit);
    orbit.setAttribute("aria-label", "索尼 DSC-T9 背面操作模式，按十字键左右切图，按中间圆点进入相册");
    viewer.showModal();
    viewer.classList.remove("is-entering");
    void viewer.offsetWidth;
    viewer.classList.add("is-entering");
    resize();
    redrawLcdTexture(false);

    // Full glamorous 360°+ spin landing squarely rear-facing (LCD directly toward visitor!)
    const baseTurns = Math.round(yaw / (2 * pi)) * 2 * pi;
    const endYaw = baseTurns + 3 * pi; // full spin + face back (cos = -1)
    if (reducedMotion.matches) {
      yaw = target = endYaw;
      pitch = tilt = 0;
      roll = bank = 0;
      spinAnim = null;
      paint();
      updateGuideUI();
    } else {
      spinAnim = {
        t0: performance.now(),
        dur: 980,
        y0: yaw,
        y1: endYaw,
        p0: pitch,
        p1: 0,
        r0: roll,
        r1: 0,
      };
      schedule();
    }
  }

  const observer = new MutationObserver(activate);
  observer.observe(document.getElementById("flowerView"), { attributes: true, attributeFilter: ["class"] });
  observer.observe(document.getElementById("atlasMapStage"), { attributes: true, attributeFilter: ["hidden"] });
  new ResizeObserver(resize).observe(orbit);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fallback(); });
  canvas.addEventListener("webglcontextrestored", init);
  activate();

  // D-Pad button interactions (stop propagation so they never trigger orbit drag/flip!)
  [btnLeft, btnRight, btnEnter].forEach((b) => {
    b.addEventListener("pointerdown", (e) => e.stopPropagation());
  });
  btnLeft.addEventListener("click", (e) => { e.stopPropagation(); stepCover(-1, btnLeft); });
  btnRight.addEventListener("click", (e) => { e.stopPropagation(); stepCover(1, btnRight); });
  btnEnter.addEventListener("click", (e) => { e.stopPropagation(); enterSelectedChapter(); });

  orbit.addEventListener("pointerdown", (e) => {
    if (drag || e.button !== 0) return;
    spinAnim = null;
    orbit.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch, w: orbit.clientWidth };
    moved = false;
  });
  orbit.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true;
    target = drag.yaw + dx / drag.w * pi * 1.68;
    tilt = Math.max(-1.49, Math.min(1.49, drag.pitch + dy / drag.w * 3.6));
    bank = 0;
    schedule();
  });
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    drag = null;
    if (moved && Math.abs(Math.sin(target)) < 0.27 && Math.abs(tilt) < 0.34) {
      target = Math.round(target / pi) * pi;
      tilt = 0;
    }
    schedule();
  }
  orbit.addEventListener("lostpointercapture", release);
  orbit.addEventListener("pointerup", release);
  orbit.addEventListener("pointercancel", release);

  function turn() {
    spinAnim = null;
    target = (Math.round(target / pi) + 1) * pi;
    tilt = 0;
    bank = 0;
    schedule();
  }

  orbit.addEventListener("click", (e) => {
    if (e.detail && moved) return;
    if (viewer.open) {
      // Only flip when viewing front; when viewing rear LCD, guide user to use the glowing D-pad!
      if (!rear()) turn();
    } else {
      openCcdShowcase();
    }
  });

  // Keyboard navigation inside modal: ◀ ▶ switch LCD chapter covers, Enter opens chapter!
  viewer.addEventListener("keydown", (e) => {
    if (!viewer.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (rear()) stepCover(-1, btnLeft);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (rear()) stepCover(1, btnRight);
    } else if (e.key === "Enter" || e.key === " ") {
      if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== orbit) return;
      e.preventDefault();
      if (rear()) enterSelectedChapter();
    }
  });

  orbit.addEventListener("keydown", (e) => {
    if (viewer.open) return;
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") target += (e.key === "ArrowRight" ? 1 : -1) * pi / 6;
    else tilt = Math.max(-1.49, Math.min(1.49, tilt + (e.key === "ArrowDown" ? 0.2 : -0.2)));
    bank = 0;
    schedule();
  });

  if (zoom) {
    zoom.onclick = (e) => {
      e.stopPropagation();
      openCcdShowcase();
    };
  }
  viewer.onclose = () => {
    spinAnim = null;
    hudLayer.hidden = true;
    slot.append(orbit);
    orbit.setAttribute("aria-label", "索尼 DSC-T9，点击旋转放大并用十字键浏览乌鲁木齐 6 个小相册");
    // Gently return to iconic 3/4 silver front angle on the map
    target = 0.32;
    tilt = 0.16;
    bank = -0.066;
    resize();
  };
  viewer.querySelector("[data-close]").onclick = () => viewer.close();
  enterBtn.onclick = () => enterSelectedChapter();
  flip.onclick = turn;
  viewer.onclick = (e) => { if (e.target === viewer) viewer.close(); };
};
