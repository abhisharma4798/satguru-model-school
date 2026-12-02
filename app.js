/* ==========================================================================
   Satguru Model School — Interactive Application Logic
   A-2, Keshav Puram, Delhi - 110035
   ========================================================================== */

const SCHOOL_NOTICES = [
  {
    id: 1,
    day: '01',
    mon: 'Dec',
    year: '2026',
    title: 'Admissions Open 2027–28: Balvatika (Nursery), KG & Primary (Classes I–V)',
    category: 'Admissions',
    isNew: true,
    ref: 'SMS/ADM/2026-27/01',
    summary:
      'Registration forms for General Category & Entry-Level seats for Academic Session 2027–28 are now available online and at the A-2 Keshav Puram school reception (9:00 AM – 1:30 PM, Mon–Sat).'
  },
  {
    id: 2,
    day: '24',
    mon: 'Nov',
    year: '2026',
    title: 'Winter Uniform & Revised Morning Entry Timings Circular',
    category: 'General',
    isNew: true,
    ref: 'SMS/GEN/2026-27/18',
    summary:
      'Students are requested to report in full winter school uniform from December 1 onwards. Morning gate opens at 8:15 AM and assembly commences promptly at 8:30 AM.'
  },
  {
    id: 3,
    day: '18',
    mon: 'Nov',
    year: '2026',
    title: 'Periodic Assessment-II Date Sheet & Syllabus (Classes I to V)',
    category: 'Exams & PTM',
    isNew: true,
    ref: 'SMS/EXM/2026-27/11',
    summary:
      'Periodic Assessment-II for Classes I–V will be conducted during the second week of December. Subject-wise blueprints and practice sheets have been shared in class diaries.'
  },
  {
    id: 4,
    day: '12',
    mon: 'Nov',
    year: '2026',
    title: 'Parent-Teacher Meeting (PTM) & Student Progress Review',
    category: 'Exams & PTM',
    isNew: false,
    ref: 'SMS/PTM/2026-27/09',
    summary:
      'Parents are invited to meet class teachers between 9:00 AM and 12:30 PM to review mid-term academic progress, notebooks, and co-curricular participation.'
  },
  {
    id: 5,
    day: '05',
    mon: 'Nov',
    year: '2026',
    title: 'Guru Nanak Jayanti & Kartik Purnima Holiday Notice',
    category: 'Holidays',
    isNew: false,
    ref: 'SMS/HOL/2026-27/07',
    summary:
      'The school will remain closed on account of Guru Nanak Jayanti. Regular classes will resume on the following working day as per usual schedule.'
  },
  {
    id: 6,
    day: '28',
    mon: 'Oct',
    year: '2026',
    title: 'Quarterly Fee Submission Window & Online Payment Guidelines',
    category: 'General',
    isNew: false,
    ref: 'SMS/FEE/2026-27/04',
    summary:
      'Parents can clear quarterly tuition fees by the 15th of the first month of each quarter via the Accounts Desk or UPI/NEFT using the student admission number.'
  },
  {
    id: 7,
    day: '16',
    mon: 'Oct',
    year: '2026',
    title: 'Annual Sports Day & Cultural Showcase Registration',
    category: 'General',
    isNew: false,
    ref: 'SMS/ACT/2026-27/06',
    summary:
      'Selections for track events, relay races, yoga display, and cultural performances for Balvatika through Class V are underway during morning PE periods.'
  },
  {
    id: 8,
    day: '02',
    mon: 'Oct',
    year: '2026',
    title: 'Gandhi Jayanti & Cleanliness Drive (Swachh Vidyalaya)',
    category: 'Holidays',
    isNew: false,
    ref: 'SMS/HOL/2026-27/05',
    summary:
      'Special assembly and art competition held on October 1st; school closed on October 2nd on account of Gandhi Jayanti.'
  }
];

const SCHOOL_BLOGS = [
  {
    id: 'diwali-2026',
    date: '29 Oct 2026',
    category: 'Celebrations',
    title: 'Eco-Friendly Diwali & Diya Decoration Fest 2026',
    excerpt:
      'Students from Balvatika to Class V crafted vibrant clay diyas, paper lanterns, and rangoli designs celebrating light, kindness, and a green Diwali.',
    body:
      'Satguru Model School campus glowed with creativity as students participated in our annual Eco-Friendly Diwali Mela. Children designed hand-painted terracotta diyas, composed poems on harmony, and pledged to celebrate a clean, noise-free festival with their families in Keshav Puram.'
  },
  {
    id: 'independence-day',
    date: '15 Aug 2026',
    category: 'Campus Events',
    title: '79th Independence Day Flag Hoisting & Patriotic Showcase',
    excerpt:
      'A spirited morning of flag hoisting, March Past, patriotic choir songs, and freedom-fighter skits by our primary learners.',
    body:
      'The school courtyard came alive in saffron, white, and green as the Head of School unfurled the Tricolour. Students presented inspiring tableaux celebrating India’s heritage, followed by prize distribution for the inter-house elocution contest.'
  },
  {
    id: 'stem-exhibition',
    date: '19 Jul 2026',
    category: 'Academics',
    title: 'Young Innovators STEM & Activity Expo',
    excerpt:
      'Hands-on science models, solar energy demos, and math puzzles built by our curious primary-wing students.',
    body:
      'Our Young Innovators Expo encouraged students to explain everyday science concepts—from water filtration and rainwater harvesting to geometric city models—directly to visiting parents, building stage confidence and scientific curiosity.'
  },
  {
    id: 'reading-week',
    date: '22 Apr 2026',
    category: 'Academics',
    title: 'Joy of Reading Week & Storytellers Circle',
    excerpt:
      'Interactive read-aloud sessions, puppet theatre, and bookmark crafting in our sunlit Pre-Primary Library Wing.',
    body:
      'To nurture lifelong reading habits early, teachers and parents joined our Storytellers Circle. Every child received a reading passport to track new vocabulary and favorite illustrated stories across the term.'
  },
  {
    id: 'yoga-day',
    date: '21 Jun 2026',
    category: 'Wellness',
    title: 'International Yoga Day & Mindful Mornings',
    excerpt:
      'Guided breathing exercises, Surya Namaskar, and posture games promoting focus and joyful physical wellness.',
    body:
      'Students and faculty gathered in the sunlit morning ground for a refreshing 45-minute yoga and mindfulness session designed specifically for young learners.'
  },
  {
    id: 'annual-sports',
    date: '14 Feb 2026',
    category: 'Sports',
    title: 'Foundational Fitness & Inter-House Games Meet',
    excerpt:
      'Team spirit, relay races, lemon-and-spoon, and badminton finals celebrating effort and sportsmanship.',
    body:
      'Every child took the field during our Annual Sports Meet! Focusing on teamwork, agility, and cheering for friends, the meet wrapped up with medals and house trophies.'
  }
];

const GALLERY_ITEMS = [
  {
    src: 'assets/images/campus-hero.jpg',
    cat: 'Campus',
    title: 'Main Academic Building & Courtyard',
    featured: true
  },
  {
    src: 'assets/images/smart-class.jpg',
    cat: 'Classrooms',
    title: 'E-Smart Interactive Classroom'
  },
  {
    src: 'assets/images/pre-primary.jpg',
    cat: 'Pre-Primary',
    title: 'Balvatika & Reading Corner'
  },
  {
    src: 'assets/images/sports-ground.jpg',
    cat: 'Sports & Events',
    title: 'Morning Assembly & Sports Ground'
  },
  {
    src: 'assets/images/stem-lab.jpg',
    cat: 'Classrooms',
    title: 'Computer & STEM Discovery Lab'
  }
];

const SITE_SEARCH_INDEX = [
  { title: 'Admissions 2027–28 Registration', url: 'admissions.html', tag: 'Admissions' },
  { title: 'Fee Structure & Quarterly Calculator', url: 'fees.html', tag: 'Fees' },
  { title: 'About Satguru Model School & Principal Message', url: 'about.html', tag: 'About' },
  { title: 'Pre-Primary & Balvatika Wing', url: 'facilities.html#pre-primary', tag: 'Facilities' },
  { title: 'E-Smart Interactive Classrooms', url: 'facilities.html#smart-class', tag: 'Facilities' },
  { title: 'Computer & STEM Lab', url: 'facilities.html#stem-lab', tag: 'Facilities' },
  { title: 'Sports & Playground', url: 'facilities.html#sports', tag: 'Facilities' },
  { title: 'Health, Hygiene & Campus Safety', url: 'facilities.html#safety', tag: 'Facilities' },
  { title: 'Campus Photo Gallery', url: 'gallery.html', tag: 'Gallery' },
  { title: 'Notice Board & Circulars Archive', url: 'updates.html', tag: 'Updates' },
  { title: 'Contact & Keshav Puram Campus Map', url: 'contact.html', tag: 'Contact' }
];

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initHeroSlider();
  initNoticeBoard();
  initGallery();
  initBlogs();
  initModals();
  initAdmissionsPromo();
  initForms();
  initFeeCalculator();
});

/* Header Scroll Shadow & Scroll-to-Top */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  const topBtn = document.getElementById('fabTop');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 360);
  });
  if (topBtn) {
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}

/* Mobile Navigation Drawer */
function initMobileDrawer() {
  const openBtn = document.getElementById('mobileMenuOpen');
  const closeBtn = document.getElementById('mobileMenuClose');
  const drawer = document.getElementById('mobileDrawer');
  if (!openBtn || !drawer) return;

  openBtn.addEventListener('click', () => drawer.classList.add('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });
}

/* Hero Background Carousel */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const goTo = (idx) => {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      resetTimer();
    });
  });

  const resetTimer = () => {
    if (timer) clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  };
  resetTimer();
}

/* Interactive Notice Board (Search + Category Filter + Detail Modal) */
function initNoticeBoard() {
  const listEl = document.getElementById('noticeList');
  if (!listEl) return;

  const searchInput = document.getElementById('noticeSearch');
  const chips = document.querySelectorAll('[data-notice-cat]');
  let activeCat = 'All';
  let query = '';

  const render = () => {
    const filtered = SCHOOL_NOTICES.filter((n) => {
      const catOk = activeCat === 'All' || n.category === activeCat;
      const text = `${n.title} ${n.summary} ${n.category}`.toLowerCase();
      const qOk = !query || text.includes(query.toLowerCase());
      return catOk && qOk;
    });

    if (!filtered.length) {
      listEl.innerHTML =
        '<div style="padding:28px;text-align:center;color:var(--muted);">No circulars match your search. Try clearing the filter.</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (n) => `
      <div class="notice-item" data-notice-id="${n.id}" tabindex="0" role="button">
        <div class="notice-date">
          <span class="day">${n.day}</span>
          <span class="mon">${n.mon}</span>
        </div>
        <div class="notice-body">
          <h4>${n.title}</h4>
          <div class="notice-meta">
            ${n.isNew ? '<span class="badge-new">NEW</span>' : ''}
            <span class="badge-cat">${n.category}</span>
            <span>Ref: ${n.ref}</span>
          </div>
        </div>
      </div>`
      )
      .join('');

    listEl.querySelectorAll('.notice-item').forEach((item) => {
      const openHandler = () => {
        const notice = SCHOOL_NOTICES.find((x) => x.id === Number(item.dataset.noticeId));
        if (notice) openNoticeModal(notice);
      };
      item.addEventListener('click', openHandler);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCat = chip.dataset.noticeCat;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value.trim();
      render();
    });
  }

  render();
}

function openNoticeModal(notice) {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:32px;">
      <span class="eyebrow">${notice.category} · ${notice.day} ${notice.mon} ${notice.year}</span>
      <h2 style="font-family:var(--font-display);color:var(--navy-900);margin-bottom:10px;">${notice.title}</h2>
      <p style="font-size:0.84rem;color:var(--muted);margin-bottom:18px;">Circular Reference: <strong>${notice.ref}</strong></p>
      <div style="background:var(--ivory);padding:18px;border-radius:12px;border:1px solid var(--border);margin-bottom:22px;">
        <p style="color:var(--ink);">${notice.summary}</p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="admissions.html" class="btn btn-primary btn-sm">Admissions Portal</a>
        <button class="btn btn-outline-navy btn-sm" onclick="window.print()">Print Circular</button>
      </div>
    </div>`;
  modal.classList.add('open');
}

/* Gallery Tabs & Lightbox */
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const tabs = document.querySelectorAll('[data-gallery-cat]');
  let activeCat = 'All';

  const render = () => {
    const items = GALLERY_ITEMS.filter((g) => activeCat === 'All' || g.cat === activeCat);
    grid.innerHTML = items
      .map(
        (g, idx) => `
      <div class="gallery-item ${g.featured && activeCat === 'All' ? 'featured' : ''}" data-img="${g.src}" data-title="${g.title}" data-cat="${g.cat}" tabindex="0" role="button">
        <img src="${g.src}" alt="${g.title}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
        <div class="gallery-overlay">
          <span>${g.cat}</span>
          <h4>${g.title}</h4>
        </div>
      </div>`
      )
      .join('');

    grid.querySelectorAll('.gallery-item').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.dataset.img, el.dataset.title, el.dataset.cat));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeCat = tab.dataset.galleryCat;
      render();
    });
  });

  render();
}

function openLightbox(src, title, cat) {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:24px;">
      <img class="lightbox-img" src="${src}" alt="${title}" />
      <div style="margin-top:14px;">
        <span style="font-size:0.75rem;font-weight:700;color:var(--gold-600);text-transform:uppercase;">${cat}</span>
        <h3 style="font-family:var(--font-display);color:var(--navy-900);margin-top:2px;">${title}</h3>
      </div>
    </div>`;
  modal.classList.add('open');
}

/* Blogs Grid & Article Reader */
function initBlogs() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;

  const limit = Number(grid.dataset.limit || SCHOOL_BLOGS.length);
  const posts = SCHOOL_BLOGS.slice(0, limit);

  grid.innerHTML = posts
    .map(
      (b) => `
    <article class="blog-card">
      <div class="blog-top">
        <span class="blog-date-pill">${b.date}</span>
        <span class="blog-cat">${b.category}</span>
      </div>
      <h3>${b.title}</h3>
      <p>${b.excerpt}</p>
      <button class="text-link" data-blog-id="${b.id}">Read Chronicle →</button>
    </article>`
    )
    .join('');

  grid.querySelectorAll('[data-blog-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const post = SCHOOL_BLOGS.find((x) => x.id === btn.dataset.blogId);
      if (post) openBlogModal(post);
    });
  });
}

function openBlogModal(post) {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:32px;">
      <span class="eyebrow">${post.category} · ${post.date}</span>
      <h2 style="font-family:var(--font-display);color:var(--navy-900);margin-bottom:14px;">${post.title}</h2>
      <p style="color:var(--ink);line-height:1.75;margin-bottom:20px;">${post.body}</p>
      <a href="updates.html" class="btn btn-navy btn-sm">View All Campus Updates</a>
    </div>`;
  modal.classList.add('open');
}

/* Modals: Generic, Search, Disclosure, Brochure */
function initModals() {
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.classList.remove('open');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    }
  });

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearchModal);
  });

  document.querySelectorAll('[data-open-disclosure]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDisclosureModal();
    });
  });

  document.querySelectorAll('[data-open-brochure]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBrochureModal();
    });
  });
}

function openSearchModal() {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:28px;">
      <h3 style="font-family:var(--font-display);color:var(--navy-900);margin-bottom:12px;">Search Satguru Model School</h3>
      <input id="globalSearchInput" type="search" class="form-control" style="width:100%;margin-bottom:16px;" placeholder="Type e.g. Admissions, Fee Structure, Smart Class, Notice..." autofocus />
      <div id="globalSearchResults" style="display:grid;gap:8px;max-height:320px;overflow-y:auto;"></div>
    </div>`;
  modal.classList.add('open');

  const input = document.getElementById('globalSearchInput');
  const results = document.getElementById('globalSearchResults');

  const updateResults = (q) => {
    const items = SITE_SEARCH_INDEX.filter(
      (i) => !q || i.title.toLowerCase().includes(q.toLowerCase()) || i.tag.toLowerCase().includes(q.toLowerCase())
    );
    results.innerHTML = items.length
      ? items
          .map(
            (i) => `
          <a href="${i.url}" style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:10px;background:var(--ivory);border:1px solid var(--border);">
            <span style="font-weight:600;color:var(--navy-900);">${i.title}</span>
            <span class="badge-cat">${i.tag}</span>
          </a>`
          )
          .join('')
      : '<p style="color:var(--muted);padding:12px;">No matching sections found.</p>';
  };

  updateResults('');
  input.addEventListener('input', (e) => updateResults(e.target.value.trim()));
  setTimeout(() => input.focus(), 60);
}

function openDisclosureModal() {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:30px;">
      <span class="eyebrow">Public Transparency</span>
      <h2 style="font-family:var(--font-display);color:var(--navy-900);margin-bottom:12px;">Mandatory Public Disclosure</h2>
      <p style="font-size:0.92rem;color:var(--muted);margin-bottom:18px;">
        Satguru Model School, A-2, Keshav Puram, Delhi - 110035 maintains verified statutory compliance records for inspection by parents and education authorities.
      </p>
      <div class="data-table-wrap" style="margin-bottom:20px;">
        <table class="data-table">
          <thead><tr><th>Document / Record</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>School Recognition & Trust Certificate</td><td>Available at Admin Office</td></tr>
            <tr><td>Building Safety & Fire NOC Compliance</td><td>Verified & Active</td></tr>
            <tr><td>Safe Drinking Water & Sanitation Certificate</td><td>Verified & Active</td></tr>
            <tr><td>Academic Calendar & Fee Structure 2026–27</td><td><a href="fees.html" style="color:var(--gold-600);font-weight:700;">View Online →</a></td></tr>
            <tr><td>Parent-Teacher Association (PTA) Guidelines</td><td>Available at Reception</td></tr>
          </tbody>
        </table>
      </div>
      <a href="about.html#disclosure" class="btn btn-navy btn-sm">View Full School Profile</a>
    </div>`;
  modal.classList.add('open');
}

function openBrochureModal() {
  const modal = document.getElementById('genericModal');
  const body = document.getElementById('genericModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="padding:32px;background:linear-gradient(145deg, var(--navy-950), var(--navy-800));color:var(--white);border-radius:var(--radius-xl);">
      <span class="hero-badge">Admissions Open · Session 2027–28</span>
      <h2 style="font-family:var(--font-display);font-size:1.85rem;margin-bottom:8px;">Satguru Model School Prospectus</h2>
      <p style="color:rgba(255,255,255,0.82);margin-bottom:20px;">A-2, Keshav Puram, Delhi - 110035 · Phone: 011-27394444</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:24px;">
        <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:12px;">
          <strong style="color:var(--gold-400);display:block;margin-bottom:4px;">Learn · Grow · Excel</strong>
          <span style="font-size:0.84rem;">Foundational & Primary Wings (Balvatika / Nursery to Class V)</span>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:12px;">
          <strong style="color:var(--gold-400);display:block;margin-bottom:4px;">Smart & Safe Campus</strong>
          <span style="font-size:0.84rem;">Interactive Smart Boards, CCTV Surveillance & Caring Faculty</span>
        </div>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <a href="admissions.html" class="btn btn-primary">Apply Online Now</a>
        <button class="btn btn-outline-light" onclick="window.print()">Print Prospectus Summary</button>
      </div>
    </div>`;
  modal.classList.add('open');
}

/* First-Visit Admissions Welcome Modal (Dismissible, Non-Intrusive) */
function initAdmissionsPromo() {
  const promo = document.getElementById('admissionsPromoModal');
  if (!promo) return;

  if (!sessionStorage.getItem('sms_promo_seen')) {
    setTimeout(() => {
      promo.classList.add('open');
      sessionStorage.setItem('sms_promo_seen', '1');
    }, 900);
  }
}

/* Newsletter, Contact & Admission Forms */
function initForms() {
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        showToast('Thank you! You are subscribed to Satguru Model School updates.');
        input.value = '';
      }
    });
  });

  const admissionForm = document.getElementById('admissionForm');
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const studentName = document.getElementById('studentName')?.value.trim();
      const targetClass = document.getElementById('applyingClass')?.value;
      const refNo = 'SMS-2027-' + Math.floor(1000 + Math.random() * 9000);
      const statusBox = document.getElementById('admissionSuccess');
      if (statusBox) {
        statusBox.style.display = 'block';
        statusBox.innerHTML = `
          <strong>Registration Inquiry Recorded!</strong><br>
          Reference ID: <strong>${refNo}</strong> for <strong>${studentName || 'Applicant'}</strong> (${targetClass || 'Entry Level'}).<br>
          Please visit the School Reception at A-2, Keshav Puram with birth certificate & photographs, or call <strong>011-27394444</strong>.
        `;
      }
      showToast(`Application ${refNo} submitted successfully!`);
      admissionForm.reset();
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('contactSuccess');
      if (status) status.style.display = 'block';
      showToast('Message received! Our school office will contact you shortly.');
      contactForm.reset();
    });
  }
}

/* Fee Calculator on fees.html */
function initFeeCalculator() {
  const select = document.getElementById('feeClassSelect');
  const transport = document.getElementById('feeTransportCheck');
  const outTotal = document.getElementById('feeTotalOutput');
  if (!select || !outTotal) return;

  const update = () => {
    const base = Number(select.value || 0);
    const bus = transport && transport.checked ? 4500 : 0;
    outTotal.textContent = `₹${(base + bus).toLocaleString('en-IN')}`;
  };

  select.addEventListener('change', update);
  if (transport) transport.addEventListener('change', update);
  update();
}

function showToast(msg) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3600);
}
