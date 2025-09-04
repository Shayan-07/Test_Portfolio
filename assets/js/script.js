document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".navbar");
    const hero = document.querySelector(".hero");
    hero.style.paddingTop = `${navbar.clientHeight + 40}px`

})

document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.scroll-hide');
    hiddenElements.forEach((el) => observer.observe(el));
});


let sections = document.querySelectorAll('.active-state');
let activelinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;

    sections.forEach(sec => {
        let top = sec.offsetTop - 50;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
            activelinks.forEach(link => {
                link.classList.remove('activeLink');
                if (link.getAttribute('href').includes(id)) {
                    link.classList.add('activeLink');
                }
            });
        }
    });
});

const nav = document.querySelector(".navbar .nav");
const hamburger = document.querySelector(".hamburger")
const closeBtn = document.querySelector(".closeBtn")
hamburger.addEventListener("click", e => nav.style.transform = "translateX(0)")
closeBtn.addEventListener("click", e => nav.style.transform = "translateX(calc(100% + 1rem + 15px))")

document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        slidesPerView: 3,
        slidesPerGroup: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            1024: { slidesPerView: 3, spaceBetween: 30 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            0: { slidesPerView: 1, spaceBetween: 10 }
        }
    });
});