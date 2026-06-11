/* app.js — 路由 + 初始化（普通脚本，非模块） */
console.log("[app.js] 开始初始化");

// 路由定义改为动态获取，避免脚本加载顺序问题
const R = {
  dashboard: { m: () => window.mountDashboard, t: "仪表盘", n: "dashboard" },
  projects: { m: () => window.mountProjects, t: "项目列表", n: "projects" },
  "projects/detail": { m: () => window.mountDetail, t: "项目详情", n: "projects" },
  recommendations: { m: () => window.mountRecs, t: "灵感推荐", n: "recommendations" },
};

function parse() {
  const h = location.hash.replace("#/", "") || "dashboard";
  const p = h.split("/");
  return p[0] === "projects" && p[1] ? { name: "projects/detail" } : { name: p[0] };
}

function setNav(n) {
  document.querySelectorAll(".side-item").forEach(e =>
    e.classList.toggle("active", e.getAttribute("data-route") === n)
  );
}

async function render(name) {
  const c = document.getElementById("app-content");
  if (!c) return;
  const i = R[name];
  // 动态获取挂载函数
  const mountFn = i?.m ? i.m() : null;
  if (!mountFn) { c.innerHTML = '<div class="empty-state">页面开发中</div>'; return; }
  c.innerHTML = '<div class="bento-grid grid-fill">' +
    Array(4).fill('<div class="skel-card"><div class="skeleton skel-text"></div><div class="skeleton skel-text med"></div><div class="skeleton skel-bar"></div><div class="skeleton skel-text short"></div></div>').join("") +
    '</div>';
  try {
    await mountFn(c);
    window.State && State.set("currentRoute", name);
    requestAnimationFrame(() => {
      window.pageEnter && pageEnter(c);
      window.animateProgressBars && animateProgressBars(c);
    });
  } catch (e) {
    console.error("[app.js] 渲染错误:", e);
    c.innerHTML = '<div class="kg-card" style="max-width:500px;margin:80px auto;"><h3 style="color:#FF3B30;margin-bottom:8px;">渲染错误</h3><p style="color:#6E6E73;">' + (e.message || e) + '</p></div>';
  }
}

async function badges() {
  try {
    const r = await window.api.get("/dashboard/summary");
    if (r.success) {
      const el1 = document.getElementById("badge-active");
      const el2 = document.getElementById("badge-recs");
      if (el1) el1.textContent = r.data.active_projects;
      if (el2) el2.textContent = r.data.recommendation_count;
    }
  } catch (e) { console.warn("[app.js] badges 错误:", e); }
}

function onHash() {
  try {
    const { name } = parse();
    const i = R[name] || {};
    setNav(i.n || name);
    document.title = (i.t || "Dashboard") + " — AI Monitor";
    document.getElementById("topbar-title").textContent = i.t || "Dashboard";
    render(name);
  } catch (e) { console.error("[app.js] onHash 错误:", e); }
}

function init() {
  console.log("[app.js] init 执行");
  window.addEventListener("hashchange", onHash);
  document.querySelectorAll(".side-item").forEach(e =>
    e.addEventListener("click", () => {
      const r = e.getAttribute("data-route");
      if (r) location.hash = "#/" + r;
    })
  );
  document.getElementById("global-search")?.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.value.trim()) {
      location.hash = "#/projects";
      window.State && State.set("searchQuery", e.target.value.trim());
    }
  });
  setInterval(() => {
    const e = document.getElementById("header-clock");
    if (e) e.textContent = new Date().toLocaleString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  }, 1000);
  badges();
  const { name } = parse();
  setNav(R[name]?.n || name);
  document.getElementById("topbar-title").textContent = R[name]?.t || "仪表盘";
  render(name);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
