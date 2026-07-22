
class MobileNavbar {
    constructor(mobileMenu, navList, navLinks) {
        this.mobileMenu = document.querySelector(mobileMenu);
        this.navList = document.querySelector(navList);
        this.navLinks = document.querySelectorAll(navLinks);
        this.activeClass = "active";

        this.handleClick = this.handleClick.bind(this);
    }

    animateLinks() {
        this.navLinks.forEach((link, index) => {
            link.style.animation
                ? (link.style.animation = "")
                : (link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`);
        });
    }

    handleClick() {
        this.navList.classList.toggle(this.activeClass);
        this.mobileMenu.classList.toggle(this.activeClass);
        this.animateLinks();
    }
    
    addClickEvent() {
        this.mobileMenu.addEventListener("click", this.handleClick);

        this.navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                // Só fecha se o menu estiver atualmente aberto
                if (this.navList.classList.contains(this.activeClass)) {
                    this.handleClick();
                }
            });
        });
    }

    Init() {
        if (this.mobileMenu) {
            this.addClickEvent();
        }
        return this;
    }
}

const mobileNavbar = new MobileNavbar(
    ".mobile-menu",
    ".nav-list",
    ".nav-list a",
);

mobileNavbar.Init();

const visor = document.getElementById("resultado");

function insert(num) {
    let numero = visor.textContent;
    visor.innerHTML = numero + num;
}

function clean() {
    visor.textContent = "";
}

function back() {
    let numeroVisor = visor.textContent;
    visor.innerHTML = numeroVisor.substring(0, numeroVisor.length - 1);
}

function calcular() {
    let numeroVisor = visor.textContent;
    if (numeroVisor) {
        visor.innerHTML = eval(numeroVisor);
    }
}
