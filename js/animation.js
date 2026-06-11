/**
 * 全局动画引擎 — Apple Pro 级物理动效
 * 所有参数拉大，消除"虚虚感"
 */

const G = () => window.gsap;

/* ===== 1. 页面入场 ===== */
function pageEnter(container) {
  const gsap = G();
  if (!gsap || !container) return;

  // 容器从缩小淡入
  gsap.fromTo(container, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" });

  // 卡片依次弹出
  const cards = container.querySelectorAll(".kg-card, .stat-card, .project-card, .glass-card, .rec-card, .section-panel");
  if (!cards.length) return;

  gsap.fromTo(cards, { y: 60, opacity: 0, scale: 0.88 }, {
    y: 0, opacity: 1, scale: 1,
    duration: 0.85, stagger: 0.08, ease: "power4.out",
    overwrite: "auto",
  });
}

/* ===== 2. 数字滚动 ===== */
function countUp(el, target, decimals = 0, suffix = "") {
  const gsap = G();
  if (!gsap || !el) return;
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target, duration: 1.2, ease: "power2.out",
    onUpdate: () => { el.textContent = (decimals ? obj.val.toFixed(decimals) : Math.round(obj.val)) + suffix; },
  });
}

/* ===== 3. 进度条动画 ===== */
function animateProgressBars(container) {
  const gsap = G();
  if (!gsap) return;
  const bars = container.querySelectorAll(".progress-fill");
  bars.forEach(bar => {
    const w = bar.style.width;
    bar.style.width = "0%";
    gsap.to(bar, { width: w, duration: 1.0, ease: "power3.inOut", overwrite: "auto" });
  });
}

/* ===== 4. SVG 环形进度 ===== */
function animateRing(circleEl, pct) {
  const gsap = G();
  if (!gsap || !circleEl) return;
  const r = 50, circ = 2 * Math.PI * r;
  const target = circ * (1 - pct / 100);
  gsap.fromTo(circleEl, { strokeDashoffset: circ }, { strokeDashoffset: target, duration: 1.6, ease: "power4.out" });
}

/* ===== 5. 流水线模块 ===== */
function animatePipeline(container) {
  const gsap = G();
  if (!gsap) return;
  const steps = container.querySelectorAll(".pipe-step");
  if (!steps.length) return;
  gsap.fromTo(steps, { x: -30, opacity: 0 }, {
    x: 0, opacity: 1,
    duration: 0.55, stagger: 0.05, ease: "power3.out",
    overwrite: "auto",
  });
}

/* ===== 6. Modal 入场 ===== */
function modalEnter(overlay, panel) {
  const gsap = G();
  if (!gsap || !overlay || !panel) return;
  gsap.set(panel, { opacity: 0, scale: 0.85, y: 24 });
  gsap.to(panel, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out" });
}

window.pageEnter = pageEnter;
window.countUp = countUp;
window.animateProgressBars = animateProgressBars;
window.animateRing = animateRing;
window.animatePipeline = animatePipeline;
window.modalEnter = modalEnter;
