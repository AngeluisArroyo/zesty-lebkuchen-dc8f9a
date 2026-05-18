
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            ?.scrollIntoView({ behavior: "smooth" });
    });
});



window.addEventListener("scroll", () => {
    const menu = document.querySelector(".menu");

    if (window.scrollY > 50) {
        menu.style.background = "rgba(0,0,0,0.9)";
        menu.style.backdropFilter = "blur(10px)";
    } else {
        menu.style.background = "transparent";
        menu.style.backdropFilter = "none";
    }
});



const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".pon, .servicios, .informacion")
    .forEach(section => {
        section.classList.add("hidden");
        observer.observe(section);
    });



const counters = document.querySelectorAll(".information-1 h3");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.innerText.replace("+", "");
        const count = +counter.getAttribute("data-count") || 0;

        const increment = target / 100;

        if (count < target) {
            counter.setAttribute("data-count", count + increment);
            counter.innerText = Math.ceil(count + increment) + "+";
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    observer.observe(counter);
    counter.addEventListener("animationstart", updateCounter);
});



const navLinks = document.querySelectorAll(".navbar a");
const menuCheckbox = document.getElementById("menu");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuCheckbox.checked = false;
    });
});

const btnTop = document.createElement("button");
btnTop.innerHTML = "↑";
btnTop.classList.add("btn-top");
document.body.appendChild(btnTop);

window.addEventListener("scroll", () => {
    btnTop.style.display = window.scrollY > 300 ? "block" : "none";
});

btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
