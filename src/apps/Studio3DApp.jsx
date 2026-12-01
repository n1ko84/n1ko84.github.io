import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MODELS_3D, PROFILE } from '../data/portfolioData';
import { playClick, playError, playWindowOpen } from '../utils/soundFx';

const CAMERA_PRESETS = {
  iso: new THREE.Vector3(3.1, 2.1, 3.8),
  front: new THREE.Vector3(0, 0.35, 4.9),
  top: new THREE.Vector3(0, 5.2, 0.02),
  side: new THREE.Vector3(4.9, 0.35, 0),
};

function disposeObjectTree(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        for (const val of Object.values(m)) {
          if (val && val.isTexture) val.dispose();
        }
        m.dispose();
      }
    }
  });
}

function countTriangles(root) {
  let tris = 0;
  root.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      const geo = obj.geometry;
      if (geo.index) {
        tris += geo.index.count / 3;
      } else if (geo.attributes.position) {
        tris += geo.attributes.position.count / 3;
      }
    }
  });
  return Math.round(tris);
}

function createCrtScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#061a14';
  ctx.fillRect(0, 0, 512, 384);

  ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 384);
    ctx.stroke();
  }
  for (let y = 0; y < 384; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  ctx.fillStyle = '#000080';
  ctx.fillRect(28, 32, 456, 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`${PROFILE.osName} // VIEWPORT`, 42, 57);

  ctx.fillStyle = '#39ff74';
  ctx.font = '22px monospace';
  ctx.fillText('> IT + DEV + 3D STUDIO', 42, 118);
  ctx.fillStyle = '#7fffe8';
  ctx.fillText('> THREE.JS WEBGL ONLINE', 42, 156);
  ctx.fillStyle = '#ffbe0b';
  ctx.fillText('> DROP ANY .GLB MODEL _', 42, 194);

  ctx.strokeStyle = '#5ce1e6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(395, 215);
  ctx.lineTo(445, 265);
  ctx.lineTo(395, 315);
  ctx.lineTo(345, 265);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  for (let y = 0; y < 384; y += 4) {
    ctx.fillRect(0, y, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildShowcaseModel(modelId) {
  const group = new THREE.Group();
  let updateFn = null;

  if (modelId === 'chrome-knot') {
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
    });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.27, 160, 28, 2, 3), chromeMat);
    group.add(knot);

    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.045, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0x00e5ff, metalness: 0.9, roughness: 0.15, emissive: 0x003344 }),
    );
    ringA.rotation.x = Math.PI * 0.35;
    group.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.032, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0xff4dff, metalness: 0.88, roughness: 0.18, emissive: 0x330033 }),
    );
    ringB.rotation.y = Math.PI * 0.4;
    ringB.rotation.x = -Math.PI * 0.22;
    group.add(ringB);

    const satellites = new THREE.Group();
    const orbGeo = new THREE.SphereGeometry(0.16, 24, 24);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const orb = new THREE.Mesh(orbGeo, chromeMat.clone());
      orb.position.set(Math.cos(angle) * 2.05, Math.sin(angle * 2) * 0.5, Math.sin(angle) * 2.05);
      satellites.add(orb);
    }
    group.add(satellites);

    updateFn = (elapsed) => {
      knot.rotation.y = elapsed * 0.45;
      knot.rotation.x = Math.sin(elapsed * 0.6) * 0.25;
      ringA.rotation.z = elapsed * 0.55;
      ringB.rotation.z = -elapsed * 0.38;
      satellites.rotation.y = -elapsed * 0.65;
    };
  } else if (modelId === 'retro-crt') {
    const beigeMat = new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.58, metalness: 0.05 });
    const darkPlasticMat = new THREE.MeshStandardMaterial({ color: 0x2a2d34, roughness: 0.6, metalness: 0.1 });
    const screenTex = createCrtScreenTexture();
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: 0x165b50,
      emissiveMap: screenTex,
      emissiveIntensity: 0.9,
      roughness: 0.18,
    });

    const crtGroup = new THREE.Group();
    const frontBox = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.85, 1.1), beigeMat);
    frontBox.position.set(0, 0.45, 0.2);
    crtGroup.add(frontBox);

    const backBox = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.35, 0.95), beigeMat);
    backBox.position.set(0, 0.48, -0.72);
    crtGroup.add(backBox);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.44, 0.1), darkPlasticMat);
    bezel.position.set(0, 0.5, 0.72);
    crtGroup.add(bezel);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 1.3), screenMat);
    screen.position.set(0, 0.5, 0.78);
    crtGroup.add(screen);

    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.06, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x39ff74, emissive: 0x39ff74, emissiveIntensity: 2.2 }),
    );
    led.position.set(0.84, -0.32, 0.75);
    crtGroup.add(led);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.28, 16), beigeMat);
    neck.position.set(0, -0.58, 0.12);
    crtGroup.add(neck);

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.25), beigeMat);
    base.position.set(0, -0.76, 0.15);
    crtGroup.add(base);

    const kb = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 0.72), beigeMat);
    kb.position.set(0, -0.74, 1.38);
    kb.rotation.x = 0.08;
    crtGroup.add(kb);

    const keycapBlock = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.06, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.7 }),
    );
    keycapBlock.position.set(0, -0.66, 1.38);
    keycapBlock.rotation.x = 0.08;
    crtGroup.add(keycapBlock);

    crtGroup.position.y = 0.1;
    group.add(crtGroup);

    updateFn = (elapsed) => {
      crtGroup.position.y = 0.1 + Math.sin(elapsed * 1.4) * 0.07;
    };
  } else if (modelId === 'crystal-island') {
    const island = new THREE.Group();
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x6c757d, roughness: 0.9, flatShading: true });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x2ec4b6, roughness: 0.75, flatShading: true });
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x5ce1e6,
      emissive: 0x0a6c74,
      emissiveIntensity: 0.9,
      roughness: 0.12,
      metalness: 0.15,
      flatShading: true,
    });

    const baseRock = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.8, 7), rockMat);
    baseRock.rotation.x = Math.PI;
    baseRock.position.y = -0.75;
    island.add(baseRock);

    const turf = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.5, 0.28, 7), grassMat);
    turf.position.y = 0.22;
    island.add(turf);

    const mainCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), crystalMat);
    mainCrystal.scale.set(0.72, 1.85, 0.72);
    mainCrystal.position.set(0, 1.25, 0);
    island.add(mainCrystal);

    [
      [-0.78, 0.65, 0.42, 0.36, 0.25],
      [0.72, 0.58, -0.35, 0.32, -0.3],
      [0.35, 0.56, 0.75, 0.28, 0.18],
    ].forEach(([x, y, z, sc, tilt]) => {
      const c = new THREE.Mesh(new THREE.OctahedronGeometry(sc, 0), crystalMat);
      c.scale.set(0.7, 1.65, 0.7);
      c.position.set(x, y, z);
      c.rotation.z = tilt;
      island.add(c);
    });

    const haloGroup = new THREE.Group();
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xff99e6,
      emissive: 0x5a189a,
      emissiveIntensity: 0.7,
      flatShading: true,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.TetrahedronGeometry(0.18, 0), shardMat);
      shard.position.set(Math.cos(a) * 1.9, 0.6 + Math.sin(a * 2) * 0.35, Math.sin(a) * 1.9);
      haloGroup.add(shard);
    }
    island.add(haloGroup);

    const starPositions = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      const r = 2.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xb8fff9, size: 0.06, transparent: true, opacity: 0.85 }),
    );
    group.add(stars);
    group.add(island);

    updateFn = (elapsed) => {
      island.position.y = Math.sin(elapsed * 1.2) * 0.14;
      mainCrystal.rotation.y = elapsed * 0.6;
      haloGroup.rotation.y = -elapsed * 0.55;
      stars.rotation.y = elapsed * 0.08;
    };
  } else {
    const uniforms = { uTime: { value: 0 } };
    const shaderMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vec3 p = position;
          float wave = sin(p.x * 3.5 + uTime * 2.1) * cos(p.y * 3.5 + uTime * 1.7) * sin(p.z * 3.5 + uTime * 1.4);
          p += normal * wave * 0.22;
          vNormal = normalize(normalMatrix * normal);
          vPos = p;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vPos;
        void main() {
          vec3 n = normalize(vNormal);
          float fresnel = pow(1.0 - abs(dot(n, vec3(0.0, 0.0, 1.0))), 2.2);
          vec3 base = 0.52 + 0.48 * cos(uTime * 0.9 + vPos.xyx * 1.8 + vec3(0.0, 2.1, 4.2));
          vec3 col = mix(base, vec3(0.45, 1.0, 0.95), fresnel * 0.65);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 5), shaderMat);
    group.add(orb);

    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.68, 1),
      new THREE.MeshBasicMaterial({ color: 0x7fffe8, wireframe: true, transparent: true, opacity: 0.4 }),
    );
    group.add(cage);

    updateFn = (elapsed) => {
      uniforms.uTime.value = elapsed;
      orb.rotation.y = elapsed * 0.35;
      cage.rotation.y = -elapsed * 0.25;
      cage.rotation.x = elapsed * 0.18;
    };
  }

  return { group, updateFn };
}

export default function Studio3DApp({ initialModelId = 'chrome-knot' }) {
  const [modelId, setModelId] = useState(initialModelId);
  const [customModel, setCustomModel] = useState(null); // { name, file, animated }
  const [renderMode, setRenderMode] = useState('shaded'); // shaded | wireframe | normals | ps1
  const [lightingPreset, setLightingPreset] = useState('studio'); // studio | cyber | sunset
  const [autoSpin, setAutoSpin] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [triCount, setTriCount] = useState(0);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [loadStatus, setLoadStatus] = useState('');
  const [flashKey, setFlashKey] = useState(0);

  const containerRef = useRef(null);
  const fileInputRef = useRef(null);
  const engineRef = useRef(null);
  const autoSpinRef = useRef(autoSpin);

  useEffect(() => {
    setCustomModel(null);
    setModelId(initialModelId);
  }, [initialModelId]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
    if (engineRef.current?.controls) {
      engineRef.current.controls.autoRotate = autoSpin;
    }
  }, [autoSpin]);

  // Initialize Three.js WebGLRenderer once per window mount
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 480, container.clientHeight || 300, false);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101626);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(
      45,
      (container.clientWidth || 480) / (container.clientHeight || 300),
      0.1,
      100,
    );
    camera.position.copy(CAMERA_PRESETS.iso);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.8;
    controls.maxDistance = 12;
    controls.autoRotate = autoSpinRef.current;
    controls.autoRotateSpeed = 1.6;

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5ce1e6, 1.3);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const grid = new THREE.GridHelper(10, 14, 0x2ec4b6, 0x1f364d);
    grid.position.y = -1.55;
    scene.add(grid);

    const axes = new THREE.AxesHelper(1.2);
    axes.position.set(-2.3, -1.52, -2.3);
    scene.add(axes);

    const normalOverrideMat = new THREE.MeshNormalMaterial({ flatShading: false });
    const timer = new THREE.Timer();
    timer.connect(document);

    const engine = {
      renderer,
      scene,
      camera,
      controls,
      hemiLight,
      keyLight,
      rimLight,
      grid,
      axes,
      normalOverrideMat,
      currentModel: null,
      updateModelFn: null,
      mixer: null,
      camTargetPos: null,
      ps1Mode: false,
    };
    engineRef.current = engine;

    const onControlStart = () => {
      engine.camTargetPos = null;
    };
    controls.addEventListener('start', onControlStart);

    const resizeToContainer = () => {
      const w = Math.max(120, container.clientWidth);
      const h = Math.max(120, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dpr = engine.ps1Mode ? 0.3 : Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
    };

    engine.resizeToContainer = resizeToContainer;
    const ro = new ResizeObserver(resizeToContainer);
    ro.observe(container);

    const originVec = new THREE.Vector3(0, 0, 0);

    renderer.setAnimationLoop(() => {
      timer.update();
      const delta = timer.getDelta();
      const elapsed = timer.getElapsed();

      if (engine.mixer) {
        engine.mixer.update(delta);
      }
      if (engine.updateModelFn) {
        engine.updateModelFn(elapsed);
      }
      if (engine.camTargetPos) {
        camera.position.lerp(engine.camTargetPos, 0.14);
        controls.target.lerp(originVec, 0.14);
        if (camera.position.distanceTo(engine.camTargetPos) < 0.03) {
          camera.position.copy(engine.camTargetPos);
          engine.camTargetPos = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      renderer.setAnimationLoop(null);
      timer.dispose();
      controls.dispose();
      if (engine.currentModel) {
        scene.remove(engine.currentModel);
        disposeObjectTree(engine.currentModel);
      }
      normalOverrideMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      engineRef.current = null;
    };
  }, []);

  // Swap built-in procedural 3D model when modelId changes and no custom model is active
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || customModel) return;

    if (engine.currentModel) {
      engine.scene.remove(engine.currentModel);
      disposeObjectTree(engine.currentModel);
    }
    engine.mixer = null;

    const { group, updateFn } = buildShowcaseModel(modelId);
    engine.currentModel = group;
    engine.updateModelFn = updateFn;
    engine.scene.add(group);
    setTriCount(countTriangles(group));
  }, [modelId, customModel]);

  // Apply render mode (shaded / wireframe / normals / ps1)
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    engine.ps1Mode = renderMode === 'ps1';
    engine.resizeToContainer?.();
    engine.scene.overrideMaterial = renderMode === 'normals' ? engine.normalOverrideMat : null;

    if (engine.currentModel) {
      engine.currentModel.traverse((obj) => {
        if (obj.isMesh && obj.material && !obj.material.isShaderMaterial) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if ('wireframe' in m) {
              if (
                !customModel &&
                modelId === 'plasma-orb' &&
                obj.geometry.type === 'IcosahedronGeometry' &&
                obj.geometry.parameters?.detail === 1
              ) {
                m.wireframe = true;
              } else {
                m.wireframe = renderMode === 'wireframe';
              }
            }
          });
        }
      });
    }
  }, [renderMode, modelId, customModel]);

  // Apply lighting presets
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    if (lightingPreset === 'studio') {
      engine.scene.background = new THREE.Color(0x101626);
      engine.keyLight.color.setHex(0xffffff);
      engine.keyLight.intensity = 2.2;
      engine.rimLight.color.setHex(0x5ce1e6);
      engine.rimLight.intensity = 1.35;
      engine.hemiLight.color.setHex(0xdbeafe);
      engine.hemiLight.groundColor.setHex(0x1e293b);
    } else if (lightingPreset === 'cyber') {
      engine.scene.background = new THREE.Color(0x0c061d);
      engine.keyLight.color.setHex(0xff33cc);
      engine.keyLight.intensity = 2.6;
      engine.rimLight.color.setHex(0x00f5ff);
      engine.rimLight.intensity = 2.4;
      engine.hemiLight.color.setHex(0x7209b7);
      engine.hemiLight.groundColor.setHex(0x090418);
    } else {
      engine.scene.background = new THREE.Color(0x1d1124);
      engine.keyLight.color.setHex(0xff9e64);
      engine.keyLight.intensity = 2.5;
      engine.rimLight.color.setHex(0xb5179e);
      engine.rimLight.intensity = 1.7;
      engine.hemiLight.color.setHex(0xffd166);
      engine.hemiLight.groundColor.setHex(0x240046);
    }
  }, [lightingPreset]);

  // Toggle grid visibility
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.grid.visible = showGrid;
    engine.axes.visible = showGrid;
  }, [showGrid]);

  const handleLoadGlbFile = async (file) => {
    const engine = engineRef.current;
    if (!engine || !file) return;

    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.glb') && !lower.endsWith('.gltf')) {
      playError();
      setLoadStatus('Please drop a .glb or .gltf 3D model file.');
      setTimeout(() => setLoadStatus(''), 3000);
      return;
    }

    setLoadStatus(`Loading ${file.name}...`);
    const url = URL.createObjectURL(file);
    try {
      const loader = new GLTFLoader();
      const gltf = await loader.loadAsync(url);

      if (engine.currentModel) {
        engine.scene.remove(engine.currentModel);
        disposeObjectTree(engine.currentModel);
      }

      const wrapper = new THREE.Group();
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.5 / maxDim;

      root.position.sub(center).multiplyScalar(scale);
      root.scale.setScalar(scale);
      wrapper.add(root);

      engine.currentModel = wrapper;
      engine.updateModelFn = null;
      engine.mixer = null;

      if (gltf.animations && gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(root);
        mixer.clipAction(gltf.animations[0]).play();
        engine.mixer = mixer;
      }

      engine.scene.add(wrapper);
      engine.camTargetPos = CAMERA_PRESETS.iso.clone();
      setTriCount(countTriangles(wrapper));
      setCustomModel({
        name: file.name.replace(/\.(glb|gltf)$/i, ''),
        file: file.name,
        animated: Boolean(gltf.animations?.length),
      });
      setLoadStatus('');
      playWindowOpen();
    } catch {
      playError();
      setLoadStatus(`Could not parse "${file.name}". Try a binary .glb model.`);
      setTimeout(() => setLoadStatus(''), 3500);
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const handleSnapCamera = (presetKey) => {
    playClick();
    const engine = engineRef.current;
    const target = CAMERA_PRESETS[presetKey];
    if (engine && target) {
      engine.camTargetPos = target.clone();
    }
  };

  const handleSaveSnapshot = () => {
    const engine = engineRef.current;
    if (!engine) return;
    playClick();
    engine.renderer.render(engine.scene, engine.camera);
    const dataUrl = engine.renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    const baseName = customModel ? customModel.name : modelId;
    a.download = `${baseName}-render.png`;
    a.href = dataUrl;
    a.click();
    setFlashKey((k) => k + 1);
  };

  const activeMeta = customModel
    ? {
        name: customModel.name,
        file: customModel.file,
        tools: customModel.animated ? 'Custom GLB • Animated' : 'Custom GLB • Local Drop',
        description: 'Custom 3D model inspected live in Three.js with studio PMREM reflections.',
      }
    : MODELS_3D.find((m) => m.id === modelId) || MODELS_3D[0];

  return (
    <>
      <div className="studio-toolbar">
        <div className="studio-group">
          <span className="studio-group-label">SCENE:</span>
          {MODELS_3D.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`win-btn ${!customModel && modelId === m.id ? 'is-active' : ''}`}
              style={{ minHeight: '21px', padding: '1px 7px', fontSize: '11px' }}
              onClick={() => {
                playClick();
                setCustomModel(null);
                setModelId(m.id);
              }}
            >
              {m.shortLabel || m.name.split(' ')[0]}
            </button>
          ))}
          <button
            type="button"
            className={`win-btn ${customModel ? 'is-active' : 'win-btn-primary'}`}
            style={{ minHeight: '21px', padding: '1px 7px', fontSize: '11px' }}
            title="Import a local .glb or .gltf 3D model"
            onClick={() => {
              playClick();
              fileInputRef.current?.click();
            }}
          >
            + .GLB
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleLoadGlbFile(file);
              e.target.value = '';
            }}
          />
        </div>

        <div className="studio-group">
          <span className="studio-group-label">VIEW:</span>
          {[
            { id: 'shaded', label: 'Shaded' },
            { id: 'wireframe', label: 'Wire' },
            { id: 'normals', label: 'Norm' },
            { id: 'ps1', label: 'PS1' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`win-btn ${renderMode === mode.id ? 'is-active' : ''}`}
              style={{ minHeight: '21px', padding: '1px 6px', fontSize: '11px' }}
              onClick={() => {
                playClick();
                setRenderMode(mode.id);
              }}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="studio-group">
          <span className="studio-group-label">CAM:</span>
          {['iso', 'front', 'top', 'side'].map((cam) => (
            <button
              key={cam}
              type="button"
              className="win-btn"
              style={{ minHeight: '21px', padding: '1px 6px', fontSize: '10.5px', textTransform: 'capitalize' }}
              onClick={() => handleSnapCamera(cam)}
            >
              {cam}
            </button>
          ))}
        </div>

        <div className="studio-group">
          <span className="studio-group-label">LIGHT:</span>
          {['studio', 'cyber', 'sunset'].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`win-btn ${lightingPreset === preset ? 'is-active' : ''}`}
              style={{ minHeight: '21px', padding: '1px 6px', fontSize: '11px', textTransform: 'capitalize' }}
              onClick={() => {
                playClick();
                setLightingPreset(preset);
              }}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="studio-group">
          <button
            type="button"
            className={`win-btn ${autoSpin ? 'is-active' : ''}`}
            style={{ minHeight: '21px', padding: '1px 6px', fontSize: '11px' }}
            onClick={() => {
              playClick();
              setAutoSpin((s) => !s);
            }}
          >
            Spin
          </button>
          <button
            type="button"
            className={`win-btn ${showGrid ? 'is-active' : ''}`}
            style={{ minHeight: '21px', padding: '1px 6px', fontSize: '11px' }}
            onClick={() => {
              playClick();
              setShowGrid((g) => !g);
            }}
          >
            Grid
          </button>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '21px', padding: '1px 7px', fontSize: '11px' }}
            title="Save a PNG snapshot of the current 3D view"
            onClick={handleSaveSnapshot}
          >
            Snap PNG
          </button>
        </div>
      </div>

      <div
        className={`studio-canvas-shell bevel-in ${renderMode === 'ps1' ? 'ps1-mode' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDraggingFile(false);
          const file = e.dataTransfer?.files?.[0];
          if (file) handleLoadGlbFile(file);
        }}
      >
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        <div className="studio-hud-top">
          <div>OBJ: {activeMeta.file}</div>
          <div>TRIS: {triCount.toLocaleString()} // MODE: {renderMode.toUpperCase()}</div>
          <div>RIG: {lightingPreset.toUpperCase()} • THREE.JS WEBGL</div>
          {loadStatus && <div style={{ color: '#ffbe0b', marginTop: '4px' }}>{loadStatus}</div>}
        </div>
        <div className="studio-hud-hint">Drag to orbit • Scroll to zoom • Drop .GLB file</div>

        {isDraggingFile && (
          <div className="studio-drop-overlay">
            <span>DROP .GLB / .GLTF MODEL TO INSPECT</span>
            <span style={{ fontSize: '11px', opacity: 0.85 }}>Auto-centered &amp; studio-lit in Three.js</span>
          </div>
        )}

        {flashKey > 0 && <div key={flashKey} className="studio-shutter-flash" />}
      </div>

      <div className="studio-info-bar">
        <div>
          <strong>{activeMeta.name}</strong> — {activeMeta.description}
        </div>
        <span className="retro-chip" style={{ flexShrink: 0 }}>
          {activeMeta.tools}
        </span>
      </div>
    </>
  );
}
