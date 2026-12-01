function readMore(btn) {

    var card = btn.parentElement;
    var dots = card.querySelector(".dots");
    var dettagli = card.querySelector(".dettagli");

    var isEnglish = document.documentElement.lang === "en";

    if (dots.style.display === "none") {
        dots.style.display = "inline";
        btn.innerHTML = isEnglish ? "Read more" : "Leggi di più";
        dettagli.style.display = "none";
    } else {
        dots.style.display = "none";
        btn.innerHTML = isEnglish ? "Close" : "Chiudi";
        dettagli.style.display = "inline";
    }
}