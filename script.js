const typingText = document.querySelector(".typing");

const words = [
    "Java Full Stack Developer 🚀",
    "Spring Boot Developer ⚡",
    "React Learner 💻",
    "Creative Coder ✨"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex--);

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex++);

    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

/* Scroll Reveal Animation */

const hiddenElements =
    document.querySelectorAll(".hidden");

const observer =
    new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");
        }

    });

});

hiddenElements.forEach((el)=>{
    observer.observe(el);
});
/* Mobile Menu */

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");

menuToggle.addEventListener("click", ()=>{

    navLinks.classList.toggle("active");

});
/* Particle Background */

tsParticles.load("tsparticles", {

    fpsLimit: 60,

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#8f94fb"
        },

        links: {

            enable: true,

            color: "#8f94fb",

            distance: 150,

            opacity: 0.3
        },

        move: {

            enable: true,

            speed: 1
        },

        size: {

            value: 3
        },

        opacity: {

            value: 0.5
        }

    },

    interactivity: {

        events: {

            onHover: {

                enable: true,

                mode: "grab"
            }
        }
    },

    detectRetina: true
});
/* Mouse Glow Effect */

const glow =
    document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});
/* Active Navbar */

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{

    let current = "";

    sections.forEach((section)=>{

        const sectionTop =
            section.offsetTop;

        if(pageYOffset >= sectionTop - 200){

            current = section.getAttribute("id");
        }

    });

    navItems.forEach((a)=>{

        a.classList.remove("active");

        if(a.getAttribute("href")
            === `#${current}`){

            a.classList.add("active");
        }

    });

});

/* 3D Tilt Effect */

const cards =
    document.querySelectorAll(".project-card");

cards.forEach((card)=>{

    card.addEventListener("mousemove",(e)=>{

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / 20);

        const rotateY =
            ((centerX - x) / 20);

        card.style.transform =

            `rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
            "rotateX(0) rotateY(0)";
    });

});
/* Loader Animation */

window.addEventListener("load",()=>{

    const loader =
        document.querySelector(".loader-wrapper");

    loader.classList.add("fade");

});
/* Button Ripple Effect */

const buttons =
    document.querySelectorAll(".btn");

buttons.forEach((btn)=>{

    btn.addEventListener("click",(e)=>{

        const circle =
            document.createElement("span");

        circle.classList.add("ripple");

        const diameter =
            Math.max(btn.clientWidth,
                     btn.clientHeight);

        circle.style.width =
            circle.style.height =
            `${diameter}px`;

        const rect =
            btn.getBoundingClientRect();

        circle.style.left =
            `${e.clientX - rect.left - diameter/2}px`;

        circle.style.top =
            `${e.clientY - rect.top - diameter/2}px`;

        btn.appendChild(circle);

        setTimeout(()=>{

            circle.remove();

        },600);

    });

});
