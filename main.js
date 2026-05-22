/* ============================================================
   微熹空間設計 — main.js
   功能：
   1. FAQ 手風琴開關
   2. Scroll Reveal 捲動顯示動畫
   3. 導覽列滾動縮小效果
   4. 平滑滾動到錨點
============================================================ */

/* ── 1. FAQ 手風琴 ─────────────────────────────────────────
   點擊問題按鈕時：
   - 關閉所有其他開啟的項目
   - 切換當前項目的 open 狀態
──────────────────────────────────────────────────────────── */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ── 2. Scroll Reveal ──────────────────────────────────────
   使用 IntersectionObserver 偵測 .reveal 元素進入視窗
   進入後加上 .visible，觸發 CSS 淡入位移動畫
   播完後停止監聽（unobserve）以節省效能
──────────────────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── 3. 導覽列滾動縮小 ─────────────────────────────────────
   滾動超過 60px 後縮小 nav padding，讓畫面更乾淨
   回到頂部則還原
──────────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.style.padding = window.scrollY > 60
      ? '0.8rem 4rem'
      : '1.3rem 4rem';
  }, { passive: true });
}

/* ── 4. 手機版導覽列：點選連結後自動關閉選單 ──────────────
   （若日後加入 hamburger 選單時使用）
──────────────────────────────────────────────────────────── */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
  });
});
