"use client";

import { useEffect, useState } from "react";
import CursorGlow from './CursorGlow'
import Preloader from "./Preloader";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return <>
    <CursorGlow />
    {children}
  </>
  ;
}