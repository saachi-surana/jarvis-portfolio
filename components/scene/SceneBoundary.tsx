"use client";

import { Component, type ReactNode } from "react";

// Without WebGL (GPU blocked by company policy, old drivers) Three.js throws,
// which used to take the whole page down with it.
export function hasWebGL(): boolean {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

// Last line of defense: if the 3D scene fails for any reason, drop only the
// scene. The page then shows the still reactor image (html[data-no3d]).
export class SceneBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}
