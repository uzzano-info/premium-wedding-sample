/**
 * Premium Mobile Wedding Invitation
 * Two-Track Theme Switcher & Animation Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Configuration Data
    const themeData = {
        friends: {
            title: "우리 드디어 결혼해!",
            subtitle: "JIN & YOO",
            greetingText: `
                대학 새내기 때 만나 투닥거리던 저희가<br>
                어느덧 7년이라는 시간을 함께 걷고,<br>
                이제 평생의 짝꿍이 되기로 했습니다.<br><br>
                바쁘시겠지만 오셔서 맛있는 밥도 드시고,<br>
                저희의 새로운 출발을 축하해주세요!<br>
                재밌게 놀다 가실 수 있게 준비할게요.
            `,
            btnText: "오시는 길 보기 🗺️",
            mainImg: "assets/images/greenery_main_1772691887429.png",
            subImg1: "assets/images/greenery_sub1_1772691902591.png",
            subImg2: "assets/images/greenery_sub2_1772691920437.png",
            themeIcon: "🌿",
            themeBtnText: "격식 모드로 보기"
        },
        formal: {
            title: "새로운 출발을 알립니다",
            subtitle: "정 진 & 김유리",
            greetingText: `
                서로를 향한 믿음과 사랑으로<br>
                저희 두 사람, 부부의 연을 맺게 되었습니다.<br><br>
                바쁘신 중에도 귀한 걸음 하시어<br>
                저희의 앞날을 축복해 주시면<br>
                더없는 기쁨으로 간직하겠습니다.
            `,
            btnText: "오시는 길 안내",
            mainImg: "assets/images/classic_main_1772691969216.png",
            subImg1: "assets/images/classic_sub1_1772691985189.png",
            subImg2: "assets/images/classic_sub2_1772691999733.png",
            themeIcon: "🏛️",
            themeBtnText: "친구 모드로 보기"
        }
    };

    // 2. State Management
    let currentTheme = 'friends';

    // Check URL parameters first
    const urlParams = new URLSearchParams(window.location.search);
    const modeParam = urlParams.get('mode');

    if (modeParam === 'formal') {
        currentTheme = 'formal';
    } else if (modeParam === 'friends') {
        currentTheme = 'friends';
    }

    // 3. UI Elements Mapping
    const elements = {
        root: document.documentElement,
        coverTitle: document.getElementById('cover-title'),
        coverSubtitle: document.getElementById('cover-subtitle'),
        greetingContent: document.getElementById('greeting-content'),
        mainBtn: document.getElementById('main-btn'),
        themeToggleBtn: document.getElementById('theme-toggle-btn'),
        themeIcon: document.getElementById('theme-icon'),
        themeBtnText: document.getElementById('theme-btn-text'),
        // Images
        imgMain: document.getElementById('img-main'),
        imgSub1: document.getElementById('img-sub1'),
        imgSub2: document.getElementById('img-sub2')
    };

    // 4. Apply Theme Function
    function applyTheme(theme) {
        const data = themeData[theme];
        if (!data) return;

        // Set CSS Variable Scope Attribute
        elements.root.setAttribute('data-theme', theme);

        // Update Text Content
        if (elements.coverTitle) elements.coverTitle.innerHTML = data.title;
        if (elements.coverSubtitle) elements.coverSubtitle.innerHTML = data.subtitle;
        if (elements.greetingContent) elements.greetingContent.innerHTML = data.greetingText;
        if (elements.mainBtn) elements.mainBtn.innerText = data.btnText;

        // Update Toggle Button
        if (elements.themeIcon) elements.themeIcon.innerText = data.themeIcon;
        if (elements.themeBtnText) elements.themeBtnText.innerText = data.themeBtnText;

        // Update Images with slight fade effect
        updateImageWithFade(elements.imgMain, data.mainImg);
        updateImageWithFade(elements.imgSub1, data.subImg1);
        updateImageWithFade(elements.imgSub2, data.subImg2);
    }

    function updateImageWithFade(imgEl, newSrc) {
        if (!imgEl) return;
        imgEl.style.opacity = 0;
        setTimeout(() => {
            imgEl.src = newSrc;
            imgEl.onload = () => {
                imgEl.style.opacity = 1;
            };
        }, 200);
    }

    // 5. Initialize Theme
    applyTheme(currentTheme);

    // 6. Portfolio Controller (Toggle Button Event)
    if (elements.themeToggleBtn) {
        elements.themeToggleBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'friends' ? 'formal' : 'friends';
            applyTheme(currentTheme);

            // Optional: Update URL without reloading (for sharing specific mode)
            const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?mode=' + currentTheme;
            window.history.pushState({ path: newUrl }, '', newUrl);
        });
    }

    // 7. Intersection Observer for Scroll Animations (Fade-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing after it becomes visible once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial check for elements
    document.querySelectorAll('.animate-fade-up').forEach(el => {
        scrollObserver.observe(el);
    });

    // 8. Parallax Effect for Cover Image
    const coverImage = document.querySelector('.cover-image');
    if (coverImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                // Move image slightly slower than scroll (parallax)
                coverImage.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
            }
        }, { passive: true });
    }
});
