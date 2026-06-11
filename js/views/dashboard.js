function esc(s){if(!s)return"";const d=document.createElement("div");d.textContent=s;return d.innerHTML}

function statCards(d){
  const items=[
    {l:"总项目数",v:d.total_projects,vc:""},
    {l:"活跃项目",v:d.active_projects,vc:"val-teal"},
    {l:"完成率",v:d.overall_progress_pct+"%",vc:"val-blue"},
    {l:"灵感推荐",v:d.recommendation_count,vc:"val-orange"},
  ];
  return items.map((c,i)=>`<div class="kg-card stat-card"><div class="stat-label">${c.l}</div><div class="stat-value ${c.vc}" id="stat-val-${i}">0</div></div>`).join("");
}

function activityFeed(acts){
  if(!acts||!acts.length)return`<div class="empty-state">暂无活动</div>`;
  return acts.slice(0,8).map(a=>{const t=new Date(a.timestamp).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});return`<div style="display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--border-subtle);font-size:0.82rem;"><span style="color:var(--accent-blue);margin-top:2px;">●</span><div style="flex:1;min-width:0;"><div style="color:var(--text-primary);font-weight:600;">${esc(a.project_title)}</div><div style="color:var(--text-tertiary);font-size:0.75rem;">${esc(a.description)}</div><div style="color:var(--text-tertiary);font-size:0.68rem;font-family:var(--font-mono);">${t}</div></div></div>`}).join("");
}

function categoryList(bd){
  const colors=["var(--accent-blue)","var(--accent-teal)","var(--accent-purple)","var(--accent-orange)","#64b5f6","var(--accent-red)"];
  const lb={paper_reproduction:"论文复现",model_training:"模型训练",dataset_building:"数据集构建",tool_development:"工具开发",course_study:"课程学习",competition:"竞赛项目",exploration:"探索研究"};
  return Object.entries(bd||{}).filter(([,v])=>v>0).map(([k,v],i)=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;font-size:0.8rem;"><span style="display:flex;align-items:center;gap:6px;"><span style="width:8px;height:8px;border-radius:2px;background:${colors[i%colors.length]};"></span><span style="color:var(--text-secondary);">${lb[k]||k}</span></span><span style="font-family:var(--font-mono);color:var(--accent-blue);font-weight:600;">${v}</span></div>`).join("");
}

async function mountDashboard(container){
  console.log("[dashboard] mount 开始");
  const r=await api.get("/dashboard/summary");
  console.log("[dashboard] API 响应:", r);
  if(!r.success||!r.data){container.innerHTML=`<div class="empty-state">无法加载</div>`;return}
  const d=r.data;
  container.innerHTML=`
    <div class="bento-grid grid-4">${statCards(d)}</div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-bottom:20px;">
      <div class="kg-card"><div class="section-hd"><span class="section-title">最近活动</span></div>${activityFeed(d.recent_activity)}</div>
      <div class="kg-card"><div class="section-hd"><span class="section-title">分类分布</span></div>${categoryList(d.category_breakdown)}<div style="width:100%;height:160px;margin-top:12px;"><canvas id="doughnut-chart"></canvas></div></div>
    </div>`;

  // 数字滚动
  requestAnimationFrame(() => {
    countUp(document.getElementById("stat-val-0"), d.total_projects);
    countUp(document.getElementById("stat-val-1"), d.active_projects);
    countUp(document.getElementById("stat-val-2"), d.overall_progress_pct, 1, "%");
    countUp(document.getElementById("stat-val-3"), d.recommendation_count);
  });

  const C=window.Chart;
  if(C&&d.category_breakdown){
    const cv=document.getElementById("doughnut-chart");
    if(cv){
      const cols=["#007AFF","#00C7BE","#AF52DE","#FF9500","#64b5f6","#FF3B30"];
      const lb={paper_reproduction:"论文复现",model_training:"模型训练",dataset_building:"数据集构建",tool_development:"工具开发",course_study:"课程学习",competition:"竞赛项目",exploration:"探索研究"};
      const es=Object.entries(d.category_breakdown).filter(([,v])=>v>0);
      new C(cv,{type:"doughnut",data:{labels:es.map(([k])=>lb[k]||k),datasets:[{data:es.map(([,v])=>v),backgroundColor:es.map((_,i)=>cols[i%cols.length]),borderColor:"#FFFFFF",borderWidth:3}]},options:{cutout:"60%",plugins:{legend:{display:false},tooltip:{backgroundColor:"rgba(255,255,255,0.95)",titleColor:"#1D1D1F",bodyColor:"#6E6E73",borderColor:"rgba(0,0,0,0.08)",borderWidth:1}}}});
    }
  }
}
window.mountDashboard = mountDashboard;
