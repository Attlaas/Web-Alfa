import React from 'react';
import Section from '@/components/site/Section';
import { IMAGES } from '@/data/alfa';

// Capturas reales de ALFA (no maquetas): se rehacen en la nube con cada versión que cambia la interfaz.
const CAPTURAS = [
  {
    src: IMAGES.capturaCompra,
    w: 834,
    h: 648,
    alt: 'Ventana de ALFA con el ojo rojo, el chat y el panel «Lista de la compra» con huevos camperos, pan de molde, atún, tomates y café',
    pie: 'Menú → «COMPRA 買物»: clic para tachar, escribe para añadir. También por voz: «añade pan a la lista».',
  },
  {
    src: IMAGES.capturaAviso,
    w: 422,
    h: 632,
    alt: 'Ventana de ALFA con un recordatorio «llamar a mamá» y los botones POSPONER 10 MIN, EN 1 HORA y HECHA',
    pie: 'Cada recordatorio trae botones: posponer 10 minutos, una hora o darlo por hecho con un clic.',
  },
];

export default function EnPantalla() {
  return (
    <Section
      id="en-pantalla"
      tag="[ en pantalla ]"
      title="Así se ve ALFA en Windows"
      intro="Capturas reales de la versión actual, no maquetas: el ojo de ALFA, el chat, el panel de la lista de la compra que también llevas en el móvil y los botones de los recordatorios."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[834fr_422fr]">
        {CAPTURAS.map((c) => (
          <figure key={c.src} className="m-0">
            <img
              src={c.src}
              alt={c.alt}
              width={c.w}
              height={c.h}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto w-full rounded-[10px] border border-[rgba(124,108,240,0.5)] [box-shadow:0_0_50px_-12px_#6C5CE7]"
              style={{ maxWidth: c.w }}
            />
            <figcaption className="mt-3 text-center font-mono text-[12px] text-[#8e99d0]">{c.pie}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
