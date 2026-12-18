
// =====================================
// 1. DOM CONTENT LOADED
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Deepak's Portfolio!");

    // =====================================
    // 2. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 3. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".service-card, .skill-card, .project-card, .education-card, .about-image-box, .about-title, .about-text, .contact-box"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });


    // =====================================
    // 5. ACTIVE NAVBAR LINK
    // =====================================

    const sections = document.querySelectorAll("section[id]");

    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });


    // =====================================
    // 6. MOBILE NAVBAR CLOSE
    // =====================================

    const navbarLinks = document.querySelectorAll(".nav-link");

    const navbarMenu = document.getElementById("navbarMenu");

    navbarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992) {

                const collapse = bootstrap.Collapse.getInstance(navbarMenu);

                if (collapse) {
                    collapse.hide();
                }

            }

        });

    });


    // =====================================
    // 7. CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formMessage.style.color = "red";

            formMessage.textContent = "Please fill in all fields.";

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.style.color = "red";

            formMessage.textContent = "Please enter a valid email address.";

            return;

        }

        // Replace this with your actual email address.
        const receiverEmail = "your-email@example.com";

        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailURL = "mailto:" + receiverEmail +
            "?subject=" + mailSubject +
            "&body=" + mailBody;

        formMessage.style.color = "#7900c9";

        formMessage.textContent = "Opening your email application...";

        window.location.href = mailURL;

    });

});
