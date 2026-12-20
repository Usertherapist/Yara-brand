import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RotateCcw, ArrowUpRight, MapPin } from 'lucide-react';
import { YARA_PATHS } from './YaraMark';

const CLINIC_LAT = '35.6523° N';
const CLINIC_LNG = '51.4224° E';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=35.652293,51.422392';
const NESHAN_URL = 'https://neshan.org/maps/places/6342213642_9704644';

const LOGO_SVG_RAW = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="${YARA_PATHS.heartTorso}" fill="#CC3E2F" />
  <path d="${YARA_PATHS.rightHead}" fill="#0192D3" />
  <path d="${YARA_PATHS.leftHead}" fill="#0192D3" />
  <path d="${YARA_PATHS.abstractTorso}" fill="#0192D3" />
</svg>`;

export const TehranMap3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 520;

    // Scene — crisp architectural white maquette
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAFBFD');
    scene.fog = new THREE.FogExp2('#FAFBFD', 0.022);

    // Camera
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 200);
    const defaultPos = new THREE.Vector3(14.5, 13.5, 16.5);
    camera.position.copy(defaultPos);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.25;
    controls.minPolarAngle = Math.PI / 7;
    controls.minDistance = 9;
    controls.maxDistance = 34;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;
    controls.target.set(0, 1.2, 0);

    const stopAutoRotate = () => {
      controls.autoRotate = false;
    };
    controls.addEventListener('start', stopAutoRotate);

    resetFnRef.current = () => {
      camera.position.copy(defaultPos);
      controls.target.set(0, 1.2, 0);
      controls.autoRotate = true;
      controls.update();
    };

    // Lighting — soft gallery daylight
    const ambientLight = new THREE.AmbientLight('#FFFFFF', 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.15);
    keyLight.position.set(16, 26, 14);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 5;
    keyLight.shadow.camera.far = 70;
    const d = 22;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#E0F2FE', 0.45);
    fillLight.position.set(-14, 12, -10);
    scene.add(fillLight);

    // Base architectural plane
    const groundGeo = new THREE.PlaneGeometry(120, 120);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#FAFBFD',
      roughness: 0.95,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Subtle architectural grid
    const gridHelper = new THREE.GridHelper(64, 32, '#E2E8F0', '#EEF1F5');
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // Stylized Tehran arterial corridors (Be'sat Hwy E-W + N. Bokharaei N-S + Javad Zarei)
    const roadMat = new THREE.MeshBasicMaterial({ color: '#E8EDF2' });
    const besatHwy = new THREE.Mesh(new THREE.PlaneGeometry(60, 2.2), roadMat);
    besatHwy.rotation.x = -Math.PI / 2;
    besatHwy.position.set(0, 0.02, -4.6);
    scene.add(besatHwy);

    const bokharaeiSt = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 60), roadMat);
    bokharaeiSt.rotation.x = -Math.PI / 2;
    bokharaeiSt.position.set(-2.6, 0.02, 0);
    scene.add(bokharaeiSt);

    const zareiSt = new THREE.Mesh(new THREE.PlaneGeometry(34, 1.1), roadMat);
    zareiSt.rotation.x = -Math.PI / 2;
    zareiSt.position.set(2, 0.02, 0.6);
    scene.add(zareiSt);

    // Subtle Yara Blue accent line tracing the route to clinic
    const routePts = [
      new THREE.Vector3(-18, 0.04, -4.6),
      new THREE.Vector3(-2.6, 0.04, -4.6),
      new THREE.Vector3(-2.6, 0.04, 0.6),
      new THREE.Vector3(0, 0.04, 0.6),
      new THREE.Vector3(0, 0.04, 0),
    ];
    const routeGeo = new THREE.BufferGeometry().setFromPoints(routePts);
    const routeLine = new THREE.Line(
      routeGeo,
      new THREE.LineBasicMaterial({ color: '#0192D3', transparent: true, opacity: 0.65 })
    );
    scene.add(routeLine);

    // Procedural minimalist white urban blocks (Bagh Azari neighborhood maquette)
    const buildingMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.85,
      metalness: 0.02,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#DFE5EC',
      transparent: true,
      opacity: 0.85,
    });

    // Deterministic pseudo-random generator for clean, reproducible city layout
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const cityGroup = new THREE.Group();
    for (let gx = -16; gx <= 16; gx += 2.2) {
      for (let gz = -16; gz <= 16; gz += 2.2) {
        const dist = Math.hypot(gx, gz);
        // Keep central clinic plaza and arterial roads clear
        if (dist < 2.6 || dist > 17.5) continue;
        if (Math.abs(gz - -4.6) < 1.8) continue;
        if (Math.abs(gx - -2.6) < 1.5) continue;
        if (Math.abs(gz - 0.6) < 1.1 && gx > -3 && gx < 14) continue;
        if (rand() < 0.22) continue;

        const bw = 1.0 + rand() * 0.9;
        const bd = 1.0 + rand() * 0.9;
        const bh = 0.45 + rand() * (dist < 8 ? 2.1 : 1.4);

        const geo = new THREE.BoxGeometry(bw, bh, bd);
        const mesh = new THREE.Mesh(geo, buildingMat);
        mesh.position.set(gx + (rand() - 0.5) * 0.4, bh / 2, gz + (rand() - 0.5) * 0.4);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edges = new THREE.EdgesGeometry(geo);
        const line = new THREE.LineSegments(edges, edgeMat);
        mesh.add(line);

        cityGroup.add(mesh);
      }
    }
    scene.add(cityGroup);

    // Central Clinic Plinth
    const plinthGeo = new THREE.CylinderGeometry(1.7, 1.85, 0.28, 48);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.5,
      metalness: 0.05,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.set(0, 0.14, 0);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    scene.add(plinth);

    // Pulsing Beacon Ring on the ground
    const ringGeo = new THREE.RingGeometry(1.85, 2.02, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#0192D3',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const pulseRing = new THREE.Mesh(ringGeo, ringMat);
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.set(0, 0.03, 0);
    scene.add(pulseRing);

    // Extruded 3D Yara Rehab Brand Mark Landmark
    const loader = new SVGLoader();
    const svgData = loader.parse(LOGO_SVG_RAW);
    const markGroup = new THREE.Group();

    svgData.paths.forEach((path) => {
      const fillHex = path.userData?.style?.fill || '#0192D3';
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(fillHex),
        roughness: 0.35,
        metalness: 0.08,
      });

      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
          depth: 5.5,
          bevelEnabled: true,
          bevelThickness: 0.8,
          bevelSize: 0.5,
          bevelSegments: 4,
          curveSegments: 24,
        });
        const mesh = new THREE.Mesh(extrudeGeo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        markGroup.add(mesh);
      });
    });

    // Center & scale the SVG extrusion
    const box = new THREE.Box3().setFromObject(markGroup);
    const center = box.getCenter(new THREE.Vector3());
    markGroup.children.forEach((child) => {
      child.position.sub(center);
    });

    const markPivot = new THREE.Group();
    markGroup.scale.set(0.052, -0.052, 0.052);
    markPivot.add(markGroup);
    markPivot.position.set(0, 2.45, 0);
    scene.add(markPivot);

    // Thin vertical pin stem connecting plinth to hovering mark
    const stemGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.0, 12);
    const stemMat = new THREE.MeshBasicMaterial({ color: '#CBD5E1' });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.set(0, 0.72, 0);
    scene.add(stem);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle levitation & subtle rotation of the 3D Yara mark
      markPivot.position.y = 2.45 + Math.sin(t * 1.6) * 0.14;
      markPivot.rotation.y = Math.sin(t * 0.5) * 0.28;

      // Soft pulsing beacon
      const pulse = (t * 0.55) % 1;
      const scale = 1 + pulse * 1.35;
      pulseRing.scale.set(scale, scale, 1);
      ringMat.opacity = (1 - pulse) * 0.4;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Responsive resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', stopAutoRotate);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-[580px] rounded-2xl overflow-hidden border border-[#EAECEF] bg-[#FAFBFD]">
      {/* 3D Canvas Container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-Left Minimal Coordinates Pill */}
      <div className="absolute top-5 left-5 flex items-center gap-2.5 bg-white/90 backdrop-blur-md border border-[#EAECEF] rounded-full px-3.5 py-1.5 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#CC3E2F]" />
        <span className="font-mono text-[11px] tracking-wide text-[#111315] tabular">
          {CLINIC_LAT} · {CLINIC_LNG}
        </span>
      </div>

      {/* Top-Right Reset View Control */}
      <button
        type="button"
        onClick={() => resetFnRef.current?.()}
        className="absolute top-5 right-5 inline-flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-[#EAECEF] hover:border-[#111315] rounded-full px-3 py-1.5 text-[11px] font-mono text-[#374151] hover:text-[#111315] transition-colors"
        title="Reset camera view"
      >
        <RotateCcw className="w-3 h-3" />
        Reset
      </button>

      {/* Bottom-Left Clean Floating Location Card */}
      <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm bg-white/92 backdrop-blur-md border border-[#EAECEF] rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0192D3] mb-2">
          <MapPin className="w-3.5 h-3.5" />
          South &amp; Central Tehran
        </div>
        <h3 className="text-base font-medium text-[#111315] tracking-tight">
          Yara Rehabilitation Center
        </h3>
        <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
          Bagh Azari · Be&apos;sat Hwy, N. Bokharaei, Javad Zarei St, No. 211
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#F1F3F5] flex items-center gap-4">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#111315] hover:text-[#0192D3] transition-colors"
          >
            Google Maps
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <span className="text-[#E5E7EB]">/</span>
          <a
            href={NESHAN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#111315] hover:text-[#0192D3] transition-colors"
          >
            Neshan
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Subtle interaction hint bottom-right (desktop) */}
      <div className="hidden md:flex absolute bottom-5 right-5 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] pointer-events-none">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
};
