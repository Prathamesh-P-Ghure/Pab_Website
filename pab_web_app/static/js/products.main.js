document.addEventListener("DOMContentLoaded", function () {
    
    // Makes entire card clickable for all 12 products
    for (let i = 1; i <= 12; i++) {
        let card = document.getElementById("pCard" + i);
        if (card) {
            card.addEventListener("click", function (event) {
                // Prevents double-firing if user clicks directly on the 'View Details' link button
                if (event.target.tagName !== 'A') {
                    let link = document.getElementById("pOverlayBtn" + i);
                    if (link) {
                        window.location.href = link.getAttribute("href");
                    }
                }
            });
        }
    }

});


const pHeader = document.getElementById("productsHeader");
if (pHeader) {
    let pMenuBtn = document.getElementById("pMobileMenuBtn");
    if (!pMenuBtn) {
        pMenuBtn = document.createElement("button");
        pMenuBtn.id = "pMobileMenuBtn";
        pMenuBtn.innerHTML = "&#9776;";
        pHeader.appendChild(pMenuBtn);
    }

    const pNavbar = document.getElementById("pMainNavbar");
    pMenuBtn.addEventListener("click", function () {
        pNavbar.classList.toggle("p-nav-open");
    });
}