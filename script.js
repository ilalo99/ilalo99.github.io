function readMore(btn) {

  var card = btn.parentElement;

  var dots = card.querySelector(".dots");
  var dettagli = card.querySelector(".dettagli");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btn.innerHTML = "Leggi di più";
    dettagli.style.display = "none";
  } else {
    dots.style.display = "none";
    btn.innerHTML = "Chiudi";
    dettagli.style.display = "inline";
  }
}
