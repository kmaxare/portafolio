/* =========================================================
   CARRUSEL DE CASOS (mejora progresiva)

   Sin este archivo: el carrusel se desliza con el dedo, el trackpad
   o la barra de desplazamiento. Todas las tarjetas están en el HTML.

   Con este archivo:
     - se muestran las flechas y el contador "1 de N" (están en el HTML con hidden);
     - cada flecha avanza o retrocede el ancho de una tarjeta;
     - las flechas se desactivan en los extremos;
     - si todas las tarjetas caben, los controles se ocultan.

   Este código NUNCA cambia el contenido de las tarjetas: solo desplaza.
   El desplazamiento suave lo decide el CSS (scroll-behavior), que ya
   respeta "reducir movimiento".
   ========================================================= */

(function () {
  // Funciona con cualquier .carousel de la página (hoy solo hay uno).
  document.querySelectorAll(".carousel").forEach(setUpCarousel);

  function setUpCarousel(carousel) {
    // 1. Buscar las piezas. Si falta alguna, no hacemos nada.
    const track = carousel.querySelector(".carousel__track");
    const items = carousel.querySelectorAll(".carousel__item");
    const controls = carousel.querySelector(".carousel__controls");
    const prev = carousel.querySelector(".carousel__button--prev");
    const next = carousel.querySelector(".carousel__button--next");
    const status = carousel.querySelector(".carousel__status");

    if (!track || items.length === 0 || !controls || !prev || !next || !status) {
      return;
    }

    // 2. Cuánto avanzar en cada clic: el ancho de una tarjeta + el espacio entre tarjetas.
    function stepSize() {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return items[0].getBoundingClientRect().width + gap;
    }

    // 3. Clic en las flechas: desplazar una tarjeta hacia un lado u otro.
    prev.addEventListener("click", function () {
      track.scrollBy({ left: -stepSize() });
    });

    next.addEventListener("click", function () {
      track.scrollBy({ left: stepSize() });
    });

    // 4. Actualizar flechas y contador según la posición actual.
    function update() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const atStart = track.scrollLeft <= 1;         // 1 px de margen por redondeos
      const atEnd = track.scrollLeft >= maxScroll - 1;

      // Si todo cabe (no hay nada que desplazar), ocultar los controles.
      controls.hidden = maxScroll <= 1;

      prev.disabled = atStart;
      next.disabled = atEnd;

      // Número de la tarjeta visible. Al final siempre es la última.
      let current = Math.round(track.scrollLeft / stepSize()) + 1;
      if (atEnd) {
        current = items.length;
      }
      // Solo se reescribe si cambió: el contador tiene aria-live y
      // el lector de pantalla lo anuncia cada vez que cambia.
      const text = current + " de " + items.length;
      if (status.textContent !== text) {
        status.textContent = text;
      }
    }

    // 5. Volver a calcular al desplazar (con flechas, dedo o trackpad)
    //    y al cambiar el tamaño de la ventana.
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
