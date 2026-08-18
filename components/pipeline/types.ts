import React from "react";

export interface PipelineStage {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  iconColor: string;
  duration: string;
  tool: string;
  substeps: string[];
  logs: string[];
}
