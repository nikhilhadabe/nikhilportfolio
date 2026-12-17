"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer architectural wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.35,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    group.add(outerMesh);

    // Inner solid-accent core
    const innerGeo = new THREE.OctahedronGeometry(0.92, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.65,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    group.add(innerMesh);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(2.25, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.3,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 8;
    group.add(ringMesh);

    // Vertex nodes on the icosahedron
    const posAttr = outerGeo.getAttribute("position");
    const uniquePoints = new Map<string, THREE.Vector3>();
    for (let i = 0; i < posAttr.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
      const key = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
      if (!uniquePoints.has(key)) uniquePoints.set(key, v);
    }

    const nodeGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
    uniquePoints.forEach((pt) => {
      const dot = new THREE.Mesh(nodeGeo, nodeMat);
      dot.position.copy(pt);
      group.add(dot);
    });

    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetY = nx * 0.45;
      targetX = ny * 0.35;
    };

    container.addEventListener("pointermove", onPointerMove);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      group.rotation.y += 0.003 + (targetY - group.rotation.y) * 0.03;
      group.rotation.x += (targetX - group.rotation.x) * 0.03;
      innerMesh.rotation.y -= 0.006;
      innerMesh.rotation.z += 0.003;
      ringMesh.rotation.z += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      outerGeo.dispose();
      outerWire.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="monopoly-card rounded-xl overflow-hidden bg-slate-50">
      <div className="px-4 py-2.5 border-b border-slate-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-500" />
          <span className="font-mono-code text-[11px] font-semibold text-[#0F172A]">
            spatial-lattice.webgl
          </span>
        </div>
        <span className="font-mono-code text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          INTERACTIVE 3D
        </span>
      </div>
      <div
        ref={containerRef}
        className="w-full h-[320px] sm:h-[360px] relative cursor-grab active:cursor-grabbing bg-[radial-gradient(circle_at_center,_#e0f2fe_0%,_#f8fafc_65%)]"
      />
      <div className="px-4 py-2.5 border-t border-slate-200 bg-white flex items-center justify-between font-mono-code text-[11px] text-slate-500">
        <span>P99 LATENCY: <strong className="text-[#0F172A]">14.2ms</strong></span>
        <span>THROUGHPUT: <strong className="text-sky-600">42.8k/s</strong></span>
      </div>
    </div>
  );
}
