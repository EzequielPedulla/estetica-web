"use client";

import { useEffect, useRef, useState } from "react";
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

type SearchableService = {
  id: string;
  name: string;
  price: string;
  category: { name: string } | null;
};

const links = [
  { href: "#somos", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#cursos", label: "Cursos" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Nav({
  serviceCategories = [],
  searchableServices = [],
}: {
  serviceCategories?: Category[];
  searchableServices?: SearchableService[];
}) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(event.target as Node)
      ) {
        closeSearch();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeSearch();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
  }

  function toggleSearch() {
    if (searchOpen) {
      closeSearch();
    } else {
      setSearchOpen(true);
      setOpen(false);
    }
  }

  function toggleMenu() {
    setOpen((prev) => {
      const next = !prev;
      if (next) closeSearch();
      return next;
    });
  }

  const normalizedQuery = query.trim().toLowerCase();
  const filteredServices = normalizedQuery
    ? searchableServices.filter((service) =>
        `${service.name} ${service.category?.name ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : searchableServices;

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

        {searchableServices.length > 0 && (
          <div className={styles.searchWrap} ref={searchWrapRef}>
            <button
              type="button"
              className={styles.searchToggle}
              aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar un servicio"}
              aria-expanded={searchOpen}
              onClick={toggleSearch}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {searchOpen && (
              <div className={styles.searchPanel}>
                <div className={styles.searchInputWrap}>
                  <svg
                    className={styles.searchInputIcon}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    ref={searchInputRef}
                    type="text"
                    className={styles.searchInput}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar un servicio…"
                  />
                  <button
                    type="button"
                    className={styles.searchClose}
                    aria-label="Cerrar búsqueda"
                    onClick={closeSearch}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {filteredServices.length > 0 ? (
                  <ul className={styles.searchResults}>
                    {filteredServices.map((service) => (
                      <li key={service.id}>
                        <Link
                          href={
                            service.category
                              ? `#servicios-${slugify(service.category.name)}`
                              : "#servicios"
                          }
                          className={styles.searchResultRow}
                          onClick={closeSearch}
                        >
                          <span className={styles.searchResultInfo}>
                            <span className={styles.searchResultName}>
                              {service.name}
                            </span>
                            {service.category && (
                              <span className={styles.searchResultCategory}>
                                {service.category.name}
                              </span>
                            )}
                          </span>
                          <span className={styles.searchResultPrice}>
                            {service.price}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.searchEmpty}>
                    No encontramos servicios para &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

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
          onClick={toggleMenu}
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
