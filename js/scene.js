const { useEffect } = React;

function Scene() {
  useEffect(() => {
    const canvas = document.getElementById("bg");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    cam.position.z = 8;
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), new THREE.MeshBasicMaterial({ color: 0x7c5cff, wireframe: true, transparent: true, opacity: 0.55 }));
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.9, 0.25, 120, 16), new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.5 }));
    ico.add(knot);
    scene.add(ico);
    const N = 700, pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 30;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x9a8cff, size: 0.04 }));
    scene.add(pts);
    let mx = 0, my = 0, raf;
    const move = e => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; };
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight, false);
      cam.aspect = innerWidth / innerHeight;
      cam.updateProjectionMatrix();
      ico.position.x = innerWidth > 800 ? 3.2 : 0;
      ico.scale.setScalar(innerWidth > 800 ? 1 : 0.7);
    };
    resize();
    addEventListener("resize", resize);
    addEventListener("mousemove", move);
    const tick = () => {
      const s = scrollY / (document.body.scrollHeight - innerHeight || 1);
      ico.rotation.x += 0.003; ico.rotation.y += 0.004;
      knot.rotation.x -= 0.01; knot.rotation.y += 0.008;
      ico.position.y = -s * 6 + 0.5;
      pts.rotation.y = s * 2 + mx * 0.1;
      cam.position.x += (mx * 0.8 - cam.position.x) * 0.05;
      cam.position.y += (-my * 0.8 - cam.position.y) * 0.05;
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", move); renderer.dispose(); };
  }, []);
  return null;
}
