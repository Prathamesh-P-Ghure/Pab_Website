document.addEventListener("DOMContentLoaded", function () {

    // 5-Second Company Photo Auto-Slider
    let slides = [
        document.getElementById("cSlide1"),
        document.getElementById("cSlide2"),
        document.getElementById("cSlide3")
    ];
    let dots = [
        document.getElementById("cDot1"),
        document.getElementById("cDot2"),
        document.getElementById("cDot3")
    ];
    let currentSlide = 0;
    let autoTimer;

    function showSlide(index) {
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("c-slide-active");
            dots[i].classList.remove("c-dot-active");
        }
        slides[index].classList.add("c-slide-active");
        dots[index].classList.add("c-dot-active");
        currentSlide = index;
    }

    function nextSlide() {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }

    function prevSlide() {
        let newIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(newIndex);
    }

    function startAutoSlide() {
        autoTimer = setInterval(nextSlide, 5000); // Exactly 5 seconds
    }

    function stopAutoSlide() {
        clearInterval(autoTimer);
    }

    document.getElementById("cNextBtn").addEventListener("click", function() {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    document.getElementById("cPrevBtn").addEventListener("click", function() {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });

    startAutoSlide();
});



const aHeader = document.getElementById("aboutHeader");
if (aHeader) {
    let aMenuBtn = document.getElementById("aMobileMenuBtn");
    if (!aMenuBtn) {
        aMenuBtn = document.createElement("button");
        aMenuBtn.id = "aMobileMenuBtn";
        aMenuBtn.innerHTML = "&#9776;";
        aHeader.appendChild(aMenuBtn);
    }

    const aNavbar = document.getElementById("aMainNavbar");
    aMenuBtn.addEventListener("click", function () {
        aNavbar.classList.toggle("a-nav-open");
    });
}