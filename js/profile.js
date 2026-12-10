document.addEventListener('DOMContentLoaded', function() {

  // ==========================================================
  // 1. About 섹션: 타이핑 효과
  // ==========================================================
  const targetSection = document.querySelector('.about-section');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        new Typed('#typing-concept', {
          strings: ['사용자가 움직이는 방식을 먼저 고민하고,<br>그 시선 끝에 직관적인 경험을 정확히 전달하겠습니다.'],
          typeSpeed: 50,
          startDelay: 300,
          showCursor: true,
          cursorChar: '|'
        });

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  if (targetSection) {
    observer.observe(targetSection);
  }

  // ==========================================================
  // 2. Project 섹션: 설명 박스 페이드인 효과
  // ==========================================================
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.4
  });

  const metaBoxes = document.querySelectorAll('.project-meta-box');
  metaBoxes.forEach(box => {
    fadeObserver.observe(box);
  });

  // ==========================================================
  // 3. Skill 섹션: 숙련도 바 애니메이션
  // ==========================================================
  // 새 스킬 추가 시 HTML에 skill-item + data-percent 만 넣으면 됨.
  // ==========================================================
  const skillItems = document.querySelectorAll('.skill-item');

  if (skillItems.length) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const fill = item.querySelector('.skill-fill');
          const percent = item.dataset.percent || 0;
          if (fill) fill.style.width = percent + '%';
          skillObserver.unobserve(item);
        }
      });
    }, { threshold: 0.4 });

    skillItems.forEach((item) => skillObserver.observe(item));
  }

  // ==========================================================
  // 4. Side Dot Navigation - 자동 생성 & 스크롤 동기화
  // ==========================================================
  //   data-nav-label="라벨명" data-nav-color="#컬러"
  // ==========================================================
  const nav = document.querySelector('.side-nav');
  const sections = document.querySelectorAll('.project-intro-section, .skill-section, .design-section');

  if (nav && sections.length) {
    sections.forEach((section) => {
      const label = section.dataset.navLabel || section.id;
      const color = section.dataset.navColor || '#ffffff';

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'side-nav-dot';
      dot.dataset.target = section.id;
      dot.style.setProperty('--dot-color', color);
      dot.setAttribute('aria-label', `${label} 섹션으로 이동`);

      const labelEl = document.createElement('span');
      labelEl.className = 'side-nav-label';
      labelEl.textContent = label;
      dot.appendChild(labelEl);

      function smoothScroll(target, duration) {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
          if (startTime === null) startTime = currentTime;
          const timeElapsed = currentTime - startTime;
          const progress = Math.min(timeElapsed / duration, 1);

          const ease = 1 - Math.pow(1 - progress, 3);

          window.scrollTo(0, startPosition + distance * ease);

          if (timeElapsed < duration) {
            requestAnimationFrame(animation);
          }
        }

        requestAnimationFrame(animation);
      }

      dot.addEventListener('click', () => {
        smoothScroll(section, 800);
      });

      nav.appendChild(dot);
    });

    const dots = nav.querySelectorAll('.side-nav-dot');
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dots.forEach((d) => d.classList.remove('is-active'));
          const activeDot = nav.querySelector(`[data-target="${entry.target.id}"]`);
          if (activeDot) activeDot.classList.add('is-active');
        }
      });
    }, {
      rootMargin: '-40% 0px -40% 0px'
    });
    sections.forEach((section) => activeObserver.observe(section));

    const intro = document.querySelector('.intro-box');
    if (intro) {
      const visibilityObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          nav.classList.toggle('is-visible', !entry.isIntersecting);
        });
      }, { threshold: 0 });
      visibilityObserver.observe(intro);
    } else {
      nav.classList.add('is-visible');
    }
  }

  // ==========================================================
  // 5. 제이에스티나 목업 탭 전환
  // ==========================================================
  const jTabs = document.querySelectorAll('.j-tab-btn');
  const jImgs = document.querySelectorAll('.mockup-img');

  if (jTabs.length > 0) {
    jTabs.forEach(tab => {
      tab.addEventListener('click', function() {
        jTabs.forEach(t => t.classList.remove('is-active'));
        this.classList.add('is-active');

        const targetView = this.getAttribute('data-view');

        jImgs.forEach(img => {
          img.classList.remove('is-active');
          if (img.id === `j-view-${targetView}`) {
            img.classList.add('is-active');
          }
        });
      });
    });
  }

  // ==========================================================
  // 6. Graphic Design 섹션: 슬라이드 & 확대 모달
  // ==========================================================
  const designSwiperEl = document.querySelector('.design-swiper');
  if (designSwiperEl) {
    new Swiper(designSwiperEl, {
      slidesPerView: 'auto',
      spaceBetween: 24,
      grabCursor: true,
      navigation: {
        prevEl: '.design-prev',
        nextEl: '.design-next',
      },
      scrollbar: {
        el: '.design-scrollbar',
        draggable: true,
      },
      breakpoints: {
        0: { spaceBetween: 16 },
        768: { spaceBetween: 24 },
      },
    });
  }

  const designCards = Array.from(document.querySelectorAll('.design-card'));
  const designModal = document.getElementById('designModal');

  if (designModal && designCards.length > 0) {
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalDownload = document.getElementById('modalDownload');
    const modalThumbs = document.getElementById('modalThumbs');
    const closeBtn = designModal.querySelector('.modal-close');
    const backdrop = designModal.querySelector('.design-modal-backdrop');
    const prevBtn = designModal.querySelector('.modal-prev');
    const nextBtn = designModal.querySelector('.modal-next');

    let currentIndex = 0;

    function updateModal(index) {
      const card = designCards[index];
      const img = card.querySelector('.design-thumb img');
      const title = card.querySelector('.design-name')?.textContent.trim() || '';
      const desc = card.querySelector('.design-desc')?.textContent.trim() || '';
      const fileUrl = card.dataset.file;

      // data-images가 있으면 배열로 분리, 없으면 대표 이미지 1장만 사용
      const imageList = card.dataset.images
        ? card.dataset.images.split(',').map((src) => src.trim()).filter(Boolean)
        : [img.getAttribute('src')];

      modalImg.src = imageList[0];
      modalImg.alt = img.alt || title;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;

      if (fileUrl) {
        modalDownload.href = fileUrl;
        modalDownload.style.display = 'inline-flex';
      } else {
        modalDownload.style.display = 'none';
      }

      // 하단 미니 썸네일 렌더링 (2장 이상일 때만 표시)
      if (modalThumbs) {
        modalThumbs.innerHTML = '';

        if (imageList.length > 1) {
          modalThumbs.classList.remove('is-hidden');

          imageList.forEach((src, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'modal-thumb-btn' + (i === 0 ? ' is-active' : '');
            btn.setAttribute('aria-label', `${title} ${i + 1}번째 이미지`);
            btn.innerHTML = `<img src="${src}" alt="${title} 썸네일 ${i + 1}" />`;

            btn.addEventListener('click', () => {
              modalImg.src = src;
              modalThumbs
                .querySelectorAll('.modal-thumb-btn')
                .forEach((b) => b.classList.remove('is-active'));
              btn.classList.add('is-active');
            });

            modalThumbs.appendChild(btn);
          });
        } else {
          modalThumbs.classList.add('is-hidden');
        }
      }
    }

    function openModal(index) {
      currentIndex = index;
      updateModal(currentIndex);
      designModal.classList.add('is-open');
      designModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      designModal.classList.remove('is-open');
      designModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    designCards.forEach((card, index) => {
      card.addEventListener('click', () => openModal(index));
    });

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + designCards.length) % designCards.length;
      updateModal(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % designCards.length;
      updateModal(currentIndex);
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (!designModal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });
  }

});