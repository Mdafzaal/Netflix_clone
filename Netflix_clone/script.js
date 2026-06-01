const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const slider = document.getElementById("slider");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const slider = document.getElementById("slider");

function scrollRightBtn() {
    slider.scrollBy({
        left: 800,
        behavior: "smooth"
    });
}

function scrollLeftBtn() {
    slider.scrollBy({
        left: -800,
        behavior: "smooth"
    });
}

slider.addEventListener("scroll", () => {

    prevBtn.style.display =
        slider.scrollLeft <= 0 ? "none" : "block";

    nextBtn.style.display =
        slider.scrollLeft + slider.clientWidth >= slider.scrollWidth
        ? "none"
        : "block";
});

function scrollRightBtn() {
    slider.scrollBy({
        left: 800,
        behavior: "smooth"
    });
}

function scrollLeftBtn() {
    slider.scrollBy({
        left: -800,
        behavior: "smooth"
    });
}

slider.addEventListener("scroll", () => {

    prevBtn.style.display =
        slider.scrollLeft <= 0 ? "none" : "block";

    nextBtn.style.display =
        slider.scrollLeft + slider.clientWidth >= slider.scrollWidth
        ? "none"
        : "block";
});