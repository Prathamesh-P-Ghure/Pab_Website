document.addEventListener("DOMContentLoaded", function () {

    // ----------------------------------------------------
    // 1. Hero Image Slider (Auto Slide every 4 seconds)
    // ----------------------------------------------------
    let slides = [
        document.getElementById("slide1"),
        document.getElementById("slide2"),
        document.getElementById("slide3")
    ];
    let dots = [
        document.getElementById("dot1"),
        document.getElementById("dot2"),
        document.getElementById("dot3")
    ];
    let prevBtn = document.getElementById("prevBtn");
    let nextBtn = document.getElementById("nextBtn");
    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("slide-active");
            dots[i].classList.remove("active-dot");
        }
        slides[index].classList.add("slide-active");
        dots[index].classList.add("active-dot");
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
        slideTimer = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
        clearInterval(slideTimer);
    }

    // Controls
    nextBtn.addEventListener("click", function () {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener("click", function () {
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


    // ----------------------------------------------------
    // 2. Dynamic Counter (Counts up to 1500)
    // ----------------------------------------------------
    let countElement = document.getElementById("counterValue");
    let targetCount = 1500;
    let currentCount = 0;
    let duration = 2000;
    let stepTime = 15;
    let increment = Math.ceil(targetCount / (duration / stepTime));

    let counterInterval = setInterval(function () {
        currentCount += increment;
        if (currentCount >= targetCount) {
            currentCount = targetCount;
            clearInterval(counterInterval);
        }
        countElement.innerText = currentCount.toLocaleString();
    }, stepTime);


    // ----------------------------------------------------
    // 3. Automatic Gauge Needle Animation (-60deg to +60deg)
    // ----------------------------------------------------
    let needle = document.getElementById("gaugeNeedle");
    let angle = -60;
    let direction = 1;

    setInterval(function () {
        angle += direction * 1.5;
        if (angle >= 60) direction = -1;
        if (angle <= -60) direction = 1;

        needle.style.transform = "rotate(" + angle + "deg)";
    }, 30);


    // ----------------------------------------------------
    // 4. Dynamic Bar Graph Heights Simulation
    // ----------------------------------------------------
    let bar1 = document.getElementById("graphBar1");
    let bar2 = document.getElementById("graphBar2");
    let bar3 = document.getElementById("graphBar3");

    setInterval(function () {
        let height1 = Math.floor(Math.random() * 45) + 20;
        let height2 = Math.floor(Math.random() * 35) + 35;
        let height3 = Math.floor(Math.random() * 25) + 60;

        bar1.style.height = height1 + "px";
        bar2.style.height = height2 + "px";
        bar3.style.height = height3 + "px";
    }, 1000);

});


// Mobile Hamburger Navigation Toggle
const header = document.getElementById("mainHeader");
if (header) {
    // Inject Hamburger Button if missing
    let menuBtn = document.getElementById("mobileMenuBtn");
    if (!menuBtn) {
        menuBtn = document.createElement("button");
        menuBtn.id = "mobileMenuBtn";
        menuBtn.innerHTML = "&#9776;";
        header.appendChild(menuBtn);
    }

    const navbar = document.getElementById("mainNavbar");
    menuBtn.addEventListener("click", function () {
        navbar.classList.toggle("nav-open");
    });
}