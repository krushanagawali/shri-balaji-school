class SpecialHeader extends HTMLElement {
    connectedCallback() {
        // 1. SMART PATH RESOLVER
        const currentPath = window.location.pathname;
        const subfolders = ['/the-academy/', '/academic-rigor/', '/campus-life/', '/community/', '/careers/', '/admissions/'];
        
        let base = ''; 
        // If we are inside any of the subfolders, step back one level using '../'
        if (subfolders.some(folder => currentPath.includes(folder))) {
            base = '../'; 
        }

        this.innerHTML = `
            <!-- TOP TICKER -->
            <div class="top-ticker">
                <div class="container ticker-flex">
                    <div class="ticker-contact">
                        <span><i class="fas fa-phone-alt"></i> +91 9657359335</span>
                        <span><i class="fas fa-envelope"></i> info@shribalajieng.com</span>
                    </div>
                    <div class="ticker-marquee">
                        <div class="marquee-track">
                            🚨 Admissions Open for Academic Year 2026-2027! &nbsp;|&nbsp; 🏆 Celebrating 13 Consecutive Years of 100% Class 10 Board Exam Results!
                        </div>
                    </div>
                </div>
            </div>

            <!-- MEGA MENU NAVBAR -->
            <nav class="navbar" id="main-navbar">
                <div class="container nav-container">
                    <a href="${base}index.html" class="logo-group">
                        <div class="logo-container" style="width: 58px; height: 58px; box-shadow: none; margin-left: 0;">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
                                <circle cx="250" cy="250" r="250" fill="#4A1515" />
                                <circle cx="250" cy="250" r="235" fill="none" stroke="#F4D068" stroke-width="5" />
                                <circle cx="250" cy="250" r="220" fill="none" stroke="#F4D068" stroke-width="1.5" />
                                <circle cx="250" cy="250" r="198" fill="none" stroke="#F4D068" stroke-width="3" stroke-dasharray="6,9" />
                                <defs>
                                    <path id="topArc" d="M 95 250 A 155 155 0 0 1 405 250" />
                                    <path id="bottomArc" d="M 80 250 A 170 170 0 0 0 420 250" />
                                </defs>
                                <text fill="#F4D068" font-size="46" font-weight="700" letter-spacing="10"><textPath href="#topArc" startOffset="50%" text-anchor="middle">SHRI</textPath></text>
                                <text x="250" y="278" fill="#F4D068" font-size="110" font-weight="700" letter-spacing="4" text-anchor="middle">BALAJI</text>
                                <path d="M 155 330 L 235 330" stroke="#F4D068" stroke-width="3.5" />
                                <polygon points="250,323 258,330 250,337 242,330" fill="#F4D068" />
                                <path d="M 265 330 L 345 330" stroke="#F4D068" stroke-width="3.5" />
                                <text fill="#F4D068" font-size="34" font-weight="700" letter-spacing="7"><textPath href="#bottomArc" startOffset="50%" text-anchor="middle">EST. 1998</textPath></text>
                            </svg>
                        </div>
                        <div class="logo-text" style="align-items: center; text-align: center;">
                            <span class="logo-title">Shri Balaji English Primary & Secondary School</span>
                            <span class="logo-subtitle">Institution of Academic Excellence</span>
                        </div>
                    </a>

                    <ul class="nav-links" id="nav-drawer" style="justify-content: center; width: 100%; gap: 20px;">
                        <li><a href="${base}index.html" class="nav-link" data-section="home">Home</a></li>
                        
                        <li class="nav-item dropdown">
                            <a href="${base}the-academy/heritage.html" class="nav-link" data-section="the-academy">The Academy <i class="fas fa-chevron-down nav-arrow"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>Heritage & Ethos</h4>
                                    <a href="${base}the-academy/heritage.html">Our Heritage & Legacy</a>
                                    <a href="${base}the-academy/founder.html">Founder's Vision</a>
                                    <a href="${base}the-academy/philosophy.html">Philosophy & Moral Values</a>
                                    <a href="${base}the-academy/awards.html">Awards & Accolades</a>
                                </div>
                                <div class="mega-column">
                                    <h4>Leadership</h4>
                                    <a href="${base}the-academy/academic-leadership.html">Academic Leadership</a>
                                    <a href="${base}the-academy/managing-council.html">The Managing Council</a>
                                </div>
                            </div>
                        </li>

                        <li class="nav-item dropdown">
                            <a href="${base}academic-rigor/pedagogy.html" class="nav-link" data-section="academic-rigor">Academic Rigor <i class="fas fa-chevron-down nav-arrow"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>Educational Journey</h4>
                                    <a href="${base}academic-rigor/pedagogy.html">Our Pedagogy (CBSE)</a>
                                    <a href="${base}academic-rigor/early-years.html">Early Years (Playgroup & KG)</a>
                                    <a href="${base}academic-rigor/primary.html">Primary (Classes 1 - 7)</a>
                                    <a href="${base}academic-rigor/secondary.html">Secondary (Classes 8 - 10)</a>
                                    <a href="${base}academic-rigor/junior-college.html">Junior College (11 - 12)</a>
                                </div>
                                <div class="mega-column">
                                    <h4>Tools & Assessment</h4>
                                    <a href="${base}academic-rigor/smart-classrooms.html">Digital Smart Classrooms</a>
                                    <a href="${base}academic-rigor/assessment.html">Examination & Assessment</a>
                                </div>
                            </div>
                        </li>

                        <li class="nav-item dropdown">
                            <a href="${base}campus-life/virtual-tour.html" class="nav-link" data-section="campus-life">Campus Life <i class="fas fa-chevron-down nav-arrow"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>The Experience</h4>
                                    <a href="${base}campus-life/virtual-tour.html">Virtual Campus Tour</a>
                                    <a href="${base}campus-life/athletics.html">Elite Athletics & Sports</a>
                                    <a href="${base}campus-life/arts.html">Arts & Bal Mahotsav</a>
                                    <a href="${base}campus-life/innovation.html">Science & Innovation Labs</a>
                                </div>
                                <div class="mega-column">
                                    <h4>Facilities & Safety</h4>
                                    <a href="${base}campus-life/health.html">Health & Well-being</a>
                                    <a href="${base}campus-life/transport.html">Transport Infrastructure</a>
                                </div>
                            </div>
                        </li>

                        <li class="nav-item dropdown">
                            <a href="${base}community/notices.html" class="nav-link" data-section="community">Community <i class="fas fa-chevron-down nav-arrow"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>Parent & Student Hub</h4>
                                    <a href="${base}community/notices.html">Notice Board & Circulars</a>
                                    <a href="${base}community/calendar.html">Academic Calendar</a>
                                    <a href="${base}community/pta.html">Parent-Teacher Association</a>
                                    <a href="${base}community/booklists.html">Student Booklists & Uniforms</a>
                                    <a href="${base}community/alumni.html">Alumni Network</a>
                                </div>
                            </div>
                        </li>

                        <li class="nav-item dropdown">
                            <a href="${base}careers/faculty.html" class="nav-link" data-section="careers">Careers <i class="fas fa-chevron-down nav-arrow"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>Join Our Staff</h4>
                                    <a href="${base}careers/faculty.html">Meet Our Faculty</a>
                                    <a href="${base}careers/training.html">Teacher Training & Growth</a>
                                    <a href="${base}careers/openings.html">Current Openings</a>
                                    <a href="${base}careers/apply.html">Submit Your Resume</a>
                                </div>
                            </div>
                        </li>

                        <li class="nav-item dropdown btn-gold-dropdown">
                            <a href="${base}admissions/process.html" class="btn-gold" data-section="admissions" style="color: white !important;">Admissions <i class="fas fa-chevron-down nav-arrow" style="color: white;"></i></a>
                            <div class="mega-menu">
                                <div class="mega-column">
                                    <h4>Enroll Your Child</h4>
                                    <a href="${base}admissions/process.html">The Admissions Process</a>
                                    <a href="${base}admissions/eligibility.html">Eligibility & Age Criteria</a>
                                    <a href="${base}admissions/fees.html">Fee Structure & Scholarships</a>
                                    <a href="${base}admissions/tour.html">Book a Campus Tour</a>
                                    <a href="${base}admissions/faq.html">Admissions FAQ</a>
                                    <a href="${base}admissions/portal.html" style="color: var(--color-maroon-accent); font-weight: 700; margin-top: 10px;">Online Application Portal &rarr;</a>
                                </div>
                            </div>
                        </li>
                    </ul>
                    <button class="hamburger-btn" id="hamburger-trigger"><i class="fas fa-bars"></i></button>
                </div>
            </nav>
        `;

        // 2. SMART ACTIVE STATE HIGHLIGHTER
        const sections = ['the-academy', 'academic-rigor', 'campus-life', 'community', 'careers', 'admissions'];
        let matched = false;

        sections.forEach(section => {
            if (currentPath.includes(`/${section}/`)) {
                const activeLink = this.querySelector(`[data-section="${section}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                    matched = true;
                }
            }
        });

        if (!matched && (currentPath === '/' || currentPath.includes('index.html'))) {
            const homeLink = this.querySelector(`[data-section="home"]`);
            if (homeLink) homeLink.classList.add('active');
        }
        
        // 3. MOBILE MENU LOGIC
        const hamburgerBtn = this.querySelector('#hamburger-trigger');
        const navDrawer = this.querySelector('#nav-drawer');
        if(hamburgerBtn && navDrawer) {
            hamburgerBtn.addEventListener('click', () => {
                navDrawer.classList.toggle('active');
            });
        }
    }
}

class SpecialFooter extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname;
        const subfolders = ['/the-academy/', '/academic-rigor/', '/campus-life/', '/community/', '/careers/', '/admissions/'];
        
        let base = ''; 
        if (subfolders.some(folder => currentPath.includes(folder))) {
            base = '../'; 
        }

        this.innerHTML = `
            <footer class="footer-main">
                <div class="container footer-grid">
                    <div>
                        <div class="logo-group" style="margin-bottom: 20px;">
                            <div class="logo-text">
                                <span class="logo-title" style="color:var(--color-text-light);font-size:1rem;">Shri Balaji English School</span>
                                <span class="logo-subtitle">ESTABLISHED 1998</span>
                            </div>
                        </div>
                        <p style="color: rgba(255,255,255,0.75); font-size: 0.9rem; margin-bottom: 20px;">
                    Dedicated to nurturing knowledge, character, and discipline in Wadegaon for over 28 years under Shri Balaji Yuvak Krida Mandal.
                        </p>
                    </div>
                    <div>
                        <h3>Navigation</h3>
                        <ul class="footer-nav-list">
                            <li><a href="${base}index.html">Home</a></li>
                            <li><a href="${base}the-academy/heritage.html">The Academy</a></li>
                            <li><a href="${base}academic-rigor/pedagogy.html">Academic Rigor</a></li>
                            <li><a href="${base}campus-life/virtual-tour.html">Campus Life</a></li>
                            <li><a href="${base}community/notices.html">Community Hub</a></li>
                            <li><a href="${base}careers/faculty.html">Careers</a></li>
                            <li><a href="${base}admissions/process.html">Admissions</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Campus Location</h3>
                        <div class="footer-contact-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Wadegaon, Taluka Balapur, District Akola, Maharashtra - 444502</span>
                        </div>
                        <div class="footer-contact-item">
                            <i class="fas fa-phone-alt"></i>
                            <span>+91 9657359335 / +91 9763757391</span>
                        </div>
                        <div class="footer-contact-item">
                            <i class="fas fa-envelope"></i>
                            <span>info@shribalajieng.com</span>
                        </div>
                    </div>
                </div>
                <div class="container footer-bottom-bar">
                    <div>&copy; 2026 Shri Balaji Yuvak Krida Mandal & Shri Balaji English Primary & Secondary School. All Rights Reserved.</div>
                    <div>Designed & Engineered by <span class="boss-tag">Bharat Online Safety Services</span></div>
                </div>

                <!-- WIDGETS -->
    <a href="https://wa.me/918208434868" class="whatsapp-float-widget" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Assistance">
        <i class="fab fa-whatsapp"></i>
    </a>
    <button class="back-top-widget" id="back-top-btn" aria-label="Back to Top">
        <i class="fas fa-arrow-up"></i>
    </button>
    
    <a href="/admissions/portal.html" class="floating-admissions-tab">
        INQUIRE NOW
    </a>

    <script src="/script.js"></script>
            </footer>
        `;
    }
}

customElements.define('special-header', SpecialHeader);
customElements.define('special-footer', SpecialFooter);

    // <script src="/components.js" defer></script>

2026 