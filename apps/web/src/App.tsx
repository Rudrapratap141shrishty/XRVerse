import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function App() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [status, setStatus] = useState("3D scene ready");
  const [vrSupported, setVrSupported] = useState(false);
  const [arSupported, setArSupported] = useState(false);

  useEffect(() => {
    let renderer: THREE.WebGLRenderer;
    let frame = 0;
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#101827");
    scene.fog = new THREE.Fog("#101827", 8, 24);

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 1.8, 6);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    rendererRef.current = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.xr.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x26334d, 2));
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(3, 6, 4);
    scene.add(key);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: 0x26334d, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1;
    scene.add(floor);

    const grid = new THREE.GridHelper(30, 30, 0x5eead4, 0x334155);
    grid.position.y = -0.98;
    scene.add(grid);

    const geometry = new THREE.IcosahedronGeometry(0.85, 1);
    const material = new THREE.MeshStandardMaterial({
      color: 0x5eead4, metalness: 0.25, roughness: 0.25
    });
    const orb = new THREE.Mesh(geometry, material);
    orb.position.set(0, 0.6, 0);
    scene.add(orb);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.025, 12, 100),
      new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x25256b })
    );
    ring.position.copy(orb.position);
    ring.rotation.x = Math.PI / 2.8;
    scene.add(ring);

    const cubes: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.35, 0.35, 0.35),
        new THREE.MeshStandardMaterial({ color: i % 2 ? 0x818cf8 : 0xf59e0b })
      );
      const angle = (i / 7) * Math.PI * 2;
      cube.position.set(Math.cos(angle) * 2.5, 0.15, Math.sin(angle) * 2.5);
      scene.add(cube);
      cubes.push(cube);
    }

    const resize = () => {
      const width = mount.clientWidth || 800;
      const height = mount.clientHeight || 500;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    renderer.setAnimationLoop((time) => {
      orb.rotation.y = time * 0.00035;
      orb.rotation.x = time * 0.0002;
      ring.rotation.z = time * 0.00025;
      cubes.forEach((cube, i) => {
        cube.rotation.x += 0.003 + i * 0.0002;
        cube.rotation.y += 0.004;
      });
      renderer.render(scene, camera);
    });

    if ("xr" in navigator) {
      const xr = (navigator as Navigator & { xr?: {
        isSessionSupported: (mode: string) => Promise<boolean>
      }}).xr;
      xr?.isSessionSupported("immersive-vr").then(setVrSupported).catch(() => {});
      xr?.isSessionSupported("immersive-ar").then(setArSupported).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      rendererRef.current = null;
      mount.removeChild(renderer.domElement);
    };
  }, []);

  async function startSession(mode: "immersive-vr" | "immersive-ar") {
    const xr = (navigator as Navigator & { xr?: {
      requestSession: (mode: string, options?: object) => Promise<XRSession>
    }}).xr;
    if (!xr) {
      setStatus("WebXR is not available in this browser/device.");
      return;
    }
    try {
      const options = mode === "immersive-ar"
        ? { requiredFeatures: ["hit-test"], optionalFeatures: ["dom-overlay"], domOverlay: { root: document.body } }
        : { optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"] };
      const session = await xr.requestSession(mode, options);
      const renderer = rendererRef.current;
      if (!renderer) {
        await session.end();
        throw new Error("3D renderer is not ready.");
      }
      await renderer.xr.setSession(session);
      setStatus(`${mode} session started. End it from the headset/browser controls.`);
      session.addEventListener("end", () => setStatus("XR session ended."));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not start XR session.");
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">✦</span> XRVERSE</div>
        <span className="tag">IMMERSIVE LAB · MVP</span>
      </header>
      <section className="hero">
        <div>
          <p className="eyebrow">VIRTUAL · AUGMENTED · INTELLIGENT</p>
          <h1>Build beyond<br /><span>the screen.</span></h1>
          <p className="intro">A starter environment for immersive experiences, spatial computing, and AI-powered interaction.</p>
          <div className="actions">
            <button onClick={() => startSession("immersive-vr")} disabled={!vrSupported}>Enter VR</button>
            <button className="secondary" onClick={() => startSession("immersive-ar")} disabled={!arSupported}>Enter AR</button>
          </div>
          <p className="status" aria-live="polite">{status}</p>
          <p className="hint">XR buttons activate only on compatible devices and browsers. Use a secure context (HTTPS or localhost).</p>
        </div>
        <div className="scene-card">
          <div className="scene-label"><span className="live-dot" /> LIVE 3D PREVIEW</div>
          <div className="scene" ref={mountRef} />
          <div className="scene-footer"><span>XRVerse environment</span><span>Three.js · WebGL</span></div>
        </div>
      </section>
      <section className="features">
        <article><b>01 / SPATIAL</b><h2>Immersive scenes</h2><p>Build navigable 3D spaces and extend them for VR headsets.</p></article>
        <article><b>02 / COMPUTER VISION</b><h2>Understand images</h2><p>Connect Python vision models for object, pose, or scene analysis.</p></article>
        <article><b>03 / ENTERPRISE</b><h2>Ready to extend</h2><p>Separate services, API boundaries, tests, and containerized data services.</p></article>
      </section>
      <footer>XRVERSE · INDUSTRY STARTER · NOT A CERTIFIED SAFETY-CRITICAL SYSTEM</footer>
    </main>
  );
}
