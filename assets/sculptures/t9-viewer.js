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
    { id: "friends", titleEn: "和朋友们", titleCn: "WITH FRIENDS", cover: "assets/albums/urumqi-hs/friends-01.jpg", count: 12 },
  ];
  const resolveAsset = (p) => (typeof window.__COS_URL === "function" ? window.__COS_URL(p) : p);

  // Create exact 3D-projected glowing D-pad hotspot overlay inside .t9-stage
  const hudLayer = document.createElement("div");
  hudLayer.className = "t9-dpad-layer";
  hudLayer.hidden = true;
  hudLayer.innerHTML = `
    <canvas class="t9-lcd-fallback" width="640" height="480" hidden aria-hidden="true"></canvas>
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
    uniform sampler2D lcd;
    uniform mat4 rotation;
    // In camera coordinates the screen faces -Z. Evaluate the glass separately
    // from the picture so the highlights stay in the room as the camera turns.
    vec3 playbackGlass(vec3 r, float fresnel, float grain) {
      vec2 uv=(vec2(-P.x,-P.y)+vec2(37.32,19.09))/vec2(52.64,39.48);
      vec2 px=vec2(1./640.,1./480.);
      vec3 raw=texture2D(lcd,uv).rgb;
      vec3 soft=(texture2D(lcd,uv+px*vec2(1.,1.)).rgb+texture2D(lcd,uv-px*vec2(1.,1.)).rgb)*.5;
      vec3 c=mix(raw,soft,.28);
      c.r=mix(c.r,texture2D(lcd,uv+vec2(px.x,0.)).r,.25);
      c.b=mix(c.b,texture2D(lcd,uv-vec2(px.x,0.)).b,.29);
      // Low blacks, cool fluorescent backlight and narrow LCD viewing cone.
      float luma=dot(c,vec3(.23,.68,.09));
      c=mix(vec3(luma),c,1.20);
      c=pow(max(c,vec3(0.)),vec3(.94,.90,.85));
      c=c*vec3(.912,.977,1.024)+vec3(.035,.077,.148);
      c+=soft*soft*.025;
      float detail=smoothstep(330.,900.,fx.y)*max(0.,1.-4.*fresnel);
      float line=cos(uv.y*1507.964);
      vec3 cells=cos(uv.x*2010.619+vec3(0.,2.094,4.189));
      c+=detail*(line*.023+cells*.016+grain*.029);
      c+=.012*sin(uv.y*82.+uv.x*2.5);
      vec2 edge=min(uv,1.-uv)*vec2(1.,.75);
      c*=1.-.22*exp(-155.*min(edge.x,edge.y));
      float panel=exp(-sq((r.x*.88+r.y+.32)*4.));
      c+=vec3(.042,.062,.09)*panel;
      c=mix(c,vec3(.25,.46,.86),min(.77,fresnel*2.5));
      return c+fx.x*vec3(.58,.75,.86);
    }
    // The brushed caps have a radial cut, unlike the broad planar mirror.
    vec3 cap(vec2 p, vec3 r) {
      vec2 center=p.y<0.?vec2(24.,-7.72):vec2(24.,2.76);
      if(p.y>8.)center=vec2(31.96,12.);
      if(p.y>19.)center=p.x>30.?vec2(39.36,23.26):vec2(23.9,23.28);
      vec2 q=p-center;
      float angle=atan(q.y,q.x)+.71*r.x+.45*r.y;
      float lightBand=pow(abs(cos(angle+.34)),7.);
      float ring=.019*cos(length(q)*52.);
      return vec3(.38,.421,.495)+.32*lightBand+.15*sin(2.*angle)+.12*r.y+ring;
    }
    void main(){
      vec3 n=normalize(N), v=normalize(eye-R), r=reflect(-v,n);
      float m=floor(T.z+.5);
      if(m==7.){
        // The plane has a single normal, independent of the rounded glass edge.
        n=-rotation[2].xyz;
        r=reflect(-v,n);
      }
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
      vec2 p=vec2(-P.x,-P.y);
      float sheen=.5+.5*cos(.059*p.x+.038*p.y+3.2*r.x+1.37*r.y);
      if(m==5.||m==16.){
        c=mix(vec3(.55,.59,.66),vec3(.80,.85,.90),sheen);
        c+=.09*key+.21*gleam+brush*.027;
        c+=.12*exp(-sq((p.x+8.+p.y*.6+34.*r.x)*.077));
        if(m==16.)c=mix(c,.18+.88*reflections(r),.40)+key*.09;
        if(m==5.){
          vec2 d=abs(p-vec2(-11.,2.))-vec2(30.2,24.5);
          c-=.22*exp(-max(d.x,d.y)*1.67)*step(-.1,max(d.x,d.y));
          c-=.11*exp(-sq((p.y+22.8)*2.2))*step(23.,p.x);
          c-=.14*exp(-max(0.,length(p-vec2(38.,.65))-2.6)*1.1);
        }
      }
      if(m==6.)c=vec3(.023,.031,.058)+.057*gleam+.039*stripe+.016*sheen;
      if(m==8.){
        float bar=exp(-sq((r.y+.02*p.x-.49)*6.));
        c=vec3(.34,.378,.42)+.14*sheen+.19*bar+.095*sin(1.1*p.x+2.*r.x);
        if(p.y<0.)c+=.16*key+.08;
      }
      if(m==17.)c=cap(p,r)+.13*gleam;
      if(m==18.)c=vec3(.25,.28,.33)+.12*key;
      if(m==19.)c=vec3(.71,.709,.657)+.08*key;
      if(m==9.||m==10.){
        c=vec3(.61,.596,.566)*(.82+.35*key)+gleam*.06;
        if(m==9.)c+=.066*sin(T.y*100.+sin(T.x*2350.))+.034*sin(T.x*1730.-T.y*66.)+.08*grain;
      }
      if(m==14.)c=vec3(.27,.61,.49);
      c+=grain*.038;
      if(m==0.||m==3.||m==5.||m==6.||m==7.||m==8.||m==11.||m==12.||m==13.){
        vec4 ink=texture2D(sheet,T.xy);
        if(m==7.){
          c=playbackGlass(r,f,grain);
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
      const url = resolveAsset(ch.cover);
      if (/^https?:\/\//i.test(url)) img.crossOrigin = "anonymous";
      coverCache.set(ch.cover, img);
      img.onload = () => {
        if (chapterList[activeChIdx] && chapterList[activeChIdx].cover === ch.cover) {
          redrawLcdTexture();
        }
      };
      img.src = url;
    });
  }

  function updateGuideUI() {
    const ch = chapterList[activeChIdx] || chapterList[0];
    if (chapterPill && ch) {
      chapterPill.textContent = `${String(activeChIdx + 1).padStart(2, "0")} / ${String(chapterList.length).padStart(2, "0")}`;
    }
    if (enterBtn) {
      enterBtn.textContent = "OPEN ↗";
    }
    if (guideEl) {
      guideEl.hidden = true;
      guideEl.textContent = "";
    }
    btnLeft.classList.toggle("is-guide", !hasSwitchedOnce);
    btnRight.classList.toggle("is-guide", !hasSwitchedOnce);
    btnLeft.classList.toggle("is-soft-lit", hasSwitchedOnce);
    btnRight.classList.toggle("is-soft-lit", hasSwitchedOnce);
    btnEnter.classList.toggle("is-enter-guide", hasSwitchedOnce);
    btnEnter.classList.toggle("is-soft-lit", !hasSwitchedOnce);
  }

  // Keep the capture in a low-resolution buffer. The camera's OSD is a
  // separate, sharper layer, as in the original playback mode.
  const capture = document.createElement("canvas");
  capture.width = 320;
  capture.height = 240;
  const photo = capture.getContext("2d");
  const g = lcdFallback.getContext("2d");
  function paintStatus(ch) {
    g.save();
    g.fillStyle = "#d7e6ed";
    g.strokeStyle = "#273453";
    g.lineJoin = "round";
    g.lineWidth = 3;
    g.textBaseline = "middle";
    const label = (str,x,y,h=25,stretch=.76) => {
      g.save();
      g.translate(x,y);
      g.scale(stretch,1);
      g.font = "bold " + h + "px Consolas,monospace";
      g.strokeText(str,0,0);
      g.fillText(str,0,0);
      g.restore();
    };
    const block=(x,y,w,h)=>{
      g.strokeRect(x,y,w,h);
      g.fillRect(x,y,w,h);
    };
    // Remaining minutes, multi-image folder, remaining card and file position.
    block(48,42,48,20);
    g.fillRect(43,47,5,10);
    label("117",102,54,25);
    label("min",137,56,16,.63);
    block(334,35,26,19);
    g.save();g.fillStyle="#29436d";g.fillRect(337,38,20,13);g.restore();
    label("6M",359,56,24);
    block(359,73,44,20);
    g.save();g.fillStyle="#426399";g.font="bold 18px Consolas";g.fillText("101",365,84);g.restore();
    label("▶",405,84,16);
    label(String(activeChIdx+1).padStart(3,"0")+"/"+String(chapterList.length).padStart(3,"0"),419,85,25,.72);
    block(558,38,31,57);
    g.fillStyle="#25456d";g.fillRect(562,41,23,11);
    g.fillStyle="#e7fbff";g.fillRect(575,41,4,6);
    label("101-"+String(activeChIdx+1).padStart(4,"0"),66,415,26);
    label("URUMQI",276,415,25);
    label(ch.count+" PHOTOS",459,415,25);
    g.globalAlpha=.78;
    g.fillStyle="#b6f2ff";
    g.fillRect(46,439,548,2);
    label("◀ ▶",126,451,18);
    label("VOLUME",316,451,18,.98);
    g.restore();
  }

  function redrawLcdTexture() {
    const ch = chapterList[activeChIdx];
    updateGuideUI();
    const cover = coverCache.get(ch.cover);
    if (!cover || !cover.naturalWidth) return;
    const w = cover.naturalWidth, h = cover.naturalHeight;
    const sw = Math.min(w,h*4/3), sh = sw*3/4;
    photo.imageSmoothingQuality = "high";
    photo.drawImage(cover,(w-sw)/2,(h-sh)/2,sw,sh,0,0,320,240);
    g.drawImage(capture,0,0,640,480);
    paintStatus(ch);
    useHtmlLcdFallback = !mesh;
    if(mesh){
      try {
        mesh.playback(lcdFallback);
      } catch {
        // Chrome disallows file:// photographs in a WebGL texture.
        useHtmlLcdFallback = true;
      }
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
    const showControls = viewer.open && Math.cos(yaw) < (mesh ? -0.72 : -0.9963) && Math.abs(pitch) < 0.65 && !spinAnim;
    hudLayer.hidden = !showControls;
    if (!showControls) return;

    // The sprite strip uses the same optical projection as the original map view.
    const project = (x,y,z) => mvp ? projectPoint(mvp,x,y,z) : {
      leftPct: 50+(-x-4)*100/120.06*276/(276+z),
      topPct: 50-(y+6)*100/87*276/(276+z)
    };
    const pLeft = project(-25.13, -12, -9.05);
    const pCenter = project(-31.96, -12, -8.97);
    const pRight = project(-38.96, -12, -9.05);
    if (!pLeft || !pCenter || !pRight) return;

    // Exact projected mm-to-px scale right at the D-pad plane!
    const distPct = Math.hypot(pRight.leftPct - pLeft.leftPct, pRight.topPct - pLeft.topPct);
    const stageW = stage.clientWidth || 640;
    const stageH = stage.clientHeight || 460;
    const pxPerMm = (distPct / 100 * stageW) / (38.96 - 25.13);

    const place = (el, pt, wMm, hMm) => {
      el.style.left = `${pt.leftPct.toFixed(3)}%`;
      el.style.top = `${pt.topPct.toFixed(3)}%`;
      el.style.width = `${Math.min(6.75 * pxPerMm, Math.max(19, wMm * pxPerMm)).toFixed(1)}px`;
      el.style.height = `${Math.max(24, hMm * pxPerMm).toFixed(1)}px`;
    };

    place(btnLeft, pLeft, 7.6, 5.2);
    place(btnRight, pRight, 7.6, 5.2);
    place(btnEnter, pCenter, 6.2, 6.2);

    lcdFallback.hidden = !useHtmlLcdFallback && !!mesh;
    if (!lcdFallback.hidden) {
      const tl = project(37.32,19.09,-9.188);
      const br = project(-15.32,-20.39,-9.188);
      const tr = project(-15.32,19.09,-9.188);
      const bl = project(37.32,-20.39,-9.188);
      // The fallback canvas follows the same perspective divide as the glass.
      const corners = [tl,tr,bl,br].map(p=>[p.leftPct*stageW/100,p.topPct*stageH/100]);
      const [[x,y],[r,t],[l,b],[u,v]] = corners;
      const det=(r-u)*(b-v)-(l-u)*(t-v);
      if(Math.abs(det)<.001)return;
      const dx=x-r-l+u, dy=y-t-b+v;
      const a=(dx*(b-v)-dy*(l-u))/det, d=((r-u)*dy-(t-v)*dx)/det;
      lcdFallback.style.transform = "matrix3d("+[
        ((1+a)*r-x)/640,((1+a)*t-y)/640,0,a/640,
        ((1+d)*l-x)/480,((1+d)*b-y)/480,0,d/480,
        0,0,1,0,x,y,0,1
      ].join(",")+")";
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
    lcdFlashUntil = reducedMotion.matches ? 0 : performance.now() + 115;
    redrawLcdTexture();
    schedule();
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
      const pulse = Math.max(0, (lcdFlashUntil - performance.now()) / 115);
      if (pulse > 0) schedule();
      mvp = mesh.draw(rot, [-4 * Math.cos(yaw), -6, dist], 2 * Math.atan(span / 552), 1,
        [.17*pulse*pulse, h, 0, 0]);
    } else {
      const index = (Math.round(yaw * 18 / pi) % 36 + 36) % 36;
      orbit.style.backgroundPosition = (index % 6) * 20 + "% " + Math.floor(index / 6) * 20 + "%";
    }
    syncDpadHotspots(mvp);
    flip.textContent = rear() ? "FRONT" : "BACK";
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
    useHtmlLcdFallback = true;
    preloadCovers();
    orbit.classList.remove("has-mesh");
    orbit.style.backgroundImage = `url("${resolveAsset("assets/sculptures/t9-orbit.webp?v=3")}")`;
    orbit.style.backgroundSize = "600% 600%";
    paint();
  }

  function init() {
    if (!window.urumqiT9) return;
    const image = new Image();
    image.onload = () => {
      mesh = mountMesh(canvas, window.urumqiT9.mesh, fragment);
      if (!mesh) return fallback();
      mesh.texture(image);
      orbit.style.backgroundImage = "";
      orbit.classList.add("has-mesh");
      preloadCovers();
      redrawLcdTexture();
      resize();
    };
    image.onerror = fallback;
    image.src = window.urumqiT9.texture;
  }

  let loading = false;
  function load() {
    if (window.urumqiT9) { init(); return; }
    const localSrc = "assets/sculptures/dsc-t9.js?v=3";
    const remoteSrc = resolveAsset(localSrc);
    const file = document.createElement("script");
    file.src = remoteSrc;
    file.onload = init;
    file.onerror = () => {
      if (remoteSrc !== localSrc) {
        const fb = document.createElement("script");
        fb.src = localSrc;
        fb.onload = init;
        fb.onerror = () => { loading = false; fallback(); };
        document.head.appendChild(fb);
        return;
      }
      loading = false;
      fallback();
    };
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
    redrawLcdTexture();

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
