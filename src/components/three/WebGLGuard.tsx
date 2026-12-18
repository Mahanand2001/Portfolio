"use client";

import { Component, type ReactNode, useEffect, useState } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function DefaultWebGLFallback({ label = "Interactive 3D Core" }: { label?: string }) {
  return (
    <div
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-500/25 blur-2xl" />
        <div className="absolute inset-4 rounded-full border border-cyan-400/30 shadow-[0_0_50px_rgba(34,211,238,0.2)]" />
        <div className="absolute inset-10 rounded-full border border-blue-400/25" />
        <div className="absolute inset-16 rounded-full border border-violet-400/30 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 backdrop-blur-md" />
      </div>
    </div>
  );
}

export function WebGLGuard({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl");
        setSupported(Boolean(gl));
      } catch {
        setSupported(false);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const fb = fallback ?? <DefaultWebGLFallback />;

  if (supported === false) {
    return <>{fb}</>;
  }

  if (supported === null) {
    return <>{fb}</>;
  }

  return <CanvasErrorBoundary fallback={fb}>{children}</CanvasErrorBoundary>;
}
