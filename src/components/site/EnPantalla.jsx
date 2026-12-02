import React from 'react';
import Section from '@/components/site/Section';
import { IMAGES } from '@/data/alfa';

// Capturas reales de ALFA (no maquetas): se rehacen en la nube con cada versión que cambia la interfaz.
export default function EnPantalla() {
  return (
    <Section
      id="en-pantalla"
      tag="[ en pantalla ]"
      title="Así se ve ALFA en Windows"
      intro="Una captura real de la versión actual: el ojo de ALFA, el chat y, al lado, el panel de la lista de la compra que también llevas en el móvil."
    >
      <figure className="m-0">
        <img
          src={IMAGES.capturaCompra}
          alt="Ventana de ALFA con el ojo rojo, el chat y el panel «Lista de la compra» con huevos camperos, pan de molde, atún, tomates y café"
          width="834"
          height="648"
          loading="lazy"
          decoding="async"
          className="mx-auto block h-auto w-full max-w-[834px] rounded-[10px] border border-[rgba(124,108,240,0.5)] [box-shadow:0_0_50px_-12px_#6C5CE7]"
        />
        <figcaption className="mt-3 text-center font-mono text-[12px] text-[#8e99d0]">
          Menú → «COMPRA 買物»: clic para tachar, escribe para añadir. También por voz: «añade pan a la lista».
        </figcaption>
      </figure>
    </Section>
  );
}
