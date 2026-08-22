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