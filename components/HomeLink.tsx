"use client";

import Link from "next/link";
import { MouseEvent, ReactNode } from "react";

type HomeLinkProps = {
  children: ReactNode;
  className?: string;
};

export default function HomeLink({ children, className }: HomeLinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <Link
      href="/"
      aria-label="Ir al inicio"
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
