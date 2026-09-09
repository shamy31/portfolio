

        /* =====================================================
           MOBILE MENU
        ===================================================== */

        const menuButton =
            document.getElementById("menuButton");

        const navLinks =
            document.getElementById("navLinks");


        menuButton.addEventListener("click", () => {


            navLinks.classList.toggle("open");


            const isOpen =
                navLinks.classList.contains("open");


            menuButton.setAttribute(
                "aria-expanded",
                isOpen
            );


            const icon =
                menuButton.querySelector("i");


            if (isOpen) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });


        /* Close menu after clicking */

        document
            .querySelectorAll(".nav-links a")
            .forEach(link => {


                link.addEventListener("click", () => {


                    navLinks.classList.remove("open");


                    menuButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );


                    const icon =
                        menuButton.querySelector("i");


                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");

                });

            });


        /* =====================================================
           NAVBAR SCROLL
        ===================================================== */

        const navbar =
            document.getElementById("navbar");


        window.addEventListener("scroll", () => {


            if (window.scrollY > 50) {

                navbar.classList.add("scrolled");

            } else {

                navbar.classList.remove("scrolled");

            }

        });


        /* =====================================================
           TYPING EFFECT
        ===================================================== */

        const typingText =
            document.getElementById("typingText");


        const words = [

           "Electrical Engineering Student",
           "Data Analyst",
           "Power Systems Simulation",
           "Python & SQL Developer",
           "Power BI Dashboards"

        ];


        let wordIndex = 0;

        let characterIndex = 0;

        let deleting = false;


        function typeEffect() {


            const currentWord =
                words[wordIndex];


            if (!deleting) {


                typingText.textContent =
                    currentWord.substring(
                        0,
                        characterIndex + 1
                    );


                characterIndex++;


                if (
                    characterIndex ===
                    currentWord.length
                ) {


                    deleting = true;


                    setTimeout(
                        typeEffect,
                        1400
                    );


                    return;

                }


            } else {


                typingText.textContent =
                    currentWord.substring(
                        0,
                        characterIndex - 1
                    );


                characterIndex--;


                if (characterIndex === 0) {


                    deleting = false;


                    wordIndex++;


                    if (
                        wordIndex >= words.length
                    ) {

                        wordIndex = 0;

                    }

                }

            }


            setTimeout(

                typeEffect,

                deleting ? 45 : 80

            );

        }


        typeEffect();


        /* =====================================================
           PARTICLES
        ===================================================== */

        const particleContainer =
            document.getElementById("particles");


        const particleCount =
            window.innerWidth < 600 ? 35 : 75;


        for (
            let i = 0;
            i < particleCount;
            i++
        ) {


            const particle =
                document.createElement("span");


            particle.classList.add("particle");


            particle.style.left =
                Math.random() * 100 + "%";


            particle.style.top =
                Math.random() * 100 + "%";


            particle.style.animationDuration =
                5 + Math.random() * 10 + "s";


            particle.style.animationDelay =
                Math.random() * 8 + "s";


            particleContainer.appendChild(
                particle
            );

        }


        /* =====================================================
           MOUSE PARALLAX
        ===================================================== */

        document.addEventListener(
            "mousemove",
            event => {


                if (window.innerWidth < 700) {
                    return;
                }


                const x =
                    event.clientX /
                    window.innerWidth -
                    0.5;


                const y =
                    event.clientY /
                    window.innerHeight -
                    0.5;


                const glowOne =
                    document.querySelector(
                        ".glow-one"
                    );


                const glowTwo =
                    document.querySelector(
                        ".glow-two"
                    );


                glowOne.style.transform =
                    `translate(${x * 30}px, ${y * 30}px)`;


                glowTwo.style.transform =
                    `translate(${-x * 25}px, ${-y * 25}px)`;

            }
        );


        /* =====================================================
           SCROLL REVEAL
        ===================================================== */

        const revealElements =
            document.querySelectorAll(".reveal");


        const revealObserver =
            new IntersectionObserver(

                entries => {


                    entries.forEach(entry => {


                        if (
                            entry.isIntersecting
                        ) {


                            entry.target.classList.add(
                                "visible"
                            );


                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });


        /* =====================================================
           ACTIVE NAVIGATION
        ===================================================== */

        const sections =
            document.querySelectorAll("section");


        const navigationItems =
            document.querySelectorAll(
                ".nav-links a"
            );


        window.addEventListener(
            "scroll",
            () => {


                let currentSection = "";


                sections.forEach(section => {


                    const sectionTop =
                        section.offsetTop - 180;


                    if (
                        window.scrollY >=
                        sectionTop
                    ) {

                        currentSection =
                            section.id;

                    }

                });


                navigationItems.forEach(link => {


                    link.classList.remove(
                        "active"
                    );


                    if (
                        link.getAttribute("href") ===
                        "#" + currentSection
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }

                });

            }
        );


        /* =====================================================
           CONTACT FORM
        ===================================================== */

        const contactForm =
            document.getElementById(
                "contactForm"
            );


        const formMessage =
            document.getElementById(
                "formMessage"
            );


        contactForm.addEventListener(
            "submit",
            event => {


                event.preventDefault();


                const name =
                    document
                        .getElementById("name")
                        .value
                        .trim();


                const email =
                    document
                        .getElementById("email")
                        .value
                        .trim();


                const message =
                    document
                        .getElementById("message")
                        .value
                        .trim();


                if (
                    !name ||
                    !email ||
                    !message
                ) {


                    formMessage.style.display =
                        "block";


                    formMessage.textContent =
                        "Please fill in all fields.";


                    return;

                }


                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (
                    !emailPattern.test(email)
                ) {


                    formMessage.style.display =
                        "block";


                    formMessage.textContent =
                        "Please enter a valid email address.";


                    return;

                }


                formMessage.style.display =
                    "block";


                formMessage.textContent =
                    "Message validated successfully. Connect an email service or backend to receive messages.";


                contactForm.reset();

            }
        );


        /* =====================================================
           BACK TO TOP
        ===================================================== */

        const topButton =
            document.getElementById(
                "topButton"
            );


        window.addEventListener(
            "scroll",
            () => {


                if (window.scrollY > 500) {

                    topButton.classList.add(
                        "show"
                    );

                } else {

                    topButton.classList.remove(
                        "show"
                    );

                }

            }
        );


        topButton.addEventListener(
            "click",
            () => {


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );
// دالة فتح النافذة للصورة
function openModal(element) {
    var modal = document.getElementById("imageModal");
    var modalImg = document.getElementById("expandedImg");
    modal.style.display = "block";
    modalImg.src = element.src;
}

// دالة إغلاق النافذة
function closeModal() {
    var modal = document.getElementById("imageModal");
    modal.style.display = "none";
}

// إغلاق النافذة بزر Esc من لوحة المفاتيح
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

