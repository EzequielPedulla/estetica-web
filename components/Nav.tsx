"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Nav.module.css";
import WhatsAppButton from "./WhatsAppButton";
import HomeLink from "./HomeLink";
import { slugify } from "@/lib/slugify";

type Category = {
  id: string;
  name: string;
};

const links = [
  { href: "#somos", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cursos", label: "Cursos" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Nav({
  serviceCategories = [],
}: {
  serviceCategories?: Category[];
}) {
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
          {links.map((link) => {
            const hasSubmenu =
              link.href === "#servicios" && serviceCategories.length > 0;
            return (
              <li
                key={link.href}
                className={hasSubmenu ? styles.hasSubmenu : undefined}
              >
                <Link href={link.href}>{link.label}</Link>
                {hasSubmenu && (
                  <ul className={styles.submenu}>
                    {serviceCategories.map((category) => (
                      <li key={category.id}>
                        <Link href={`#servicios-${slugify(category.name)}`}>
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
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
            {link.href === "#servicios" && serviceCategories.length > 0 && (
              <ul className={styles.mobileSubmenu}>
                {serviceCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`#servicios-${slugify(category.name)}`}
                      className={styles.mobileSubLink}
                      onClick={() => setOpen(false)}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
