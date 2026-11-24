document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM fully loaded and parsed!");

    // 1. WhatsApp Button Check
    const whatsappBtn = document.getElementById("sendWhatsappBtn");
    console.log("WhatsApp Button Found?:", whatsappBtn); // Console check karega ki button mila ya nahi
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", function () {
            console.log("WhatsApp button clicked!");
            let product = document.getElementById("productSelect").value;
            let qty = document.getElementById("qtyInput").value;
            let message = "Hello PAB Instrument, I would like to inquire about " + qty + " unit(s) of " + product + ". Please share pricing.";
            
            let whatsappUrl = "https://wa.me/919876543210?text=" + encodeURIComponent(message);
            window.open(whatsappUrl, "_blank");
        });
    }

    // 2. Email Button Check
    const mailBtn = document.getElementById("sendMailBtn");
    console.log("Email Button Found?:", mailBtn); // Console check karega ki button mila ya nahi
    
    if (mailBtn) {
        mailBtn.addEventListener("click", function () {
            console.log("Email button clicked!");
            let product = document.getElementById("productSelect").value;
            let qty = document.getElementById("qtyInput").value;
            let subject = "Inquiry for " + product;
            let body = "Hello Sales Team,\n\nI am interested in purchasing " + qty + " unit(s) of " + product + ".\n\nPlease share the detailed quotation.";
            
            let mailUrl = "mailto:prathameshghure26@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
            window.location.href = mailUrl;
        });
    }

    // 3. Copy Button Check
    const copyBtn = document.getElementById("copyAddressBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", function () {
            console.log("Copy button clicked!");
            let addressElement = document.getElementById("addressText");
            if (addressElement) {
                let address = addressElement.innerText;
                navigator.clipboard.writeText(address).then(function () {
                    copyBtn.innerText = "Copied!";
                    copyBtn.style.background = "#10b981";
                    copyBtn.style.color = "#ffffff";
                    
                    setTimeout(function () {
                        copyBtn.innerText = "Copy";
                        copyBtn.style.background = "#f1f5f9";
                        copyBtn.style.color = "#000000";
                    }, 2000);
                });
            }
        });
    }

    // 4. Mobile Menu Toggle Logic
    const ctHeader = document.getElementById("contactHeader");
    if (ctHeader) {
        let ctMenuBtn = document.getElementById("ctMobileMenuBtn");
        if (!ctMenuBtn) {
            ctMenuBtn = document.createElement("button");
            ctMenuBtn.id = "ctMobileMenuBtn";
            ctMenuBtn.innerHTML = "&#9776;";
            ctHeader.appendChild(ctMenuBtn);
        }

        const ctNavbar = document.getElementById("ctMainNavbar");
        if (ctMenuBtn && ctNavbar) {
            ctMenuBtn.addEventListener("click", function () {
                ctNavbar.classList.toggle("ct-nav-open");
            });
        }
    }

});