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
        selector: 'nav a[href="events.html"]',
        title: "Events & Drives",
        text: "See upcoming bake sales, dog supply drives, and community projects to get involved."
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
        category: "HOLIDAY FUNDRAISER",
        title: "Pawsitive Impact Holiday Bake Sale & Plushies",
        description: "Stop by our holiday bake sale and plushie sale to grab festive treats and plush toys for dogs while supporting Operation Pets Alive toward our $500 goal! Want to earn volunteer hours by baking or helping at the park? Reach out via the Contact page.",
        date: "Saturday, December 19, 2026",
        time: "10:00 AM – 1:00 PM",
        location: "Tupelo Park Pavilion Area",
        menu: [
            "Hot Chocolate Cookies ($3 each OR 2 for $5)",
            "Gingerbread Cookies ($3 each OR 2 for $5)",
            "Melted Snowman Bites ($2 each)",
            "White Chocolate Peppermint Crunch ($3 per bag)",
            "Peanut Butter Snowballs ($3 each OR 3 for $5)",
            "Ginger Bread Cookies Pt. 2 (Gluten-free; $4 each)",
            "Snickerdoodle Blondies (Dairy-free; $4 each)",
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

    const menuList = document.querySelector('#eventMenuList');
    menuList.innerHTML = '';
    data.menu.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        menuList.appendChild(li);
    });

    document.querySelector('#eventModal').style.display = 'grid';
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

(function () {
  const WORKER_URL = "https://study-and-serve-bot.bella-berchan.workers.dev/";
  const BOT_BUTTON_TEXT = "🐾 Pawsitive Helper";
  const BOT_HEADER_TEXT = "Pawsitive Helper";

  const FAQ_RULES = [
    {
      keywords: ["bake", "plush", "december", "19", "tupelo", "pavilion", "price", "cookie", "tiramisu", "snowball", "blondie"],
      answer:
        "The holiday bake sale & dog plushie fundraiser is Saturday, December 19, 2026 (10:00 AM - 1:00 PM) at Tupelo Park Pavilion Area toward our $500 goal for Operation Pets Alive. Treats are $2-$4 (Hot Chocolate & Gingerbread cookies $3 or 2/$5, Melted Snowman Bites $2, Peppermint Crunch $3, Peanut Butter Snowballs $2 or 3/$5, Tiramisu Cheesecake Bars $4, GF Ginger Bread $4, DF Snickerdoodle Blondies $4) and dog plushies are Small $6, Medium $10, and Large $14."
    },
    {
      keywords: ["gofundme", "donate", "donation", "goal", "opa", "operation pets alive", "pawsitive"],
      answer:
        "You can support Pawsitive Impact and Operation Pets Alive on GoFundMe here: https://gofund.me/8eff3628d — all monetary donations, supplies, and tutoring proceeds go toward our $500 goal by April."
    },
    {
      keywords: ["tutor", "tutoring", "january", "midterm", "soccer", "rate", "zelle", "math", "science", "biology", "algebra"],
      answer:
        "Tutoring begins in January 2027 as the fall semester wraps up, midterms approach, and soccer runs. First session is free; standard rates are $12 for 15 min or $20 for 30 min via Zelle (10-20% supports Operation Pets Alive), with availability mostly weekday evenings after 5:00 PM or weekends (excluding Tuesdays, Fridays, and some game days)."
    }
  ];

  function getLocalFaqReply(text) {
    const q = text.toLowerCase();
    for (const rule of FAQ_RULES) {
      if (rule.keywords.some((kw) => q.includes(kw))) {
        return rule.answer;
      }
    }
    return null;
  }

  function initWidget() {
    if (document.getElementById("sasChatLauncher")) return;

    const style = document.createElement("style");
    style.textContent = `
      #sasChatLauncher {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 9998;
        background: var(--navy, #102a43);
        color: #ffffff;
        border: none;
        border-radius: 999px;
        padding: 0.75rem 1.1rem;
        font-family: inherit;
        font-size: 0.92rem;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(0,0,0,0.18);
      }
      #sasChatPanel {
        display: none;
        position: fixed;
        bottom: 76px;
        right: 20px;
        width: 340px;
        max-width: calc(100vw - 32px);
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 16px;
        box-shadow: 0 14px 32px rgba(0,0,0,0.22);
        z-index: 9998;
        overflow: hidden;
        font-family: inherit;
      }
      #sasChatHeader {
        background: var(--navy, #102a43);
        color: #ffffff;
        padding: 0.85rem 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 700;
      }
      #sasChatClose {
        background: none;
        border: none;
        color: #ffffff;
        font-size: 1.25rem;
        cursor: pointer;
      }
      #sasQuickChips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        padding: 0.6rem 0.75rem 0;
      }
      .sas-chip {
        background: #f1f5f9;
        color: var(--navy, #102a43);
        border: 1px solid #cbd5e1;
        border-radius: 999px;
        padding: 0.3rem 0.65rem;
        font-size: 0.76rem;
        cursor: pointer;
      }
      #sasChatMessages {
        height: 250px;
        overflow-y: auto;
        padding: 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
        font-size: 0.88rem;
      }
      .sas-msg {
        padding: 0.55rem 0.75rem;
        border-radius: 12px;
        line-height: 1.45;
        max-width: 88%;
        word-wrap: break-word;
      }
      .sas-msg.bot {
        background: #f1f5f9;
        color: #1e293b;
        align-self: flex-start;
      }
      .sas-msg.user {
        background: var(--blue, #2563eb);
        color: #ffffff;
        align-self: flex-end;
      }
      #sasChatForm {
        display: flex;
        border-top: 1px solid #e2e8f0;
        padding: 0.5rem;
        gap: 0.4rem;
      }
      #sasChatInput {
        flex: 1;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 0.5rem 0.65rem;
        font-size: 0.88rem;
        font-family: inherit;
      }
      #sasChatSend {
        background: var(--navy, #102a43);
        color: #ffffff;
        border: none;
        border-radius: 8px;
        padding: 0.5rem 0.8rem;
        font-weight: 700;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);

    const launcher = document.createElement("button");
    launcher.id = "sasChatLauncher";
    launcher.type = "button";
    launcher.textContent = BOT_BUTTON_TEXT;

    const panel = document.createElement("div");
    panel.id = "sasChatPanel";
    panel.innerHTML = `
      <div id="sasChatHeader">
        <span>${BOT_HEADER_TEXT}</span>
        <button id="sasChatClose" type="button" aria-label="Close chat">&times;</button>
      </div>
      <div id="sasQuickChips">
        <button type="button" class="sas-chip" data-q="What are the Dec 19 bake sale and plushie prices?">Bake Sale &amp; Plushies</button>
        <button type="button" class="sas-chip" data-q="When does tutoring start and how much is it?">Tutoring Info</button>
        <button type="button" class="sas-chip" data-q="Where is the GoFundMe link?">GoFundMe</button>
      </div>
      <div id="sasChatMessages">
        <div class="sas-msg bot">Hi! I'm Pawsitive Helper. Ask about our Dec 19 bake sale &amp; dog plushies, GoFundMe goal for Operation Pets Alive, or January 2027 tutoring.</div>
      </div>
      <form id="sasChatForm">
        <input id="sasChatInput" type="text" placeholder="Ask a question..." required />
        <button id="sasChatSend" type="submit">Send</button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const messagesEl = document.getElementById("sasChatMessages");
    const formEl = document.getElementById("sasChatForm");
    const inputEl = document.getElementById("sasChatInput");

    function appendMsg(text, sender) {
      const div = document.createElement("div");
      div.className = "sas-msg " + sender;
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    launcher.addEventListener("click", () => {
      panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
    document.getElementById("sasChatClose").addEventListener("click", () => {
      panel.style.display = "none";
    });

    panel.querySelectorAll(".sas-chip").forEach((chip) => {
      chip.addEventListener("click", () => handleQuestion(chip.dataset.q));
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      inputEl.value = "";
      handleQuestion(text);
    });

    async function handleQuestion(text) {
      appendMsg(text, "user");

      const localAnswer = getLocalFaqReply(text);
      if (localAnswer) {
        appendMsg(localAnswer, "bot");
        return;
      }

      if (!WORKER_URL || WORKER_URL.includes("YOUR-WORKER-NAME")) {
        appendMsg(
          "For custom questions, check our Contact page or visit our GoFundMe (https://gofund.me/8eff3628d). You can also tap one of the quick buttons above!",
          "bot"
        );
        return;
      }

      appendMsg("Thinking...", "bot");
      const thinkingBubble = messagesEl.lastElementChild;

      try {
        const res = await fetch(WORKER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text })
        });
        const data = await res.json();
        thinkingBubble.textContent =
          data.reply ||
          "I couldn't reach the AI helper right now. Feel free to reach out via the Contact page!";
      } catch (err) {
        thinkingBubble.textContent =
          "I couldn't connect right now. Check the Contact page or try one of the quick buttons above!";
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWidget);
  } else {
    initWidget();
  }
})();
