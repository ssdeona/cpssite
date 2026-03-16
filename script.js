// кнопка показать / скрыть бренды (десктоп и планшет)
const btn = document.getElementById("toggleBrands");
const list = document.getElementById("brandsList");
const btnText = btn?.querySelector(".services__read-more-text");

if (btn && list && btnText) {
    btn.addEventListener("click", () => {
        list.classList.toggle("open");
        btn.classList.toggle("open");

        if (list.classList.contains("open")) {
            btnText.textContent = "Скрыть";
        } else {
            btnText.textContent = "Показать все";
        }
    });
}


// переменная для swiper
let swiper = null;


// функция инициализации swiper
function initSwiper() {

    if (window.innerWidth <= 720 && swiper === null) {

        const slider = document.querySelector(".brands-slider");

        if (slider) {

            swiper = new Swiper(slider, {
                slidesPerView: "auto",
                spaceBetween: 16,
                speed: 300,
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },

                watchSlidesProgress: true,
                watchOverflow: true,
            });

            console.log("Swiper initialized");
        }
    }
}


// функция уничтожения swiper
function destroySwiper() {

    if (swiper !== null) {
        swiper.destroy(true, true);
        swiper = null;
        console.log("Swiper destroyed");
    }
}


// запуск после загрузки страницы
document.addEventListener("DOMContentLoaded", () => {
    initSwiper();
});


// обработка изменения размера экрана
window.addEventListener("resize", () => {

    if (window.innerWidth <= 720) {
        initSwiper();
    } else {
        destroySwiper();
    }

});
