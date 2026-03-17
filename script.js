const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const icon = document.getElementById("menu-icon");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");

    icon.textContent =
        menu.classList.contains("active") ? "✖" : "☰";
});

window.addEventListener("scroll", function(){
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

function revealOnScroll(){
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;
        const revealPoint = 100;

        if(elementTop < windowHeight - revealPoint){
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("scroll", function(){
    const scrollPosition = window.pageYOffset;
    const heroVideo = document.querySelector(".hero-video");

    heroVideo.style.transform = "translateY(" + scrollPosition * 0.3 + "px)";
});

const counters = document.querySelectorAll(".counter");
let started = false;

function startCounter(){
    const section = document.querySelector(".performance");
    const sectionTop = section.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;

    if(sectionTop < screenPosition && !started){
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const speed = target / 150;

            const updateCounter = () => {
                if(count < target){
                    count += speed;
                    counter.innerText = count.toFixed(1);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        });

        started = true;
    }
}

window.addEventListener("scroll", startCounter);