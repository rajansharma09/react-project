import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const colors = {
  shell: 0x1c4058,
  panel: 0x2a566d,
  darkMetal: 0x142a3b,
  metal: 0x9dc4d3,
  porcelain: 0xd5e7e8,
  cyan: 0x56e8f4,
  blue: 0x378bff,
  violet: 0x8c7bff,
};

function addBox(parent, size, position, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function addCylinder(parent, topRadius, bottomRadius, height, position, material, segments = 16) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(topRadius, bottomRadius, height, segments),
    material
  );
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function addBus(parent, points, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.025, 8, false), material);
  parent.add(mesh);
}

function buildTransformer(group) {
  const shell = new THREE.MeshStandardMaterial({ color: colors.shell, metalness: 0.58, roughness: 0.34 });
  const panel = new THREE.MeshStandardMaterial({ color: colors.panel, metalness: 0.56, roughness: 0.3 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: colors.darkMetal, metalness: 0.78, roughness: 0.27 });
  const metal = new THREE.MeshStandardMaterial({ color: colors.metal, metalness: 0.82, roughness: 0.24 });
  const porcelain = new THREE.MeshStandardMaterial({ color: colors.porcelain, metalness: 0.12, roughness: 0.26 });
  const phaseMaterials = [colors.cyan, colors.blue, colors.violet].map((color) => new THREE.MeshStandardMaterial({
    color,
    metalness: 0.56,
    roughness: 0.25,
    emissive: color,
    emissiveIntensity: 0.52,
  }));
  const circuitMaterial = new THREE.LineBasicMaterial({ color: colors.cyan, transparent: true, opacity: 0.35 });

  addBox(group, [3.9, 0.14, 2.45], [0, 0.16, 0], darkMetal);
  addBox(group, [3.48, 0.1, 2.04], [0, 0.27, 0], panel);
  addBox(group, [2.28, 1.36, 1.46], [0, 1.08, 0.1], shell);
  addBox(group, [2.42, 0.12, 1.58], [0, 1.82, 0.1], metal);
  addBox(group, [2.46, 0.13, 1.62], [0, 0.38, 0.1], darkMetal);

  const tankEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.28, 1.36, 1.46), 15),
    new THREE.LineBasicMaterial({ color: colors.cyan, transparent: true, opacity: 0.34 })
  );
  tankEdges.position.set(0, 1.08, 0.1);
  group.add(tankEdges);

  for (const x of [-0.86, 0.86]) {
    addBox(group, [0.2, 0.94, 1.1], [x * 1.47, 1.08, 0.1], panel);
  }

  const finGeometry = new THREE.BoxGeometry(0.06, 0.84, 0.075);
  const fins = new THREE.InstancedMesh(finGeometry, metal, 20);
  const finMatrix = new THREE.Object3D();
  let finIndex = 0;
  for (const side of [-1, 1]) {
    for (let index = 0; index < 10; index += 1) {
      finMatrix.position.set(side * 1.37, 1.08, -0.38 + index * 0.105);
      finMatrix.updateMatrix();
      fins.setMatrixAt(finIndex, finMatrix.matrix);
      finIndex += 1;
    }
  }
  group.add(fins);

  for (const x of [-0.74, 0, 0.74]) {
    const positionX = x;
    addCylinder(group, 0.12, 0.15, 0.08, [positionX, 1.91, 0.1], darkMetal);
    addCylinder(group, 0.075, 0.12, 0.46, [positionX, 2.17, 0.1], porcelain, 14);
    for (let ring = 0; ring < 3; ring += 1) {
      addCylinder(group, 0.13, 0.13, 0.045, [positionX, 2.0 + ring * 0.12, 0.1], porcelain, 14);
    }
    addCylinder(group, 0.045, 0.07, 0.14, [positionX, 2.47, 0.1], metal, 12);
  }

  for (const x of [-1.52, 0, 1.52]) {
    addBox(group, [0.1, 1.28, 0.1], [x, 2.48, -0.62], darkMetal);
    addCylinder(group, 0.13, 0.15, 0.11, [x, 2.66, -0.62], porcelain);
    addCylinder(group, 0.11, 0.13, 0.11, [x, 2.82, -0.62], porcelain);
    addCylinder(group, 0.09, 0.11, 0.1, [x, 2.97, -0.62], porcelain);
  }

  const phases = [colors.cyan, colors.blue, colors.violet];
  const busbars = [];
  phases.forEach((color, index) => {
    const y = 3.13 - index * 0.17;
    const material = phaseMaterials[index];
    addBus(group, [
      [-1.52, y, -0.62],
      [-0.95, y + 0.08, -0.42],
      [0, y + 0.08, -0.42],
      [0.95, y + 0.08, -0.42],
      [1.52, y, -0.62],
    ], material);
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 8),
      new THREE.MeshBasicMaterial({ color, toneMapped: false })
    );
    particle.position.set(-1.35, y + 0.075, -0.42);
    group.add(particle);
    busbars.push({ particle, y, phase: index * 2.1, color });
  });

  for (let index = 0; index < 4; index += 1) {
    const x = -1.32 + index * 0.88;
    const points = [
      [x - 0.16, 0.331, -0.73],
      [x - 0.16, 0.331, 0.73],
      [x + 0.16, 0.331, 0.73],
      [x + 0.16, 0.331, -0.73],
    ].map(([px, py, pz]) => new THREE.Vector3(px, py, pz));
    group.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      circuitMaterial
    ));
  }

  const haloMaterial = new THREE.MeshBasicMaterial({
    color: colors.cyan,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.012, 5, 72), haloMaterial);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 0.245;
  halo.scale.set(1, 0.66, 1);
  group.add(halo);

  return { busbars };
}

export default function HeroPowerScene({ interactionRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !coarsePointer,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.warn('3D hero visual unavailable; using the static hero image.', error);
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarsePointer ? 1 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(5.5, 4.2, 7.3);
    camera.lookAt(0, 1.45, 0);

    scene.add(new THREE.HemisphereLight(0xbdeeff, 0x07121d, 2.1));

    const keyLight = new THREE.DirectionalLight(0xd8f4ff, 3.4);
    keyLight.position.set(-4, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x37cfff, 23, 12, 2);
    rimLight.position.set(3.2, 3.6, -2.4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x697bff, 12, 10, 2);
    fillLight.position.set(-3.5, 1.8, 3);
    scene.add(fillLight);

    const grid = new THREE.GridHelper(8, 20, 0x1b819b, 0x16506c);
    grid.position.y = 0.12;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    scene.add(grid);

    const model = new THREE.Group();
    scene.add(model);
    const { busbars } = buildTransformer(model);

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let lastFrame = 0;
    let disposed = false;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      const bounds = mount.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width < 600 ? 43 : 36;
      camera.position.set(width < 600 ? 5.8 : 5.5, width < 600 ? 4.7 : 4.2, width < 600 ? 8.2 : 7.3);
      camera.lookAt(0, 1.45, 0);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const renderFrame = (now) => {
      rafId = 0;
      if (disposed || !visible || document.hidden) return;

      if (coarsePointer && now - lastFrame < 1000 / 30) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const time = now * 0.001;
      const easing = coarsePointer ? 0.055 : 0.08;
      pointer.x += (pointer.targetX - pointer.x) * easing;
      pointer.y += (pointer.targetY - pointer.y) * easing;
      model.rotation.y = Math.sin(time * 0.22) * 0.045 + pointer.x * 0.14;
      model.rotation.x = -0.035 - pointer.y * 0.08;
      model.position.y = Math.sin(time * 0.68) * 0.035;

      busbars.forEach(({ particle, y, phase }, index) => {
        const progress = (time * 0.24 + phase) % 1;
        particle.position.set(-1.35 + progress * 2.7, y + 0.075, -0.42);
        particle.scale.setScalar(0.8 + Math.sin(time * 2 + index) * 0.18);
      });

      renderer.render(scene, camera);
      lastFrame = now;
      rafId = requestAnimationFrame(renderFrame);
    };

    const startAnimation = () => {
      if (!reducedMotion && visible && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopAnimation = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const handleVisibility = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    const interaction = interactionRef?.current;
    const handlePointerMove = (event) => {
      if (coarsePointer || reducedMotion || !interaction) return;
      const bounds = interaction.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    };
    const resetPointer = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    interaction?.addEventListener('pointermove', handlePointerMove, { passive: true });
    interaction?.addEventListener('pointerleave', resetPointer);
    document.addEventListener('visibilitychange', handleVisibility);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startAnimation();
      else stopAnimation();
    }, { rootMargin: '80px' });
    visibilityObserver.observe(mount);
    startAnimation();

    return () => {
      disposed = true;
      stopAnimation();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      interaction?.removeEventListener('pointermove', handlePointerMove);
      interaction?.removeEventListener('pointerleave', resetPointer);
      const geometries = new Set();
      const sceneMaterials = new Set();
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) {
          const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
          objectMaterials.forEach((material) => sceneMaterials.add(material));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      sceneMaterials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [interactionRef]);

  return <div className="hero-power-scene" ref={mountRef} />;
}
