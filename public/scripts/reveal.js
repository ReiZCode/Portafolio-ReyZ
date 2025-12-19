function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    // stagger solo skills (opcional)
    document.querySelectorAll("#habilidades .card.reveal").forEach((el, i) => {
        el.style.setProperty("--d", `${i * 90}ms`);
    });

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                e.target.classList.toggle("is-visible", e.isIntersecting);
            });
        },
        { threshold: 0.18, rootMargin: "0px 0px -5% 0px" }
    );

    els.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", setupReveal);
