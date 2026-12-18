(() => {
    const PROJECTS = [
        {
            id: 'ai-1',
            category: 'ai-video',
            badge: 'AI영상',
            thumbClass: 'thumb-ai-1',
            title: '네온 시티 시즌 티저',
            desc: '생성형 모션 파이프라인으로 제작한 30초 브랜드 필름',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 'ai-2',
            category: 'ai-video',
            badge: 'AI영상',
            thumbClass: 'thumb-ai-2',
            title: '어트랙션 판타지 컨셉 릴스',
            desc: '스토리보드부터 사운드 믹싱까지 AI 워크플로우 테스트',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 'yt-1',
            category: 'youtube',
            badge: '유튜브',
            thumbClass: 'thumb-yt-1',
            title: '주말 브이로그 시리즈 기획·편집',
            desc: '인트로 훅 구성과 자막 템플릿을 적용한 채널 운영',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 'yt-2',
            category: 'youtube',
            badge: '유튜브',
            thumbClass: 'thumb-yt-2',
            title: '숏폼 큐레이션 채널 리빌드',
            desc: '조회수 유입 구간 분석 및 썸네일 리디자인',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
        },
        {
            id: 'ppt-1',
            category: 'ppt-card',
            badge: 'PPT 및 카드뉴스',
            thumbClass: 'thumb-ppt-1',
            title: '시즌 페스티벌 제안서 PPT',
            desc: '행사 동선·프로모션 구조를 시각화한 기획 프레젠테이션',
            pdfUrl: './files/festival-proposal.pdf',
            pdfName: 'festival-proposal.pdf'
        },
        {
            id: 'ppt-2',
            category: 'ppt-card',
            badge: 'PPT 및 카드뉴스',
            thumbClass: 'thumb-ppt-2',
            title: '인스타그램 카드뉴스 10컷',
            desc: '핵심 혜택과 방문 팁을 압축한 SNS 시리즈',
            pdfUrl: './files/card-news-set.pdf',
            pdfName: 'card-news-set.pdf'
        },
        {
            id: 'site-1',
            category: 'site-renewal',
            badge: '사이트 리뉴얼',
            thumbClass: 'thumb-site-1',
            title: '테마파크 메인 포털 리뉴얼',
            desc: '예매·이용안내 탐색 동선을 단축한 반응형 개편',
            originalUrl: './renewal/portal/original/',
            renewalUrl: './renewal/portal/renewal/',
            planPdfUrl: './files/portal-renewal-plan.pdf'
        },
        {
            id: 'site-2',
            category: 'site-renewal',
            badge: '사이트 리뉴얼',
            thumbClass: 'thumb-site-2',
            title: '브랜드 마이크로사이트 개편',
            desc: '모바일 카드 UI 중심의 캠페인 랜딩 페이지 개선',
            originalUrl: './renewal/micro/original/',
            renewalUrl: './renewal/micro/renewal/',
            planPdfUrl: './files/micro-renewal-plan.pdf'
        }
    ];

    const root = document.querySelector('#work .work-showcase');
    if (!root || typeof Swiper === 'undefined') return;

    const tabs = Array.from(root.querySelectorAll('.work-tab-btn'));
    const wrapper = root.querySelector('.swiper-wrapper');
    const prevEl = root.querySelector('.work-swiper-prev');
    const nextEl = root.querySelector('.work-swiper-next');
    const paginationEl = root.querySelector('.work-swiper-pagination');

    let swiperInstance = null;

    const esc = (v) =>
        String(v ?? '').replace(/[&<>"']/g, (ch) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));

    const buildActionsHtml = (item) => {
        if (item.category === 'ai-video' || item.category === 'youtube') {
            return `
                <a class="work-card__btn work-card__btn--primary" href="${esc(item.videoUrl)}" target="_blank" rel="noopener noreferrer">
                    영상 보기
                </a>
            `;
        }

        if (item.category === 'ppt-card') {
            return `
                <a class="work-card__btn work-card__btn--primary" href="${esc(item.pdfUrl)}" download="${esc(item.pdfName || 'portfolio.pdf')}">
                    PDF 다운로드
                </a>
            `;
        }

        if (item.category === 'site-renewal') {
            return `
                <a class="work-card__btn work-card__btn--ghost" href="${esc(item.originalUrl)}" target="_blank" rel="noopener noreferrer">
                    Original
                </a>
                <a class="work-card__btn work-card__btn--primary" href="${esc(item.renewalUrl)}" target="_blank" rel="noopener noreferrer">
                    Renewal
                </a>
                <a class="work-card__btn work-card__btn--ghost" href="${esc(item.planPdfUrl)}" target="_blank" rel="noopener noreferrer">
                    기획안 PDF
                </a>
            `;
        }

        return '';
    };

    const renderSlides = (category) => {
        const list = category === 'all'
            ? PROJECTS
            : PROJECTS.filter((item) => item.category === category);

        wrapper.innerHTML = list.map((item) => `
            <article class="swiper-slide work-card">
                <div class="work-card__bg ${esc(item.thumbClass)}"></div>
                <div class="work-card__dim" aria-hidden="true"></div>
                <div class="work-card__content">
                    <span class="work-card__badge">${esc(item.badge)}</span>
                    <h3 class="work-card__title">${esc(item.title)}</h3>
                    <p class="work-card__desc">${esc(item.desc)}</p>
                    <div class="work-card__actions">
                        ${buildActionsHtml(item)}
                    </div>
                </div>
            </article>
        `).join('');

        return list.length;
    };

    const mountSwiper = (count) => {
        if (swiperInstance) {
            swiperInstance.destroy(true, true);
            swiperInstance = null;
        }

        const showNav = count > 1;
        if (prevEl) prevEl.style.display = showNav ? '' : 'none';
        if (nextEl) nextEl.style.display = showNav ? '' : 'none';

        swiperInstance = new Swiper(root.querySelector('.work-swiper'), {
            slidesPerView: 1.12,
            spaceBetween: 14,
            watchOverflow: true,
            navigation: { prevEl, nextEl },
            pagination: { el: paginationEl, clickable: true },
            breakpoints: {
                640: { slidesPerView: 2, spaceBetween: 16 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
                1280: { slidesPerView: 4, spaceBetween: 20 }
            }
        });
    };

    const activateTab = (category) => {
        tabs.forEach((btn) => {
            const active = btn.dataset.category === category;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        const count = renderSlides(category);
        mountSwiper(count);
    };

    tabs.forEach((btn) => {
        btn.addEventListener('click', () => activateTab(btn.dataset.category || 'all'));
    });

    activateTab('all');
})();