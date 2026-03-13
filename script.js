// кнопка для десктопа и планшета
const btn = document.getElementById("toggleBrands");
const list = document.getElementById("brandsList");
const btnText = btn.querySelector('.services__read-more-text');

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

// мобилка
let swiper = null;

function initSwiper() {
    
    if (window.innerWidth <= 720 && !swiper && typeof Swiper !== 'undefined') {
        const sliderElement = document.querySelector(".brands-slider");
        if (sliderElement) {
            swiper = new Swiper(".brands-slider", {
                slidesPerView: "auto",
                spaceBetween: 16,
                freeMode: true,
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                observer: true,
                observeParents: true,
                watchOverflow: true,
            });
            console.log('Swiper initialized on mobile');
        }
    }
}


document.addEventListener('DOMContentLoaded', function() {
    initSwiper();
});


let resizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
       
        if (window.innerWidth > 720 && swiper) {
            swiper.destroy(true, true);
            swiper = null;
            console.log('Swiper destroyed');
        } 
      
        else if (window.innerWidth <= 720 && !swiper) {
            initSwiper();
        }
    }, 250);
});