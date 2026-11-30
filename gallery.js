// Aluseks on W3Schoolsi Lightboxi näide:
// https://www.w3schools.com/howto/howto_js_lightbox.asp
// Kohandatud Olraido veebilehe kolme pildi jaoks.

var slideIndex = 1;

// Avab suure pildigalerii.
function openModal() {
    document.getElementById("myModal").style.display = "block";
}

// Sulgeb suure pildigalerii.
function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

// Liigub eelmise või järgmise pildi juurde.
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Avab selle pildi, millele kasutaja vajutas.
function currentSlide(n) {
    showSlides(slideIndex = n);
}

// Peidab teised pildid ja näitab ainult valitud pilti.
function showSlides(n) {
    var slides = document.getElementsByClassName("mySlides");

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    for (var i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex - 1].style.display = "block";
}
