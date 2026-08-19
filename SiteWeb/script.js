const header = document.getElementById("header");
const date = document.querySelector(".date");


window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {
        header.classList.add("scrolled");
        date.classList.add("scrolled");
    }

    if (window.scrollY < 20) {
        header.classList.remove("scrolled");
        date.classList.remove("scrolled");
    }

});