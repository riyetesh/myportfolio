"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { playTapSfx } from "./arcade-sound";
import { CAPABILITY_BRANCHES, type CapabilityBranch } from "./capability-data";

const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();
const _defaultCamPos = new THREE.Vector3(0, 4.5, 11.4);
const _defaultLookAt = new THREE.Vector3(0, 2.35, 0);

type NodeRuntime = {
  id: string;
  branchId: CapabilityBranch["id"];
  group: THREE.Group;
  orb: THREE.Mesh;
  orbMat: THREE.MeshPhysicalMaterial;
  halo: THREE.Mesh;
  sprite: THREE.Sprite;
  hitMesh: THREE.Mesh;
  basePos: THREE.Vector3;
  phase: number;
  baseColor: THREE.Color;
};

type BranchRuntime = {
  id: CapabilityBranch["id"];
  group: THREE.Group;
  tubeMat: THREE.MeshStandardMaterial;
  headerSprite: THREE.Sprite;
  baseColor: THREE.Color;
  focusCamPos: THREE.Vector3;
  focusTarget: THREE.Vector3;
};

function createSkyBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#050914");
    grad.addColorStop(0.42, "#0c192e");
    grad.addColorStop(0.68, "#142f48");
    grad.addColorStop(0.82, "#112237");
    grad.addColorStop(1, "#070c17");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle soft aurora ribbon along horizon
    const glow = ctx.createRadialGradient(256, 330, 12, 256, 330, 220);
    glow.addColorStop(0, "rgba(16, 185, 129, 0.16)");
    glow.addColorStop(0.55, "rgba(56, 189, 248, 0.08)");
    glow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStudioFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = 512;
    const cy = 512;
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
    bg.addColorStop(0, "#101b2e");
    bg.addColorStop(0.55, "#0b1322");
    bg.addColorStop(1, "#070c17");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 1024);

    // Architectural concentric rings
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1.5;
    [130, 220, 310, 400, 480].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Subtle 4-quadrant axes matching the 4 skill branches
    const axisColors = [
      "rgba(56, 189, 248, 0.22)",
      "rgba(16, 185, 129, 0.22)",
      "rgba(245, 158, 11, 0.22)",
      "rgba(251, 113, 133, 0.22)",
    ];
    [-135, -45, 45, 135].forEach((deg, idx) => {
      const rad = (deg * Math.PI) / 180;
      ctx.strokeStyle = axisColors[idx];
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.sin(rad) * 95, cy + Math.cos(rad) * 95);
      ctx.lineTo(cx + Math.sin(rad) * 460, cy + Math.cos(rad) * 460);
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
    grad.addColorStop(0, "rgba(2, 6, 23, 0.85)");
    grad.addColorStop(0.55, "rgba(2, 6, 23, 0.35)");
    grad.addColorStop(1, "rgba(2, 6, 23, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLabelTexture(text: string, accentHex: string, isCategory = false): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 512, 128);
    ctx.fillStyle = isCategory ? accentHex : "rgba(8, 13, 24, 0.84)";
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = isCategory ? 0 : 3.5;

    const w = isCategory ? 360 : 416;
    const h = isCategory ? 64 : 68;
    const x = (512 - w) / 2;
    const y = (128 - h) / 2;
    const r = 16;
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
    ctx.fill();
    if (!isCategory) ctx.stroke();

    ctx.fillStyle = isCategory ? "#06101d" : "#f8fafc";
    ctx.font = isCategory
      ? "700 30px -apple-system, BlinkMacSystemFont, sans-serif"
      : "600 30px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 65);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function CapabilityTree3D({
  activeLeafId,
  onSelectLeaf,
}: {
  activeLeafId: string;
  onSelectLeaf: (leafId: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeBranchFilter, setActiveBranchFilter] = useState<string>("all");
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hudHidden, setHudHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const selectedRef = useRef(activeLeafId);
  const branchFilterRef = useRef(activeBranchFilter);
  const autoOrbitRef = useRef(autoOrbit);
  const onSelectRef = useRef(onSelectLeaf);

  const cameraGoalRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    lookAt: THREE.Vector3;
  }>({
    active: false,
    pos: _defaultCamPos.clone(),
    lookAt: _defaultLookAt.clone(),
  });

  const branchesMapRef = useRef<Map<string, BranchRuntime>>(new Map());
  const nodesMapRef = useRef<Map<string, NodeRuntime>>(new Map());

  useEffect(() => {
    selectedRef.current = activeLeafId;
    onSelectRef.current = onSelectLeaf;
    const node = nodesMapRef.current.get(activeLeafId);
    if (node) {
      setActiveBranchFilter((prev) => (prev === "all" || prev === node.branchId ? prev : node.branchId));
      const br = branchesMapRef.current.get(node.branchId);
      if (br) {
        cameraGoalRef.current = {
          active: true,
          pos: br.focusCamPos.clone(),
          lookAt: br.focusTarget.clone(),
        };
      }
    }
  }, [activeLeafId, onSelectLeaf]);

  useEffect(() => {
    branchFilterRef.current = activeBranchFilter;
  }, [activeBranchFilter]);

  useEffect(() => {
    autoOrbitRef.current = autoOrbit;
  }, [autoOrbit]);

  const focusBranch = (branchId: string) => {
    playTapSfx();
    setActiveBranchFilter(branchId);
    if (branchId === "all") {
      cameraGoalRef.current = {
        active: true,
        pos: _defaultCamPos.clone(),
        lookAt: _defaultLookAt.clone(),
      };
      return;
    }
    const br = branchesMapRef.current.get(branchId);
    if (br) {
      cameraGoalRef.current = {
        active: true,
        pos: br.focusCamPos.clone(),
        lookAt: br.focusTarget.clone(),
      };
      const firstLeaf = CAPABILITY_BRANCHES.find((b) => b.id === branchId)?.leaves[0];
      if (firstLeaf) onSelectRef.current(firstLeaf.id);
    }
  };

  const resetCamera = () => {
    playTapSfx();
    setActiveBranchFilter("all");
    cameraGoalRef.current = {
      active: true,
      pos: _defaultCamPos.clone(),
      lookAt: _defaultLookAt.clone(),
    };
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.key === "h" || e.key === "H") {
        setHudHidden((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement("canvas").getContext("webgl2");
      if (!probe) return true;
      const ext = probe.getExtension("WEBGL_debug_renderer_info");
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setContextLost(true));
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 900, container.clientHeight || 540);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    container.innerHTML = "";
    container.appendChild(canvasEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    canvasEl.addEventListener("webglcontextlost", onContextLost);
    canvasEl.addEventListener("webglcontextrestored", onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070c17);
    scene.fog = new THREE.FogExp2(0x091322, 0.025);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 900) / (container.clientHeight || 540),
      0.1,
      80,
    );
    camera.position.copy(_defaultCamPos);

    const controls = new OrbitControls(camera, canvasEl);
    controls.target.copy(_defaultLookAt);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 5.4;
    controls.maxDistance = 16.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;

    const cancelScriptedCamera = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener("start", cancelScriptedCamera);

    // 3-Point Warm / Cool Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0b1220, 0.92);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.35);
    keyLight.position.set(6.5, 11, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.45);
    rimLight.position.set(-7, 6, -6.5);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x34d399, 2.0, 9, 2);
    coreLight.position.set(0, 1.9, 0);
    scene.add(coreLight);

    const disposables: { dispose: () => void }[] = [];
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Engaging Atmospheric Nordic Aurora Sky Dome
    const skyTex = createSkyBackdropTexture();
    const skyGeo = new THREE.SphereGeometry(32, 32, 24);
    const skyMat = new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      fog: false,
    });
    const skyDome = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyDome);
    disposables.push(skyTex, skyGeo, skyMat);

    // Architectural Polar Studio Floor
    const floorTex = createStudioFloorTexture();
    floorTex.anisotropy = maxAniso;
    const floorGeo = new THREE.CircleGeometry(18, 72);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.62,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);
    disposables.push(floorTex, floorGeo, floorMat);

    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(6.2, 6.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.002;
    scene.add(shadowPlane);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    // Lathe Architectural Plinth
    const plinthPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(2.05, 0),
      new THREE.Vector2(1.98, 0.12),
      new THREE.Vector2(1.55, 0.16),
      new THREE.Vector2(1.42, 0.28),
      new THREE.Vector2(0.84, 0.34),
      new THREE.Vector2(0, 0.34),
    ];
    const plinthGeo = new THREE.LatheGeometry(plinthPts, 48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.26,
      metalness: 0.85,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.castShadow = !isSoftwareGl;
    plinthMesh.receiveShadow = !isSoftwareGl;
    scene.add(plinthMesh);
    disposables.push(plinthGeo, plinthMat);

    const ringGeo = new THREE.TorusGeometry(1.5, 0.024, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd4a353,
      roughness: 0.22,
      metalness: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.18;
    scene.add(ringMesh);
    disposables.push(ringGeo, ringMat);

    // Root Tree Assembly
    const treeRoot = new THREE.Group();
    scene.add(treeRoot);

    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.36,
      metalness: 0.72,
    });
    disposables.push(trunkMat);

    for (let s = 0; s < 3; s++) {
      const ang0 = (s * Math.PI * 2) / 3;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(ang0) * 0.38, 0.28, Math.sin(ang0) * 0.38),
        new THREE.Vector3(Math.cos(ang0 + 0.85) * 0.26, 0.92, Math.sin(ang0 + 0.85) * 0.26),
        new THREE.Vector3(Math.cos(ang0 + 1.7) * 0.16, 1.55, Math.sin(ang0 + 1.7) * 0.16),
        new THREE.Vector3(Math.cos(ang0 + 2.4) * 0.08, 2.08, Math.sin(ang0 + 2.4) * 0.08),
      ]);
      const geo = new THREE.TubeGeometry(curve, 32, 0.135 - s * 0.014, 12, false);
      const mesh = new THREE.Mesh(geo, trunkMat);
      mesh.castShadow = !isSoftwareGl;
      treeRoot.add(mesh);
      disposables.push(geo);
    }

    const heartGeo = new THREE.OctahedronGeometry(0.22, 1);
    const heartMat = new THREE.MeshPhysicalMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.75,
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 1,
    });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    heartMesh.position.set(0, 1.78, 0);
    treeRoot.add(heartMesh);
    disposables.push(heartGeo, heartMat);

    // Distinct Node Geometries by Category Shape
    const shapeGeos: Record<CapabilityBranch["shape"], THREE.BufferGeometry> = {
      crystal: new THREE.IcosahedronGeometry(0.17, 0),
      cube: new THREE.OctahedronGeometry(0.18, 0),
      hex: new THREE.CylinderGeometry(0.15, 0.15, 0.2, 6),
      sphere: new THREE.SphereGeometry(0.16, 26, 26),
    };
    const collarGeo = new THREE.TorusGeometry(0.17, 0.028, 12, 32);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.9,
    });
    const haloGeo = new THREE.TorusGeometry(0.25, 0.012, 10, 36);
    const hitGeo = new THREE.SphereGeometry(0.38, 10, 10);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(
      shapeGeos.crystal,
      shapeGeos.cube,
      shapeGeos.hex,
      shapeGeos.sphere,
      collarGeo,
      collarMat,
      haloGeo,
      hitGeo,
      hitMat,
    );

    const clickableMeshes: THREE.Mesh[] = [];
    const branchesMap = new Map<string, BranchRuntime>();
    const nodesMap = new Map<string, NodeRuntime>();

    CAPABILITY_BRANCHES.forEach((branch, bIdx) => {
      const bGroup = new THREE.Group();
      treeRoot.add(bGroup);

      const rad = THREE.MathUtils.degToRad(branch.angleDeg);
      const dirX = Math.sin(rad);
      const dirZ = Math.cos(rad);
      const reach = 3.6;

      const p0 = new THREE.Vector3(dirX * 0.1, 1.75, dirZ * 0.1);
      const p1 = new THREE.Vector3(dirX * 1.15, 2.25, dirZ * 1.15);
      const p2 = new THREE.Vector3(dirX * 2.45, branch.elevation * 0.88, dirZ * 2.45);
      const p3 = new THREE.Vector3(dirX * reach, branch.elevation, dirZ * reach);

      const branchCurve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
      const branchGeo = new THREE.TubeGeometry(branchCurve, 44, 0.072, 12, false);
      const branchColor = new THREE.Color(branch.accent);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: branchColor.clone().lerp(new THREE.Color(0x1e293b), 0.62),
        roughness: 0.32,
        metalness: 0.72,
        emissive: branchColor,
        emissiveIntensity: 0.18,
      });
      const branchMesh = new THREE.Mesh(branchGeo, tubeMat);
      branchMesh.castShadow = !isSoftwareGl;
      bGroup.add(branchMesh);
      disposables.push(branchGeo, tubeMat);

      // Category Header Beacon above the tip of each branch for clear distinction
      const headerTex = createLabelTexture(branch.name, branch.accent, true);
      headerTex.anisotropy = maxAniso;
      const headerMat = new THREE.SpriteMaterial({
        map: headerTex,
        transparent: true,
        depthTest: false,
      });
      const headerSprite = new THREE.Sprite(headerMat);
      headerSprite.scale.set(1.25, 0.31, 1);
      headerSprite.position.set(dirX * (reach + 0.18), branch.elevation + 0.58, dirZ * (reach + 0.18));
      headerSprite.renderOrder = 5;
      bGroup.add(headerSprite);
      disposables.push(headerTex, headerMat);

      const focusTarget = new THREE.Vector3(dirX * 2.35, branch.elevation * 0.92, dirZ * 2.35);
      const focusCamPos = new THREE.Vector3(
        dirX * (reach + 4.3),
        branch.elevation + 1.05,
        dirZ * (reach + 4.3),
      );

      branchesMap.set(branch.id, {
        id: branch.id,
        group: bGroup,
        tubeMat,
        headerSprite,
        baseColor: branchColor,
        focusCamPos,
        focusTarget,
      });

      const leafCount = branch.leaves.length;
      branch.leaves.forEach((leaf, lIdx) => {
        const t = 0.32 + (lIdx / Math.max(1, leafCount - 1)) * 0.65;
        const pointOnBranch = branchCurve.getPointAt(t);

        const sideSign = lIdx % 2 === 0 ? 1 : -1;
        const perpX = Math.cos(rad) * sideSign;
        const perpZ = -Math.sin(rad) * sideSign;
        const lateral = 0.72 + (lIdx % 2) * 0.16;

        const nodePos = new THREE.Vector3(
          pointOnBranch.x + perpX * lateral,
          pointOnBranch.y + 0.18 + (lIdx % 2 === 0 ? 0.24 : -0.14),
          pointOnBranch.z + perpZ * lateral,
        );

        const twigCurve = new THREE.CatmullRomCurve3([
          pointOnBranch,
          pointOnBranch.clone().lerp(nodePos, 0.5).add(new THREE.Vector3(0, 0.08, 0)),
          nodePos,
        ]);
        const twigGeo = new THREE.TubeGeometry(twigCurve, 14, 0.022, 8, false);
        const twigMesh = new THREE.Mesh(twigGeo, trunkMat);
        bGroup.add(twigMesh);
        disposables.push(twigGeo);

        const nGroup = new THREE.Group();
        nGroup.position.copy(nodePos);
        bGroup.add(nGroup);

        const collar = new THREE.Mesh(collarGeo, collarMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = -0.12;
        nGroup.add(collar);

        const orbMat = new THREE.MeshPhysicalMaterial({
          color: branchColor.clone().lerp(new THREE.Color(0xffffff), 0.2),
          emissive: branchColor,
          emissiveIntensity: 0.3,
          roughness: 0.16,
          metalness: 0.22,
          clearcoat: 1,
          clearcoatRoughness: 0.1,
        });
        const orb = new THREE.Mesh(shapeGeos[branch.shape], orbMat);
        orb.castShadow = !isSoftwareGl;
        nGroup.add(orb);
        disposables.push(orbMat);

        const haloMat = new THREE.MeshBasicMaterial({
          color: branchColor,
          transparent: true,
          opacity: 0.36,
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.rotation.x = Math.PI / 2.4;
        nGroup.add(halo);
        disposables.push(haloMat);

        const labelTex = createLabelTexture(leaf.label, branch.accent, false);
        labelTex.anisotropy = maxAniso;
        const spriteMat = new THREE.SpriteMaterial({
          map: labelTex,
          transparent: true,
          depthTest: false,
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(0.98, 0.245, 1);
        sprite.position.set(0, 0.33, 0);
        sprite.renderOrder = 4;
        nGroup.add(sprite);
        disposables.push(labelTex, spriteMat);

        const hitMesh = new THREE.Mesh(hitGeo, hitMat);
        hitMesh.userData = { leafId: leaf.id };
        nGroup.add(hitMesh);
        clickableMeshes.push(hitMesh);

        nodesMap.set(leaf.id, {
          id: leaf.id,
          branchId: branch.id,
          group: nGroup,
          orb,
          orbMat,
          halo,
          sprite,
          hitMesh,
          basePos: nodePos.clone(),
          phase: bIdx * 1.15 + lIdx * 0.9,
          baseColor: branchColor,
        });
      });
    });

    branchesMapRef.current = branchesMap;
    nodesMapRef.current = nodesMap;

    // Ambient Cosmic Stars / Aurora Bokeh Field
    const starCount = 72;
    const starGeo = new THREE.SphereGeometry(0.036, 8, 8);
    const starMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
    });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    stars.frustumCulled = false;
    const starData = Array.from({ length: starCount }, (_, i) => ({
      radius: 4.8 + (i % 9) * 1.15,
      height: 0.6 + ((i * 17) % 62) * 0.13,
      speed: 0.05 + (i % 5) * 0.025,
      phase: (i * Math.PI * 2) / starCount,
      scale: 0.55 + (i % 4) * 0.24,
    }));
    const paletteHexes = [0x38bdf8, 0x10b981, 0xf59e0b, 0xfb7185, 0xe2e8f0];
    const tmpCol = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      tmpCol.setHex(paletteHexes[i % paletteHexes.length]);
      stars.setColorAt(i, tmpCol);
    }
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    scene.add(stars);
    disposables.push(starGeo, starMat);

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredLeafId: string | null = null;
    let lastMoveCheck = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvasEl.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 50) return;
      lastMoveCheck = now;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const nextHover = hits[0]?.object.userData?.leafId as string | undefined;
      hoveredLeafId = nextHover ?? null;
      canvasEl.style.cursor = hoveredLeafId ? "pointer" : "grab";
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 8) return;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const picked = hits[0]?.object.userData?.leafId as string | undefined;
      if (picked) {
        playTapSfx();
        onSelectRef.current(picked);
        const node = nodesMap.get(picked);
        if (node) {
          setActiveBranchFilter(node.branchId);
        }
      }
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frameId = 0;
    let alive = true;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!alive) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (!alive) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        heartMesh.rotation.y += dt * 0.65;
        heartMesh.position.y = 1.78 + Math.sin(elapsed * 2) * 0.04;
        if (autoOrbitRef.current && !isSoftwareGl && !cameraGoalRef.current.active) {
          treeRoot.rotation.y += dt * 0.1;
        }
      }

      if (cameraGoalRef.current.active) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraGoalRef.current.pos.x, 5.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraGoalRef.current.pos.y, 5.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraGoalRef.current.pos.z, 5.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, cameraGoalRef.current.lookAt.x, 6, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, cameraGoalRef.current.lookAt.y, 6, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, cameraGoalRef.current.lookAt.z, 6, dt);
        if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.04) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();

      const activeFilter = branchFilterRef.current;
      const selId = selectedRef.current;

      branchesMap.forEach((br) => {
        const lit = activeFilter === "all" || activeFilter === br.id;
        br.tubeMat.emissiveIntensity = THREE.MathUtils.damp(
          br.tubeMat.emissiveIntensity,
          lit ? 0.28 : 0.04,
          6,
          dt,
        );
        br.headerSprite.material.opacity = THREE.MathUtils.damp(
          br.headerSprite.material.opacity,
          lit ? 0.96 : 0.25,
          6,
          dt,
        );
      });

      nodesMap.forEach((node) => {
        const isSelected = node.id === selId;
        const isHovered = node.id === hoveredLeafId;
        const inBranch = activeFilter === "all" || activeFilter === node.branchId;

        const targetScale = isSelected ? 1.28 : isHovered ? 1.15 : inBranch ? 1.0 : 0.78;
        const s = THREE.MathUtils.damp(node.group.scale.x, targetScale, 8, dt);
        node.group.scale.setScalar(s);

        const floatOffset = reducedMotion ? 0 : Math.sin(elapsed * 1.35 + node.phase) * 0.045;
        node.group.position.y = node.basePos.y + floatOffset;

        if (!reducedMotion) {
          node.orb.rotation.y += dt * (isSelected ? 1.1 : 0.35);
          node.halo.rotation.z += dt * (isSelected ? 1.8 : 0.55);
        }

        const targetEmissive = isSelected ? 1.05 : isHovered ? 0.72 : inBranch ? 0.28 : 0.06;
        node.orbMat.emissiveIntensity = THREE.MathUtils.damp(
          node.orbMat.emissiveIntensity,
          targetEmissive,
          8,
          dt,
        );
        node.sprite.material.opacity = THREE.MathUtils.damp(
          node.sprite.material.opacity,
          isSelected || isHovered ? 1.0 : inBranch ? 0.92 : 0.26,
          7,
          dt,
        );
      });

      if (!reducedMotion) {
        for (let i = 0; i < starCount; i++) {
          const d = starData[i];
          const ang = d.phase + elapsed * d.speed;
          _vec3.set(
            Math.cos(ang) * d.radius,
            d.height + Math.sin(elapsed * 0.7 + d.phase) * 0.22,
            Math.sin(ang) * d.radius,
          );
          _dummy.position.copy(_vec3);
          _dummy.scale.setScalar(d.scale);
          _dummy.updateMatrix();
          stars.setMatrixAt(i, _dummy.matrix);
        }
        stars.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    for (let i = 0; i < starCount; i++) {
      const d = starData[i];
      _dummy.position.set(Math.cos(d.phase) * d.radius, d.height, Math.sin(d.phase) * d.radius);
      _dummy.scale.setScalar(d.scale);
      _dummy.updateMatrix();
      stars.setMatrixAt(i, _dummy.matrix);
    }
    stars.instanceMatrix.needsUpdate = true;
    stars.computeBoundingSphere();

    tick();

    return () => {
      alive = false;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener("resize", onResize);
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("webglcontextlost", onContextLost);
      canvasEl.removeEventListener("webglcontextrestored", onContextRestored);
      controls.removeEventListener("start", cancelScriptedCamera);
      controls.dispose();
      envTex.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  if (contextLost) {
    return (
      <div className="tree-3d-fallback">
        <p>3D view paused. Switch to List View above to browse my skills.</p>
      </div>
    );
  }

  return (
    <div className="tree-3d-viewport">
      <div ref={mountRef} className="tree-3d-canvas" aria-label="Interactive 3D skill tree" />

      {!hudHidden && (
        <div className="tree-3d-top-overlay">
          <span className="tree-3d-hint">Drag to orbit · Scroll to zoom · Click any skill node</span>
          <button
            type="button"
            className="tree-3d-hide-btn"
            onClick={() => setHudHidden(true)}
          >
            Hide controls
          </button>
        </div>
      )}

      {hudHidden && (
        <button
          type="button"
          className="tree-3d-show-btn"
          onClick={() => setHudHidden(false)}
        >
          Show controls
        </button>
      )}

      <div className={`tree-3d-dock${hudHidden ? " collapsed" : ""}`}>
        <div className="tree-3d-dock-pills" role="tablist" aria-label="Filter 3D skill category">
          <button
            type="button"
            className={`dock-pill${activeBranchFilter === "all" ? " active" : ""}`}
            onClick={() => focusBranch("all")}
          >
            All Skills
          </button>
          {CAPABILITY_BRANCHES.map((br) => (
            <button
              key={br.id}
              type="button"
              className={`dock-pill${activeBranchFilter === br.id ? " active" : ""}`}
              onClick={() => focusBranch(br.id)}
            >
              <span
                className="dock-swatch"
                style={{ backgroundColor: br.accent }}
                aria-hidden="true"
              />
              {br.name}
            </button>
          ))}
        </div>

        <div className="tree-3d-dock-actions">
          <button
            type="button"
            className={`dock-pill${autoOrbit ? " active" : ""}`}
            onClick={() => {
              playTapSfx();
              setAutoOrbit((v) => !v);
            }}
          >
            {autoOrbit ? "Orbit On" : "Orbit Off"}
          </button>
          <button type="button" className="dock-pill" onClick={resetCamera}>
            Reset View
          </button>
        </div>
      </div>
    </div>
  );
}

export default CapabilityTree3D;
