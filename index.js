document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       HERO SLIDER AUTO SCROLL
       ========================= */
    const track = document.querySelector(".slide-track");
    let scrollAmount = 0;

    function autoSlide() {
        scrollAmount += 1;
        if (scrollAmount >= track.scrollWidth / 2) {
            scrollAmount = 0;
        }
        track.style.transform = `translateX(-${scrollAmount}px)`;
        requestAnimationFrame(autoSlide);
    }
    autoSlide();


    /* =========================
       SEARCH FUNCTIONALITY
       ========================= */
    const searchInput = document.querySelector(".cta-search");
    const searchBtn = document.querySelector(".search .primary");

    searchBtn.addEventListener("click", () => {
        const query = searchInput.value.trim();
        if (query === "") {
            alert("Please enter a movie, event or venue");
        } else {
            alert(`Searching for: ${query}`);
        }
    });


    /* =========================
       LOCATION BUTTON
       ========================= */
    const locationBtn = document.querySelector(".btn.ghost");
    locationBtn.addEventListener("click", () => {
        const city = prompt("Enter your city:");
        if (city) {
            locationBtn.textContent = city;
        }
    });


    /* =========================
       SIGN IN BUTTON
       ========================= */
    const signInBtn = document.querySelector(".actions .primary");
    signInBtn.addEventListener("click", () => {
        alert("Sign In feature coming soon!");
    });


    /* =========================
       NAVBAR ACTIVE STATE
       ========================= */
    const navLinks = document.querySelectorAll(".bms-nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });


    /* =========================
       MOVIE & EVENT CARD CLICK
       ========================= */
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3")?.innerText || "Item";
            alert(`Opening details for: ${title}`);
        });
    });


    /* =========================
       PREMIUM & MUSIC CARD CLICK
       ========================= */
    const premiumCards = document.querySelectorAll(".premium-card, .music-card, .outdoor-card");

    premiumCards.forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h4")?.innerText || "Event";
            alert(`Booking page for: ${title}`);
        });
    });


    /* =========================
       SEE ALL BUTTONS
       ========================= */
    const seeAllBtns = document.querySelectorAll(".see-all-banner a, .see-all-outdoor a");

    seeAllBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Redirecting to See All page...");
        });
    });


    /* =========================
       HOVER EFFECT (JS ENHANCED)
       ========================= */
    const posters = document.querySelectorAll(".poster");

    posters.forEach(poster => {
        poster.addEventListener("mouseenter", () => {
            poster.style.transform = "scale(1.05)";
            poster.style.transition = "0.3s";
        });

        poster.addEventListener("mouseleave", () => {
            poster.style.transform = "scale(1)";
        });
    });

});
