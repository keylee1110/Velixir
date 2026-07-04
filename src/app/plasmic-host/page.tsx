"use client";

import React from "react";
import { PlasmicCanvasHost } from "@plasmicapp/loader-nextjs";
import "@/plasmic-init"; // Ensure components are registered

export default function PlasmicHost() {
  return <PlasmicCanvasHost />;
}
