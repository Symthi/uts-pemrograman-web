document.addEventListener('DOMContentLoaded', () => {

    // 1. Text Decoding Effect for Hero Title
    const heroTitle = document.querySelector('.decode-text');
    if (heroTitle) {
        const originalText = heroTitle.dataset.text;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
        let interval = null;

        const decodeEffect = () => {
            let iteration = 0;
            clearInterval(interval);
            
            interval = setInterval(() => {
                heroTitle.innerText = heroTitle.innerText.split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");

                if (iteration >= originalText.length) {
                    clearInterval(interval);
                }
                iteration += 1 / 3;
            }, 30);
        };
        setTimeout(decodeEffect, 500);
    }

    // 2. Scroll-triggered Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                const card = entry.target;
                const parentContainer = card.closest('.project-grid, .skills-grid, .timeline');
                if (parentContainer) {
                    const items = Array.from(parentContainer.querySelectorAll('.hidden'));
                    const itemIndex = items.indexOf(card);
                    card.style.setProperty('--order', itemIndex);
                }
            }
        });
    }, {
        threshold: 0.1
    });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));


    // 3. Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Custom Cursor & Parallax Effect
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    document.body.appendChild(cursorOutline);

        window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });

        // Ini yang terpenting untuk efek 3D card
        const x = (posX / window.innerWidth) * 2 - 1; 
        const y = (posY / window.innerHeight) * 2 - 1; 
        
        document.documentElement.style.setProperty('--mouse-x', x.toFixed(4));
        document.documentElement.style.setProperty('--mouse-y', y.toFixed(4));
});
    // 5. Skill Modal (Pop-up) Logic
    const skillCards = document.querySelectorAll('.skill-card');
    const modalContainer = document.getElementById('skill-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalSkillList = document.getElementById('modal-skill-list');

    const skillData = {
        frontend: {
            title: "Front-End Development",
            skills: [
                { name: "HTML5", icon: "devicon-html5-plain" },
                { name: "CSS3", icon: "devicon-css3-plain" },
                { name: "JavaScript", icon: "devicon-javascript-plain" }
            ]
        },
        design: {
            title: "Design",
            skills: [
                { name: "Figma", icon: "devicon-figma-plain" },
                { name: "Canva", icon: "devicon-canva-original" },
                { name: "Adobe Photoshop", icon: "devicon-photoshop-plain" }
            ]
        },
        tools: {
            title: "Tools & Platforms",
            skills: [
                { name: "Git & GitHub", icon: "devicon-github-original" },
                { name: "Vercel", icon: "devicon-vercel-original" }
            ]
        }
    };

    skillCards.forEach(card => {
        card.addEventListener('click', () => {
            const skillId = card.dataset.skillId;
            const data = skillData[skillId];

            modalTitle.textContent = data.title;
            modalSkillList.innerHTML = ''; 
            
            data.skills.forEach(skill => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <i class="${skill.icon}"></i>
                    <span>${skill.name}</span>
                `;
                modalSkillList.appendChild(li);
            });

            modalContainer.classList.add('show');
        });
    });

    const closeModal = () => {
        modalContainer.classList.remove('show');
    };

    modalCloseBtn.addEventListener('click', closeModal);

    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            closeModal();
        }
    });

});