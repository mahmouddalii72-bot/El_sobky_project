// TABS
function switchTab(panel, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-pill').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + panel).classList.add('active');
  btn.classList.add('active');
}

// ACCORDION
function toggleAcc(item) {
  item.classList.toggle('open');
}

// CHAPTER SCROLL
function scrollToChapter(id, btn) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  document.querySelectorAll('.ch-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ACTIVE CHAPTER ON SCROLL
const chapters = document.querySelectorAll('.chapter');
const chBtns = document.querySelectorAll('.ch-btn');

new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const idx = Array.from(chapters).indexOf(entry.target);
      chBtns.forEach(b => b.classList.remove('active'));
      if (chBtns[idx]) chBtns[idx].classList.add('active');
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' }).observe(chapters[0]);

chapters.forEach(ch => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = Array.from(chapters).indexOf(e.target);
        chBtns.forEach(b => b.classList.remove('active'));
        if (chBtns[idx]) chBtns[idx].classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' }).observe(ch);
});

// REVEAL ON SCROLL
document.querySelectorAll('.reveal').forEach(el => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08 }).observe(el);
});