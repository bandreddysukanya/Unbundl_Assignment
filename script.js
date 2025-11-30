/* ============================================================
   MOBILE NAVIGATION
============================================================ */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.style.display =
        navLinks.style.display === "flex" ? "none" : "flex";
});

/* ============================================================
   CAPTCHA GENERATOR
============================================================ */
function generateCaptcha() {
    const captchaValue = Math.floor(1000 + Math.random() * 9000);
    document.getElementById("captchaBox").textContent = captchaValue;
}

generateCaptcha();

/* ============================================================
   CONSULTATION FORM VALIDATION
============================================================ */
const consultForm = document.getElementById("consultForm");

consultForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let captchaInput = document.getElementById("captchaInput").value.trim();
    let captchaBox = document.getElementById("captchaBox").textContent;
    let agree = document.getElementById("agree").checked;

    if (mobile.length !== 10) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (captchaInput !== captchaBox) {
        alert("Incorrect captcha. Please try again.");
        generateCaptcha();
        return;
    }

    if (!agree) {
        alert("Please accept terms and privacy policy.");
        return;
    }

    alert(`Thank you ${name}! We will contact you soon.`);
    consultForm.reset();
    generateCaptcha();
});

/* ============================================================
   FAQ ACCORDION
============================================================ */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    item.addEventListener("click", () => {
        const answer = item.querySelector(".faq-answer");

        // Close other answers
        document.querySelectorAll(".faq-answer").forEach((a) => {
            if (a !== answer) a.style.display = "none";
        });

        // Toggle clicked FAQ
        answer.style.display =
            answer.style.display === "block" ? "none" : "block";
    });
});

/* ============================================================
   BOOK APPOINTMENT FORM
============================================================ */
const bookForm = document.getElementById("bookForm");

if (bookForm) {
    bookForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let name = document.getElementById("bName").value.trim();
        let mobile = document.getElementById("bMobile").value.trim();
        let concern = document.getElementById("bConcern").value.trim();

        if (mobile.length !== 10) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        alert(
            `Thank you ${name}! We will contact you regarding your concern: ${concern}`
        );

        bookForm.reset();
    });
}

/* ============================================================
   MOBILE NUMBER INPUT RESTRICTOR
============================================================ */
document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9]/g, "");
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
});
