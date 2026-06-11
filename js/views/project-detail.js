/* project-detail.js — 项目详情页 */
function esc(s) { if (!s) return ""; var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
var PD_CT = { paper_reproduction: "论文复现", model_training: "模型训练", dataset_building: "数据集构建", tool_development: "工具开发", course_study: "课程学习", competition: "竞赛项目", exploration: "探索研究" };
var PD_SB = { planning: "dot-muted", in_progress: "dot-blue", testing: "dot-teal", blocked: "dot-orange", completed: "dot-teal", archived: "dot-muted" };
var PD_SL = { planning: "规划中", in_progress: "进行中", testing: "测试中", blocked: "已阻塞", completed: "已完成", archived: "已归档" };
var PD_TR = { planning: ["in_progress", "blocked", "archived"], in_progress: ["testing", "blocked", "archived"], testing: ["completed", "blocked", "archived"], blocked: ["planning", "in_progress", "testing", "archived"], completed: ["archived"], archived: [] };
var _pid = null, _cel = null;

function svgRing(pct) {
  var r = 50, circ = 2 * Math.PI * r;
  return '<svg viewBox="0 0 120 120" style="width:160px;height:160px;"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="6"/><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + (pct === 100 ? 'var(--accent-teal)' : 'var(--accent-blue)') + '" stroke-width="6" stroke-dasharray="' + circ.toFixed(3) + '" stroke-dashoffset="' + circ.toFixed(3) + '" stroke-linecap="round" transform="rotate(-90 60 60)"/><text x="60" y="55" text-anchor="middle" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="20" font-weight="700" id="ring-pct">0%</text><text x="60" y="72" text-anchor="middle" fill="var(--text-tertiary)" font-size="9">完成度</text></svg>';
}

function metaTable(p) {
  return [["分类", PD_CT[p.category] || p.category], ["优先级", p.priority === "high" ? "高" : p.priority === "medium" ? "中" : "低"], ["开始", p.start_date || "—"], ["截止", p.target_date || "—"]].map(function(kv) {
    return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border-subtle);font-size:0.82rem;"><span style="color:var(--text-tertiary);">' + kv[0] + '</span><span style="color:var(--text-primary);font-weight:500;">' + kv[1] + '</span></div>';
  }).join("");
}

function renderMilestones(milestones) {
  if (!milestones || !milestones.length) return "";
  var done = milestones.filter(function(m) { return m.status === "done"; }).length;
  var html = '<div class="kg-card" style="margin-top:20px;">';
  html += '<div class="section-hd"><span class="section-title">📋 里程碑进度</span><span style="font-size:0.72rem;color:var(--text-tertiary);">' + done + '/' + milestones.length + ' 完成</span></div>';
  html += '<div style="margin-top:8px;"><div class="progress" style="height:6px;border-radius:3px;margin-bottom:16px;"><div class="progress-fill ' + (done === milestones.length ? 'teal' : 'blue') + '" style="width:' + (milestones.length > 0 ? done / milestones.length * 100 : 0) + '%"></div></div></div>';
  milestones.forEach(function(m, i) {
    var isDone = m.status === "done";
    var icon = isDone ? "✅" : "⬜";
    html += '<div style="display:flex;gap:12px;padding:12px 0;' + (i < milestones.length - 1 ? 'border-bottom:1px solid var(--border-subtle);' : '') + '">';
    html += '<span style="font-size:1rem;">' + icon + '</span>';
    html += '<div style="flex:1;">';
    html += '<div style="font-size:0.85rem;font-weight:600;color:var(--text-primary);' + (isDone ? 'text-decoration:line-through;opacity:0.6;' : '') + '">' + esc(m.name) + '</div>';
    html += '<div style="font-size:0.75rem;color:var(--text-tertiary);margin-top:4px;">' + esc(m.desc) + '</div>';
    html += '</div></div>';
  });
  html += '</div>';
  return html;
}

function renderProject(c, p) {
  var repoBtn = p.repo_url ? '<a href="' + esc(p.repo_url) + '" target="_blank" class="btn btn-green" style="font-size:0.75rem;text-decoration:none;">🌐 打开网页</a>' : "";
  var priorityTag = p.priority === "high" ? '<span class="tag tag-blue">高优先级</span>' : "";
  var descCard = p.description ? '<div class="kg-card" style="margin-bottom:20px;padding:20px;font-size:0.85rem;color:var(--text-secondary);line-height:1.6;">' + esc(p.description) + '</div>' : "";
  var tagsHtml = p.tags && p.tags.length ? '<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:4px;">' + p.tags.map(function(t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' : "";
  var transBtns = (PD_TR[p.status] || []).map(function(t) { return '<button class="btn btn-blue" data-trans="' + t + '" style="margin:4px;font-size:0.75rem;">→ ' + (PD_SL[t] || t) + '</button>'; }).join("") || '<p style="color:var(--text-tertiary);font-size:0.8rem;">不可流转</p>';

  c.innerHTML = '<div style="max-width:960px;margin:0 auto;">' +
    '<a href="#/projects" style="color:var(--text-tertiary);font-size:0.8rem;">← 返回列表</a>' +
    '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin:16px 0;flex-wrap:wrap;">' +
      '<div><h1 style="font-size:1.8rem;font-weight:800;color:var(--text-primary);letter-spacing:-0.03em;margin-bottom:6px;">' + esc(p.title) + '</h1>' +
      '<div style="display:flex;align-items:center;gap:8px;">' +
        '<span class="status-dot ' + (PD_SB[p.status] || "") + '">' + (PD_SL[p.status] || p.status) + '</span>' +
        '<span class="tag">' + (PD_CT[p.category] || p.category) + '</span>' + priorityTag +
      '</div></div>' +
      '<div style="display:flex;gap:8px;">' + repoBtn +
        '<button id="btn-edit" class="btn btn-ghost">编辑</button>' +
        '<button id="btn-delete" class="btn btn-red">删除</button>' +
      '</div></div>' +
    descCard +
    '<div style="display:grid;grid-template-columns:340px 1fr;gap:20px;">' +
      '<div>' +
        '<div class="kg-card" style="text-align:center;">' +
          '<div class="section-hd" style="justify-content:center;"><span class="section-title">项目进度</span></div>' +
          svgRing(p.progress_pct) +
          '<div style="margin-top:16px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.7rem;margin-bottom:4px;">' +
              '<span style="color:var(--text-tertiary);">里程碑</span>' +
              '<span style="color:var(--accent-blue);">' + p.completed_milestones + '/' + p.total_milestones + '</span>' +
            '</div>' +
            '<div class="progress"><div class="progress-fill teal" style="width:' + (p.total_milestones > 0 ? p.completed_milestones / p.total_milestones * 100 : 0) + '%"></div></div>' +
          '</div></div>' +
        '<div class="kg-card" style="margin-top:20px;">' +
          '<div class="section-hd"><span class="section-title">状态流转</span></div>' +
          transBtns +
        '</div></div>' +
      '<div>' +
        '<div class="kg-card"><div class="section-hd"><span class="section-title">基本信息</span></div>' +
          metaTable(p) + tagsHtml +
        '</div>' +
        renderMilestones(p.milestones) +
      '</div></div></div>';

  setTimeout(function() {
    var ring = c.querySelector("circle[stroke-dasharray]");
    if (ring && window.animateRing) window.animateRing(ring, p.progress_pct);
    var pctEl = document.getElementById("ring-pct");
    if (pctEl && window.countUp) window.countUp(pctEl, p.progress_pct, 0, "%");
  }, 100);
}

function loadProject() {
  if (!_cel || !_pid) return;
  api.get("/projects/" + _pid).then(function(r) {
    if (!r.success) {
      _cel.innerHTML = '<div class="empty-state">项目不存在<a href="#/projects" style="color:var(--accent-blue);margin-top:8px;">← 返回</a></div>';
      return;
    }
    renderProject(_cel, r.data);
  });
}

function bindDetailEvents() {
  if (!_cel) return;
  _cel.addEventListener("click", function(e) {
    if (e.target.closest("#btn-edit")) {
      api.get("/projects/" + _pid).then(function(r) { if (r.success) openEdit(r.data); });
      return;
    }
    if (e.target.closest("#btn-delete")) {
      if (!confirm("确定删除？")) return;
      api.del("/projects/" + _pid).then(function(r) { if (r.success) location.hash = "#/projects"; });
      return;
    }
    var tb = e.target.closest("[data-trans]");
    if (tb) {
      api.patch("/projects/" + _pid, { status: tb.getAttribute("data-trans") }).then(function(r) {
        if (r.success) loadProject(); else alert("流转失败");
      });
    }
  });
}

function openEdit(p) {
  Modal.open({
    title: "编辑项目",
    content: '<form class="js-modal-form"><div class="fg"><label class="fl">名称</label><input class="fi" name="title" value="' + esc(p.title) + '" required></div><div class="fg"><label class="fl">分类</label><select class="fi" name="category">' + Object.entries(PD_CT).map(function(kv) { return '<option value="' + kv[0] + '"' + (p.category === kv[0] ? " selected" : "") + '>' + kv[1] + '</option>'; }).join("") + '</select></div><div class="fg"><label class="fl">优先级</label><select class="fi" name="priority"><option value="high"' + (p.priority === "high" ? " selected" : "") + '>高</option><option value="medium"' + (p.priority === "medium" ? " selected" : "") + '>中</option><option value="low"' + (p.priority === "low" ? " selected" : "") + '>低</option></select></div><div class="fg"><label class="fl">进度 (%)</label><input class="fi" name="progress_pct" type="number" min="0" max="100" value="' + p.progress_pct + '"></div><div class="fg"><label class="fl">里程碑</label><div style="display:flex;gap:8px;"><input class="fi" name="completed_milestones" type="number" min="0" value="' + p.completed_milestones + '" style="flex:1;"><input class="fi" name="total_milestones" type="number" min="0" value="' + p.total_milestones + '" style="flex:1;"></div></div><div class="fg"><label class="fl">标签</label><input class="fi" name="tags_str" value="' + (p.tags || []).join(", ") + '"></div><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"><button type="button" class="btn btn-ghost" data-modal-close>取消</button><button type="submit" class="btn btn-blue">保存</button></div></form>',
    onSubmit: async function(fd) {
      var tags = (fd.get("tags_str")?.toString() || "").split(",").map(function(t) { return t.trim(); }).filter(Boolean);
      var b = { title: fd.get("title"), category: fd.get("category"), priority: fd.get("priority"), progress_pct: parseInt(fd.get("progress_pct")) || 0, completed_milestones: parseInt(fd.get("completed_milestones")) || 0, total_milestones: parseInt(fd.get("total_milestones")) || 0, tags: tags };
      var r = await api.patch("/projects/" + _pid, b);
      if (r.success) { Modal.close(); loadProject(); } else alert("失败: " + (r.error?.message || ""));
    }
  });
}

function mountDetail(container) {
  _cel = container;
  _pid = parseInt(location.hash.split("/").pop()) || null;
  if (!_pid) {
    container.innerHTML = '<div class="empty-state">无效ID</div>';
    return;
  }
  container.innerHTML = '<div class="empty-state">加载中...</div>';
  loadProject();
  bindDetailEvents();
  if (!document.getElementById("pd-s")) {
    var s = document.createElement("style");
    s.id = "pd-s";
    s.textContent = '.fg{margin-bottom:12px}.fl{display:block;font-size:0.78rem;font-weight:500;color:var(--text-secondary);margin-bottom:4px}.fi{width:100%;padding:9px 12px;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;color:var(--text-primary);font-size:0.82rem}.fi:focus{outline:none;border-color:var(--accent-blue)}';
    document.head.appendChild(s);
  }
}

window.mountDetail = mountDetail;
