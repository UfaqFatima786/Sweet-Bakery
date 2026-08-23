const offerEnd = new Date().getTime() + (6 * 24 * 60 * 60 * 1000);

const countdown = setInterval(() => {

    const now = new Date().getTime();
    const distance = offerEnd - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    if (distance < 0) {
        clearInterval(countdown);

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
    }

}, 1000);
    
    gsap.from(".about-section > div", {
        y: 40,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(".about-section svg", {
        scale: 0.9,
        duration: 1,
        delay: 0.2,
        ease: "power2.out"
    });

    gsap.from(".aboutsectionform .special-card", {
        y: 40,
        duration: 1,
        delay: 0.3,
        ease: "power2.out"
    });

gsap.registerPlugin(ScrollTrigger);
const heroTL = gsap.timeline({ defaults: { ease: "power3.out" } });

heroTL
    .from(".navnav", {
        y: -50,
        opacity: 0,
        duration: 1
    })
    .from(".hero-content > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2
    }, "-=0.5")
    .from(".hero-img", {
        x: 50,
        opacity: 0,
        duration: 1,
        scale: 0.95
    }, "-=0.8");

gsap.from(".heroo .today, .heroo .para, .btn-hero", {
    scrollTrigger: {
        trigger: ".heroo",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out"
});

gsap.from(".deal-card", {
    scrollTrigger: {
        trigger: ".deal-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.4)"
});

gsap.to(".discount-badge", {
    scale: 1.08,
    duration: 0.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});
gsap.from(".special-card", {
    scrollTrigger: {
        trigger: ".special-container",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
});

gsap.from(".product-card", {
    scrollTrigger: {
        trigger: ".menu-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 0.7,
});

gsap.from(".sweetstorypara > *", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 75%"
    },
    x: -40,
    opacity: 0,
    duration: 0.8,
});

gsap.from(".about-section svg", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 75%"
    },
    scale: 0.8,
    opacity: 0,
    duration: 1,
});

document.querySelectorAll(".cart-btn, .grab-btn, .btn-1").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.05, duration: 0.2 });
    });
    btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.2 });
    });
});
    