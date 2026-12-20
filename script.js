/* =========================================================
   Prathamesh Thange | Portfolio
   1. Settings   2. Theme   3. Mobile menu   4. Active nav link
   5. Experience route progress   6. Footer year
   7. Character counter   8. Contact form
   ========================================================= */

// ================= 1. SETTINGS =================

// Where your messages should go.
// Option A (works immediately, no signup): leave FORM_ENDPOINT empty.
//   The form then opens the visitor's email app with the message filled in.
// Option B (recommended): create a free form at https://formspree.io,
//   paste your endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
//   Messages then arrive in your inbox without the visitor leaving the page.
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "prathameshthange668@gmail.com";


// ================= 2. THEME (light / dark) =================

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    const isDark = theme === "dark";
    themeToggle.innerHTML = isDark
        ? '<i class="bi bi-sun"></i>'
        : '<i class="bi bi-moon-stars"></i>';
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

applyTheme(root.getAttribute("data-theme") || "light");

themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);

    try {
        localStorage.setItem("theme", next);
    } catch (error) {
        /* storage blocked: the theme still changes for this visit */
    }
});


// ================= 3. MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");

function setMenu(open) {
    siteNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = open
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-list"></i>';
}

menuBtn.addEventListener("click", function () {
    setMenu(!siteNav.classList.contains("open"));
});

siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenu(false);
    }
});


// ================= 4. ACTIVE NAV LINK =================

const navLinks = siteNav.querySelectorAll("a");
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const spy = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                navLinks.forEach(function (link) {
                    const active = link.getAttribute("href") === "#" + entry.target.id;
                    if (active) {
                        link.setAttribute("aria-current", "true");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
        spy.observe(section);
    });
}


// ================= 5. EXPERIENCE ROUTE PROGRESS =================
// The blue line fills and each waypoint lights up as you scroll down.

const route = document.getElementById("route");
const waypoints = route ? route.querySelectorAll(".waypoint") : [];
let ticking = false;

function updateRoute() {
    ticking = false;
    if (!route) return;

    const marker = window.innerHeight * 0.6;
    const box = route.getBoundingClientRect();
    const ratio = Math.min(Math.max((marker - box.top) / box.height, 0), 1);

    route.style.setProperty("--progress-ratio", ratio.toFixed(3));

    waypoints.forEach(function (point) {
        const top = point.getBoundingClientRect().top;
        point.classList.toggle("reached", top < marker);
    });
}

function requestRouteUpdate() {
    if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateRoute);
    }
}

window.addEventListener("scroll", requestRouteUpdate, { passive: true });
window.addEventListener("resize", requestRouteUpdate);
updateRoute();


// ================= 6. FOOTER YEAR =================

document.getElementById("year").textContent = new Date().getFullYear();


// ================= 7. CHARACTER COUNTER =================

const message = document.getElementById("message");
const charCount = document.getElementById("charCount");

message.addEventListener("input", function () {
    charCount.textContent = message.value.length;
});


// ================= 8. CONTACT FORM =================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(inputId, errorId, text) {
    const input = document.getElementById(inputId);
    document.getElementById(errorId).textContent = text;

    if (text) {
        input.setAttribute("aria-invalid", "true");
    } else {
        input.removeAttribute("aria-invalid");
    }
}

function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = "form-status " + (type || "");
}

function validateForm(values) {
    let valid = true;

    if (values.name === "") {
        setError("name", "nameError", "Enter your name.");
        valid = false;
    } else {
        setError("name", "nameError", "");
    }

    if (values.email === "") {
        setError("email", "emailError", "Enter your email address.");
        valid = false;
    } else if (!emailPattern.test(values.email)) {
        setError("email", "emailError", "Enter a valid email, like name@example.com.");
        valid = false;
    } else {
        setError("email", "emailError", "");
    }

    if (values.message === "") {
        setError("message", "messageError", "Write a message.");
        valid = false;
    } else if (values.message.length < 10) {
        setError("message", "messageError", "Write at least 10 characters.");
        valid = false;
    } else {
        setError("message", "messageError", "");
    }

    return valid;
}

function resetForm() {
    contactForm.reset();
    charCount.textContent = "0";
}

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    showStatus("", "");

    const values = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: message.value.trim()
    };

    if (!validateForm(values)) return;

    // Option A: no endpoint set, so open the visitor's email app
    if (!FORM_ENDPOINT) {
        const subject = encodeURIComponent("Portfolio message from " + values.name);
        const body = encodeURIComponent(
            values.message + "\n\nFrom: " + values.name + " (" + values.email + ")"
        );

        window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
        showStatus("Your email app should open with the message ready to send.", "ok");
        return;
    }

    // Option B: send to Formspree (or any service that accepts a JSON POST)
    const submitBtn = contactForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    showStatus("Sending...", "");

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(values)
        });

        if (!response.ok) throw new Error("Request failed");

        showStatus("Message sent. I will reply by email.", "ok");
        resetForm();

    } catch (error) {
        showStatus(
            "The message was not sent. Email me directly at " + CONTACT_EMAIL + ".",
            "fail"
        );
    } finally {
        submitBtn.disabled = false;
    }
});
