
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HangingColorDropProps {
  onDropClick: () => void;
}

export default function HangingColorDrop({
  onDropClick,
}: HangingColorDropProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const onClickRef = useRef(onDropClick);

  useEffect(() => {
    onClickRef.current = onDropClick;
  }, [onDropClick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      35,
      1,
      0.1,
      100
    );
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    // Hanging rope
    const rope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 1.65, 16),
      new THREE.MeshStandardMaterial({
        color: 0xeee8dc,
        roughness: 0.65,
      })
    );

    rope.position.y = 1.05;
    scene.add(rope);

    // Drop shape
    const points = [
      new THREE.Vector2(0, -0.48),
      new THREE.Vector2(0.12, -0.42),
      new THREE.Vector2(0.23, -0.23),
      new THREE.Vector2(0.28, 0),
      new THREE.Vector2(0.24, 0.19),
      new THREE.Vector2(0.14, 0.34),
      new THREE.Vector2(0.07, 0.46),
      new THREE.Vector2(0, 0.55),
    ];

    const dropGeometry = new THREE.LatheGeometry(points, 48);

    const dropMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd78359,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });

    const drop = new THREE.Mesh(dropGeometry, dropMaterial);
    drop.position.y = -0.05;
    drop.rotation.x = Math.PI;
    scene.add(drop);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handleClick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();

      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      if (raycaster.intersectObject(drop).length > 0) {
        onClickRef.current();
      }
    };

    renderer.domElement.addEventListener("pointerdown", handleClick);
    renderer.domElement.style.cursor = "pointer";

    // Responsive sizing
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Animation
    const clock = new THREE.Clock();
    let animationId = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      drop.rotation.z = Math.sin(elapsed * 1.1) * 0.035;
      drop.position.y = -0.05 + Math.sin(elapsed * 1.5) * 0.035;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      renderer.domElement.removeEventListener("pointerdown", handleClick);

      dropGeometry.dispose();
      dropMaterial.dispose();
      rope.geometry.dispose();
      (rope.material as THREE.Material).dispose();

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="mx-auto h-[150px] w-[100px]"
    />
  );
}
