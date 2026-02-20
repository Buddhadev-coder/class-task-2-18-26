//  for toogle button
const toggle = document.getElementById("toggle");
const track = document.getElementById("track");
const dot = document.getElementById("dot");

toggle.addEventListener("change", function () {
    if (this.checked) {
        track.classList.remove("bg-gray-300");
        track.classList.add("bg-[#FF8C00]");

        dot.classList.add("translate-x-7");


        document.body.classList.add("active-mode");
    } else {
        track.classList.remove("bg-[#FF8C00]");
        track.classList.add("bg-gray-300");

        dot.classList.remove("translate-x-7");

        document.body.classList.remove("active-mode");
    }
});

// for swiper slider


const swiper = new Swiper('.swiper', {
    direction: 'vertical',
    loop: true,

    slidesPerView: 1,   // ❗ correct property name
    spaceBetween: 20,

    speed: 800,         // smooth transition speed
    mousewheel: {
        forceToAxis: true,
        sensitivity: 1,
        releaseOnEdges: true,
    },

    keyboard: {
        enabled: true,
        onlyInViewport: true,
    },

    grabCursor: true,

    watchOverflow: true, // disables if not enough slides

    breakpoints: {
        768: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 1,
        }
    }
});


let menu = document.querySelector('#nav-menu');
let menuToggle = document.querySelector('#mobile-menu-toggle');

menuToggle.addEventListener('click', () =>{
    menu.classList.toggle('-translate-x-full')
})