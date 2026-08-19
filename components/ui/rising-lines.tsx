"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import * as THREE from "three";

export interface RisingLinesProps {
  className?: string;
  color?: string;
  horizonColor?: string;
  haloColor?: string;
  riseSpeed?: number;
  riseScale?: number;
  riseIntensity?: number;
  flowSpeed?: number;
  flowDensity?: number;
  flowIntensity?: number;
  horizonIntensity?: number;
  haloIntensity?: number;
  horizonHeight?: number;
  circleScale?: number;
  scale?: number;
  brightness?: number;
}

const hexToRgb = (hex: string): THREE.Vector3 => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return new THREE.Vector3(
      parseInt(result[1], 16) / 255,
      parseInt(result[2], 16) / 255,
      parseInt(result[3], 16) / 255,
    );
  }
  return new THREE.Vector3(0.06, 0.72, 0.50);
};

export const RisingLines = ({
  className,
  color = "#10B981",
  horizonColor = "#064E3B",
  haloColor = "#06B6D4",
  riseSpeed = 0.15,
  riseScale = 10.0,
  riseIntensity = 1.0,
  flowSpeed = 0.25,
  flowDensity = 3.0,
  flowIntensity = 0.6,
  horizonIntensity = 0.7,
  haloIntensity = 5.0,
  horizonHeight = -0.7,
  circleScale = 0.2,
  scale = 3.0,
  brightness = 0.8,
}: RisingLinesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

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
      uniform vec3 uHorizonColor;
      uniform vec3 uHaloColor;
      uniform float uRiseSpeed;
      uniform float uRiseScale;
      uniform float uRiseIntensity;
      uniform float uFlowSpeed;
      uniform float uFlowDensity;
      uniform float uFlowIntensity;
      uniform float uHorizonIntensity;
      uniform float uHaloIntensity;
      uniform float uHorizonHeight;
      uniform float uCircleScale;
      uniform float uScale;
      uniform float uBrightness;

      varying vec2 vUv;

      float mapRange(float inMin, float inMax, float outMin, float outMax, float value) {
        return mix(outMin, outMax, clamp((value - inMin) / (inMax - inMin), 0.0, 1.0));
      }

      float hash2D(vec2 coord) {
        vec2 k = fract(coord * vec2(127.82, 311.45));
        k += dot(k, k + 71.83);
        return fract(k.x * k.y);
      }

      vec2 hash2D_vec2(vec2 coord) {
        float h1 = hash2D(coord);
        float h2 = hash2D(coord + h1);
        return vec2(h1, h2);
      }

      float generateAscendingGlow(vec2 coordinates, float gridDensity) {
        vec2 scaledCoords = coordinates * gridDensity;
        vec2 cellIndex = floor(scaledCoords);
        vec2 localPos = fract(scaledCoords) - 0.5;

        vec2 randVec = hash2D_vec2(cellIndex);
        vec2 particlePos = sin(randVec * uTime * 0.7) * 0.4;
        vec2 deltaPos = (particlePos - localPos) * 60.0;

        float distSq = dot(deltaPos, deltaPos);
        return 1.0 / distSq;
      }

      float computeLaserStreaks(vec2 coords, vec2 pixelPos) {
        vec2 workCoords = coords;
        workCoords.x = abs((workCoords.x - 0.5) * 2.0) * uFlowDensity;
        workCoords.y = 1.0 - workCoords.y + workCoords.x;

        float seed = fract(tan(pixelPos.x) * 7.0);
        float animOffset = uResolution.y * (uTime + 40.0) * uFlowSpeed;
        float denominator = mod(seed * animOffset, uResolution.x) - pixelPos.y;

        return seed * 8.0 * workCoords.y / max(abs(denominator), 0.01) * workCoords.y;
      }

      void main() {
        vec2 screenUV = vUv;
        vec2 centeredUV = (screenUV - 0.5) * 2.0;
        float aspectRatio = uResolution.x / max(uResolution.y, 1.0);
        centeredUV.x *= aspectRatio;

        vec2 transformedUV = centeredUV / uScale;
        transformedUV.y -= uHorizonHeight / uScale;

        float upperFade = clamp(mapRange(0.0, 0.3, 0.0, 0.5, transformedUV.y + 0.10), 0.0, 1.0);

        vec2 vignetteCoords = (screenUV - 0.5) * 2.0;
        float vignetteMask = smoothstep(-0.6 + uCircleScale, 0.2 + uCircleScale, 1.0 - length(vignetteCoords));

        vec2 particleCoords = vec2(transformedUV.x, transformedUV.y - uTime * uRiseSpeed);
        float ascendingEffect = generateAscendingGlow(particleCoords, uRiseScale);

        vec2 scaledScreenUV = (screenUV - 0.5) / uScale + 0.5;
        vec2 pixelCoords = scaledScreenUV * uResolution;
        float laserStreaks = computeLaserStreaks(scaledScreenUV, pixelCoords);

        float particleLayer = clamp(ascendingEffect * uRiseIntensity, 0.0, 1.0);
        float laserLayer = clamp(laserStreaks * uFlowIntensity, 0.0, 1.0);
        float combinedEffect = (particleLayer + laserLayer) * upperFade;

        vec3 effectColor = uColor * combinedEffect * uHaloColor;
        vec3 composedColor = effectColor * vignetteMask * uBrightness;

        float alpha = clamp(max(max(composedColor.r, composedColor.g), composedColor.b), 0.0, 0.65);
        vec3 normalizedColor = composedColor / max(alpha, 0.001);

        gl_FragColor = vec4(normalizedColor, alpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uColor: { value: hexToRgb(color) },
        uHorizonColor: { value: hexToRgb(horizonColor) },
        uHaloColor: { value: hexToRgb(haloColor) },
        uRiseSpeed: { value: riseSpeed },
        uRiseScale: { value: riseScale },
        uRiseIntensity: { value: riseIntensity },
        uFlowSpeed: { value: flowSpeed },
        uFlowDensity: { value: flowDensity },
        uFlowIntensity: { value: flowIntensity },
        uHorizonIntensity: { value: horizonIntensity },
        uHaloIntensity: { value: haloIntensity },
        uHorizonHeight: { value: horizonHeight },
        uCircleScale: { value: circleScale },
        uScale: { value: scale },
        uBrightness: { value: brightness },
      },
      transparent: true,
      depthTest: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleResize = () => {
      if (!container || !renderer || !material) return;
      const rect = container.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || 500;

      renderer.setSize(width, height);
      material.uniforms.uResolution.value.set(width, height);
    };

    handleResize();

    let animationId: number | null = null;
    const clock = new THREE.Clock();
    let lastRenderTime = 0;
    const targetFps = 30;
    const frameInterval = 1000 / targetFps;

    const animate = (currentTime: number) => {
      animationId = requestAnimationFrame(animate);

      if (!isVisibleRef.current) return;
      if (currentTime - lastRenderTime < frameInterval) return;
      lastRenderTime = currentTime;

      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };

    animationId = requestAnimationFrame(animate);

    // Pause rendering entirely when outside viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (animationId) cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    color,
    horizonColor,
    haloColor,
    riseSpeed,
    riseScale,
    riseIntensity,
    flowSpeed,
    flowDensity,
    flowIntensity,
    horizonIntensity,
    haloIntensity,
    horizonHeight,
    circleScale,
    scale,
    brightness,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 overflow-hidden pointer-events-none transform-gpu", className)}
    />
  );
};

export default RisingLines;
