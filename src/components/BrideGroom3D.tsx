import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, Pause, Play, RotateCcw } from 'lucide-react';

type CameraViewMode = 'couple' | 'ring';

// Pre-allocated scratch helpers to avoid per-frame GC
const _dummy = new THREE.Object3D();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _ringStart = new THREE.Vector3();
const _ringMid = new THREE.Vector3();
const _ringEnd = new THREE.Vector3();
const _tmpColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function BrideGroom3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cameraMode, setCameraMode] = useState<CameraViewMode>('couple');
  const [phaseLabel, setPhaseLabel] = useState('العريس يمد يده بالدبلة');
  const [webglError, setWebglError] = useState(false);

  // Refs to drive Three.js loop without re-mounting WebGL
  const isPlayingRef = useRef(true);
  const cameraModeRef = useRef<CameraViewMode>('couple');
  const cycleTimeRef = useRef(0);
  const transitionActiveRef = useRef(false);
  const lastPhaseRef = useRef('');

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
    transitionActiveRef.current = true;
  }, [cameraMode]);

  const handleReplay = () => {
    cycleTimeRef.current = 0;
    setIsPlaying(true);
    isPlayingRef.current = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 390;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Scene & deep burgundy atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#19070D');
    scene.fog = new THREE.FogExp2('#19070D', 0.085);

    // Studio PBR environment reflections so gold ring & brass pedestal shine richly
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Camera & OrbitControls
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 45);
    camera.position.set(0.25, 1.95, 5.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.12, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.05;
    controls.maxDistance = 6.8;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.update();

    const cancelTransition = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', cancelTransition);

    // Warm/cool 3-point sculptural lighting rig
    const hemi = new THREE.HemisphereLight('#F6DCC0', '#2E0A16', 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFE5BE', 2.65);
    keyLight.position.set(3.2, 5.5, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -3.2;
      keyLight.shadow.camera.right = 3.2;
      keyLight.shadow.camera.top = 3.6;
      keyLight.shadow.camera.bottom = -1;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#B84260', 1.45);
    rimLight.position.set(-3.5, 3.2, -3.2);
    scene.add(rimLight);

    const ringGlowLight = new THREE.PointLight('#FFD78A', 0.6, 3.2, 1.8);
    ringGlowLight.position.set(0, 1.35, 0.55);
    scene.add(ringGlowLight);

    // Shared sculptural PBR materials (varied roughness & metalness)
    const matMarble = new THREE.MeshStandardMaterial({
      color: '#2A0D16',
      roughness: 0.36,
      metalness: 0.14,
    });
    const matBrass = new THREE.MeshPhysicalMaterial({
      color: '#CFA96E',
      roughness: 0.24,
      metalness: 0.92,
      clearcoat: 0.35,
    });
    const matGoldRing = new THREE.MeshPhysicalMaterial({
      color: '#E9C679',
      roughness: 0.12,
      metalness: 0.98,
      clearcoat: 0.7,
    });
    const matDiamond = new THREE.MeshPhysicalMaterial({
      color: '#FFF9EE',
      roughness: 0.05,
      metalness: 0.15,
      emissive: '#FFE8B8',
      emissiveIntensity: 0.35,
      clearcoat: 1,
    });
    const matSuit = new THREE.MeshStandardMaterial({
      color: '#170B10',
      roughness: 0.78,
      metalness: 0.08,
    });
    const matLapel = new THREE.MeshStandardMaterial({
      color: '#4E1122',
      roughness: 0.42,
      metalness: 0.16,
    });
    const matShirt = new THREE.MeshStandardMaterial({
      color: '#F3ECE2',
      roughness: 0.68,
      metalness: 0.02,
    });
    const matGown = new THREE.MeshPhysicalMaterial({
      color: '#F2E8DB',
      roughness: 0.52,
      metalness: 0.04,
      sheen: 0.85,
      sheenColor: new THREE.Color('#FFF2DD'),
      sheenRoughness: 0.5,
    });
    const matVeil = new THREE.MeshStandardMaterial({
      color: '#F7EFE5',
      roughness: 0.75,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const matSkin = new THREE.MeshStandardMaterial({
      color: '#E2BE9F',
      roughness: 0.58,
      metalness: 0.02,
    });
    const matHairGroom = new THREE.MeshStandardMaterial({
      color: '#1B110E',
      roughness: 0.65,
      metalness: 0.08,
    });
    const matHairBride = new THREE.MeshStandardMaterial({
      color: '#2B1612',
      roughness: 0.55,
      metalness: 0.1,
    });
    const matRose = new THREE.MeshStandardMaterial({
      color: '#7A162D',
      roughness: 0.72,
      metalness: 0.05,
    });

    // ---- Grounded Circular Marble & Brass Pedestal ----
    const pedestal = new THREE.Group();
    const basePlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.52, 1.66, 0.24, 48),
      matMarble
    );
    basePlinth.position.y = 0.12;
    basePlinth.receiveShadow = true;
    pedestal.add(basePlinth);

    const upperTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.34, 1.44, 0.14, 48),
      matMarble
    );
    upperTier.position.y = 0.31;
    upperTier.receiveShadow = true;
    pedestal.add(upperTier);

    const brassTrimBottom = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.025, 16, 64),
      matBrass
    );
    brassTrimBottom.rotation.x = Math.PI / 2;
    brassTrimBottom.position.y = 0.24;
    pedestal.add(brassTrimBottom);

    const brassTrimTop = new THREE.Mesh(
      new THREE.TorusGeometry(1.34, 0.028, 16, 64),
      matBrass
    );
    brassTrimTop.rotation.x = Math.PI / 2;
    brassTrimTop.position.y = 0.38;
    pedestal.add(brassTrimTop);

    // Subtle vintage archway halo behind the couple
    const archGroup = new THREE.Group();
    const archRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.032, 16, 64, Math.PI),
      matBrass
    );
    archRing.position.set(0, 1.05, -0.45);
    archGroup.add(archRing);

    const pillarGeo = new THREE.CylinderGeometry(0.03, 0.038, 1.05, 16);
    const pillarL = new THREE.Mesh(pillarGeo, matBrass);
    pillarL.position.set(-1.52, 0.525, -0.45);
    const pillarR = new THREE.Mesh(pillarGeo, matBrass);
    pillarR.position.set(1.52, 0.525, -0.45);
    archGroup.add(pillarL, pillarR);

    // Rose clusters along the brass arch
    const roseGeo = new THREE.DodecahedronGeometry(0.085, 1);
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI;
      const r = new THREE.Mesh(roseGeo, matRose);
      r.position.set(Math.cos(a) * 1.52, 1.05 + Math.sin(a) * 1.52, -0.42);
      r.scale.setScalar(0.85 + (i % 3) * 0.2);
      archGroup.add(r);
    }
    pedestal.add(archGroup);
    scene.add(pedestal);

    // Soft radial contact shadow beneath pedestal
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 14, 64, 64, 62);
      grad.addColorStop(0, 'rgba(0,0,0,0.68)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.7 })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.005;
    scene.add(contactShadow);

    const floorY = 0.38;

    // ---- Sculptural Groom (Left, slightly angled toward Bride) ----
    const groom = new THREE.Group();
    groom.position.set(-0.56, floorY, 0.06);
    groom.rotation.y = 0.42;

    // Grounded legs
    const legGeo = new THREE.CylinderGeometry(0.105, 0.088, 0.88, 18);
    const legL = new THREE.Mesh(legGeo, matSuit);
    legL.position.set(-0.11, 0.44, 0);
    legL.castShadow = true;
    const legR = new THREE.Mesh(legGeo, matSuit);
    legR.position.set(0.11, 0.44, 0);
    legR.castShadow = true;
    groom.add(legL, legR);

    // Sculpted shoes
    const shoeGeo = new THREE.SphereGeometry(0.095, 16, 12);
    const shoeL = new THREE.Mesh(shoeGeo, matHairGroom);
    shoeL.scale.set(0.9, 0.55, 1.65);
    shoeL.position.set(-0.11, 0.05, 0.06);
    const shoeR = new THREE.Mesh(shoeGeo, matHairGroom);
    shoeR.scale.set(0.9, 0.55, 1.65);
    shoeR.position.set(0.11, 0.05, 0.06);
    groom.add(shoeL, shoeR);

    // Tuxedo torso (Lathe profile for realistic tailored jacket)
    const torsoPts = [
      new THREE.Vector2(0.19, 0.78),
      new THREE.Vector2(0.21, 0.96),
      new THREE.Vector2(0.18, 1.15),
      new THREE.Vector2(0.26, 1.44),
      new THREE.Vector2(0.22, 1.56),
      new THREE.Vector2(0.09, 1.62),
    ];
    const groomTorso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 28), matSuit);
    groomTorso.castShadow = true;
    groom.add(groomTorso);

    // Shirt front & burgundy bow tie accent
    const shirtFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.34, 0.11),
      matShirt
    );
    shirtFront.position.set(0, 1.42, 0.16);
    groom.add(shirtFront);

    const bowTie = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.045, 0.04),
      matLapel
    );
    bowTie.position.set(0, 1.55, 0.215);
    groom.add(bowTie);

    // Burgundy silk lapels
    const lapelGeo = new THREE.BoxGeometry(0.055, 0.32, 0.05);
    const lapelL = new THREE.Mesh(lapelGeo, matLapel);
    lapelL.position.set(-0.085, 1.41, 0.19);
    lapelL.rotation.z = -0.22;
    const lapelR = new THREE.Mesh(lapelGeo, matLapel);
    lapelR.position.set(0.085, 1.41, 0.19);
    lapelR.rotation.z = 0.22;
    groom.add(lapelL, lapelR);

    // Boutonnière rose on groom lapel
    const bout = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), matRose);
    bout.position.set(-0.11, 1.44, 0.23);
    groom.add(bout);

    // Neck & Head
    const gNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.14, 16), matSkin);
    gNeck.position.set(0, 1.64, 0);
    const gHead = new THREE.Mesh(new THREE.SphereGeometry(0.165, 28, 22), matSkin);
    gHead.scale.set(0.92, 1.08, 0.96);
    gHead.position.set(0, 1.82, 0.01);
    gHead.castShadow = true;
    const gHair = new THREE.Mesh(new THREE.SphereGeometry(0.172, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), matHairGroom);
    gHair.position.set(0, 1.84, -0.015);
    gHair.scale.set(0.95, 1.05, 1.02);
    groom.add(gNeck, gHead, gHair);

    // Groom left relaxed arm
    const gLeftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.44, 8, 16), matSuit);
    gLeftArm.position.set(-0.27, 1.24, 0.02);
    gLeftArm.rotation.z = 0.14;
    groom.add(gLeftArm);

    // Groom articulated RIGHT arm (reaches forward holding the wedding ring)
    const groomArmPivot = new THREE.Group();
    groomArmPivot.position.set(0.24, 1.48, 0.08);
    const gUpperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.34, 8, 16), matSuit);
    gUpperArm.position.set(0, -0.18, 0.12);
    gUpperArm.rotation.x = -0.82;
    const gForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.3, 8, 16), matSuit);
    gForearm.position.set(0.02, -0.25, 0.38);
    gForearm.rotation.x = -1.35;
    const gHand = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 12), matSkin);
    gHand.scale.set(0.85, 0.72, 1.2);
    gHand.position.set(0.02, -0.23, 0.56);
    groomArmPivot.add(gUpperArm, gForearm, gHand);
    groom.add(groomArmPivot);

    scene.add(groom);

    // ---- Sculptural Bride (Right, slightly angled toward Groom) ----
    const bride = new THREE.Group();
    bride.position.set(0.56, floorY, 0.06);
    bride.rotation.y = -0.46;

    // Flowing layered wedding gown (LatheGeometry silhouette)
    const gownPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.52, 0.25),
      new THREE.Vector2(0.41, 0.58),
      new THREE.Vector2(0.25, 0.92),
      new THREE.Vector2(0.16, 1.08),
      new THREE.Vector2(0.21, 1.32),
      new THREE.Vector2(0.18, 1.44),
      new THREE.Vector2(0.08, 1.48),
    ];
    const brideGown = new THREE.Mesh(new THREE.LatheGeometry(gownPts, 40), matGown);
    brideGown.castShadow = true;
    brideGown.receiveShadow = true;
    bride.add(brideGown);

    // Delicate antique gold belt sash
    const waistSash = new THREE.Mesh(
      new THREE.TorusGeometry(0.165, 0.018, 14, 36),
      matBrass
    );
    waistSash.rotation.x = Math.PI / 2;
    waistSash.position.y = 1.08;
    bride.add(waistSash);

    // Neck, Head, Hair & Chignon Bun
    const bNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.14, 16), matSkin);
    bNeck.position.set(0, 1.54, 0);
    const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 22), matSkin);
    bHead.scale.set(0.92, 1.06, 0.95);
    bHead.position.set(0, 1.72, 0.01);
    bHead.castShadow = true;
    const bHair = new THREE.Mesh(new THREE.SphereGeometry(0.162, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), matHairBride);
    bHair.position.set(0, 1.74, -0.02);
    const bBun = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 14), matHairBride);
    bBun.position.set(0, 1.77, -0.17);
    // Tiny antique gold tiara crest
    const tiara = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.01, 10, 28, Math.PI),
      matGoldRing
    );
    tiara.position.set(0, 1.81, 0.02);
    tiara.rotation.x = 0.25;
    bride.add(bNeck, bHead, bHair, bBun, tiara);

    // Sheer billowing veil
    const veilGeo = new THREE.ConeGeometry(0.42, 1.55, 24, 1, true, Math.PI * 0.18, Math.PI * 1.64);
    const veil = new THREE.Mesh(veilGeo, matVeil);
    veil.position.set(0, 1.06, -0.22);
    veil.rotation.x = 0.22;
    veil.renderOrder = 3;
    bride.add(veil);

    // Bride right arm holding a tiny burgundy rose bouquet
    const bRightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.36, 8, 16), matSkin);
    bRightArm.position.set(0.21, 1.24, 0.08);
    bRightArm.rotation.set(-0.55, 0, -0.18);
    const bouquetGroup = new THREE.Group();
    bouquetGroup.position.set(0.24, 1.15, 0.26);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const bRose = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), matRose);
      bRose.position.set(Math.cos(a) * 0.055, (i % 2) * 0.02, Math.sin(a) * 0.055);
      bouquetGroup.add(bRose);
    }
    const centerRose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), matRose);
    centerRose.position.set(0, 0.03, 0);
    bouquetGroup.add(centerRose);
    bride.add(bRightArm, bouquetGroup);

    // Bride articulated LEFT arm extended toward Groom for the ring
    const bLeftUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.28, 8, 16), matSkin);
    bLeftUpper.position.set(-0.2, 1.32, 0.12);
    bLeftUpper.rotation.set(-0.92, 0, 0.12);
    const bLeftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.26, 8, 16), matSkin);
    bLeftForearm.position.set(-0.2, 1.22, 0.34);
    bLeftForearm.rotation.set(-1.45, 0, 0.08);
    const bHand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), matSkin);
    bHand.scale.set(0.85, 0.6, 1.3);
    bHand.position.set(-0.2, 1.21, 0.52);

    // Delicate bride ring finger pointing outward toward the groom
    const ringFinger = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.016, 0.11, 12),
      matSkin
    );
    ringFinger.rotation.x = Math.PI / 2;
    ringFinger.position.set(-0.2, 1.215, 0.59);
    bride.add(bLeftUpper, bLeftForearm, bHand, ringFinger);

    scene.add(bride);

    // ---- Hero Animated Gold Solitaire Engagement Ring ----
    const ringGroup = new THREE.Group();
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.011, 18, 42),
      matGoldRing
    );
    const setting = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.01, 0.026, 12),
      matGoldRing
    );
    setting.position.set(0, 0.06, 0);
    const diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.032, 0),
      matDiamond
    );
    diamond.position.set(0, 0.082, 0);
    diamond.scale.set(1, 0.9, 1);

    // Soft golden glint ring halo around diamond
    const glintRing = new THREE.Mesh(
      new THREE.RingGeometry(0.045, 0.078, 32),
      new THREE.MeshBasicMaterial({
        color: '#FFE5AC',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    glintRing.position.set(0, 0.082, 0.015);
    ringGroup.add(band, setting, diamond, glintRing);
    scene.add(ringGroup);

    // Precompute world anchor points after updating matrices
    scene.updateMatrixWorld(true);
    _ringEnd.set(-0.2, 1.215, 0.59).applyMatrix4(bride.matrixWorld);
    _ringStart.set(-0.18, 1.46, 0.72);
    _ringMid.set(
      (_ringStart.x + _ringEnd.x) / 2,
      Math.max(_ringStart.y, _ringEnd.y) + 0.14,
      (_ringStart.z + _ringEnd.z) / 2 + 0.08
    );

    // ---- Instanced Floating 3D Burgundy Rose Petals ----
    const petalCount = 26;
    const petalGeo = new THREE.SphereGeometry(0.06, 8, 6);
    petalGeo.scale(1.1, 0.18, 0.85);
    const petalMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.7,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const petalsMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    petalsMesh.frustumCulled = false;

    const petalData = Array.from({ length: petalCount }).map((_, i) => {
      const shade = i % 3 === 0 ? '#8E1D38' : i % 3 === 1 ? '#5F1124' : '#CFA96E';
      _tmpColor.set(shade);
      petalsMesh.setColorAt(i, _tmpColor);
      return {
        radius: 1.35 + Math.random() * 1.1,
        angle: (i / petalCount) * Math.PI * 2,
        yBase: 0.4 + Math.random() * 2.4,
        speed: 0.16 + Math.random() * 0.18,
        scale: 0.65 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
      };
    });
    if (petalsMesh.instanceColor) petalsMesh.instanceColor.needsUpdate = true;
    scene.add(petalsMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ---- Animation Loop (Software-WebGL paced via afterDraw) ----
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const CYCLE_DURATION = 8.5; // seconds

    const updateFrame = (dt: number, elapsed: number) => {
      if (isPlayingRef.current) {
        cycleTimeRef.current = (cycleTimeRef.current + dt) % CYCLE_DURATION;
      }

      // Smooth 4-beat storytelling loop for placing the engagement ring
      const u = cycleTimeRef.current / CYCLE_DURATION;
      let t = 0;
      let nextLabel = 'العريس يمد يده بالدبلة';
      if (u < 0.18) {
        t = 0;
        nextLabel = 'العريس يمد يده بالدبلة';
      } else if (u < 0.62) {
        const local = (u - 0.18) / 0.44;
        t = local * local * local * (local * (local * 6 - 15) + 10); // smootherstep
        nextLabel = 'بيلبّسها الدبلة · ٢٧ / ٧ / ٢٠٢٧';
      } else if (u < 0.88) {
        t = 1;
        nextLabel = 'مبروك يا خطيبتي — للأبد';
      } else {
        const local = (u - 0.88) / 0.12;
        t = 1 - local * local * (3 - 2 * local);
        nextLabel = 'إعادة اللحظة الحلوة';
      }

      if (lastPhaseRef.current !== nextLabel) {
        lastPhaseRef.current = nextLabel;
        setPhaseLabel(nextLabel);
      }

      // Smooth quadratic curve for the gold ring gliding onto her finger
      const inv = 1 - t;
      ringGroup.position.set(
        inv * inv * _ringStart.x + 2 * inv * t * _ringMid.x + t * t * _ringEnd.x,
        inv * inv * _ringStart.y + 2 * inv * t * _ringMid.y + t * t * _ringEnd.y,
        inv * inv * _ringStart.z + 2 * inv * t * _ringMid.z + t * t * _ringEnd.z
      );
      ringGroup.rotation.y = Math.sin(elapsed * 1.4) * 0.15 + 0.35;
      ringGroup.rotation.z = THREE.MathUtils.lerp(0.25, 0, t);

      // Groom arm subtly leans forward toward bride's hand as ring slips on
      groomArmPivot.rotation.x = THREE.MathUtils.lerp(0.18, -0.14, t);
      groomArmPivot.rotation.y = THREE.MathUtils.lerp(0, 0.12, t);

      // They turn and lean toward each other, then bounce with joy once the ring is on
      const joy = u > 0.62 && u < 0.88 ? Math.sin(((u - 0.62) / 0.26) * Math.PI) : 0;
      const hop = Math.abs(Math.sin(elapsed * 6)) * 0.035 * joy;
      bride.position.y = floorY + Math.sin(elapsed * 1.6) * 0.012 + hop;
      groom.position.y = floorY + Math.sin(elapsed * 1.6 + 0.9) * 0.012 + hop;
      groom.rotation.y = 0.42 + t * 0.08 + Math.sin(elapsed * 0.9) * 0.025;
      bride.rotation.y = -0.46 - t * 0.08 + Math.sin(elapsed * 0.9 + 1) * 0.035;
      groom.rotation.z = -0.018 * t + Math.sin(elapsed * 1.1) * 0.008;
      bride.rotation.z = 0.022 * t + Math.sin(elapsed * 1.1 + 1.4) * 0.01;
      controls.autoRotate = isPlayingRef.current && !transitionActiveRef.current && cameraModeRef.current !== 'ring';
      controls.autoRotateSpeed = Math.cos(elapsed * 0.35) * 1.1;

      const glintMat = glintRing.material as THREE.MeshBasicMaterial;
      const seated = u >= 0.58 && u <= 0.88;
      const pulse = seated ? 0.55 + Math.sin(elapsed * 5.2) * 0.25 : 0;
      glintMat.opacity = THREE.MathUtils.damp(glintMat.opacity, pulse, 6, dt);
      glintRing.lookAt(camera.position);
      const scaleVal = seated ? 1 + Math.sin(elapsed * 4) * 0.35 : 0.7;
      glintRing.scale.setScalar(scaleVal);
      ringGlowLight.intensity = seated ? 1.55 : 0.55;

      // Update drifting 3D rose petals
      for (let i = 0; i < petalCount; i++) {
        const p = petalData[i];
        const a = p.angle + elapsed * p.speed * 0.35;
        const y = p.yBase - ((elapsed * p.speed * 0.6 + p.phase) % 2.4) + 1.0;
        _dummy.position.set(
          Math.cos(a) * p.radius,
          y < 0.25 ? y + 2.4 : y,
          Math.sin(a) * p.radius * 0.82
        );
        _dummy.rotation.set(elapsed * p.speed + p.phase, a, elapsed * 0.4);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        petalsMesh.setMatrixAt(i, _dummy.matrix);
      }
      petalsMesh.instanceMatrix.needsUpdate = true;

      // Damped camera preset transitions
      if (transitionActiveRef.current) {
        if (cameraModeRef.current === 'ring') {
          _targetPos.set(-0.08, 1.72, 2.35);
          _targetLook.set(0.12, 1.55, 0.48);
        } else {
          _targetPos.set(0.25, 1.95, 5.1);
          _targetLook.set(0, 1.12, 0);
        }
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 4, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 4, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 4, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 4, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 4, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 4, dt);
        if (camera.position.distanceTo(_targetPos) < 0.03) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updateFrame(dt, elapsed);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    // Resize observer
    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 390;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Kick off loop
    updateFrame(0.016, 0);
    if (isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', cancelTransition);
      controls.dispose();
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      envTarget.dispose();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="rounded-2xl border border-[#CFA96E]/25 bg-[#1B090F] p-8 text-center text-sm text-[#D6C4BC]">
        مجسم الـ 3D يحتاج متصفح يدعم الرسوم ثلاثية الأبعاد.
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#CFA96E]/28 bg-[#19070D] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
      {/* Unobstructed 3D WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-[380px] sm:h-[410px] touch-none cursor-grab active:cursor-grabbing" />

      {/* Minimal Top Caption (solid translucent, zero backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3.5 inset-x-4 flex items-center justify-between text-[11px]">
        <span className="text-[#E7CEA0] font-medium bg-[#16050B]/80 px-2.5 py-1 rounded-full border border-[#CFA96E]/25">
          {phaseLabel}
        </span>
        <span className="text-[#BCA7A0] bg-[#16050B]/75 px-2.5 py-1 rounded-full">
          لف بإصبعك
        </span>
      </div>

      {/* Unified Compact Bottom Control Dock (no backdrop-filter over WebGL) */}
      <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[#14050A] border-t border-[#CFA96E]/20">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'إيقاف الحركة' : 'تشغيل الحركة'}
            className="min-h-[40px] px-3 rounded-lg bg-[#6E162C] text-[#F3EADE] text-xs font-medium inline-flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="إعادة لبس الدبلة"
            className="min-h-[40px] px-3 rounded-lg bg-[#240B13] border border-[#CFA96E]/25 text-[#E7CEA0] text-xs font-medium inline-flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCameraMode((m) => (m === 'couple' ? 'ring' : 'couple'))}
          className="min-h-[40px] px-3 rounded-lg bg-[#240B13] border border-[#CFA96E]/25 text-[#E7CEA0] text-xs font-medium inline-flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{cameraMode === 'couple' ? 'زوم الدبلة' : 'العرض الكامل'}</span>
        </button>
      </div>
    </div>
  );
}
