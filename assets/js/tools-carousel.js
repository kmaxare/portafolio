/* =========================================================
   CARRUSEL DE HERRAMIENTAS (mejora progresiva)

   Sin este archivo: se ven los 4 grupos de herramientas uno debajo del otro.

   Con este archivo:
     - se ve un grupo a la vez y cambia solo cada 5 segundos;
     - las esferas de abajo eligen el grupo;
     - el botón ⏸/▶ pausa o reanuda el cambio automático;
     - también se pausa mientras el mouse o el foco del teclado están encima;
     - si la persona pidió "reducir movimiento", empieza en pausa.

   Para cambiar la velocidad, edita INTERVALO (en milisegundos).
   ========================================================= */

(function () {
  const INTERVALO = 5000; // 5 segundos

  // 1. Buscar las piezas. Si falta alguna, no hacemos nada.
  const panel = document.querySelector(".tools-panel");
  if (!panel) {
    return;
  }

  const slides = panel.querySelectorAll(".tools-slide");
  const dots = panel.querySelectorAll(".tools-panel__dot");
  const controls = panel.querySelector(".tools-panel__controls");
  const pauseButton = panel.querySelector(".tools-panel__pause");

  if (slides.length < 2 || dots.length !== slides.length || !controls || !pauseButton) {
    return;
  }

  // 2. Estado: qué diapositiva se ve y por qué podría estar en pausa.
  let current = 0;
  let timer = null;
  let pausedByUser = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pausedByHover = false;

  // 3. Activar el modo carrusel: el CSS muestra solo la diapositiva activa.
  panel.classList.add("tools-panel--js");
  controls.hidden = false;

  // 4. Mostrar una diapositiva y marcar su esfera.
  function show(index) {
    current = index;
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === index);
    });
    dots.forEach(function (dot, i) {
      if (i === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function showNext() {
    show((current + 1) % slides.length); // después de la última vuelve a la primera
  }

  // 5. Encender o apagar el cambio automático según las pausas.
  function updateTimer() {
    clearInterval(timer);
    timer = null;
    if (!pausedByUser && !pausedByHover) {
      timer = setInterval(showNext, INTERVALO);
    }
  }

  // 6. Botón ⏸/▶: cambia su ícono (vía CSS) y su nombre para lectores de pantalla.
  function updatePauseButton() {
    panel.classList.toggle("tools-panel--paused", pausedByUser);
    pauseButton.setAttribute("aria-label", pausedByUser ? "Reanudar" : "Pausar");
  }

  pauseButton.addEventListener("click", function () {
    pausedByUser = !pausedByUser;
    updatePauseButton();
    updateTimer();
  });

  // 7. Clic en una esfera: mostrar esa diapositiva y reiniciar el conteo.
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
      updateTimer();
    });
  });

  // 8. Pausa mientras el mouse o el foco del teclado están dentro del panel.
  panel.addEventListener("mouseenter", function () {
    pausedByHover = true;
    updateTimer();
  });

  panel.addEventListener("mouseleave", function () {
    pausedByHover = false;
    updateTimer();
  });

  panel.addEventListener("focusin", function () {
    pausedByHover = true;
    updateTimer();
  });

  panel.addEventListener("focusout", function (event) {
    // Solo reanuda si el foco salió del panel (no si pasó a otro botón dentro).
    if (!panel.contains(event.relatedTarget)) {
      pausedByHover = false;
      updateTimer();
    }
  });

  // 9. Arranque.
  show(0);
  updatePauseButton();
  updateTimer();
})();
