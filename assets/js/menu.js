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


/* =========================================================
   SECCIÓN ACTIVA EN EL MENÚ (mejora progresiva)

   Marca con fondo oscuro el enlace de la sección que se ve en pantalla.
   Solo funciona en la página principal (enlaces que empiezan con #).
   Sin este código, el menú simplemente no marca ninguna sección.

   Cómo funciona: IntersectionObserver avisa cuando una sección
   cruza una franja horizontal en el centro de la pantalla.
   ========================================================= */

(function () {
  // 1. Enlaces del menú que apuntan a una sección de esta misma página.
  const links = document.querySelectorAll('#menu-principal a[href^="#"]');

  // Si el navegador es muy antiguo o no hay enlaces, no hacemos nada.
  if (!("IntersectionObserver" in window) || links.length === 0) {
    return;
  }

  // 2. Marcar un enlace como activo y desmarcar los demás.
  function setActive(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // 3. Vigilar cada sección. rootMargin recorta la pantalla a una franja
  //    entre el 40 % y el 50 % de su altura: la sección que pasa por ahí
  //    es la "activa".
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px" });

  // 4. Qué vigilar: las secciones del menú y también las que NO están
  //    en el menú (como la presentación, id="inicio"). Al pasar por estas
  //    últimas no coincide ningún enlace, así que el menú queda sin marcar.
  links.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      observer.observe(section);
    }
  });

  document.querySelectorAll("main section[id]").forEach(function (section) {
    observer.observe(section);
  });
})();
