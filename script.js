document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Typewriter Animation
    const typewriterTarget = document.getElementById('typewriter-target');
    if (typewriterTarget) {
        const words = ["Future Leaders.", "Academic Excellence.", "Moral Integrity.", "Brilliant Minds."];
        let wordIdx = 0;
        let charIdx = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentWord = words[wordIdx];
            if (isDeleting) {
                typewriterTarget.textContent = currentWord.substring(0, charIdx - 1);
                charIdx--;
            } else {
                typewriterTarget.textContent = currentWord.substring(0, charIdx + 1);
                charIdx++;
            }

            let speed = isDeleting ? 40 : 90;

            if (!isDeleting && charIdx === currentWord.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % words.length;
                speed = 400;
            }

            setTimeout(typeLoop, speed);
        }
        setTimeout(typeLoop, 500);
    }

    // 2. Metric Counters Animation Observer
    const counterElements = document.querySelectorAll('.counter-trigger');
    if (counterElements.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    let count = 0;
                    const inc = target / 80;

                    const updateCounter = () => {
                        count += inc;
                        if (count < target) {
                            counter.innerText = Math.ceil(count);
                            setTimeout(updateCounter, 20);
                        } else {
                            counter.innerText = target + (target >= 100 ? "+" : "");
                        }
                    };
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach(el => counterObserver.observe(el));
    }

    // 3. FAQ Accordion Handler
    const faqBtns = document.querySelectorAll('.faq-question-btn');
    if (faqBtns.length > 0) {
        faqBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const isAlreadyActive = btn.classList.contains('active');
                
                faqBtns.forEach(b => {
                    b.classList.remove('active');
                    b.nextElementSibling.style.maxHeight = null;
                });

                if (!isAlreadyActive) {
                    btn.classList.add('active');
                    const body = btn.nextElementSibling;
                    body.style.maxHeight = body.scrollHeight + "px";
                }
            });
        });
    }

    // 4. Navbar Sticky Shrink & Scroll Spy
    const navbar = document.getElementById('main-navbar');
    const backTopBtn = document.getElementById('back-top-btn');

    if (navbar && backTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('scrolled');
                backTopBtn.style.display = 'flex';
            } else {
                navbar.classList.remove('scrolled');
                backTopBtn.style.display = 'none';
            }
        });

        backTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Mobile Hamburger Drawer Toggle
    const hamburgerTrigger = document.getElementById('hamburger-trigger');
    const navDrawer = document.getElementById('nav-drawer');

    if (hamburgerTrigger && navDrawer) {
        hamburgerTrigger.addEventListener('click', () => {
            navDrawer.classList.toggle('mobile-open');
        });
    }

    // 6. Tab Switcher Function (Global)
function switchTab(tabId, btnElement) {
    const contents = document.querySelectorAll('.tab-content');
    const btns = document.querySelectorAll('.tab-btn');

    contents.forEach(c => c.classList.remove('active'));
    btns.forEach(b => b.classList.remove('active'));

    const activeTab = document.getElementById(tabId);
    if(activeTab) activeTab.classList.add('active');
    if(btnElement) btnElement.classList.add('active');
}

    // 7. Mobile Mega-Menu Accordion Logic
    const dropdownToggles = document.querySelectorAll('.nav-item.dropdown > a');
    
    // Only run this script if on a smaller screen (mobile)
    if (window.innerWidth <= 768) {
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault(); // Stop the link from jumping the page
                
                // Find the mega-menu inside this dropdown
                const megaMenu = toggle.nextElementSibling;
                const arrow = toggle.querySelector('.nav-arrow');
                
                // Toggle the mobile-open class
                megaMenu.classList.toggle('mobile-open');
                
                // Rotate the arrow
                if(megaMenu.classList.contains('mobile-open')) {
                    arrow.style.transform = 'rotate(180deg)';
                } else {
                    arrow.style.transform = 'rotate(0deg)';
                }
            });
        });
    }
});

