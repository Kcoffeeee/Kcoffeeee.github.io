import * as THREE from "three";

const bridge = window.ArchiveBridge;
const ALBUMS = bridge.getAlbums();

const hostEl = document.getElementById("appleCanvasHost");
const legendEl = document.getElementById("appleColorLegend");
const captionIdxEl = document.getElementById("captionIndex");
const captionTitleEl = document.getElementById("captionTitle");
const captionMetaEl = document.getElementById("captionMeta");
const cutIndicatorEl = document.getElementById("sliceCutIndicator");
const cutTitleEl = document.getElementById("sliceCutTitle");
const phoneInputEl = document.getElementById("phonePhotoInput");

let activeIndex = 0;
let isCutting = false;
let currentPreset = "apple";

const slicePhotosMap = ALBUMS.map(() => []);

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return { h, s, l };
}

function analyzeImageElement(img, url, name = "") {
  const size = 96;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  let sumL = 0, sumL2 = 0, sumGrad = 0;
  let sumSin = 0, sumCos = 0, sumSat = 0, colorWeight = 0;
  const totalPx = size * size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      sumL += lum;
      sumL2 += lum * lum;

      if (x < size - 1 && y < size - 1) {
        const iR = (y * size + x + 1) * 4;
        const iD = ((y + 1) * size + x) * 4;
        const lumR = (0.299 * data[iR] + 0.587 * data[iR + 1] + 0.114 * data[iR + 2]) / 255;
        const lumD = (0.299 * data[iD] + 0.587 * data[iD + 1] + 0.114 * data[iD + 2]) / 255;
        sumGrad += Math.abs(lumR - lum) + Math.abs(lumD - lum);
      }

      const { h, s } = rgbToHsl(r, g, b);
      sumSat += s;
      if (s > 0.16) {
        const rad = (h * Math.PI) / 180;
        sumSin += Math.sin(rad) * s;
        sumCos += Math.cos(rad) * s;
        colorWeight += s;
      }
    }
  }

  const avgL = sumL / totalPx;
  const stdL = Math.sqrt(Math.max(0, sumL2 / totalPx - avgL * avgL));
  const avgSharp = sumGrad / totalPx;
  const avgSat = sumSat / totalPx;
  const domHue = colorWeight > 0
    ? ((Math.atan2(sumSin, sumCos) * 180) / Math.PI + 360) % 360
    : 210;

  const exposureScore = Math.max(0, 1 - Math.abs(avgL - 0.5) * 2.05);
  const contrastScore = Math.min(1, stdL / 0.22);
  const sharpScore = Math.min(1, avgSharp / 0.11);
  const resScore = Math.min(1, (img.naturalWidth * img.naturalHeight) / (1000 * 1000));
  const score = exposureScore * 0.3 + contrastScore * 0.25 + sharpScore * 0.3 + resScore * 0.15;

  const thumbCanvas = document.createElement("canvas");
  const scale = Math.min(1, 340 / Math.max(img.naturalWidth, img.naturalHeight));
  thumbCanvas.width = Math.max(64, Math.round(img.naturalWidth * scale));
  thumbCanvas.height = Math.max(64, Math.round(img.naturalHeight * scale));
  thumbCanvas.getContext("2d").drawImage(img, 0, 0, thumbCanvas.width, thumbCanvas.height);

  return {
    name,
    url,
    thumbImg: thumbCanvas,
    isLandscape: img.naturalWidth > img.naturalHeight,
    hue: domHue,
    sat: avgSat,
    light: avgL,
    score
  };
}

function colorAffinityForAlbum(photo, album) {
  const theme = album.sliceTheme;
  if (theme.neutral) {
    return photo.sat < 0.24 ? 0.92 - photo.sat : 0.25 - photo.sat * 0.6;
  }
  const diff = Math.abs(photo.hue - theme.targetHue);
  const hueDist = Math.min(diff, 360 - diff);
  return (1 - hueDist / 180) * 0.85 + Math.min(0.25, photo.sat * 0.45);
}

function buildFleshTexture(skinHex) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0.0, "#EEE1BA");
  grad.addColorStop(0.18, "#FAF2D8");
  grad.addColorStop(0.76, "#FDF8E6");
  grad.addColorStop(0.95, "#F6E7C1");
  grad.addColorStop(1.0, skinHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(175, 145, 90, 0.08)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 42; i++) {
    const x = 18 + (i / 42) * 440;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.bezierCurveTo(x + 10, 180, x - 8, 340, x + 4, 492);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(150, 114, 62, 0.34)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(36, 70);
  ctx.quadraticCurveTo(86, 256, 36, 442);
  ctx.stroke();

  ctx.save();
  ctx.translate(46, 256);
  ctx.rotate(-0.18);
  ctx.fillStyle = "#3E2314";
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(13, -4, 11, 18, 0, 22);
  ctx.bezierCurveTo(-11, 18, -13, -4, 0, -18);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.beginPath();
  ctx.ellipse(-3, -2, 2.2, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSliceSkinTexture(album, analyzedPhotos) {
  const theme = album.sliceTheme;
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, theme.palette[2]);
  bg.addColorStop(0.24, theme.palette[0]);
  bg.addColorStop(0.68, theme.palette[1]);
  bg.addColorStop(1, theme.palette[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const sortedPhotos = [...analyzedPhotos].sort((a, b) => {
    const scoreA = colorAffinityForAlbum(a, album) * 0.65 + a.score * 0.35;
    const scoreB = colorAffinityForAlbum(b, album) * 0.65 + b.score * 0.35;
    return scoreB - scoreA;
  });

  const cols = 3, rows = 5, padX = 28, startY = 165, areaW = canvas.width - padX * 2, areaH = 690, gap = 10;
  const cellW = (areaW - gap * (cols - 1)) / cols;
  const cellH = (areaH - gap * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const x = padX + c * (cellW + gap);
      const y = startY + r * (cellH + gap);

      ctx.save();
      drawRoundedRect(ctx, x, y, cellW, cellH, 10);
      ctx.clip();

      if (sortedPhotos.length > 0) {
        const photo = sortedPhotos[idx % sortedPhotos.length];
        const img = photo.thumbImg;
        const scale = Math.max(cellW / img.width, cellH / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
        ctx.fillStyle = theme.hex;
        ctx.globalAlpha = 0.24;
        ctx.fillRect(x, y, cellW, cellH);
        ctx.globalAlpha = 1;
      } else {
        const tone = theme.palette[(r + c) % theme.palette.length];
        const tileGrad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
        tileGrad.addColorStop(0, tone);
        tileGrad.addColorStop(1, theme.palette[2]);
        ctx.fillStyle = tileGrad;
        ctx.fillRect(x, y, cellW, cellH);
      }
      ctx.restore();

      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, x, y, cellW, cellH, 10);
      ctx.stroke();
    }
  }

  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = "rgba(255, 248, 220, 0.13)";
    ctx.beginPath();
    ctx.ellipse(Math.random() * canvas.width, Math.random() * canvas.height, 1.4 + Math.random() * 2, 1, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function appleSurfacePoint(theta, v) {
  const t = v * Math.PI;
  const rBase = Math.sin(t) * (1.02 + 0.18 * Math.sin(t) + 0.16 * Math.cos(t));
  const lobe = 1.0 + 0.032 * Math.cos(5 * theta) * Math.sin(t);
  const r = rBase * lobe;
  const topDip = -0.34 * Math.exp(-Math.pow(t / 0.42, 2));
  const botDip = 0.22 * Math.exp(-Math.pow((Math.PI - t) / 0.38, 2));
  const y = Math.cos(t) * 0.96 + topDip + botDip;
  return new THREE.Vector3(r * Math.cos(theta), y, r * Math.sin(theta));
}

function appleAxisPoint(v) {
  const t = v * Math.PI;
  const topDip = -0.34 * Math.exp(-Math.pow(t / 0.42, 2));
  const botDip = 0.22 * Math.exp(-Math.pow((Math.PI - t) / 0.38, 2));
  const y = Math.cos(t) * 0.96 + topDip + botDip;
  return new THREE.Vector3(0, y, 0);
}

function createWedgeGeometries(theta0, theta1, segTheta = 16, segV = 42) {
  const skinPos = [], skinUV = [], skinIdx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let it = 0; it <= segTheta; it++) {
      const u = it / segTheta;
      const theta = theta0 + u * (theta1 - theta0);
      const p = appleSurfacePoint(theta, v);
      skinPos.push(p.x, p.y, p.z);
      skinUV.push(u, 1 - v);
    }
  }
  for (let iv = 0; iv < segV; iv++) {
    for (let it = 0; it < segTheta; it++) {
      const a = iv * (segTheta + 1) + it;
      const b = a + 1;
      const c = a + (segTheta + 1);
      const d = c + 1;
      skinIdx.push(a, b, c, b, d, c);
    }
  }
  const skinGeo = new THREE.BufferGeometry();
  skinGeo.setAttribute("position", new THREE.Float32BufferAttribute(skinPos, 3));
  skinGeo.setAttribute("uv", new THREE.Float32BufferAttribute(skinUV, 2));
  skinGeo.setIndex(skinIdx);
  skinGeo.computeVertexNormals();

  const fleshPos = [], fleshUV = [], fleshIdx = [];
  let vertOffset = 0;
  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const a = appleAxisPoint(v);
    const s = appleSurfacePoint(theta0, v);
    fleshPos.push(a.x, a.y, a.z, s.x, s.y, s.z);
    fleshUV.push(0, 1 - v, 1, 1 - v);
  }
  for (let iv = 0; iv < segV; iv++) {
    const i0 = vertOffset + iv * 2;
    fleshIdx.push(i0, i0 + 1, i0 + 2, i0 + 1, i0 + 3, i0 + 2);
  }
  vertOffset += (segV + 1) * 2;

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const a = appleAxisPoint(v);
    const s = appleSurfacePoint(theta1, v);
    fleshPos.push(a.x, a.y, a.z, s.x, s.y, s.z);
    fleshUV.push(0, 1 - v, 1, 1 - v);
  }
  for (let iv = 0; iv < segV; iv++) {
    const i0 = vertOffset + iv * 2;
    fleshIdx.push(i0, i0 + 2, i0 + 1, i0 + 1, i0 + 2, i0 + 3);
  }
  const fleshGeo = new THREE.BufferGeometry();
  fleshGeo.setAttribute("position", new THREE.Float32BufferAttribute(fleshPos, 3));
  fleshGeo.setAttribute("uv", new THREE.Float32BufferAttribute(fleshUV, 2));
  fleshGeo.setIndex(fleshIdx);
  fleshGeo.computeVertexNormals();

  return { skinGeo, fleshGeo };
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

const camera = new THREE.PerspectiveCamera(38, hostEl.clientWidth / Math.max(1, hostEl.clientHeight), 0.1, 100);
camera.position.set(0, 1.25, 5.15);
camera.lookAt(0, 0.04, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(hostEl.clientWidth, hostEl.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
hostEl.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0xeae6df, 1.42));
const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.85);
keyLight.position.set(3.6, 5.5, 4.4);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.radius = 5;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.85);
fillLight.position.set(-4, 2.5, 2.5);
scene.add(fillLight);

const shadowFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(18, 18),
  new THREE.ShadowMaterial({ opacity: 0.12 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.position.y = -1.03;
shadowFloor.receiveShadow = true;
scene.add(shadowFloor);

const appleRoot = new THREE.Group();
scene.add(appleRoot);

const slices = [];
const pickableMeshes = [];
const totalSlices = ALBUMS.length;
const sliceAngle = (Math.PI * 2) / totalSlices;
const seamGap = 0.012;

ALBUMS.forEach((album, idx) => {
  const theta0 = idx * sliceAngle + seamGap * 0.5;
  const theta1 = (idx + 1) * sliceAngle - seamGap * 0.5;
  const midTheta = (theta0 + theta1) * 0.5;

  const { skinGeo, fleshGeo } = createWedgeGeometries(theta0, theta1);
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: buildSliceSkinTexture(album, slicePhotosMap[idx]),
    roughness: 0.24,
    metalness: 0.02,
    clearcoat: 0.72,
    clearcoatRoughness: 0.18
  });
  const fleshMat = new THREE.MeshStandardMaterial({
    map: buildFleshTexture(album.sliceTheme.hex),
    roughness: 0.76,
    metalness: 0.0
  });

  const sliceGroup = new THREE.Group();
  const skinMesh = new THREE.Mesh(skinGeo, skinMat);
  skinMesh.castShadow = true;
  skinMesh.receiveShadow = true;
  skinMesh.userData.sliceIndex = idx;

  const fleshMesh = new THREE.Mesh(fleshGeo, fleshMat);
  fleshMesh.castShadow = true;
  fleshMesh.userData.sliceIndex = idx;

  sliceGroup.add(skinMesh, fleshMesh);
  appleRoot.add(sliceGroup);
  pickableMeshes.push(skinMesh, fleshMesh);

  slices.push({
    index: idx,
    album,
    theta0,
    theta1,
    midTheta,
    group: sliceGroup,
    skinMat,
    dir: new THREE.Vector3(Math.cos(midTheta), 0, Math.sin(midTheta)),
    currentOffset: 0, targetOffset: 0,
    currentLift: 0, targetLift: 0,
    currentTilt: 0, targetTilt: 0
  });
});

const stemCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.58, 0),
  new THREE.Vector3(0.03, 0.85, 0.02),
  new THREE.Vector3(0.09, 1.12, 0.06),
  new THREE.Vector3(0.14, 1.24, 0.08)
]);
const stemMesh = new THREE.Mesh(
  new THREE.TubeGeometry(stemCurve, 16, 0.038, 10, false),
  new THREE.MeshStandardMaterial({ color: 0x5d3d25, roughness: 0.85 })
);
stemMesh.castShadow = true;
appleRoot.add(stemMesh);

const leafShape = new THREE.Shape();
leafShape.moveTo(0, 0);
leafShape.bezierCurveTo(0.16, 0.14, 0.44, 0.12, 0.54, -0.04);
leafShape.bezierCurveTo(0.38, -0.2, 0.14, -0.18, 0, 0);
const leafMesh = new THREE.Mesh(
  new THREE.ShapeGeometry(leafShape, 18),
  new THREE.MeshStandardMaterial({ color: 0x4c8c4a, roughness: 0.45, side: THREE.DoubleSide })
);
leafMesh.position.set(0.07, 1.02, 0.05);
leafMesh.rotation.set(0.35, -0.35, 0.35);
leafMesh.castShadow = true;
appleRoot.add(leafMesh);

const knifeGroup = new THREE.Group();
const bladeGeo = new THREE.BoxGeometry(0.02, 2.25, 1.48);
bladeGeo.translate(0, 0, 0.74);
const bladeMesh = new THREE.Mesh(
  bladeGeo,
  new THREE.MeshStandardMaterial({ color: 0xeaf0f5, metalness: 0.92, roughness: 0.14 })
);
knifeGroup.add(bladeMesh);
knifeGroup.visible = false;
scene.add(knifeGroup);

function refreshSliceSkin(idx) {
  const s = slices[idx];
  const newTex = buildSliceSkinTexture(s.album, slicePhotosMap[idx]);
  s.skinMat.map?.dispose();
  s.skinMat.map = newTex;
  s.skinMat.needsUpdate = true;
}

async function hydrateExistingAlbums() {
  for (let idx = 0; idx < ALBUMS.length; idx++) {
    const urls = bridge.getAlbumAllPhotos(ALBUMS[idx]);
    const step = Math.max(1, Math.floor(urls.length / 18));
    const sampleUrls = urls.filter((_, i) => i % step === 0).slice(0, 18);

    const results = await Promise.all(
      sampleUrls.map(
        (url) =>
          new Promise((resolve) => {
            const im = new Image();
            im.onload = () => {
              try { resolve(analyzeImageElement(im, url, url.split("/").pop() || "")); }
              catch { resolve(null); }
            };
            im.onerror = () => resolve(null);
            im.src = url;
          })
      )
    );

    const valid = results.filter(Boolean);
    if (valid.length > 0) {
      slicePhotosMap[idx] = valid;
      refreshSliceSkin(idx);
    }
  }
}

let targetYaw = 0.4, currentYaw = 0.4;
let targetPitch = 0.18, currentPitch = 0.18;
let targetZoom = 5.15, currentZoom = 5.15;
let hoveredIndex = -1, isDragging = false, lastPointer = { x: 0, y: 0 }, movedDistance = 0;

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

function pickSliceAt(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(pickableMeshes, false);
  return hits.length > 0 ? hits[0].object.userData.sliceIndex : -1;
}

renderer.domElement.addEventListener("pointerdown", (e) => {
  isDragging = true;
  movedDistance = 0;
  lastPointer = { x: e.clientX, y: e.clientY };
  renderer.domElement.setPointerCapture(e.pointerId);
});

renderer.domElement.addEventListener("pointermove", (e) => {
  if (isDragging && !isCutting) {
    const dx = e.clientX - lastPointer.x;
    const dy = e.clientY - lastPointer.y;
    movedDistance += Math.hypot(dx, dy);
    targetYaw += dx * 0.0085;
    targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.006, -0.45, 0.72);
    lastPointer = { x: e.clientX, y: e.clientY };
  } else if (!isCutting) {
    const hitIdx = pickSliceAt(e.clientX, e.clientY);
    if (hitIdx !== hoveredIndex) {
      hoveredIndex = hitIdx;
      if (hitIdx !== -1) setFocusedSlice(hitIdx);
      else applyPresetOffsets();
    }
    renderer.domElement.style.cursor = hitIdx !== -1 ? "pointer" : "grab";
  }
});

renderer.domElement.addEventListener("pointerup", (e) => {
  isDragging = false;
  if (movedDistance < 8 && !isCutting) {
    const hitIdx = pickSliceAt(e.clientX, e.clientY);
    if (hitIdx !== -1) triggerCutAndOpen(hitIdx);
  }
});

renderer.domElement.addEventListener("wheel", (e) => {
  e.preventDefault();
  targetZoom = THREE.MathUtils.clamp(targetZoom + e.deltaY * 0.003, 3.2, 7.6);
}, { passive: false });

function triggerCutAndOpen(idx) {
  if (isCutting) return;
  isCutting = true;
  setFocusedSlice(idx);

  const slice = slices[idx];
  const album = slice.album;
  const shortCn = album.titleCn.split("·")[0].trim();

  if (cutIndicatorEl && cutTitleEl) {
    cutTitleEl.textContent = `${album.titleEn} · ${shortCn}`;
    cutIndicatorEl.hidden = false;
  }

  const desiredYaw = slice.midTheta - Math.PI * 0.5 + 0.31;
  const delta = Math.atan2(Math.sin(desiredYaw - targetYaw), Math.cos(desiredYaw - targetYaw));
  targetYaw += delta;
  targetPitch = 0.24;
  targetZoom = 4.6;

  knifeGroup.visible = true;
  const startTime = performance.now();

  function runCutStep(now) {
    const elapsed = now - startTime;
    const tKnife = Math.min(1, elapsed / 420);
    const easeKnife = 1 - Math.pow(1 - tKnife, 3);

    const worldSeamAngle = slice.theta0 - currentYaw;
    knifeGroup.rotation.y = Math.PI * 0.5 - worldSeamAngle;
    knifeGroup.position.set(0, THREE.MathUtils.lerp(2.45, -0.05, easeKnife), 0);

    if (elapsed > 260) {
      slice.targetOffset = 0.92;
      slice.targetLift = 0.22;
      slice.targetTilt = 0.18;
      slices.forEach((s) => { if (s.index !== idx) s.targetOffset = 0.08; });
    }

    if (elapsed < 1150) {
      requestAnimationFrame(runCutStep);
    } else {
      knifeGroup.visible = false;
      if (cutIndicatorEl) cutIndicatorEl.hidden = true;
      bridge.openAlbumDetail(idx, "all");
    }
  }
  requestAnimationFrame(runCutStep);
}

function matchPhotoToAlbumIndex(photo) {
  let bestIdx = 0;
  let bestAffinity = -Infinity;
  ALBUMS.forEach((album, idx) => {
    const aff = colorAffinityForAlbum(photo, album);
    if (aff > bestAffinity) { bestAffinity = aff; bestIdx = idx; }
  });
  return bestIdx;
}

phoneInputEl?.addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
  if (!files.length) return;

  bridge.showToast(`正在从手机相册精选 ${files.length} 张照片并按同色系归类...`);
  const analyzed = [];
  for (const file of files) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = url;
      });
      const info = analyzeImageElement(img, url, file.name);
      if (info.isLandscape) bridge.markLandscape(url);
      analyzed.push(info);
    } catch {}
  }

  analyzed.sort((a, b) => b.score - a.score);
  const picked = analyzed.filter((p, i) => p.score >= 0.28 || i < Math.ceil(analyzed.length * 0.55));

  const groupedUrls = ALBUMS.map(() => []);
  picked.forEach((photo) => {
    const targetIdx = matchPhotoToAlbumIndex(photo);
    slicePhotosMap[targetIdx].unshift(photo);
    groupedUrls[targetIdx].push(photo.url);
  });

  groupedUrls.forEach((urls, idx) => {
    if (urls.length > 0) {
      bridge.addPhotosToAlbum(idx, urls);
      refreshSliceSkin(idx);
    }
  });

  renderColorLegend();
  setFocusedSlice(activeIndex);
  bridge.showToast(`选片完成！已挑出 ${picked.length} 张好看照片，按同色系填入对应苹果瓣`);
  e.target.value = "";
});

function applyPresetOffsets() {
  slices.forEach((s) => {
    if (currentPreset === "split") {
      s.targetOffset = 0.26;
      s.targetLift = 0.04;
      s.targetTilt = 0.04;
    } else {
      const isHover = s.index === hoveredIndex;
      s.targetOffset = isHover ? 0.14 : 0.0;
      s.targetLift = isHover ? 0.04 : 0.0;
      s.targetTilt = 0.0;
    }
  });
}

function setFocusedSlice(idx) {
  activeIndex = (idx + totalSlices) % totalSlices;
  const album = ALBUMS[activeIndex];
  const shortCn = album.titleCn.split("·")[0].trim();
  const total = bridge.getAlbumTotalPhotos(album);

  if (captionIdxEl) captionIdxEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(totalSlices).padStart(2, "0")}`;
  if (captionTitleEl) captionTitleEl.textContent = `${album.titleEn} · ${shortCn}`;
  if (captionMetaEl) captionMetaEl.textContent = `${album.time} · ${total} PHOTOS · ${album.sliceTheme.colorName}（点击切开进入）`;

  legendEl?.querySelectorAll(".legend-chip").forEach((el, i) => {
    el.classList.toggle("is-active", i === activeIndex);
  });
  applyPresetOffsets();
}

function renderColorLegend() {
  if (!legendEl) return;
  legendEl.innerHTML = "";
  ALBUMS.forEach((album, idx) => {
    const shortCn = album.titleCn.split("·")[0].trim();
    const total = bridge.getAlbumTotalPhotos(album);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `legend-chip ${idx === activeIndex ? "is-active" : ""}`;
    btn.innerHTML = `
      <span class="legend-swatch" style="background:${album.sliceTheme.hex}"></span>
      <span>${shortCn}</span>
      <span class="legend-count">${total}</span>
    `;
    btn.addEventListener("click", () => {
      setFocusedSlice(idx);
      const desiredYaw = slices[idx].midTheta - Math.PI * 0.5 + 0.2;
      const delta = Math.atan2(Math.sin(desiredYaw - targetYaw), Math.cos(desiredYaw - targetYaw));
      targetYaw += delta;
    });
    legendEl.appendChild(btn);
  });
}

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentPreset = btn.dataset.preset || "apple";
    if (currentPreset === "zoom") targetZoom = 3.7;
    else if (currentPreset === "split") targetZoom = 5.4;
    else targetZoom = 5.15;
    applyPresetOffsets();
  });
});

document.getElementById("spinPrevBtn")?.addEventListener("click", () => { setFocusedSlice(activeIndex - 1); targetYaw -= sliceAngle; });
document.getElementById("spinNextBtn")?.addEventListener("click", () => { setFocusedSlice(activeIndex + 1); targetYaw += sliceAngle; });
document.getElementById("resetViewBtn")?.addEventListener("click", () => {
  targetYaw = 0.4; targetPitch = 0.18; targetZoom = 5.15; currentPreset = "apple";
  document.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("is-active", b.dataset.preset === "apple"));
  applyPresetOffsets();
});

window.addEventListener("resize", () => {
  const w = hostEl.clientWidth;
  const h = Math.max(1, hostEl.clientHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
});

window.AppleStage = {
  resetAfterClose: () => {
    isCutting = false;
    knifeGroup.visible = false;
    if (cutIndicatorEl) cutIndicatorEl.hidden = true;
    applyPresetOffsets();
  }
};

function animate() {
  requestAnimationFrame(animate);
  if (!isDragging && !isCutting && hoveredIndex === -1) targetYaw += 0.0018;
  currentYaw += (targetYaw - currentYaw) * 0.1;
  currentPitch += (targetPitch - currentPitch) * 0.1;
  currentZoom += (targetZoom - currentZoom) * 0.1;

  appleRoot.rotation.y = currentYaw;
  appleRoot.rotation.x = currentPitch;
  camera.position.z = currentZoom;

  slices.forEach((s) => {
    s.currentOffset += (s.targetOffset - s.currentOffset) * 0.14;
    s.currentLift += (s.targetLift - s.currentLift) * 0.14;
    s.currentTilt += (s.targetTilt - s.currentTilt) * 0.14;
    s.group.position.set(s.dir.x * s.currentOffset, s.currentLift, s.dir.z * s.currentOffset);
    s.group.rotation.z = -s.dir.x * s.currentTilt;
    s.group.rotation.x = s.dir.z * s.currentTilt;
  });

  renderer.render(scene, camera);
}

renderColorLegend();
setFocusedSlice(0);
hydrateExistingAlbums();
animate();
