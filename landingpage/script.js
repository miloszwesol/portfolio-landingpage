// header
const navDrops = document.querySelectorAll('.navdrop');

navDrops.forEach((drop) => {
  const trigger = drop.querySelector('.navtrigger');

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = drop.classList.contains('active');
    navDrops.forEach((d) => d.classList.remove('active'));

    if (!isOpen) {
      drop.classList.add('active');
    }
  });
});

document.addEventListener('click', () => {
  navDrops.forEach((d) => d.classList.remove('active'));
});

// slajdy
const indtrack = document.getElementById('indtrack');
const inddots = document.querySelectorAll('.inddot');
const indnext = document.getElementById('indnext');
const indprev = document.getElementById('indprev');
const indcards = document.querySelectorAll('.indcard');

if (indtrack && indcards.length) {
  let currentind = 0;

  const goToSlide = (index) => {
    currentind = (index + indcards.length) % indcards.length;
    const card = indcards[currentind];
    const offset = card.offsetLeft - indtrack.offsetLeft - parseFloat(getComputedStyle(indtrack).paddingLeft);
    indtrack.scrollTo({ left: offset, behavior: 'smooth' });
    inddots.forEach((d, i) => d.classList.toggle('active', i === currentind));
  };

  inddots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });

  if (indnext) {
    indnext.addEventListener('click', () => goToSlide(currentind + 1));
  }
  if (indprev) {
    indprev.addEventListener('click', () => goToSlide(currentind - 1));
  }

  indtrack.addEventListener('scroll', () => {
    const cardwidth = indcards[0].offsetWidth + 24;
    const index = Math.round(indtrack.scrollLeft / cardwidth);
    if (index !== currentind && inddots[index]) {
      currentind = index;
      inddots.forEach((d, i) => d.classList.toggle('active', i === currentind));
    }
  });

  let isdown = false;
  let startx = 0;
  let scrollleft = 0;

  indtrack.addEventListener('mousedown', (e) => {
    isdown = true;
    startx = e.pageX - indtrack.offsetLeft;
    scrollleft = indtrack.scrollLeft;
  });

  indtrack.addEventListener('mouseleave', () => { isdown = false; });
  indtrack.addEventListener('mouseup', () => { isdown = false; });

  indtrack.addEventListener('mousemove', (e) => {
    if (!isdown) return;
    e.preventDefault();
    const x = e.pageX - indtrack.offsetLeft;
    const walk = (x - startx) * 1.4;
    indtrack.scrollLeft = scrollleft - walk;
  });
}

// lista
const blogTabs = document.querySelectorAll('.blogtab');
const blogCards = document.querySelectorAll('.blogcard');
const blogViewBtn = document.getElementById('blogviewbtn');

let currentTab = 'latest';
let isExpanded = false;

const renderBlogs = () => {
  let hasExtra = false;

  blogCards.forEach((card) => {
    const matchesCat = card.dataset.cat === currentTab;
    const isExtraCard = card.classList.contains('blogextra');

    if (!matchesCat) {
      card.classList.add('hidden');
      return;
    }

    if (isExtraCard) {
      hasExtra = true;
      card.classList.toggle('hidden', !isExpanded);
    } else {
      card.classList.remove('hidden');
    }
  });

  if (blogViewBtn) {
    blogViewBtn.style.display = hasExtra ? 'inline-flex' : 'none';
    blogViewBtn.querySelector('span').textContent = isExpanded ? 'Show Less' : 'View All';
  }
};

blogTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    blogTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    currentTab = tab.dataset.tab;
    isExpanded = false;
    renderBlogs();
  });
});

if (blogViewBtn) {
  blogViewBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    renderBlogs();
  });
}

renderBlogs();

// faq
const faqItems = document.querySelectorAll('.faqitem');

faqItems.forEach((item) => {
  const btn = item.querySelector('.faqq');
  const answer = item.querySelector('.faqa');

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    faqItems.forEach((other) => {
      other.classList.remove('active');
      other.querySelector('.faqa').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// przycisk wysylania w formularzu hero
const heroPromptForm = document.querySelector('.ai-prompt-box form');
const heroSubmitBtn = document.querySelector('.ai-prompt-box button[type="submit"], .ai-prompt-box button');

if (heroPromptForm) {
  heroPromptForm.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}

if (heroSubmitBtn) {
  heroSubmitBtn.addEventListener('click', (e) => {
    const form = heroSubmitBtn.closest('form');
    if (form) {
      e.preventDefault();
    }
  });
}

// menu mobilne
const headerEl = document.querySelector('header');
const navToggle = document.getElementById('navtoggle');

if (headerEl && navToggle) {
  const closeMobileMenu = () => {
    headerEl.classList.remove('menu-open');
    navDrops.forEach((d) => d.classList.remove('active'));
  };

  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !headerEl.classList.contains('menu-open');
    closeMobileMenu();
    if (willOpen) {
      headerEl.classList.add('menu-open');
    }
  });

  headerEl.querySelectorAll('.nav > a, .navmenu a, .logins a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (e) => {
    if (!headerEl.contains(e.target)) {
      closeMobileMenu();
    }
  });
}