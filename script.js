// Internationalization (i18n) Data
const i18n = {
    en: {
        page_title: "Elias Vance | Creative Developer",
        hero_name: "Elias Vance",
        hero_tagline: "Creative Developer & Visual Artist",
        hero_description: "Crafting digital experiences with precision and soul.",
        about_title: "About Me",
        about_p1: "I am a creator at the intersection of design and technology. I believe that code is a medium for art, and every pixel should tell a story.",
        about_p2: "With a background in both fine arts and computer science, I build products that are as functional as they are beautiful.",
        achievements_title: "Milestones",
        ach_1_title: "Global Design Award",
        ach_1_desc: "Won the prestigious Platinum Award for Best Digital Experience of the Year.",
        ach_2_title: "Tech Innovation Lead",
        ach_2_desc: "Headed the R&D team for a next-gen visual storytelling engine.",
        ach_3_title: "Solo Exhibition",
        ach_3_desc: "\"Digital Soul\" - A solo interactive installation exhibition in Tokyo.",
        contact_title: "Connect"
    },
    zh: {
        page_title: "艾里亞斯 · 凡斯 | 創意開發者",
        hero_name: "艾里亞斯 · 凡斯",
        hero_tagline: "創意開發者 與 視覺藝術家",
        hero_description: "以精準與靈魂打造數位體驗。",
        about_title: "關於我",
        about_p1: "我是設計與技術交會處的創作者。我相信代碼是藝術的媒介，每個像素都應該訴說一個故事。",
        about_p2: "擁有美術和計算機科學的雙重背景，我打造既實用又美觀的產品。",
        achievements_title: "重要里程碑",
        ach_1_title: "全球設計大獎",
        ach_1_desc: "榮獲年度最佳數位體驗白金獎。",
        ach_2_title: "技術創新領導",
        ach_2_desc: "領導研發團隊開發下一代視覺敘事引擎。",
        ach_3_title: "個人展覽",
        ach_3_desc: "「數位靈魂」——於東京舉辦的個人互動裝置展覽。",
        contact_title: "與我聯絡"
    }
};

let currentLang = 'zh';

// Initialize Language
function setLanguage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) {
            el.textContent = i18n[lang][key];
        }
    });
    document.getElementById('lang-toggle').textContent = lang === 'zh' ? 'EN' : '中文';
}

// Theme Toggling
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Language Toggling
const langToggle = document.getElementById('lang-toggle');
langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    setLanguage(newLang);
});

// GSAP Animations
document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const tl = gsap.timeline();
    tl.from('.hero-name', {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: "power4.out"
    })
    .from('.hero-tagline', {
        duration: 1,
        y: 20,
        opacity: 0,
        ease: "power3.out"
    }, "-=1")
    .from('.hero-description', {
        duration: 1,
        y: 20,
        opacity: 0,
        ease: "power3.out"
    }, "-=0.8");

    // Scroll Reveal Animations
    const reveals = document.querySelectorAll('.scroll-reveal');
    reveals.forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Achievement Timeline Items Sequence
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%"
            },
            x: index % 2 === 0 ? -50 : 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Parallax Hero Background
    gsap.to('.hero-bg', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 200,
        opacity: 0
    });
});

// Check Local Storage for Theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.documentElement.classList.add('light');
}

// Initial Language Set
setLanguage('zh');
