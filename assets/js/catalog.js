/* =========================================================
   CATÁLOGO: botón "Ver HTML" debajo de cada ejemplo.
   Solo se usa en catalogo/index.html.

   Toma el HTML de cada recuadro .catalog__example y lo muestra
   como texto, listo para copiar. Así el código mostrado siempre
   coincide con el ejemplo (no hay que mantener dos copias).
   ========================================================= */

(function () {
  const examples = document.querySelectorAll(".catalog__example");

  examples.forEach(function (example) {
    // 1. Limpiar el HTML: quitar la sangría común a todas las líneas.
    const lines = example.innerHTML.split("\n").filter(function (line) {
      return line.trim() !== "";
    });
    const indent = Math.min.apply(null, lines.map(function (line) {
      return line.match(/^\s*/)[0].length;
    }));
    const code = lines.map(function (line) {
      return line.slice(indent);
    }).join("\n");

    // 2. Crear el desplegable: <details><summary>Ver HTML</summary><pre><code>
    const details = document.createElement("details");
    details.className = "catalog__code";

    const summary = document.createElement("summary");
    summary.textContent = "Ver HTML";

    const pre = document.createElement("pre");
    const codeElement = document.createElement("code");
    codeElement.textContent = code; // textContent: se muestra como texto, no se ejecuta

    pre.appendChild(codeElement);
    details.appendChild(summary);
    details.appendChild(pre);

    // 3. Colocarlo justo después del ejemplo.
    example.after(details);
  });
})();
