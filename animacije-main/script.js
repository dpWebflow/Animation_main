// Animacija za tekst
let textTag = document.querySelector('.section1 h1');
let text = textTag.textContent;
let splittedText = text.split('');
textTag.innerHTML = '';

for (let i = 0; i < splittedText.length; i++) {
    if (splittedText[i] === " ") {
        splittedText[i] = "&nbsp;";
    }
    textTag.innerHTML += `<span>${splittedText[i]}</span>`;
}

let spans = textTag.querySelectorAll('span');
let k = 0;

let interval = setInterval(() => {
    let singleSpan = spans[k];
    singleSpan.className = 'fadeMove';
    k++;

    if (k === spans.length) {
        clearInterval(interval);
    }
}, 70);

// Animacija za border-line
let border = document.querySelector('.border-line');
let animationWidth = 0;

window.onscroll = () => {
    if (this.oldScroll > this.scrollY) {
        animationWidth -= 1.5;
    } else {
        animationWidth += 1.5;
    }

    if (animationWidth >= 100) {
        animationWidth = 100;
    }

    if (animationWidth <= 0) {
        animationWidth = 0;
    }

    border.style.width = animationWidth + '%';
    this.oldScroll = this.scrollY;

    imageAnimation();
};

// Animacija za slike
const imageAnimation = () => {
    let sectionForAnimation = document.querySelector('.section2 .images');
    let sectionPosition = sectionForAnimation.getBoundingClientRect().top;
    let screenPosition = window.innerHeight / 1.3;

    let leftImage = document.querySelector('.slideFromLeft');
    let rightImage = document.querySelector('.slideFromRight');

    if (sectionPosition < screenPosition) {
        leftImage.classList.add('animated');
        rightImage.classList.add('animated');
    }
};

// Particles.js konfiguracija
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 160,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#ffffff"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            }
        },
        "opacity": {
            "value": 1,
            "random": true,
            "anim": {
                "enable": true,
                "speed": 1,
                "opacity_min": 0,
                "sync": false
            }
        },
        "size": {
            "value": 3,
            "random": true,
            "anim": {
                "enable": false,
                "speed": 4,
                "size_min": 0.3,
                "sync": false
            }
        },
        "line_linked": {
            "enable": false,
            "distance": 150,
            "color": "#ffffff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 1,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 600
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "bubble"
            },
            "onclick": {
                "enable": true,
                "mode": "repulse"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 400,
                "line_linked": {
                    "opacity": 1
                }
            },
            "bubble": {
                "distance": 250,
                "size": 0,
                "duration": 2,
                "opacity": 0,
                "speed": 3
            },
            "repulse": {
                "distance": 400,
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});
