// Remplace assets/menu-reset.js du thème hugo-book.
// Le thème rétablissait la position de défilement du menu d'une page à
// l'autre : le menu s'ouvrait souvent à mi-hauteur et cachait la couverture
// du cours. Ici, le menu part du haut et ne défile que si le lien de la page
// courante serait autrement hors de vue ; il est alors placé au tiers.
(function () {
  var menu = document.querySelector("aside .book-menu-content");
  if (!menu) return;
  var active = menu.querySelector("a.active");
  if (!active) return;
  var top = active.getBoundingClientRect().top - menu.getBoundingClientRect().top + menu.scrollTop;
  if (top + active.offsetHeight > menu.clientHeight) {
    menu.scrollTop = top - menu.clientHeight / 3;
  }
})();
