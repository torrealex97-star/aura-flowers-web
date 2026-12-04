/* AURA FLOWERS · Páginas de categoría: sustituye la lista estática (la que leen los
   rastreadores sin JavaScript) por las tarjetas con el estado real de cada pieza. */
(function () {
  "use strict";
  var A = window.Aura, el = A.$("[data-cat-grid]");
  function pintar() {
    var cat = el.getAttribute("data-cat-grid");
    el.innerHTML = A.sortProducts(A.cat.productos.filter(function (p) { return p.categoria === cat; })).map(A.card).join("");
  }
  pintar(); // core.js enlaza y anima las tarjetas al terminar de cargar la página
  document.addEventListener("aura:stock", function () { pintar(); A.bindLinks(el); A.observe(el); });
})();
