"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Nav.module.css";
import WhatsAppButton from "./WhatsAppButton";
import HomeLink from "./HomeLink";

const links = [
  { href: "#somos", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cursos", label: "Cursos" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className="container">
        <HomeLink>
          <Image
            className={styles.logo}
            src="/logo.png"
            alt="Diamond Estudio"
            width={590}
            height={316}
            priority
          />
        </HomeLink>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <WhatsAppButton
          className={styles.desktopOnly}
          message="Hola! Quiero reservar un turno"
        >
          Reservar
        </WhatsAppButton>
        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <ul className={`${styles.mobileLinks} ${open ? styles.mobileLinksOpen : ""}`}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
