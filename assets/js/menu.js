/* =========================================================
   MENÚ MÓVIL (mejora progresiva)

   Sin este archivo, el menú se ve siempre desplegado y todo funciona.
   Con este archivo, en celular el menú se pliega detrás del botón "Menú".

   El estado vive en UN solo lugar: el atributo aria-expanded del botón.
     aria-expanded="true"  → menú abierto
     aria-expanded="false" → menú cerrado
   El CSS (layout.css) lee ese atributo para mostrar u ocultar el menú,
   y los lectores de pantalla lo anuncian ("Menú, expandido/contraído").
   ========================================================= */

(function () {
  // 1. Buscar las piezas en el HTML. Si falta alguna, no hacemos nada.
  const header = document.querySelector(".site-header");
  const button = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu-principal");

  if (!header || !button || !menu) {
    return;
  }

  // 2. Activar el modo plegable: el CSS solo oculta el menú
  //    cuando el header tiene esta clase. Luego mostramos el botón.
  header.classList.add("site-header--js");
  button.hidden = false;

  // 3. Funciones pequeñas para leer y cambiar el estado.
  function isOpen() {
    return button.getAttribute("aria-expanded") === "true";
  }

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
  }

  // 4. Clic en el botón: si está abierto lo cierra, y al revés.
  button.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  // 5. Tecla Escape: cierra el menú y devuelve el foco al botón,
  //    para que quien usa teclado no pierda su lugar.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // 6. Al elegir un enlace del menú, se cierra
  //    (la página baja a la sección elegida).
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });
})();
