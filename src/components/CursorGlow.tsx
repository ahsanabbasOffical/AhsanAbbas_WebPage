"use client";

import { Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        top: position.y - 100,
        left: position.x - 100,
        width: 200,
        height: 200,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
        transition: "top 0.05s linear, left 0.05s linear",
      }}
    />
  );
}