"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Cursos.module.css";
import WhatsAppButton from "./WhatsAppButton";

type Curso = {
  id: string;
  name: string;
  price: string | null;
  next_date: string | null;
  description: string | null;
  image_url: string | null;
  whatsapp_message: string;
};

function buildTeaser(description: string) {
  return description.replace(/\s+/g, " ").trim();
}

function PriceLine({ curso }: { curso: Curso }) {
  return (
    <div className={styles.price}>
      {curso.price ?? "Próxima fecha a confirmar"}
      {curso.next_date ? ` · ${curso.next_date}` : ""}
      {!curso.price && !curso.next_date ? " — consultá cupos por WhatsApp" : ""}
    </div>
  );
}

export default function CursosGrid({ cursos }: { cursos: Curso[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = cursos.find((curso) => curso.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openId]);

  return (
    <>
      <div className={styles.grid}>
        {cursos.map((curso) => (
          <div className={styles.card} key={curso.id}>
            {curso.image_url && (
              <div className={styles.imageWrap}>
                <Image
                  src={curso.image_url}
                  alt={curso.name}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  className={styles.image}
                />
              </div>
            )}
            <div className={styles.body}>
              <h3>{curso.name}</h3>
              {curso.description && (
                <>
                  <div className={styles.teaserWrap}>
                    <p className={styles.teaserClamp}>
                      {buildTeaser(curso.description)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className={styles.verMas}
                    onClick={() => setOpenId(curso.id)}
                  >
                    Ver más
                  </button>
                </>
              )}
              <PriceLine curso={curso} />
              <WhatsAppButton variant="outline" message={curso.whatsapp_message}>
                Inscribirme
              </WhatsAppButton>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className={styles.scrim} onClick={() => setOpenId(null)}>
          <div
            className={styles.modalPanel}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              aria-label="Cerrar"
              onClick={() => setOpenId(null)}
            >
              <svg
                width="16"
                height="16"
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

            {selected.image_url && (
              <div className={styles.modalImageWrap}>
                <Image
                  src={selected.image_url}
                  alt={selected.name}
                  fill
                  sizes="560px"
                  className={styles.image}
                />
              </div>
            )}

            <div className={styles.modalBody}>
              <h3>{selected.name}</h3>
              <PriceLine curso={selected} />
              {selected.description && (
                <p className={styles.modalDesc}>
                  {selected.description.replace(/\r\n/g, "\n")}
                </p>
              )}
              <WhatsAppButton message={selected.whatsapp_message}>
                Inscribirme por WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
