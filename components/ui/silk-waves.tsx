"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export interface SilkWavesProps {
  speed?: number;
  scale?: number;
  distortion?: number;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const SilkWaves: React.FC<SilkWavesProps> = ({
  speed = 0.5,
  scale = 2.0,
  distortion = 1.0,
  opacity = 0.55,
  className,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const widthPx = rect.width || window.innerWidth;
    const heightPx = rect.height || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(widthPx, heightPx);
    renderer.setPixelRatio(1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform float uSpeed;
      uniform float uScale;
      uniform float uDistortion;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * uScale;
        float t = uTime * uSpeed * 0.4;
        
        // Fast 3-iteration harmonic displacement
        for (float i = 1.0; i < 4.0; i++) {
          p.x += (0.4 / i) * sin(i * 2.8 * p.y + t + i * 1.5) * uDistortion;
          p.y += (0.4 / i) * cos(i * 2.8 * p.x + t + i * 1.2) * uDistortion;
        }

        float wave = abs(sin(p.x * 2.5 + p.y * 1.8));
        float ribbon = pow(1.0 - wave, 3.5);
        
        vec3 col1 = vec3(0.06, 0.72, 0.50); // Emerald
        vec3 col2 = vec3(0.02, 0.71, 0.83); // Cyan
        vec3 col3 = vec3(0.23, 0.51, 0.96); // Blue

        float colorMix = sin(p.x + t) * 0.5 + 0.5;
        vec3 finalColor = mix(col1, mix(col2, col3, colorMix), sin(p.y + t * 0.5) * 0.5 + 0.5);

        vec2 centerDist = abs(vUv - 0.5) * 2.0;
        float edgeFade = 1.0 - smoothstep(0.7, 1.0, max(centerDist.x, centerDist.y));

        float alpha = ribbon * edgeFade * uOpacity;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: speed },
        uScale: { value: scale },
        uDistortion: { value: distortion },
        uOpacity: { value: opacity },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();
    let rafId: number | null = null;
    let lastRenderTime = 0;
    const targetFps = 32;
    const frameInterval = 1000 / targetFps;

    const animate = (currentTime: number) => {
      rafId = requestAnimationFrame(animate);

      if (!isVisibleRef.current) return;
      if (currentTime - lastRenderTime < frameInterval) return;
      lastRenderTime = currentTime;

      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    // Pause rendering entirely when scrolled away
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const r = container.getBoundingClientRect();
      const w = r.width || window.innerWidth;
      const h = r.height || window.innerHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (rafId) cancelAnimationFrame(rafId);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [speed, scale, distortion, opacity]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute inset-0 w-full h-full overflow-hidden pointer-events-none transform-gpu",
        className,
      )}
      style={style}
    />
  );
};

export default SilkWaves;
