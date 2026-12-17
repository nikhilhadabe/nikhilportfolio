"use client";

import { useEffect } from "react";
import { useQuery } from "@apollo/client";
import { GET_THEME } from "@/lib/graphql";
import { io } from "socket.io-client";

const TOKEN_TO_CSS: Record<string, string> = {
  primary: "--color-primary",
  secondary: "--color-secondary",
  accent: "--color-accent",
  background: "--color-background",
  surface: "--color-surface",
  surfaceHover: "--color-surface-hover",
  textPrimary: "--color-text-primary",
  textSecondary: "--color-text-secondary",
  border: "--color-border",
  success: "--color-success",
  warning: "--color-warning",
  error: "--color-error",
  gradientFrom: "--gradient-from",
  gradientTo: "--gradient-to",
  glowPrimary: "--glow-primary",
  glowSecondary: "--glow-secondary",
  navbarBg: "--navbar-bg",
  cardBg: "--card-bg",
  inputBg: "--input-bg",
  buttonBg: "--button-bg",
  buttonText: "--button-text",
  buttonHover: "--button-hover",
};

function applyTokens(tokens: Record<string, string>) {
  const root = document.documentElement;
  Object.entries(tokens).forEach(([key, value]) => {
    const cssVar = TOKEN_TO_CSS[key];
    if (cssVar && value) {
      root.style.setProperty(cssVar, value);
    }
  });

  // Legacy compatibility — map to old variable names
  root.style.setProperty("--brand-primary", tokens.primary || "#00f3ff");
  root.style.setProperty("--brand-secondary", tokens.secondary || "#bc13fe");
  root.style.setProperty("--brand-accent", tokens.accent || "#06b6d4");
  root.style.setProperty("--brand-surface", tokens.surface || "#0a0a0b");
  root.style.setProperty("--neon-blue", tokens.primary || "#00f3ff");
  root.style.setProperty("--neon-purple", tokens.secondary || "#bc13fe");
  root.style.setProperty("--bg-dark", tokens.background || "#000000");
  root.style.setProperty("--neon-glow", tokens.glowPrimary || "rgba(0,243,255,0.2)");
  root.style.setProperty("--surface-card", tokens.cardBg || "rgba(255,255,255,0.02)");
}

export function ThemeManager() {
  const { data } = useQuery(GET_THEME);

  // Apply theme from GraphQL on load / data change
  useEffect(() => {
    if (data?.getTheme?.tokens) {
      applyTokens(data.getTheme.tokens);
    }
  }, [data]);

  // Listen for real-time theme updates via WebSocket
  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000", {
      transports: ["websocket", "polling"],
    });

    socket.on("theme_update", (theme: any) => {
      if (theme?.tokens) {
        applyTokens(theme.tokens);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return null;
}
