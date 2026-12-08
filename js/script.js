
// =========================================
// VIGNAN'S PORTFOLIO - MAIN JAVASCRIPT
// File: js/script.js
// =========================================

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // Check that portfolio data is loaded before this script.
    const data = window.portfolioData;

    if (!data) {
        console.error(
            "portfolioData was not found. Load js/data.js before js/script.js."
        );
    }

    // =========================================
    // 1. DARK / LIGHT THEME
    // =========================================

    const themeToggle = document.getElementById("themeToggle");

    function updateThemeButton() {
        if (!themeToggle) return;

        const isDark = document.body.classList.contains("dark-theme");
        themeToggle.textContent = isDark ? "☀" : "◐";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        themeToggle.setAttribute("aria-pressed", String(isDark));
    }

    function setTheme(theme) {
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-theme", isDark);
        updateThemeButton();

        try {
            localStorage.setItem(
                "vignanPortfolioTheme",
                isDark ? "dark" : "light"
            );
        } catch (error) {
            // Theme still works if browser storage is unavailable.
        }
    }

    try {
        const savedTheme = localStorage.getItem("vignanPortfolioTheme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
        }
    } catch (error) {
        // Use the default light theme.
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = document.body.classList.contains("dark-theme");
            setTheme(isDark ? "light" : "dark");
        });
    }


    // =========================================
    // 2. MOBILE NAVIGATION
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMobileMenu() {
        if (!navLinks || !menuToggle) return;

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) {
                closeMobileMenu();
            }
        });
    }


    // =========================================
    // 3. API CONSOLE
    // =========================================

    const consoleOutput = document.getElementById("consoleOutput");
    const apiButtons = document.querySelectorAll("[data-endpoint]");
    let consoleTypingTimer = null;

    function displayConsoleResponse(response) {
        if (!consoleOutput) return;

        if (consoleTypingTimer) {
            clearInterval(consoleTypingTimer);
        }

        const output = JSON.stringify(response, null, 2);
        consoleOutput.replaceChildren();

        const prompt = document.createElement("span");
        prompt.className = "console-prompt";
        prompt.textContent = "vignan@portfolio:~$ GET ";

        const result = document.createElement("pre");
        result.style.whiteSpace = "pre-wrap";
        result.style.overflowWrap = "anywhere";
        result.style.marginTop = "12px";

        consoleOutput.append(prompt, result);

        let index = 0;

        consoleTypingTimer = setInterval(() => {
            result.textContent += output[index] || "";
            index++;

            if (index >= output.length) {
                clearInterval(consoleTypingTimer);
                consoleTypingTimer = null;
            }
        }, 8);
    }

    apiButtons.forEach(button => {
        button.addEventListener("click", () => {
            const endpoint = button.dataset.endpoint;

            if (!data || !Object.prototype.hasOwnProperty.call(data, endpoint)) {
                if (consoleOutput) {
                    consoleOutput.textContent =
                        "Endpoint data is not available. Please check data.js.";
                }
                return;
            }

            displayConsoleResponse({
                status: 200,
                endpoint: `/${endpoint}`,
                data: data[endpoint]
            });
        });
    });


    // =========================================
    // 4. PROJECTS SECTION
    // =========================================

   
/* =========================================
   PROJECT RENDERING AND FILTERING
========================================= */

function initializeProjects() {
    const projectsContainer = document.getElementById("projects-container");
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Check whether the project section exists
    if (!projectsContainer) {
        console.error("Projects container not found!");
        return;
    }

    // Get projects from data.js
    const projects = window.portfolioData?.projects;

    if (!Array.isArray(projects) || projects.length === 0) {
        projectsContainer.innerHTML =
            '<p class="project-error">No projects found. Please check data.js.</p>';

        console.error("Project data is missing!");
        return;
    }

    // Display project cards
    function displayProjects(selectedCategory = "All") {

        const filteredProjects = selectedCategory === "All"
            ? projects
            : projects.filter(project =>
                project.category === selectedCategory
            );

        // Clear previous cards
        projectsContainer.innerHTML = "";

        // Show message if no projects match
        if (filteredProjects.length === 0) {
            projectsContainer.innerHTML =
                '<p class="project-error">No projects found in this category.</p>';
            return;
        }

        // Create each project card
        filteredProjects.forEach((project, index) => {

            const card = document.createElement("article");
            card.className = "project-card";

            const isValidGithub =
                typeof project.github === "string" &&
                /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(project.github);

            const technologies = Array.isArray(project.technologies)
                ? project.technologies
                : [];

            const techHTML = technologies.map(tech => `
                <span class="tech-tag">${escapeProjectHTML(tech)}</span>
            `).join("");

            card.innerHTML = `
                <div class="project-header">
                    <span class="project-number">
                        ${String(project.id ?? index + 1).padStart(2, "0")}
                    </span>

                    ${project.featured ? `
                        <span class="project-featured">Featured</span>
                    ` : ""}
                </div>

                <div class="project-content">

                    <span class="project-category">
                        ${escapeProjectHTML(project.category)}
                    </span>

                    <h3>${escapeProjectHTML(project.name)}</h3>

                    <p class="project-subtitle">
                        ${escapeProjectHTML(project.subtitle)}
                    </p>

                    <p class="project-description">
                        ${escapeProjectHTML(project.description)}
                    </p>

                    <div class="project-tech">
                        ${techHTML}
                    </div>

                    <div class="project-actions">
                        ${isValidGithub ? `
                            <a
                                href="${project.github}"
                                class="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View ${escapeProjectHTML(project.name)} on GitHub"
                            >
                                View on GitHub <span aria-hidden="true">↗</span>
                            </a>
                        ` : `
                            <span
                                class="project-link disabled"
                                aria-disabled="true"
                            >
                                Repository unavailable
                            </span>
                        `}
                    </div>

                </div>
            `;

            projectsContainer.appendChild(card);
        });

        console.log(
            `${filteredProjects.length} project(s) displayed: ${selectedCategory}`
        );
    }

    // Safely escape project text
    function escapeProjectHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    // Filter button click events
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Display matching projects
            displayProjects(selectedCategory);
        });

    });

    // Display all projects when page loads
    displayProjects("All");

    console.log("Projects initialized successfully!");
}initializeProjects();


    // =========================================
    // 5. TYPING TEXT ANIMATION
    // =========================================

    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {
        const defaultWords = [
            "Frontend Developer",
            "Backend Developer",
            "Full Stack Web Developer"
        ];

        const wordsFromHTML = typingElement.dataset.words
            ? typingElement.dataset.words
                .split(",")
                .map(word => word.trim())
                .filter(Boolean)
            : [];

        const words = wordsFromHTML.length > 0
            ? wordsFromHTML
            : defaultWords;

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingTimeout = null;

        const typingSpeed = 95;
        const deletingSpeed = 50;
        const pauseAfterWord = 1400;
        const pauseBetweenWords = 350;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            let delay = isDeleting ? deletingSpeed : typingSpeed;

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                delay = pauseAfterWord;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = pauseBetweenWords;
            }

            typingTimeout = window.setTimeout(typeEffect, delay);
        }

        // Start with an empty phrase so the first word types in visibly.
        typingElement.textContent = "";
        typingTimeout = window.setTimeout(typeEffect, 400);

        // Pause the animation when the page is hidden.
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && typingTimeout) {
                clearTimeout(typingTimeout);
                typingTimeout = null;
            } else if (!document.hidden && !typingTimeout) {
                typingTimeout = window.setTimeout(typeEffect, 250);
            }
        });
    }


    // =========================================
    // 6. ASK VIGNAN CHAT ASSISTANT
    // =========================================

    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    const suggestionButtons = document.querySelectorAll(
        ".chat-suggestions button"
    );

    function addChatMessage(message, sender) {
        if (!chatMessages) return;

        const messageElement = document.createElement("div");

        messageElement.classList.add(
            "chat-message",
            sender === "user" ? "user-message" : "bot-message"
        );

        messageElement.textContent = String(message);

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getChatResponse(question) {
        const text = question.toLowerCase();

        if (!data) {
            return "Portfolio information is currently unavailable. Please try again later.";
        }

        // Experience-related questions
        if (
            text.includes("bluestock") ||
            text.includes("internship") ||
            text.includes("experience") ||
            text.includes("backend")
        ) {
            const experience = data.experience;

            if (!experience) {
                return "Experience information is not available yet.";
            }

            const achievements = Array.isArray(experience.achievements)
                ? experience.achievements.join(" ")
                : "";

            return `${experience.role || "Experience"} at ${experience.company || "the organization"} (${experience.duration || ""}). ${achievements}`;
        }

        // Project-related questions
        if (
            text.includes("project") ||
            text.includes("built") ||
            text.includes("develop")
        ) {
            const projects = Array.isArray(data.projects)
                ? data.projects
                : [];

            return projects.length
                ? projects.map(project =>
                    `${project.name}: ${project.description}`
                ).join("\n\n")
                : "Project information is not available yet.";
        }

        // Machine learning questions
        if (
            text.includes("machine learning") ||
            text.includes("ml") ||
            text.includes(" ai") ||
            text.startsWith("ai") ||
            text.includes("nlp")
        ) {
            const projects = Array.isArray(data.projects)
                ? data.projects
                : [];

            const aiProjects = projects.filter(project =>
                String(project.category || "")
                    .toLowerCase()
                    .includes("machine learning") ||
                String(project.category || "")
                    .toLowerCase()
                    .includes("ai")
            );

            return aiProjects.length
                ? "AI/ML projects: " +
                  aiProjects.map(project => project.name).join(", ") +
                  ". Technologies include Python, PyTorch, Scikit-learn and NLP."
                : "AI and machine learning project details are not available yet.";
        }

        // Skills-related questions
        if (
            text.includes("skill") ||
            text.includes("technology") ||
            text.includes("programming") ||
            text.includes("language")
        ) {
            const skills = data.skills || {};

            return Object.entries(skills).map(([category, items]) =>
                `${category}: ${Array.isArray(items) ? items.join(", ") : items}`
            ).join("\n\n") || "Skills information is not available yet.";
        }

        // Education-related questions
        if (
            text.includes("education") ||
            text.includes("college") ||
            text.includes("cgpa") ||
            text.includes("degree")
        ) {
            const education = Array.isArray(data.education)
                ? data.education
                : [];

            return education.length
                ? education.map(item =>
                    `${item.institution} – ${item.qualification}, ${item.duration}, ${item.result}.`
                ).join("\n")
                : "Education information is not available yet.";
        }

        // Achievement-related questions
        if (
            text.includes("achievement") ||
            text.includes("hackathon") ||
            text.includes("award")
        ) {
            return Array.isArray(data.achievements)
                ? data.achievements.join(" ")
                : "Achievement information is not available yet.";
        }

        // Certification-related questions
        if (
            text.includes("certification") ||
            text.includes("certificate")
        ) {
            return Array.isArray(data.certifications)
                ? data.certifications.join("\n")
                : "Certification information is not available yet.";
        }

        // Availability-related questions
        if (
            text.includes("available") ||
            text.includes("availability") ||
            text.includes("hire")
        ) {
            return "Vignan is pursuing Software Engineer / Developer opportunities. Please contact him directly to discuss availability.";
        }

        // Contact-related questions
        if (
            text.includes("contact") ||
            text.includes("email") ||
            text.includes("phone")
        ) {
            const profile = data.profile || {};

            return `You can contact Vignan at ${profile.email || "the email listed in the Contact section"} or ${profile.phone || "the phone number listed in the Contact section"}.`;
        }

        return "I don't have that information in Vignan's portfolio yet. Please use the Contact section to ask him directly.";
    }

    function handleChatQuestion(question) {
        const cleanQuestion = String(question || "").trim();

        if (!cleanQuestion) return;

        addChatMessage(cleanQuestion, "user");

        const answer = getChatResponse(cleanQuestion);

        addChatMessage(answer, "bot");
    }

    if (chatForm && chatInput) {
        chatForm.addEventListener("submit", event => {
            event.preventDefault();

            handleChatQuestion(chatInput.value);

            chatInput.value = "";
            chatInput.focus();
        });
    }

    suggestionButtons.forEach(button => {
        button.addEventListener("click", () => {
            handleChatQuestion(
                button.dataset.question || button.textContent
            );
        });
    });


    // =========================================
    // 7. COPY EMAIL AND PHONE
    // =========================================

    const copyButtons = document.querySelectorAll(".copy-btn");
    const copyStatus = document.getElementById("copyStatus");

    async function copyText(text) {
        if (!text) return;

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const temporaryInput = document.createElement("textarea");

                temporaryInput.value = text;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);

                temporaryInput.select();

                const copied = document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {
                    throw new Error("Copy command failed");
                }
            }

            if (copyStatus) {
                copyStatus.textContent = "Copied successfully!";
            }
        } catch (error) {
            if (copyStatus) {
                copyStatus.textContent =
                    "Unable to copy automatically. Please select and copy the text.";
            }
        }
    }

    copyButtons.forEach(button => {
        button.addEventListener("click", () => {
            copyText(button.dataset.copy || "");
        });
    });


    // =========================================
    // 8. CONTACT FORM
    // =========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const visitorName = document
                .getElementById("visitorName")?.value.trim() || "";

            const visitorEmail = document
                .getElementById("visitorEmail")?.value.trim() || "";

            const visitorMessage = document
                .getElementById("visitorMessage")?.value.trim() || "";

            if (!visitorName || !visitorEmail || !visitorMessage) return;

            const recipient = data?.profile?.email;

            if (!recipient) {
                alert("The portfolio email address is missing from data.js.");
                return;
            }

            const subject = encodeURIComponent(
                `Portfolio enquiry from ${visitorName}`
            );

            const body = encodeURIComponent(
                `Name: ${visitorName}\n` +
                `Email: ${visitorEmail}\n\n` +
                `Message:\n${visitorMessage}`
            );

            window.location.href =
                `mailto:${recipient}?subject=${subject}&body=${body}`;
        });
    }


    // =========================================
    // 9. INITIALIZE PORTFOLIO
    // =========================================

    console.log("Vignan's portfolio loaded successfully!");

    if (data?.profile) {
        console.log("Profile data:", data.profile);
    }
});

/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

function initializeScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-card, " +
        ".skill-card, " +
        ".experience-card, " +
        ".education-card, " +
        ".certification-card, " +
        ".project-card"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

initializeScrollReveal();

// =========================================
// PROJECT CARD 3D HOVER
// =========================================

function initializeProjectTilt() {
    const cards = document.querySelectorAll(".project-card");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || window.matchMedia("(hover: none)").matches) {
        return;
    }

    cards.forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 5;
            const rotateX = ((0.5 - y / rect.height) * 5);

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}

initializeProjectTilt();

// =========================================
// SCROLL PROGRESS + BACK TO TOP
// =========================================

const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.getElementById("backToTop");

function updateScrollEffects() {
    const scrollTop = window.scrollY;
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 400);
    }
}

window.addEventListener("scroll", updateScrollEffects, {
    passive: true
});

updateScrollEffects();

backToTop?.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
