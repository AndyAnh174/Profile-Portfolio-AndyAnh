import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Hồ Việt Anh (Andy Anh) - Infrastructure & DevOps Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090c",
          backgroundImage:
            "radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.05) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(16, 185, 129, 0.1) 2%, transparent 0%)",
          backgroundSize: "100px 100px",
          padding: "60px 70px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          border: "12px solid #0f172a",
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                color: "#10b981",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              ⚡
            </div>
            <div
              style={{
                fontSize: "20px",
                fontFamily: "monospace",
                color: "#e2e8f0",
                fontWeight: 600,
              }}
            >
              @AndyAnh174 / devops-control
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "#34d399",
              fontSize: "14px",
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span>SLA 99.999% • PROD ACTIVE</span>
          </div>
        </div>

        {/* Center Main Identity */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 900,
              letterSpacing: "-1.5px",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span>Hồ Việt Anh</span>
            <span
              style={{
                fontSize: "36px",
                color: "#10b981",
                fontFamily: "monospace",
                fontWeight: 600,
              }}
            >
              (Andy Anh)
            </span>
          </div>

          <div
            style={{
              fontSize: "28px",
              color: "#38bdf8",
              fontFamily: "monospace",
              fontWeight: 600,
            }}
          >
            Infrastructure & DevOps Engineer | Data Engineering @ HCMUTE
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#94a3b8",
              maxWidth: "920px",
              lineHeight: 1.5,
              marginTop: "4px",
            }}
          >
            Bare-Metal Cloud (Dual Xeon E5-2680v4 • 196GB RAM) • Kubernetes (14+ Microservices) • Jenkins Blue/Green CI/CD • 2 Disclosed CVEs
          </div>
        </div>

        {/* Bottom Tag Badges Matrix */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            {[
              "Kubernetes",
              "Proxmox VE",
              "Docker",
              "MikroTik",
              "Spring Boot 3.5",
              "Elasticsearch 8.x",
              "Jenkins CI/CD",
              "CrowdSec IPS",
            ].map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  fontSize: "13px",
                  fontFamily: "monospace",
                  color: "#cbd5e1",
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "14px",
              fontFamily: "monospace",
              color: "#10b981",
              fontWeight: 700,
            }}
          >
            https://andyanh174.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
