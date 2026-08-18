"use client";

import React from "react";

export function PipelineManifestViewer() {
  const yamlContent = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: hcmute-enterprise-core-green
  namespace: production
  labels:
    app.kubernetes.io/name: hcmute-api
    app.kubernetes.io/version: "v3.5.2"
    deployment.slot: green
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: hcmute-api
      slot: green
  template:
    metadata:
      labels:
        app: hcmute-api
        slot: green
    spec:
      containers:
      - name: api-engine
        image: registry.andyanh.id.vn/hcmute-api:v3.5.2
        imagePullPolicy: IfNotPresent
        resources:
          requests:
            cpu: "250m"
            memory: "512Mi"
          limits:
            cpu: "2000m"
            memory: "4Gi"
        readinessProbe:
          httpGet:
            path: /actuator/health/readiness
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 3
---
apiVersion: v1
kind: Service
metadata:
  name: hcmute-api-service
  namespace: production
spec:
  type: ClusterIP
  selector:
    app: hcmute-api
    slot: green
  ports:
  - port: 80
    targetPort: 8080`;

  return (
    <pre className="font-mono text-xs text-emerald-300/90 leading-relaxed overflow-x-auto selection:bg-emerald-500 selection:text-black">
      {yamlContent}
    </pre>
  );
}
