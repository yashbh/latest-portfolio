import React from 'react';
import * as THREE from 'three';

/* === Hero — WebGL galaxy: rotating planet + asteroid ring + starfield === */
function HeroCanvas({ accentHue = 220 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    const container = ref.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.2, 9);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Distant starfield
    const starCount = 2400;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 30 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.15,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Drifting dust
    const dustCount = 350;
    const dustPos = new Float32Array(dustCount * 3);
    const dustVel = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 22;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      dustVel[i * 3] = (Math.random() - 0.5) * 0.004;
      dustVel[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      dustVel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: new THREE.Color(`oklch(0.85 0.14 ${accentHue})`),
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Planet — wireframe sphere with glow
    const planetGroup = new THREE.Group();
    const planetGeo = new THREE.IcosahedronGeometry(2.0, 3);
    const planetEdges = new THREE.EdgesGeometry(planetGeo);
    const planetMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(`oklch(0.85 0.14 ${accentHue})`),
      transparent: true,
      opacity: 0.5,
    });
    const planet = new THREE.LineSegments(planetEdges, planetMat);
    planetGroup.add(planet);

    const glowGeo = new THREE.IcosahedronGeometry(1.85, 2);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('oklch(0.72 0.18 320)'),
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    planetGroup.add(glow);
    scene.add(planetGroup);

    // Asteroid ring
    const ringCount = 600;
    const ringPos = new Float32Array(ringCount * 3);
    const ringData = [];
    for (let i = 0; i < ringCount; i++) {
      const radius = 2.8 + Math.random() * 1.6;
      const angle = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 0.18;
      ringData.push({ radius, angle, speed: 0.2 + Math.random() * 0.3, ySpread });
      ringPos[i * 3] = Math.cos(angle) * radius;
      ringPos[i * 3 + 1] = ySpread;
      ringPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPos, 3));
    const ringMat = new THREE.PointsMaterial({
      color: new THREE.Color(`oklch(0.92 0.12 ${accentHue})`),
      size: 0.06,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const ringPts = new THREE.Points(ringGeo, ringMat);
    ringPts.rotation.x = Math.PI / 2.4;
    ringPts.rotation.z = -0.3;
    scene.add(ringPts);

    // Mouse-driven camera/planet
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove);

    let raf,
      time = 0;
    const animate = () => {
      time += 0.016;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      planetGroup.rotation.y += 0.003;
      planetGroup.rotation.x = -mouse.y * 0.2;
      planetGroup.rotation.y += mouse.x * 0.005;
      glow.rotation.y -= 0.002;
      glow.rotation.x += 0.001;

      const arr = ringGeo.attributes.position.array;
      for (let i = 0; i < ringCount; i++) {
        const d = ringData[i];
        d.angle += d.speed * 0.005;
        arr[i * 3] = Math.cos(d.angle) * d.radius;
        arr[i * 3 + 1] = d.ySpread + Math.sin(time * 0.5 + i) * 0.02;
        arr[i * 3 + 2] = Math.sin(d.angle) * d.radius;
      }
      ringGeo.attributes.position.needsUpdate = true;

      const dArr = dustGeo.attributes.position.array;
      for (let i = 0; i < dustCount; i++) {
        dArr[i * 3] += dustVel[i * 3];
        dArr[i * 3 + 1] += dustVel[i * 3 + 1];
        dArr[i * 3 + 2] += dustVel[i * 3 + 2];
        if (Math.abs(dArr[i * 3]) > 11) dustVel[i * 3] *= -1;
        if (Math.abs(dArr[i * 3 + 1]) > 7) dustVel[i * 3 + 1] *= -1;
        if (Math.abs(dArr[i * 3 + 2]) > 4) dustVel[i * 3 + 2] *= -1;
      }
      dustGeo.attributes.position.needsUpdate = true;

      stars.rotation.y += 0.0003;
      stars.rotation.x += 0.00015;

      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.4 + 1.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      [
        starGeo,
        starMat,
        dustGeo,
        dustMat,
        planetGeo,
        planetEdges,
        planetMat,
        glowGeo,
        glowMat,
        ringGeo,
        ringMat,
      ].forEach((o) => o.dispose && o.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode)
        renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, [accentHue]);
  return <div className="hero-canvas" ref={ref}></div>;
}

export default function Hero() {
  const [time, setTime] = React.useState('');
  React.useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, '0');
      const mm = String(d.getUTCMinutes()).padStart(2, '0');
      const ss = String(d.getUTCSeconds()).padStart(2, '0');
      setTime(`${hh}:${mm}:${ss} UTC`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="hero-content">
        <div className="hero-meta">
          <span><span className="key">[ COORD ]</span> 24.5854° N · 73.7125° E</span>
          <span><span className="key">[ T+ ]</span> {time}</span>
          <span><span className="key">[ STATUS ]</span> Available · Q3 ’26</span>
        </div>
        <h1 className="hero-name">
          <span className="word"><span>Yash</span></span>
          <span className="word"><span><em>Bhati.</em></span></span>
        </h1>
        <p className="hero-tagline">
          Software engineer who builds end-to-end — distributed services, web
          platforms, agentic AI workflows, and the occasional 3D stadium. Five
          years shipping production systems people actually depend on.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <div className="v">6<sup>+</sup></div>
            <div className="l">Years shipping</div>
          </div>
          <div className="stat">
            <div className="v">650<sup>+</sup></div>
            <div className="l">DSA solved</div>
          </div>
          <div className="stat">
            <div className="v">M<sup>+</sup></div>
            <div className="l">Customers impacted by code</div>
          </div>
        </div>
      </div>
      <div className="scroll-hint">scroll · launch</div>
    </section>
  );
}
