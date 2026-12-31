"use client";

import { Component, type ReactNode } from "react";

// Decorative 3D must never take the page down: if its file or its graphics
// context fails, the visitor keeps the page and only loses the picture.
export class VisualBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? (this.props.fallback ?? null)
      : this.props.children;
  }
}
