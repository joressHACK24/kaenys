// Sculpture 3D cinétique du « K » Kaenys (inspiration mécanique de précision / métal usiné).
// Trois pièces officielles (tête, barre, chevron) en titane sombre brossé, maille micro-perforée
// et tranche saphir, animées en boucle mécanique et interactives au curseur / glisser-déposer.
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Group,
  Shape,
  ExtrudeGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  PlaneGeometry,
  DirectionalLight,
  PointLight,
  AmbientLight,
  PMREMGenerator,
  SRGBColorSpace,
  ACESFilmicToneMapping,
  CanvasTexture,
  RepeatWrapping,
  Vector2,
  Vector3,
  Quaternion,
  Box3,
  Color,
} from 'three';

import { SYMBOL_HEAD, SYMBOL_BAR, SYMBOL_CHEVRON, SYMBOL_SIZE } from '../data/logo';

const CENTER = [SYMBOL_SIZE.width / 2, SYMBOL_SIZE.height / 2];
const X = (x: number) => x - CENTER[0];
const Y = (y: number) => CENTER[1] - y;

/** Convertit un tracé SVG absolu (commandes M, L, C, Z) en Shape Three.js centrée. */
function pathToShape(d: string): Shape {
  const shape = new Shape();
  const tokens = d.match(/[MLCZ]|-?\d*\.?\d+/g) ?? [];
  let cmd = '';
  const n = () => Number(tokens.shift());
  while (tokens.length) {
    if (/[MLCZ]/.test(tokens[0]!)) cmd = tokens.shift()!;
    if (cmd === 'M') shape.moveTo(X(n()), Y(n()));
    else if (cmd === 'L') shape.lineTo(X(n()), Y(n()));
    else if (cmd === 'C') shape.bezierCurveTo(X(n()), Y(n()), X(n()), Y(n()), X(n()), Y(n()));
    else if (cmd === 'Z') shape.closePath();
  }
  return shape;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Crée une texture procédurale de métal micro-perforé (type boîtier usiné / grille de précision). */
function createPerforatedMaps(maxAnisotropy: number) {
  const size = 512;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  // Surface métallique lisse autour des micro-perforations
  bCtx.fillStyle = '#e8e8e8';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#383838';
  rCtx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = 0; y < size; y += step) {
    const offset = (Math.floor(y / step) % 2) * (step / 2);
    for (let x = -step; x < size + step; x += step) {
      const cx = x + offset + step / 2;
      const cy = y + step / 2;

      // Micro-alvéole profonde (bump)
      const grad = bCtx.createRadialGradient(cx, cy, 0.6, cx, cy, 4.4);
      grad.addColorStop(0, '#101010');
      grad.addColorStop(0.68, '#262626');
      grad.addColorStop(1, '#e8e8e8');
      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.arc(cx, cy, 4.4, 0, Math.PI * 2);
      bCtx.fill();

      // Intérieur des alvéoles plus mat pour maximiser le contraste spéculaire
      rCtx.fillStyle = '#d4d4d4';
      rCtx.beginPath();
      rCtx.arc(cx, cy, 3.6, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const bumpMap = new CanvasTexture(bumpCanvas);
  const roughnessMap = new CanvasTexture(roughCanvas);
  for (const tex of [bumpMap, roughnessMap]) {
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(0.018, 0.018);
    tex.anisotropy = maxAnisotropy;
  }
  return { bumpMap, roughnessMap };
}

/** Crée une texture procédurale de titane sombre brossé très fin. */
function createBrushedMaps(maxAnisotropy: number) {
  const size = 512;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#484848';
  rCtx.fillRect(0, 0, size, size);

  // Stries de brossage déterministes (pas de scintillement)
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y++) {
    const shade = Math.floor(105 + rand() * 52);
    bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bCtx.fillRect(0, y, size, 1);

    const rShade = Math.floor(52 + rand() * 44);
    rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
    rCtx.fillRect(0, y, size, 1);
  }

  const bumpMap = new CanvasTexture(bumpCanvas);
  const roughnessMap = new CanvasTexture(roughCanvas);
  for (const tex of [bumpMap, roughnessMap]) {
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(0.008, 0.008);
    tex.anisotropy = maxAnisotropy;
  }
  return { bumpMap, roughnessMap };
}

/** Studio photo sombre sur mesure : softboxes blanches et glacier pour des reflets nets sur métal noir. */
function createStudioEnvironment(renderer: WebGLRenderer) {
  const pmrem = new PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new Scene();
  envScene.background = new Color(0x01060b);

  const addLightPanel = (
    w: number,
    h: number,
    pos: [number, number, number],
    lookAt: [number, number, number],
    rgb: [number, number, number],
  ) => {
    const mat = new MeshBasicMaterial();
    mat.color.setRGB(rgb[0], rgb[1], rgb[2]);
    const panel = new Mesh(new PlaneGeometry(w, h), mat);
    panel.position.set(pos[0], pos[1], pos[2]);
    panel.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(panel);
  };

  // Rampe zénithale blanche très nette (arêtes supérieures)
  addLightPanel(18, 4.5, [0, 12, 6], [0, 0, 0], [4.8, 5.0, 5.4]);
  // Kicker latéral gauche blanc froid
  addLightPanel(5, 16, [-14, 3, 8], [0, 0, 0], [3.0, 3.3, 3.8]);
  // Rim light droite bleu glacier Kaenys (#ADDFF1 boosté)
  addLightPanel(6, 18, [14, -1, 4], [0, 0, 0], [1.6, 3.6, 4.8]);
  // Contre-jour arrière diagonal pour détacher les biseaux
  addLightPanel(16, 4, [5, 8, -13], [0, 0, 0], [2.6, 3.6, 4.6]);
  // Reflet bas bleu océan Kaenys (#2C7FA8)
  addLightPanel(18, 8, [0, -13, 5], [0, 0, 0], [0.45, 1.15, 1.7]);
  // Accent frontal fin (éclat spéculaire sur les faces planes)
  addLightPanel(2.4, 14, [-4, 4, 15], [0, 0, 0], [2.2, 2.5, 2.8]);

  const rt = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  envScene.traverse((obj) => {
    if (obj instanceof Mesh) {
      obj.geometry.dispose();
      (obj.material as MeshBasicMaterial).dispose();
    }
  });
  return rt;
}

/** Construit une pièce 3D usinée (corps biseauté + plaques micro-texturées + tranche saphir) centrée sur son pivot. */
function buildMachinedPiece(
  shape: Shape,
  bodyMat: MeshPhysicalMaterial,
  faceMat: MeshPhysicalMaterial,
  seamMat: MeshPhysicalMaterial,
  depth: number,
) {
  const baseGeo = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 5.2,
    bevelSize: 2.2,
    bevelSegments: 6,
    curveSegments: 48,
  });
  baseGeo.computeBoundingBox();
  const center = new Vector3();
  baseGeo.boundingBox!.getCenter(center);
  baseGeo.translate(-center.x, -center.y, -center.z);

  // Plaques frontale et dorsale légèrement en relief pour un vrai jeu de matière usinée
  const plateGeo = new ExtrudeGeometry(shape, {
    depth: 1.8,
    bevelEnabled: true,
    bevelThickness: 1.0,
    bevelSize: 0.6,
    bevelSegments: 3,
    curveSegments: 40,
  });
  plateGeo.translate(-center.x, -center.y, -0.9);

  // Liseré saphir fin au cœur de l'épaisseur (visible sur les biseaux et pendant les rotations)
  const seamGeo = new ExtrudeGeometry(shape, {
    depth: 3.6,
    bevelEnabled: true,
    bevelThickness: 0.8,
    bevelSize: 2.55,
    bevelSegments: 2,
    curveSegments: 40,
  });
  seamGeo.translate(-center.x, -center.y, -1.8);

  const pieceGroup = new Group();
  pieceGroup.position.set(center.x, center.y, 0);

  const bodyMesh = new Mesh(baseGeo, bodyMat);
  const frontPlate = new Mesh(plateGeo, faceMat);
  frontPlate.position.z = depth / 2 + 4.4;
  const backPlate = new Mesh(plateGeo, faceMat);
  backPlate.position.z = -(depth / 2 + 4.4);
  const seamMesh = new Mesh(seamGeo, seamMat);

  pieceGroup.add(bodyMesh, frontPlate, backPlate, seamMesh);

  return {
    group: pieceGroup,
    restPos: new Vector3(center.x, center.y, 0),
    geometries: [baseGeo, plateGeo, seamGeo],
  };
}

export interface Hero3DOptions {
  canvas: HTMLCanvasElement;
  /** Élément dont le défilement pilote la parallaxe douce. */
  scrollTarget: HTMLElement;
  /** Zone de cadrage de la sculpture 3D. */
  stage: HTMLElement;
  onReady?: () => void;
}

export function initHero3D({ canvas, scrollTarget, stage, onReady }: Hero3DOptions) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new Scene();
  const envTarget = createStudioEnvironment(renderer);
  scene.environment = envTarget.texture;

  const camera = new PerspectiveCamera(28, 1, 10, 4000);
  camera.position.set(0, 0, 760);

  // Éclairage dynamique qui glisse sur les arêtes en complément du studio PMREM
  scene.add(new AmbientLight(0x1b3a54, 0.35));

  const keyLight = new DirectionalLight(0xffffff, 2.8);
  keyLight.position.set(-280, 420, 520);
  scene.add(keyLight);

  const skyRim = new DirectionalLight(0xaddff1, 2.6);
  skyRim.position.set(420, -140, -220);
  scene.add(skyRim);

  const cursorLight = new PointLight(0xaddff1, 180000, 1400, 1.8);
  cursorLight.position.set(160, 120, 320);
  scene.add(cursorLight);

  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const perforated = createPerforatedMaps(maxAniso);
  const brushed = createBrushedMaps(maxAniso);

  // 3 finitions usinées contrastées (obsidienne polie, titane brossé, maille micro-perforée + liseré glacier)
  const matObsidianBody = new MeshPhysicalMaterial({
    color: 0x091622,
    roughness: 0.22,
    metalness: 0.94,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.35,
  });

  const matPerforated = new MeshPhysicalMaterial({
    color: 0x0c1b29,
    roughness: 0.42,
    roughnessMap: perforated.roughnessMap,
    bumpMap: perforated.bumpMap,
    bumpScale: 1.9,
    metalness: 0.9,
    clearcoat: 0.45,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.45,
  });

  const matBrushedTitanium = new MeshPhysicalMaterial({
    color: 0x102436,
    roughness: 0.32,
    roughnessMap: brushed.roughnessMap,
    bumpMap: brushed.bumpMap,
    bumpScale: 0.75,
    metalness: 0.95,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.5,
  });

  const matPolishedSlate = new MeshPhysicalMaterial({
    color: 0x08131d,
    roughness: 0.12,
    metalness: 0.96,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.6,
  });

  const matSapphireSeam = new MeshPhysicalMaterial({
    color: 0x2c7fa8,
    emissive: new Color(0x2c7fa8),
    emissiveIntensity: 0.42,
    roughness: 0.18,
    metalness: 0.82,
    clearcoat: 1.0,
    envMapIntensity: 1.4,
  });

  // Géométries exactes du symbole officiel Kaenys
  const headShape = new Shape();
  const { cx, cy, rx, ry } = SYMBOL_HEAD;
  headShape.absellipse(X(cx), Y(cy), rx - 2.2, ry - 2.2, 0, Math.PI * 2, false, 0);

  const barShape = pathToShape(SYMBOL_BAR);
  const chevronShape = pathToShape(SYMBOL_CHEVRON);

  const headPiece = buildMachinedPiece(headShape, matBrushedTitanium, matPerforated, matSapphireSeam, 46);
  const barPiece = buildMachinedPiece(barShape, matObsidianBody, matPerforated, matSapphireSeam, 46);
  const chevronPiece = buildMachinedPiece(chevronShape, matPolishedSlate, matBrushedTitanium, matSapphireSeam, 46);

  const root = new Group();
  const rig = new Group();
  rig.add(headPiece.group, barPiece.group, chevronPiece.group);
  root.add(rig);
  scene.add(root);

  // Axe diagonal naturel de la barre pour sa torsion mécanique
  const barDiagAxis = new Vector3(1, 1, 0).normalize();
  const tempQuat = new Quaternion();

  // Calcul des bornes exactes pour un cadrage parfait dans le stage
  const totalBox = new Box3().setFromObject(rig);
  const totalSize = new Vector3();
  totalBox.getSize(totalSize);
  const SYMBOL_SPAN = Math.max(totalSize.x, totalSize.y) + 28;

  // Interaction pointeur + glisser-déposer tactile
  const pointer = new Vector2(0, 0);
  const pointerEased = new Vector2(0, 0);
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  const dragOffset = new Vector2(0, 0);
  const dragVelocity = new Vector2(0, 0);

  const onPointerMove = (e: PointerEvent) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointer.set(nx, ny);

    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragVelocity.set(dx * 0.0085, dy * 0.0085);
      dragOffset.x += dragVelocity.x;
      dragOffset.y = Math.max(-0.9, Math.min(0.9, dragOffset.y + dragVelocity.y));
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.classList.add('is-grabbing');
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!isDragging) return;
    isDragging = false;
    canvas.releasePointerCapture?.(e.pointerId);
    canvas.classList.remove('is-grabbing');
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });

  let scroll = 0;
  const readScroll = () => {
    const r = scrollTarget.getBoundingClientRect();
    scroll = clamp01(-r.top / Math.max(1, r.height));
  };
  window.addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  const layout = { restX: 0, restY: 0, restScale: 1 };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    const worldH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const pxToWorld = worldH / h;
    const c = canvas.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    const stageMidY = st.top - c.top + st.height / 2;
    const stageMidX = st.left - c.left + st.width / 2;

    layout.restY = (h / 2 - stageMidY) * pxToWorld;
    layout.restX = (stageMidX - w / 2) * pxToWorld;

    const fit = Math.min((st.height * 0.86 * pxToWorld) / SYMBOL_SPAN, (st.width * 0.86 * pxToWorld) / SYMBOL_SPAN);
    layout.restScale = Math.max(0.45, fit);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  ro.observe(stage);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) loop();
  });
  io.observe(canvas);

  const start = performance.now();
  let raf = 0;
  let readyFired = false;

  // Cycle mécanique complet de 12.8 secondes (4 séquences inspirées du cube Resend)
  const CYCLE = 12.8;

  function frame(now: number) {
    const t = (now - start) / 1000;
    pointerEased.lerp(pointer, 0.06);

    if (!isDragging) {
      dragOffset.add(dragVelocity);
      dragVelocity.multiplyScalar(0.92);
      dragOffset.multiplyScalar(0.955);
    }

    // Apparition cinématique depuis un léger recul
    const intro = easeOutExpo(clamp01(t / 1.8));

    // Pose sculpturale 3/4 + lente oscillation hypnotique qui fait glisser la lumière sur les chanfreins
    const baseRotY = -0.34 + Math.sin(t * 0.42) * 0.24 + pointerEased.x * 0.34 + dragOffset.x + scroll * 0.45;
    const baseRotX = 0.2 + Math.cos(t * 0.33) * 0.1 + pointerEased.y * 0.2 + dragOffset.y;
    const baseRotZ = -0.05 + Math.sin(t * 0.26) * 0.04;

    root.position.set(layout.restX, layout.restY + Math.sin(t * 0.85) * 5, 0);
    root.scale.setScalar(layout.restScale * (0.88 + 0.12 * intro));
    root.rotation.set(baseRotX * intro, baseRotY * intro, baseRotZ * intro);

    // Lumière dynamique réactive au curseur
    cursorLight.position.set(
      layout.restX + pointerEased.x * 260 + Math.cos(t * 0.6) * 80,
      layout.restY - pointerEased.y * 220 + Math.sin(t * 0.5) * 70,
      340,
    );

    // Réinitialisation des 3 pièces avant application de la séquence cinétique active
    headPiece.group.position.copy(headPiece.restPos);
    headPiece.group.quaternion.identity();
    barPiece.group.position.copy(barPiece.restPos);
    barPiece.group.quaternion.identity();
    chevronPiece.group.position.copy(chevronPiece.restPos);
    chevronPiece.group.quaternion.identity();

    let seamBoost = 0.42;
    const phase = (t + 0.6) % CYCLE;

    // Séquence 1 (0.4s -> 2.6s) : La Tête avance et pivote proprement sur 180°/360°
    if (phase >= 0.4 && phase <= 2.6) {
      const p = (phase - 0.4) / 2.2;
      const e = easeInOutQuart(p);
      const lift = Math.sin(p * Math.PI);
      headPiece.group.position.z = lift * 28;
      headPiece.group.position.x = headPiece.restPos.x - lift * 6;
      headPiece.group.position.y = headPiece.restPos.y + lift * 6;
      headPiece.group.rotation.y = e * Math.PI * 2;
      seamBoost = 0.42 + lift * 0.48;
    }

    // Séquence 2 (3.4s -> 5.8s) : La Barre se détache et tourne sur son axe diagonal (torsion lame)
    if (phase >= 3.4 && phase <= 5.8) {
      const p = (phase - 3.4) / 2.4;
      const e = easeInOutQuart(p);
      const lift = Math.sin(p * Math.PI);
      barPiece.group.position.z = lift * 24;
      tempQuat.setFromAxisAngle(barDiagAxis, e * Math.PI * 2);
      barPiece.group.quaternion.copy(tempQuat);
      seamBoost = 0.42 + lift * 0.55;
    }

    // Séquence 3 (6.6s -> 9.0s) : Le Chevron s'avance et exécute une rotation architecturale nette
    if (phase >= 6.6 && phase <= 9.0) {
      const p = (phase - 6.6) / 2.4;
      const e = easeInOutQuart(p);
      const lift = Math.sin(p * Math.PI);
      chevronPiece.group.position.z = lift * 26;
      chevronPiece.group.position.y = chevronPiece.restPos.y - lift * 10;
      chevronPiece.group.rotation.y = e * Math.PI * 2;
      seamBoost = 0.42 + lift * 0.48;
    }

    // Séquence 4 (9.8s -> 12.2s) : Respiration en couches éclatées Z (effet hardware Apple)
    if (phase >= 9.8 && phase <= 12.2) {
      const p = (phase - 9.8) / 2.4;
      const spread = Math.sin(p * Math.PI);
      headPiece.group.position.z = spread * 32;
      headPiece.group.position.x = headPiece.restPos.x - spread * 8;
      headPiece.group.position.y = headPiece.restPos.y + spread * 8;
      barPiece.group.position.z = 0;
      chevronPiece.group.position.z = -spread * 32;
      chevronPiece.group.position.y = chevronPiece.restPos.y - spread * 8;
      rig.rotation.y = Math.sin(p * Math.PI) * 0.32;
      seamBoost = 0.42 + spread * 0.6;
    } else {
      rig.rotation.y *= 0.88;
    }

    matSapphireSeam.emissiveIntensity = seamBoost;

    renderer.render(scene, camera);
    if (!readyFired) {
      readyFired = true;
      onReady?.();
    }
  }

  function loop() {
    cancelAnimationFrame(raf);
    const tick = (now: number) => {
      if (!visible || document.hidden) return;
      frame(now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  const onVisibility = () => {
    if (!document.hidden && visible) loop();
  };
  document.addEventListener('visibilitychange', onVisibility);
  loop();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    window.removeEventListener('scroll', readScroll);
    document.removeEventListener('visibilitychange', onVisibility);
    [headPiece, barPiece, chevronPiece].forEach((p) => p.geometries.forEach((g) => g.dispose()));
    [matObsidianBody, matPerforated, matBrushedTitanium, matPolishedSlate, matSapphireSeam].forEach((m) => m.dispose());
    [perforated.bumpMap, perforated.roughnessMap, brushed.bumpMap, brushed.roughnessMap].forEach((tx) => tx.dispose());
    envTarget.dispose();
    renderer.dispose();
  };
}
