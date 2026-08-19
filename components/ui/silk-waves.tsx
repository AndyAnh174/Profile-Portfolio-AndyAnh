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
  speed = 0.6,
  scale = 2.0,
  distortion = 1.2,
  opacity = 0.55,
  className,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const widthPx = rect.width || window.innerWidth;
    const heightPx = rect.height || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(widthPx, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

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
      uniform vec2 uResolution;
      uniform float uSpeed;
      uniform float uScale;
      uniform float uDistortion;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * uScale;
        float t = uTime * uSpeed * 0.4;
        
        // Multi-harmonic silk wave displacement
        for (float i = 1.0; i < 6.0; i++) {
          p.x += (0.35 / i) * sin(i * 3.0 * p.y + t + i * 1.5) * uDistortion;
          p.y += (0.35 / i) * cos(i * 3.0 * p.x + t + i * 1.2) * uDistortion;
        }

        // Ribbon intensity
        float wave = abs(sin(p.x * 3.0 + p.y * 2.0));
        float ribbon = pow(1.0 - wave, 4.0);
        
        // Color mapping: Cyber Emerald (#10B981) -> Tech Cyan (#06B6D4) -> Deep Indigo (#3B82F6)
        vec3 col1 = vec3(0.06, 0.72, 0.50); // Emerald #10B981
        vec3 col2 = vec3(0.02, 0.71, 0.83); // Cyan #06B6D4
        vec3 col3 = vec3(0.23, 0.51, 0.96); // Blue #3B82F6

        float colorMix = sin(p.x + t) * 0.5 + 0.5;
        vec3 finalColor = mix(col1, mix(col2, col3, colorMix), sin(p.y + t * 0.5) * 0.5 + 0.5);

        // Soft vignette fading at edges
        vec2 centerDist = abs(vUv - 0.5) * 2.0;
        float edgeFade = 1.0 - smoothstep(0.7, 1.0, max(centerDist.x, centerDist.y));

        float alpha = ribbon * edgeFade * uOpacity;
        
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(widthPx, heightPx) },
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
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();
    const animate = () => {
      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const r = container.getBoundingClientRect();
      const w = r.width || window.innerWidth;
      const h = r.height || window.innerHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h);
        material.uniforms.uResolution.value.set(w, h);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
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
        "absolute inset-0 w-full h-full overflow-hidden pointer-events-none",
        className,
      )}
      style={style}
    />
  );
};

export default SilkWaves;
