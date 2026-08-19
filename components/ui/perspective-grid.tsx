"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export interface PerspectiveGridProps {
  width?: number | string;
  height?: number | string;
  speed?: number;
  color?: string;
  gridScale?: number;
  lineThickness?: number;
  opacity?: number;
  perspective?: number;
  curve?: number;
  className?: string;
  bottomFade?: string;
}

export const PerspectiveGrid: React.FC<PerspectiveGridProps> = ({
  width = "100%",
  height = "100%",
  speed = 0.4,
  color = "#10B981",
  gridScale = 1.0,
  lineThickness = 1.5,
  opacity = 0.8,
  perspective = 45.0,
  curve = 0.15,
  className,
  bottomFade = "#030712",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const widthPx = rect.width || window.innerWidth;
    const heightPx = rect.height || 400;

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? {
            r: parseInt(result[1], 16) / 255,
            g: parseInt(result[2], 16) / 255,
            b: parseInt(result[3], 16) / 255,
          }
        : { r: 0.06, g: 0.72, b: 0.5 };
    };

    const rgb = hexToRgb(color);

    // Optimized WebGL Renderer with pixelRatio capped at 1 for max performance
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
      uniform vec2 uResolution;
      uniform vec3 uColor;
      uniform float uGridScale;
      uniform float uLineThickness;
      uniform float uOpacity;
      uniform float uSpeed;
      uniform float uCurve;
      varying vec2 vUv;

      void main() {
        float y = vUv.y;
        float depth = 1.0 / max(1.0 - y * 0.96, 0.01);
        
        float x = (vUv.x - 0.5) * 2.0;
        x += sign(x) * pow(abs(x), 2.0) * uCurve * (1.0 - y);
        
        vec2 gridPos = vec2(x * depth * 0.7, depth + uTime * uSpeed * 2.0) * uGridScale;
        
        vec2 grid = abs(fract(gridPos - 0.5) - 0.5) / fwidth(gridPos);
        float line = min(grid.x, grid.y);
        float gridIntensity = 1.0 - min(line / (uLineThickness * 1.5), 1.0);
        
        float horizonFade = smoothstep(0.98, 0.2, y);
        float bottomFade = smoothstep(0.0, 0.15, y);
        
        float finalAlpha = gridIntensity * horizonFade * bottomFade * uOpacity;
        vec3 glowColor = uColor + vec3(0.0, 0.2, 0.3) * (1.0 - y);
        
        gl_FragColor = vec4(glowColor, finalAlpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(widthPx, heightPx) },
        uColor: { value: new THREE.Vector3(rgb.r, rgb.g, rgb.b) },
        uGridScale: { value: gridScale },
        uLineThickness: { value: lineThickness },
        uOpacity: { value: opacity },
        uSpeed: { value: speed },
        uCurve: { value: curve },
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
    const targetFps = 36;
    const frameInterval = 1000 / targetFps;

    const animate = (currentTime: number) => {
      rafId = requestAnimationFrame(animate);

      // Only render if element is intersecting viewport
      if (!isVisibleRef.current) return;

      // Throttle render rate to 36 FPS to eliminate GPU spikes
      if (currentTime - lastRenderTime < frameInterval) return;
      lastRenderTime = currentTime;

      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    // Pause rendering entirely when outside viewport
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
      const h = r.height || 400;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h);
        material.uniforms.uResolution.value.set(w, h);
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
  }, [color, gridScale, lineThickness, opacity, speed, curve]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full overflow-hidden pointer-events-none transform-gpu", className)}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
      }}
    >
      {bottomFade && (
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-1"
          style={{
            background: `linear-gradient(to top, ${bottomFade}, transparent)`,
          }}
        />
      )}
    </div>
  );
};

export default PerspectiveGrid;
