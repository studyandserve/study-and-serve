const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu) {
    menu.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

// --- Contact Form Submission (Formspree AJAX) ---
const form = document.querySelector('#contactForm');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formMessage = document.querySelector('#formMessage');
        formMessage.style.color = 'var(--blue)';
        formMessage.textContent = 'Sending message...';

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formMessage.style.color = '#2e7d32'; // soft green success color
                formMessage.textContent = '✨ Thank you! Your message has been sent successfully.';
                form.reset();
            } else {
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    formMessage.textContent = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    formMessage.textContent = 'Oops! There was a problem submitting your form.';
                }
                formMessage.style.color = '#d32f2f';
            }
        } catch (error) {
            formMessage.style.color = '#d32f2f';
            formMessage.textContent = 'Network error. Please check your connection and try again.';
        }
    });
}

// --- Full Guided Tour Logic ---
const tourSteps = [
    {
        selector: '.logo',
        title: "Study & Serve",
        text: "This is your home base! You can click the logo anytime to return back to the main landing page."
    },
    {
        selector: 'nav a[href="tutoring.html"]',
        title: "Tutoring Page",
        text: "Here you can explore available subjects (Math & Science), view session pricing, and see how your first session is free!"
    },
    {
        selector: 'nav a[href="community.html"]',
        title: "Community & Giving",
        text: "Check out our Pawsitive Impact initiative! 10–20% of tutoring proceeds go directly to Operation Pets Alive."
    },
    {
        selector: 'nav a[href="donate.html"]',
        title: "Donate",
        text: "Want to support Operation Pets Alive directly? Scan a QR code or use our GoFundMe link to contribute toward our extended goal!"
    },
    {
        selector: 'nav a[href="events.html"]',
        title: "Events & Drives",
        text: "See our $513 Holiday Bake Sale recap, upcoming dog supplies donation box, and community projects."
    },
    {
        selector: 'nav a[href="logistics.html"]',
        title: "Rescue Logistics & Facts",
        text: "Discover national and Texas shelter statistics, understand why shelters overfill, and see how Operation Pets Alive intervenes to save lives!"
    },
    {
        selector: 'nav a[href="about.html"]',
        title: "About & My Story",
        text: "Learn about my motivation behind Study & Serve, my family's foster puppy work with OPA, and our mission!"
    },
    {
        selector: 'nav a[href="contact.html"]',
        title: "Get in Touch",
        text: "Ready to ask a question? Use the Contact page to send a quick message!"
    }
];
let currentStep = 0;

const overlay = document.querySelector('#tourOverlay');
const tourCard = document.querySelector('#tourCard');
const indicatorEl = document.querySelector('#tourStepIndicator');
const titleEl = document.querySelector('#tourTitle');
const textEl = document.querySelector('#tourText');
const nextBtn = document.querySelector('#tourNext');
const prevBtn = document.querySelector('#tourPrev');
const closeBtn = document.querySelector('#tourClose');

let activeHighlightedElement = null;

function positionTourCard(targetEl) {
    const rect = targetEl.getBoundingClientRect();
    const cardWidth = 320;
    
    let top = rect.bottom + 15;
    let left = rect.left + (rect.width / 2) - (cardWidth / 2);

    if (left < 15) left = 15;
    if (left + cardWidth > window.innerWidth - 15) {
        left = window.innerWidth - cardWidth - 15;
    }

    tourCard.style.top = `${top}px`;
    tourCard.style.left = `${left}px`;
}

function updateSpotlightStep() {
    if (activeHighlightedElement) {
        activeHighlightedElement.classList.remove('tour-highlighted-element');
    }

    const stepData = tourSteps[currentStep];
    const targetEl = document.querySelector(stepData.selector);

    if (targetEl) {
        targetEl.classList.add('tour-highlighted-element');
        activeHighlightedElement = targetEl;

        targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        positionTourCard(targetEl);
    }

    indicatorEl.textContent = `Step ${currentStep + 1} of ${tourSteps.length}`;
    titleEl.textContent = stepData.title;
    textEl.textContent = stepData.text;

    prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-block';
    nextBtn.textContent = currentStep === tourSteps.length - 1 ? 'Finish' : 'Next';
}

function stopTour() {
    if (overlay) {
        overlay.style.display = 'none';
    }
    
    document.querySelectorAll('.tour-highlighted-element').forEach(el => {
        el.classList.remove('tour-highlighted-element');
    });
    
    if (activeHighlightedElement) {
        activeHighlightedElement.classList.remove('tour-highlighted-element');
        activeHighlightedElement = null;
    }

    localStorage.setItem('hasSeenTour', 'true');
}

if (overlay) {
    if (!localStorage.getItem('hasSeenTour')) {
        setTimeout(() => {
            overlay.style.display = 'block';
            updateSpotlightStep();
        }, 800);
    }

    nextBtn.addEventListener('click', () => {
        if (currentStep < tourSteps.length - 1) {
            currentStep++;
            updateSpotlightStep();
        } else {
            stopTour();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            updateSpotlightStep();
        }
    });

    closeBtn.addEventListener('click', stopTour);
    
    window.addEventListener('resize', () => {
        if (overlay.style.display !== 'none' && activeHighlightedElement) {
            positionTourCard(activeHighlightedElement);
        }
    });
}

// --- Event Details Modal Logic ---
const eventData = {
    bakeSale: {
        category: "COMPLETED • RAISED $513",
        title: "Pawsitive Impact Holiday Bake Sale & Plushies",
        description: "Thank you to everyone who supported our holiday bake sale and plushie sale! Together we raised $513 for Operation Pets Alive, helping give rescue dogs a second chance. Stay tuned for details on our upcoming dog supplies donation box!",
        date: "Held Saturday, December 19, 2026",
        time: "10:00 AM – 1:00 PM",
        location: "Tupelo Park Pavilion Area",
        payment: "Completed Event",
        menu: [
            "Candy Canes",
            "Chocolate Peanut Butter Cookies",
            "Brownies",
            "Gingerbread Cookies",
            "Sugar Cookies",
            "Snickerdoodle Cookies",
            "Hot Chocolate",
            "Puppuccino",
            "Peanut Butter cookies (for DOGS)",
            "Plushies for Dogs (Priced by size — fun for pups and kids too!)"
        ]
    }
};

window.openEventModal = function(eventId) {
    const data = eventData[eventId];
    if (!data) return;

    document.querySelector('#eventCategory').textContent = data.category;
    document.querySelector('#eventTitle').textContent = data.title;
    document.querySelector('#eventDescription').textContent = data.description;
    document.querySelector('#eventDate').textContent = data.date;
    document.querySelector('#eventTime').textContent = data.time;
    document.querySelector('#eventLocation').textContent = data.location;

    const paymentEl = document.querySelector('#paymentInfo');
    if (paymentEl && data.payment) {
        paymentEl.textContent = data.payment;
    }

    const menuList = document.querySelector('#eventMenuList');
    menuList.innerHTML = '';
    data.menu.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        menuList.appendChild(li);
    });

    const modal = document.querySelector('#eventModal');
    modal.style.display = 'flex';
};

window.closeEventModal = function() {
    document.querySelector('#eventModal').style.display = 'none';
};

// --- Local Storage Authentication & Modal Logic ---
const openAuthBtn = document.querySelector('#openAuthBtn');
const closeAuthBtn = document.querySelector('#closeAuthBtn');
const authModal = document.querySelector('#authModal');
const authForm = document.querySelector('#authForm');
const authTitle = document.querySelector('#authTitle');
const authSubtitle = document.querySelector('#authSubtitle');
const authSubmitBtn = document.querySelector('#authSubmitBtn');
const authToggleBtn = document.querySelector('#authToggleBtn');
const authToggleText = document.querySelector('#authToggleText');
const nameFieldGroup = document.querySelector('#nameFieldGroup');
const authStatus = document.querySelector('#authStatus');
const authNameInput = document.querySelector('#authName');
const authEmailInput = document.querySelector('#authEmail');
const authPasswordInput = document.querySelector('#authPassword');

let isSignUpMode = false;

function checkAuthNavbarState() {
    if (!openAuthBtn) return;
    const currentUser = localStorage.getItem('studyAndServeUser');
    if (currentUser) {
        const userData = JSON.parse(currentUser);
        openAuthBtn.textContent = `Log Out (${userData.name})`;
        openAuthBtn.style.background = 'var(--blue)';
    } else {
        openAuthBtn.textContent = 'Log In / Sign Up';
        openAuthBtn.style.background = 'var(--navy)';
    }
}

if (openAuthBtn && authModal) {
    checkAuthNavbarState();

    openAuthBtn.addEventListener('click', () => {
        const currentUser = localStorage.getItem('studyAndServeUser');
        if (currentUser) {
            localStorage.removeItem('studyAndServeUser');
            checkAuthNavbarState();
            alert('You have been logged out successfully.');
        } else {
            authModal.style.display = 'flex';
        }
    });

    closeAuthBtn.addEventListener('click', () => {
        authModal.style.display = 'none';
        clearAuthStatus();
    });

    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.style.display = 'none';
            clearAuthStatus();
        }
    });

    authToggleBtn.addEventListener('click', () => {
        isSignUpMode = !isSignUpMode;
        clearAuthStatus();

        if (isSignUpMode) {
            authTitle.textContent = 'Create an Account';
            authSubtitle.textContent = 'Sign up to access member features.';
            authSubmitBtn.textContent = 'Sign Up';
            authToggleText.textContent = 'Already have an account?';
            authToggleBtn.textContent = 'Log In';
            nameFieldGroup.style.display = 'block';
            authNameInput.setAttribute('required', 'true');
        } else {
            authTitle.textContent = 'Welcome Back';
            authSubtitle.textContent = 'Log in to your account.';
            authSubmitBtn.textContent = 'Log In';
            authToggleText.textContent = "Don't have an account yet?";
            authToggleBtn.textContent = 'Sign Up';
            nameFieldGroup.style.display = 'none';
            authNameInput.removeAttribute('required');
        }
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = authEmailInput.value.trim();
        const password = authPasswordInput.value.trim();
        const name = authNameInput.value.trim();

        let users = JSON.parse(localStorage.getItem('studyAndServeDB') || '[]');

        if (isSignUpMode) {
            const existingUser = users.find(u => u.email === email);
            if (existingUser) {
                showAuthStatus('An account with this email already exists.', true);
                return;
            }

            const newUser = { name: name || email.split('@')[0], email, password };
            users.push(newUser);
            localStorage.setItem('studyAndServeDB', JSON.stringify(users));
            localStorage.setItem('studyAndServeUser', JSON.stringify(newUser));

            showAuthStatus('Account created successfully! Logging you in...', false);
        } else {
            const foundUser = users.find(u => u.email === email && u.password === password);
            if (!foundUser) {
                showAuthStatus('Invalid email or password. Please try again.', true);
                return;
            }

            localStorage.setItem('studyAndServeUser', JSON.stringify(foundUser));
            showAuthStatus('Logged in successfully!', false);
        }

        setTimeout(() => {
            authModal.style.display = 'none';
            authForm.reset();
            clearAuthStatus();
            checkAuthNavbarState();
        }, 1000);
    });
}

function showAuthStatus(msg, isError) {
    authStatus.style.display = 'block';
    authStatus.style.background = isError ? '#ffebee' : '#e8f5e9';
    authStatus.style.color = isError ? '#c62828' : '#2e7d32';
    authStatus.textContent = msg;
}

function clearAuthStatus() {
    authStatus.style.display = 'none';
    authStatus.textContent = '';
}

// --- $500 Goal Reached Pop-Up (Donate & Community Pages Only) ---
(function () {
    const path = window.location.pathname.toLowerCase();
    const isTargetPage = path.endsWith('donate.html') || path.endsWith('community.html');

    if (!isTargetPage || sessionStorage.getItem('goalExtendedPopupSeen')) return;

    const popup = document.createElement('div');
    popup.id = 'goalPopup';
    popup.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.6); z-index: 10001; display: flex; align-items: center; justify-content: center; padding: 1rem;';

    const isDonatePage = path.endsWith('donate.html');
    const actionButton = isDonatePage
        ? `<button id="dismissGoalPopup" type="button" class="btn primary" style="width: 100%; color: #fff; cursor: pointer; border: none;">View Donation Options</button>`
        : `<a href="donate.html" class="btn primary" style="display: block; text-align: center; color: #fff; text-decoration: none;">View Donation Options</a>
           <button id="dismissGoalPopup" type="button" style="background: none; border: none; color: #64748b; font-size: 0.85rem; cursor: pointer; text-decoration: underline; padding: 0.25rem;">Close</button>`;

    popup.innerHTML = `
        <div style="background: #fff; max-width: 420px; width: 100%; padding: 2rem; border-radius: 18px; text-align: center; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.3);">
            <button id="closeGoalPopup" aria-label="Close announcement" style="position: absolute; top: 0.75rem; right: 1rem; background: none; border: none; font-size: 1.6rem; cursor: pointer; color: #64748b; line-height: 1;">&times;</button>
            <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🎉</div>
            <p style="font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--blue, #2563eb); margin: 0 0 0.4rem;">WE DID IT!</p>
            <h2 style="color: var(--navy, #0f172a); margin: 0 0 0.75rem; font-size: 1.6rem;">$500 Goal Reached!</h2>
            <p style="color: #475569; font-size: 0.95rem; line-height: 1.5; margin: 0 0 1.25rem;">
                Thank you so much for helping <strong>Pawsitive Impact</strong> reach our <strong>$500 goal</strong> in money and supplies for <strong>Operation Pets Alive</strong>! We have donated the $500 to OPA this December because they plan to double the amount that we have donated, making the donation boost to $1000! Because of your amazing support, we're <strong>extending our goal</strong> so we can help even more rescue dogs.
            </p>
            <div style="display: flex; flex-direction: column; gap: 0.6rem;">
                ${actionButton}
            </div>
        </div>
    `;

    function closePopup() {
        popup.remove();
        sessionStorage.setItem('goalExtendedPopupSeen', 'true');
    }

    document.body.appendChild(popup);

    popup.querySelector('#closeGoalPopup').addEventListener('click', closePopup);
    popup.querySelector('#dismissGoalPopup').addEventListener('click', closePopup);
    popup.addEventListener('click', (e) => {
        if (e.target === popup) closePopup();
    });
    document.addEventListener('keydown', function onEsc(e) {
        if (e.key === 'Escape') {
            closePopup();
            document.removeEventListener('keydown', onEsc);
        }
    });
})();

// --- Bake Sale Recap Pop-Up (Events Page Only) ---
(function () {
    const path = window.location.pathname.toLowerCase();
    if (!path.endsWith('events.html') || sessionStorage.getItem('bakeSaleRecapPopupSeen')) return;

    const popup = document.createElement('div');
    popup.id = 'bakeSaleRecapPopup';
    popup.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.6); z-index: 10001; display: flex; align-items: center; justify-content: center; padding: 1rem;';

    popup.innerHTML = `
        <div style="background: #fff; max-width: 460px; width: 100%; padding: 2.25rem; border-radius: 18px; text-align: center; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.3);">
            <button id="closeBakeSalePopup" aria-label="Close announcement" style="position: absolute; top: 0.75rem; right: 1rem; background: none; border: none; font-size: 1.6rem; cursor: pointer; color: #64748b; line-height: 1;">&times;</button>
            <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🐾</div>
            <p style="font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--blue, #2563eb); margin: 0 0 0.4rem;">FROM THE HEART • FUNDRAISER RECAP</p>
            <h2 style="color: var(--navy, #0f172a); margin: 0 0 0.85rem; font-size: 1.65rem;">We Raised $513 Together!</h2>
            <p style="color: #475569; font-size: 0.95rem; line-height: 1.6; margin: 0 0 0.9rem;">
                What started as a simple idea to help rescue dogs turned into something truly special because of this community. Thanks to everyone who stopped by, donated, or picked up baked goods and plushies, our Holiday Bake Sale raised <strong>$513</strong> for <strong>Operation Pets Alive</strong>—helping give homeless dogs a second chance at a safe, loving life.
            </p>
            <p style="color: #475569; font-size: 0.95rem; line-height: 1.6; margin: 0 0 1.4rem;">
                Every cookie, plushie, and dollar truly made a difference. Next up, we'll be hosting a <strong>donation box for dog supplies</strong> so we can keep showing up for these pups—stay tuned, as more details will be updated soon!
            </p>
            <button id="dismissBakeSalePopup" type="button" class="btn primary" style="width: 100%; color: #fff; cursor: pointer; border: none;">Thank You for Supporting!</button>
        </div>
    `;

    function closePopup() {
        popup.remove();
        sessionStorage.setItem('bakeSaleRecapPopupSeen', 'true');
    }

    document.body.appendChild(popup);

    popup.querySelector('#closeBakeSalePopup').addEventListener('click', closePopup);
    popup.querySelector('#dismissBakeSalePopup').addEventListener('click', closePopup);
    popup.addEventListener('click', (e) => {
        if (e.target === popup) closePopup();
    });
    document.addEventListener('keydown', function onEsc(e) {
        if (e.key === 'Escape') {
            closePopup();
            document.removeEventListener('keydown', onEsc);
        }
    });
})();
