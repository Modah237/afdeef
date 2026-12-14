"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

const photos = [
  ["panel_comite", "Les membres de l’AFDEEF autour de la table"],
  ["presidente_discours", "Une prise de parole au micro"],
  ["assemblee_notes", "Les participantes prennent des notes"],
  ["celebration_femmes", "Un moment partagé entre les membres"],
];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [image, caption] = photos[index];
  function change(direction: number) {
    setIndex(current => (current + direction + photos.length) % photos.length);
  }
  return (
    <>
      <div className="photos">
        {photos.map(([name, alt], i) => (
          <button key={name} type="button" aria-label={"Agrandir — " + alt}
            onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
            <Image unoptimized width={600} height={430} src={"/images/" + name + ".jpg"} alt={alt} />
            <span><Maximize2 size={16} /></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label="Photos de l’AFDEEF"
        onKeyDown={event => {
          if (event.key === "ArrowLeft") change(-1);
          if (event.key === "ArrowRight") change(1);
        }}
        onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
        <div>
          <button className="close" type="button" aria-label="Fermer la galerie" onClick={() => dialog.current?.close()}><X /></button>
          <Image unoptimized width={1150} height={780} src={"/images/" + image + ".jpg"} alt={caption} />
          <div className="viewer-controls">
            <button type="button" aria-label="Photo précédente" onClick={() => change(-1)}><ArrowLeft /></button>
            <p aria-live="polite">{index + 1} / {photos.length} · {caption}</p>
            <button type="button" aria-label="Photo suivante" onClick={() => change(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
