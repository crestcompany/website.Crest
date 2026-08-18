// ==============================
// Counter Animation
// ==============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = +counter.dataset.target;
    const isPercent = counter.classList.contains("percent");

    let count = 0;
    const speed = 520;

    const updateCounter = () => {

        const increment = Math.max(1, Math.ceil(target / speed));

        if (count < target) {

            count += increment;

            if (count > target) count = target;

            counter.innerText = count.toLocaleString() + (isPercent ? "%" : "");

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target.toLocaleString() + (isPercent ? "%" : "");

        }

    };

    updateCounter();

}); // 

// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// ==============================
// Package Tabs
// ==============================

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

if (tabButtons.length && tabContents.length) {

    tabButtons.forEach(button => {

        button.addEventListener("click", () => {

            const target = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            tabContents.forEach(content => {
                content.classList.remove("active");
            });

            const activeContent = document.getElementById(target);

            if (activeContent) {
                activeContent.classList.add("active");
            }

        });

    });

}
const openPayment = document.getElementById("openPayment");
const paymentModal = document.getElementById("paymentModal");
const closePayment = document.getElementById("closePayment");

if (openPayment && paymentModal && closePayment) {

    openPayment.onclick = function () {
        paymentModal.style.display = "flex";
    };

    closePayment.onclick = function () {
        paymentModal.style.display = "none";
    };

    window.onclick = function (e) {
        if (e.target === paymentModal) {
            paymentModal.style.display = "none";
        }
    };

}
// ==============================
// Bank Payment
// ==============================

const bankPaymentBtn = document.getElementById("bankPaymentBtn");
const bankPayment = document.getElementById("bankPayment");

if (bankPaymentBtn && bankPayment) {

    bankPaymentBtn.addEventListener("click", function () {

        bankPayment.style.display = "block";

        bankPayment.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}
// حركة انتقال سلسة بين أقسام الصفحة
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        const startPosition = window.pageYOffset;
        const targetPosition =
            target.getBoundingClientRect().top + window.pageYOffset;

        const distance = targetPosition - startPosition;

        // مدة الحركة بالمللي ثانية
        const duration = 1200;

        let startTime = null;

        function animation(currentTime) {

            if (startTime === null) {
                startTime = currentTime;
            }

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // حركة ناعمة تبدأ ببطء وتنتهي ببطء
            const ease =
                progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            window.scrollTo(
                0,
                startPosition + distance * ease
            );

            if (progress < 1) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    });

});
/* ===================================
   SERVICES SCROLL ANIMATION
=================================== */

const servicesSection = document.querySelector('.services');

if (servicesSection) {

    const servicesObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    servicesSection.classList.add('show-services');

                    servicesObserver.unobserve(servicesSection);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    servicesObserver.observe(servicesSection);
}
// ===================================
// PREMIUM PACKAGES ANIMATION
// ===================================

const packagesSection = document.querySelector(".packages");

if (packagesSection) {

    const packagesObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    packagesSection.classList.add("packages-visible");

                    packagesObserver.unobserve(packagesSection);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    packagesObserver.observe(packagesSection);
}
// ===================================
// STATISTICS PREMIUM ANIMATION
// ===================================

const statsSection = document.querySelector(".stats");

if (statsSection) {

    const statsObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    statsSection.classList.add("stats-visible");

                    statsObserver.unobserve(statsSection);

                }

            });

        },
        {
            threshold: 0.25
        }
    );

    statsObserver.observe(statsSection);
}
// ===================================
// PACKAGE PAGE PREMIUM ANIMATION
// ===================================

const packagePage = document.querySelector(".package-page");

if (packagePage) {

    const packageObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    packagePage.classList.add("package-page-visible");

                    packageObserver.unobserve(packagePage);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    packageObserver.observe(packagePage);
}