"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";

interface DepthLayer {
  image: string;
  depth: number;
}

export interface DepthCardProps {
  image?: string;
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  tags?: string[];
  width?: number;
  height?: number;
  maxRotation?: number;
  maxTranslation?: number;
  borderRadius?: string;
  className?: string;
  contentClassName?: string;
  onClick?: () => void;
  href?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  imageAlt?: string;
  disableOnMobile?: boolean;
  ariaLabel?: string;
  layers?: DepthLayer[];
  spotlight?: boolean;
  spotlightColor?: string;
  children?: React.ReactNode;
}

export const DepthCard: React.FC<DepthCardProps> = ({
  image,
  title,
  subtitle,
  description,
  badge,
  tags,
  maxRotation = 15,
  maxTranslation = 15,
  borderRadius = "16px",
  className,
  contentClassName,
  onClick,
  href,
  target = "_self",
  disableOnMobile = false,
  ariaLabel,
  layers,
  spotlight = true,
  spotlightColor = "rgba(16, 185, 129, 0.25)",
  children,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const targetRef = useRef({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  const currentRef = useRef({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  const rafId = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!disableOnMobile) return;
    const checkMobile = () => {
      setIsMobile(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent,
        ) || window.innerWidth < 768,
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [disableOnMobile]);

  useEffect(() => {
    if (disableOnMobile && isMobile) return;

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const animate = () => {
      const target = targetRef.current;
      const current = currentRef.current;

      current.x = lerp(current.x, target.x, 0.1);
      current.y = lerp(current.y, target.y, 0.1);
      current.rotateX = lerp(current.rotateX, target.rotateX, 0.1);
      current.rotateY = lerp(current.rotateY, target.rotateY, 0.1);

      if (innerRef.current) {
        innerRef.current.style.transform = `rotateX(${current.rotateX}deg) rotateY(${current.rotateY}deg)`;
      }

      if (layers && layers.length > 0) {
        layerRefs.current.forEach((layer, index) => {
          if (layer) {
            const depth = layers[index].depth;
            layer.style.transform = `translateX(${current.x * depth}px) translateY(${current.y * depth}px) scale(1.1)`;
          }
        });
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [disableOnMobile, isMobile, layers]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
      if (!cardRef.current || (disableOnMobile && isMobile)) return;

      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      if (spotlight && spotlightRef.current) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotlightRef.current.style.background = `radial-gradient(450px circle at ${x}px ${y}px, ${spotlightColor} 0%, rgba(14, 165, 233, 0.08) 40%, transparent 80%)`;
      }

      const percentX = mouseX / (rect.width / 2);
      const percentY = mouseY / (rect.height / 2);

      targetRef.current = {
        x: percentX * -maxTranslation,
        y: percentY * -maxTranslation,
        rotateX: percentY * -maxRotation,
        rotateY: percentX * maxRotation,
      };
    },
    [maxRotation, maxTranslation, disableOnMobile, isMobile, spotlight, spotlightColor],
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    targetRef.current = { x: 0, y: 0, rotateX: 0, rotateY: 0 };
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  }, []);

  const CardWrapper = href ? "a" : "div";
  const wrapperProps = href
    ? {
        href,
        target,
        rel: target === "_blank" ? "noopener noreferrer" : undefined,
      }
    : {};

  return (
    <CardWrapper
      {...wrapperProps}
      ref={cardRef as any}
      className={cn(
        "group relative flex flex-col cursor-pointer focus:outline-none w-full",
        className,
      )}
      style={{
        perspective: "1000px",
        borderRadius,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role={onClick || href ? "button" : undefined}
      tabIndex={onClick || href ? 0 : undefined}
      aria-label={ariaLabel || `${title} card`}
    >
      <div
        ref={innerRef}
        className={cn(
          "relative w-full h-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-6",
          "transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden",
          isHovered ? "border-emerald-500/40 shadow-2xl shadow-emerald-950/30" : "hover:border-white/20",
        )}
        style={{
          borderRadius,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* Spotlight Overlay */}
        {spotlight && (
          <div
            ref={spotlightRef}
            className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 ease-out opacity-0"
            style={{
              filter: "blur(4px)",
            }}
          />
        )}

        {children || (
          <div className={cn("relative z-20 flex flex-col h-full", contentClassName)}>
            <div className="flex items-start justify-between gap-2 mb-3">
              {badge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {badge}
                </span>
              )}
              {subtitle && (
                <span className="text-xs font-mono text-muted-foreground">{subtitle}</span>
              )}
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
              {title}
            </h3>

            {description && (
              <p className="text-sm text-zinc-300 leading-relaxed mb-4 flex-1">
                {description}
              </p>
            )}

            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/5">
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </CardWrapper>
  );
};

export default DepthCard;
