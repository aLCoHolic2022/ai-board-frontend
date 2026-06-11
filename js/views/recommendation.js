(function(){
const DI={beginner:{l:"新手",c:"tag-teal"},intermediate:{l:"进阶",c:"tag-blue"},advanced:{l:"困难",c:"tag"}};
const SRC={manual:"手动收集",system_generated:"AI 生成"};
const CAT={research:{l:"科研",c:"tag-blue"},learning:{l:"学习",c:"tag-teal"},tool:{l:"工具",c:"tag-orange"},life:{l:"生活",c:"tag-green"},project:{l:"项目",c:"tag-purple"},other:{l:"其他",c:"tag-gray"}};
const SORT=[
  ["relevance_score","相关性"],["created_at","创建时间"],["estimated_days","预估天数"],["difficulty","难度"]
];
let root=null,typingTimer=null;
const state={difficulty:"",source_type:"",category:"",search:"",sort_by:"relevance_score",min_score:"",include_dismissed:false,page:1,page_size:9,lastItems:[]};

function esc(s){const d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML}
function arr(v){return Array.isArray(v)?v:[]}
function score(v){const n=Number(v);return Number.isFinite(n)?Math.max(0,Math.min(1,n)):0}
function fmtDate(v){if(!v)return"--";const d=new Date(v);return Number.isNaN(d.getTime())?"--":d.toLocaleDateString("zh-CN",{month:"2-digit",day:"2-digit"})}
function splitList(s){return String(s||"").split(/[,，\n]/).map(x=>x.trim()).filter(Boolean)}
function normalizeUrl(u){const s=String(u||"").trim();if(!s)return"";return /^https?:\/\//i.test(s)?s:"https://"+s}
function findRec(id){return state.lastItems.find(x=>x.id===id)}
function autoCategory(title,desc){
  const t=(title||"").toLowerCase()+" "+(desc||"").toLowerCase();
  if(/论文|研究|实验|算法|学术|paper|research|算法|模型|训练|数据集|benchmark|sota/.test(t))return"research";
  if(/学习|教程|入门|课程|教程|learn|tutorial|course|指南|笔记|阅读/.test(t))return"learning";
  if(/工具|插件|脚本|自动化|效率|tool|plugin|script|automation|cli|gui|编辑器|ide/.test(t))return"tool";
  if(/生活|健康|运动|习惯|效率|笔记|日记|生活|health|fitness|habit|diary/.test(t))return"life";
  if(/项目|产品|应用|开发|系统|平台|project|app|system|platform|开发/.test(t))return"project";
  return"other";
}
function toast(msg,type="ok"){
  const t=document.getElementById("rec-toast");if(!t)return;
  t.textContent=msg;t.className="toast show "+(type==="bad"?"bad":"");
  setTimeout(()=>{t.className="toast"},2600);
}
function refreshBadges(){if(window.api?.get){api.get("/dashboard/summary").then(r=>{if(!r.success)return;const b=document.getElementById("badge-recs");if(b)b.textContent=r.data.recommendation_count;}).catch(()=>{});}}

function header(){return`<div class="rec-head"><div><h2>灵感推荐池</h2><span id="rec-info">加载中...</span></div><div class="rec-head-actions"><button id="btn-new-rec" class="btn btn-ghost">新增灵感</button><button id="btn-generate" class="btn btn-blue">AI 生成灵感</button></div></div>`}

function toolbar(){return`<div class="kg-card rec-toolbar">
  <div class="rec-search-row">
    <input id="rec-search" class="finp" placeholder="搜索标题、描述、标签..." value="${esc(state.search)}">
    <select class="fsel" data-filter="category"><option value="">全部分类</option>${Object.entries(CAT).map(([v,o])=>`<option value="${v}" ${state.category===v?"selected":""}>${o.l}</option>`).join("")}</select>
    <select class="fsel" data-filter="source_type"><option value="">全部来源</option>${Object.entries(SRC).map(([v,l])=>`<option value="${v}" ${state.source_type===v?"selected":""}>${l}</option>`).join("")}</select>
    <select class="fsel" data-filter="sort_by">${SORT.map(([v,l])=>`<option value="${v}" ${state.sort_by===v?"selected":""}>${l}优先</option>`).join("")}</select>
    <select class="fsel" data-filter="min_score"><option value="" ${state.min_score===""?"selected":""}>全部评分</option><option value="0.8" ${state.min_score==="0.8"?"selected":""}>0.8 以上</option><option value="0.6" ${state.min_score==="0.6"?"selected":""}>0.6 以上</option></select>
    <label class="rec-check"><input type="checkbox" id="include-dismissed" ${state.include_dismissed?"checked":""}>含忽略</label>
  </div>
  <div class="rec-tabs">${["","beginner","intermediate","advanced"].map(v=>`<button class="rtab ${state.difficulty===v?"active":""}" data-difficulty="${v}">${v===""?"全部难度":DI[v]?.l||v}</button>`).join("")}</div>
  <div class="rec-web-row"><input id="web-search-input" class="finp" placeholder="输入领域关键词，搜索项目资源..."><button id="btn-web-search" class="btn btn-ghost">搜索资源</button></div>
</div>`}

function stars(v){const n=Math.round(score(v)*5);return"★".repeat(n)+"☆".repeat(5-n)}
function card(r){
  const d=DI[r.difficulty_level]||{l:r.difficulty_level||"未知",c:""};
  const c=CAT[r.category]||{l:r.category||"其他",c:"tag-gray"};
  const refs=arr(r.reference_links),pre=arr(r.prerequisite_knowledge),tags=arr(r.tags);
  return`<article class="kg-card rec-card ${r.is_pinned?"is-pinned":""} ${r.is_dismissed?"is-dismissed":""}" data-id="${r.id}">
    <div class="rec-card-top">
      <div class="rec-title-wrap"><h3>${esc(r.title)}</h3><div class="rec-meta"><span class="tag ${c.c}">${c.l}</span><span>${SRC[r.source_type]||r.source_type||"未知来源"}</span><span>${fmtDate(r.created_at)}</span>${r.is_dismissed?"<span>已忽略</span>":""}</div></div>
      <div class="rec-actions">
        <button class="ract" data-action="pin" title="${r.is_pinned?"取消置顶":"置顶"}">${r.is_pinned?"★":"☆"}</button>
        <button class="ract" data-action="detail" title="查看详情">详</button>
        <button class="ract" data-action="outline" title="生成大纲" id="outline-btn-${r.id}">纲</button>
      </div>
    </div>
    <p class="rec-desc">${esc(r.description)}</p>
    <div class="rec-score"><span class="stars">${stars(r.relevance_score)}</span><strong>${score(r.relevance_score).toFixed(2)}</strong><span class="tag ${d.c}">${d.l}</span>${r.estimated_days?`<span>${r.estimated_days} 天</span>`:""}${refs.length?`<span>${refs.length} 个参考</span>`:""}</div>
    ${tags.length?`<div class="rec-tags">${tags.slice(0,6).map(t=>`<span class="tag">${esc(t)}</span>`).join("")}${tags.length>6?`<span class="tag">+${tags.length-6}</span>`:""}</div>`:""}
    ${pre.length?`<div class="rec-pre">前置：${esc(pre.slice(0,3).join("、"))}${pre.length>3?" 等":""}</div>`:""}
    <div class="rec-card-footer">
      <button class="btn btn-blue" data-action="convert">转为项目</button>
      <button class="btn btn-ghost" data-action="${r.is_dismissed?"restore":"dismiss"}">${r.is_dismissed?"恢复":"忽略"}</button>
      <button class="btn btn-red" data-action="delete">删除</button>
    </div>
  </article>`;
}

function pagination(pg){
  if(!pg||pg.total_pages<=1)return"";
  const cur=pg.page,total=pg.total_pages;
  const pages=[];for(let i=Math.max(1,cur-2);i<=Math.min(total,cur+2);i++)pages.push(i);
  return`<div class="rec-pages"><button class="pgbtn" data-page="${cur-1}" ${cur<=1?"disabled":""}>上一页</button>${pages.map(i=>`<button class="pgbtn ${i===cur?"active":""}" data-page="${i}">${i}</button>`).join("")}<button class="pgbtn" data-page="${cur+1}" ${cur>=total?"disabled":""}>下一页</button></div>`;
}

async function load(){
  if(!root)return;
  const p={page:state.page,page_size:state.page_size,sort_by:state.sort_by};
  if(state.difficulty)p.difficulty=state.difficulty;
  if(state.source_type)p.source_type=state.source_type;
  if(state.category)p.category=state.category;
  if(state.search)p.search=state.search;
  if(state.min_score)p.min_score=state.min_score;
  if(state.include_dismissed)p.include_dismissed=true;
  const r=await api.get("/recommendations",p);
  const list=root.querySelector("#rec-list"),info=root.querySelector("#rec-info"),pages=root.querySelector("#rec-pagination");
  if(!r.success){if(list)list.innerHTML='<div class="empty-state">加载失败</div>';return;}
  const {items,pagination:pg}=r.data;state.lastItems=items;
  if(list)list.innerHTML=items.length?items.map(card).join(""):'<div class="empty-state">暂无匹配灵感</div>';
  if(info)info.textContent=`共 ${pg.total} 条，当前第 ${pg.page}/${pg.total_pages} 页`;
  if(pages)pages.innerHTML=pagination(pg);
}

function bindModalClose(){document.querySelectorAll(".modal-container [data-modal-close]").forEach(b=>b.addEventListener("click",()=>Modal.close()));}

function openCreate(){
  Modal.open({title:"新增灵感",content:`<form class="js-modal-form rec-form">
    <label>标题<input class="fi" name="title" required maxlength="200" placeholder="例如：FEM 求解器 GPU 加速验证"></label>
    <label>描述<textarea class="fi" name="description" required rows="4" placeholder="目标、价值、可以怎么做"></textarea></label>
    <div class="rec-form-grid"><label>分类<select class="fi" name="category"><option value="">自动识别</option>${Object.entries(CAT).map(([v,o])=>`<option value="${v}">${o.l}</option>`).join("")}</select></label><label>难度<select class="fi" name="difficulty_level"><option value="beginner">新手</option><option value="intermediate" selected>进阶</option><option value="advanced">困难</option></select></label></div>
    <div class="rec-form-grid"><label>预估天数<input class="fi" name="estimated_days" type="number" min="1" max="365" value="7"></label><label>标签<input class="fi" name="tags" placeholder="逗号分隔，如 ultrasound, FEM"></label></div>
    <label>前置知识<input class="fi" name="prerequisite_knowledge" placeholder="逗号分隔，如 Python, 信号处理"></label>
    <div class="rec-form-grid"><label>参考标题<input class="fi" name="ref_title" placeholder="可选"></label><label>参考链接<input class="fi" name="ref_url" placeholder="https://..."></label></div>
    <div class="modal-actions"><button type="button" class="btn btn-ghost" data-modal-close>取消</button><button type="submit" class="btn btn-blue">保存</button></div>
  </form>`,onSubmit:async fd=>{
    const url=normalizeUrl(fd.get("ref_url"));
    const refs=url?[{title:String(fd.get("ref_title")||"参考链接"),url}]:[];
    const days=parseInt(fd.get("estimated_days"),10);
    const cat=fd.get("category")||autoCategory(fd.get("title"),fd.get("description"));
    const r=await api.post("/recommendations",{title:fd.get("title"),description:fd.get("description"),category:cat,difficulty_level:fd.get("difficulty_level"),estimated_days:Number.isFinite(days)?days:null,tags:splitList(fd.get("tags")),reference_links:refs,prerequisite_knowledge:splitList(fd.get("prerequisite_knowledge"))});
    if(r.success){Modal.close();state.page=1;await load();refreshBadges();toast("灵感已保存");}else alert("保存失败: "+(r.error?.message||""));
  }});
  setTimeout(bindModalClose,0);
}

function detailHtml(r){
  const d=DI[r.difficulty_level]||{l:r.difficulty_level||"未知",c:""};
  const c=CAT[r.category]||{l:r.category||"其他",c:"tag-gray"};
  const refs=arr(r.reference_links),pre=arr(r.prerequisite_knowledge),tags=arr(r.tags);
  return`<div class="rec-detail">
    <p>${esc(r.description)}</p>
    <div class="rec-detail-metrics"><span>分类 <strong>${c.l}</strong></span><span>相关性 <strong>${score(r.relevance_score).toFixed(2)}</strong></span><span>难度 <strong>${d.l}</strong></span><span>周期 <strong>${r.estimated_days||"--"} 天</strong></span></div>
    ${tags.length?`<section><h4>标签</h4><div class="rec-tags">${tags.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div></section>`:""}
    ${pre.length?`<section><h4>前置知识</h4><ul>${pre.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>`:""}
    ${refs.length?`<section><h4>参考链接</h4><ul>${refs.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title||x.url)}</a></li>`).join("")}</ul></section>`:""}
    <div class="modal-actions"><button class="btn btn-blue" data-modal-action="convert" data-id="${r.id}">转为项目</button><button class="btn btn-ghost" data-modal-action="outline" data-id="${r.id}">生成大纲</button><button class="btn btn-ghost" data-modal-action="pin" data-id="${r.id}">${r.is_pinned?"取消置顶":"置顶"}</button><button class="btn btn-ghost" data-modal-action="${r.is_dismissed?"restore":"dismiss"}" data-id="${r.id}">${r.is_dismissed?"恢复":"忽略"}</button></div>
  </div>`;
}

async function openDetail(id){
  let r=findRec(id);
  const rr=await api.get(`/recommendations/${id}`).catch(()=>null);
  if(rr?.success)r=rr.data;
  if(!r){toast("没有找到这条灵感","bad");return;}
  Modal.open({title:esc(r.title),content:detailHtml(r)});
  setTimeout(()=>{
    bindModalClose();
    document.querySelectorAll("[data-modal-action]").forEach(b=>b.addEventListener("click",async()=>{const a=b.getAttribute("data-modal-action"),rid=parseInt(b.getAttribute("data-id"),10);await runAction(a,rid,true);}));
  },0);
}

function md2html(md){
  if(!md)return"";
  let html=esc(md);
  html=html.replace(/^### (.+)$/gm,"<h3>$1</h3>");
  html=html.replace(/^## (.+)$/gm,"<h2>$1</h2>");
  html=html.replace(/^# (.+)$/gm,"<h1>$1</h1>");
  html=html.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  html=html.replace(/\*(.+?)\*/g,"<em>$1</em>");
  html=html.replace(/`(.+?)`/g,"<code>$1</code>");
  html=html.replace(/^- (.+)$/gm,"<li>$1</li>");
  html=html.replace(/(<li>.*<\/li>\n?)+/g,m=>"<ul>"+m+"</ul>");
  html=html.replace(/^\d+\. (.+)$/gm,"<li>$1</li>");
  html=html.replace(/\n{2,}/g,"</p><p>");
  html="<p>"+html+"</p>";
  html=html.replace(/<p>\s*<(h[1-3]|ul|ol)/g,"<$1");
  html=html.replace(/<\/(h[1-3]|ul|ol)>\s*<\/p>/g,"</$1>");
  html=html.replace(/<p>\s*<\/p>/g,"");
  return html;
}
async function doOutline(id,title){
  const btn=document.getElementById("outline-btn-"+id);if(btn){btn.disabled=true;btn.textContent="...";}
  const r=await api.post(`/recommendations/${id}/outline`);
  if(btn){btn.disabled=false;btn.textContent="纲";}
  if(!r.success){alert("生成失败: "+(r.error?.message||""));return;}
  Modal.open({title:"项目大纲："+esc(title||r.data.title||"推荐项目"),content:`<div class="outline-content">${md2html(r.data.outline)}</div>`});
}

async function doGenerate(){
  const btn=root?.querySelector("#btn-generate");if(!btn)return;
  btn.disabled=true;const old=btn.textContent;btn.textContent="生成中...";
  const r=await api.post("/recommendations/generate",{count:5});
  btn.disabled=false;btn.textContent=old;
  if(!r.success){alert("失败: "+(r.error?.message||""));return;}
  state.page=1;await load();refreshBadges();toast(`已生成 ${r.data.generated_count} 条灵感`);
}

async function doDelete(id,title){
  Modal.open({title:"确认删除",content:`<div class="confirm-box"><p>确定要永久删除这条灵感吗？</p><p>「${esc((title||"").slice(0,60))}」</p><div class="modal-actions"><button class="btn btn-ghost" data-modal-close>取消</button><button class="btn btn-red" id="confirm-delete-rec">确认删除</button></div></div>`});
  setTimeout(()=>{bindModalClose();document.getElementById("confirm-delete-rec")?.addEventListener("click",async()=>{const r=await api.del(`/recommendations/${id}`);if(r.success){Modal.close();await load();refreshBadges();toast("已删除");}else alert("删除失败");});},0);
}

async function convertProject(id){
  const r=await api.post(`/recommendations/${id}/convert-project`);
  if(!r.success){alert("转为项目失败: "+(r.error?.message||""));return;}
  refreshBadges();toast("已转为项目");
  const p=r.data.project||r.data;
  if(p?.id&&confirm("已创建项目，是否打开项目详情？"))location.hash="#/projects/"+p.id;
}

async function runAction(action,id,fromModal=false){
  const r=findRec(id)||{};
  if(action==="detail")return openDetail(id);
  if(action==="outline")return doOutline(id,r.title);
  if(action==="convert")return convertProject(id);
  if(action==="delete")return doDelete(id,r.title);
  if(action==="pin")await api.patch(`/recommendations/${id}`,{is_pinned:!r.is_pinned});
  if(action==="dismiss")await api.patch(`/recommendations/${id}`,{is_dismissed:true});
  if(action==="restore")await api.patch(`/recommendations/${id}`,{is_dismissed:false});
  if(fromModal)Modal.close();
  await load();refreshBadges();
}

async function doWebSearch(){
  const inp=root?.querySelector("#web-search-input"),btn=root?.querySelector("#btn-web-search");
  const q=inp?.value.trim();if(!q)return;

  // 显示加载弹窗
  Modal.open({title:"🔍 深度搜索中...",content:`<div style="text-align:center;padding:40px 20px;">
    <div style="font-size:2rem;margin-bottom:16px;">🔄</div>
    <p style="color:var(--text-secondary);margin-bottom:8px;">正在分析你的项目经历，为你推荐合适的项目...</p>
    <p style="color:var(--text-tertiary);font-size:0.8rem;">这可能需要 30-60 秒</p>
  </div>`});

  btn.disabled=true;const old=btn.textContent;btn.textContent="搜索中...";

  try{
    // 调用后端深度搜索 API
    const r=await fetch("/api/recommendations/deep-search?query="+encodeURIComponent(q),{
      method:"POST",
      headers:{"Content-Type":"application/json"}
    });

    let data;
    if(r.ok){
      const resp=await r.json();
      if(resp.success)data=resp.data;
    }

    btn.disabled=false;btn.textContent=old;

    if(!data||!data.items||!data.items.length){
      alert("搜索失败，请稍后重试");
      return;
    }

    const items=data.items;

    // 显示推荐结果弹窗
    Modal.open({title:"🎯 为你推荐的项目",content:`<div class="deep-search-results">
      <p style="color:var(--text-secondary);margin-bottom:20px;line-height:1.6;">${esc(data.analysis||"")}</p>
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${items.map((it,i)=>`
          <div class="recommend-card" style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:12px;padding:20px;cursor:pointer;transition:all 0.2s;" data-index="${i}">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
              <div style="flex:1;">
                <h3 style="font-size:1rem;font-weight:700;color:var(--text-primary);margin-bottom:8px;">${esc(it.title)}</h3>
                <p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.6;margin-bottom:12px;">${esc(it.description)}</p>
                ${it.connection?`<p style="font-size:0.8rem;color:var(--accent-blue);margin-bottom:8px;">💡 ${esc(it.connection)}</p>`:""}
                <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:0.75rem;color:var(--text-tertiary);">
                  <span class="tag ${it.difficulty==="advanced"?"tag":it.difficulty==="intermediate"?"tag-blue":"tag-teal"}">${it.difficulty==="advanced"?"高级":it.difficulty==="intermediate"?"中级":"初级"}</span>
                  <span>⏱️ ${it.days||"?"} 天</span>
                  ${it.prerequisites&&it.prerequisites.length?`<span>📚 ${it.prerequisites.slice(0,3).join(", ")}</span>`:""}
                </div>
                ${it.references&&it.references.length?`<div style="margin-top:8px;font-size:0.75rem;"><span style="color:var(--text-tertiary);">参考：</span>${it.references.slice(0,2).map(r=>`<a href="${esc(r.url)}" target="_blank" style="color:var(--accent-blue);margin-left:8px;">${esc(r.title||"链接")}</a>`).join("")}</div>`:""}
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                <button class="btn btn-blue btn-save-rec" data-index="${i}" style="font-size:0.75rem;white-space:nowrap;">保存</button>
                <button class="btn btn-ghost btn-skip-rec" data-index="${i}" style="font-size:0.75rem;white-space:nowrap;">跳过</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;padding-top:16px;border-top:1px solid var(--border-subtle);">
        <button class="btn btn-ghost" id="save-all-recs">全部保存</button>
        <button class="btn btn-ghost" data-modal-close>关闭</button>
      </div>
    </div>`});

    // 绑定事件
    setTimeout(()=>{
      bindModalClose();

      // 保存单个推荐
      document.querySelectorAll(".btn-save-rec").forEach(btn=>{
        btn.addEventListener("click",async()=>{
          const idx=parseInt(btn.getAttribute("data-index"));
          const it=items[idx];
          if(!it)return;
          const cat=autoCategory(it.title,it.description);
          await api.post("/recommendations",{
            title:it.title,
            description:it.description,
            category:cat,
            difficulty_level:it.difficulty||"intermediate",
            estimated_days:it.days||7,
            tags:q.split(/\s+/).slice(0,3),
            reference_links:it.references||[],
            prerequisite_knowledge:it.prerequisites||[]
          });
          btn.textContent="已保存";
          btn.disabled=true;
          btn.style.opacity="0.5";
          refreshBadges();
          toast("已保存: "+it.title);
        });
      });

      // 跳过单个推荐
      document.querySelectorAll(".btn-skip-rec").forEach(btn=>{
        btn.addEventListener("click",()=>{
          const idx=parseInt(btn.getAttribute("data-index"));
          const card=btn.closest(".recommend-card");
          if(card)card.style.display="none";
        });
      });

      // 全部保存
      document.getElementById("save-all-recs")?.addEventListener("click",async()=>{
        for(const it of items){
          const cat=autoCategory(it.title,it.description);
          await api.post("/recommendations",{
            title:it.title,
            description:it.description,
            category:cat,
            difficulty_level:it.difficulty||"intermediate",
            estimated_days:it.days||7,
            tags:q.split(/\s+/).slice(0,3),
            reference_links:it.references||[],
            prerequisite_knowledge:it.prerequisites||[]
          });
        }
        Modal.close();
        state.page=1;
        await load();
        refreshBadges();
        toast("已保存全部 "+items.length+" 条推荐");
      });
    },0);

  }catch(e){
    btn.disabled=false;btn.textContent=old;
    console.error("搜索失败:",e);
    alert("搜索失败: "+e.message);
  }
}

function bind(){
  if(!root)return;
  root.addEventListener("input",e=>{if(e.target.id==="rec-search"){clearTimeout(typingTimer);typingTimer=setTimeout(()=>{state.search=e.target.value.trim();state.page=1;load();},260);}});
  root.addEventListener("change",e=>{
    const f=e.target.getAttribute("data-filter");
    if(f){state[f]=e.target.value;state.page=1;load();return;}
    if(e.target.id==="include-dismissed"){state.include_dismissed=e.target.checked;state.page=1;load();}
  });
  root.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="web-search-input")doWebSearch();});
  root.addEventListener("click",e=>{
    const diff=e.target.closest("[data-difficulty]");if(diff){state.difficulty=diff.getAttribute("data-difficulty");state.page=1;root.querySelectorAll("[data-difficulty]").forEach(x=>x.classList.toggle("active",x===diff));load();return;}
    const page=e.target.closest("[data-page]");if(page&&!page.disabled){state.page=parseInt(page.getAttribute("data-page"),10);load();return;}
    if(e.target.closest("#btn-new-rec")){openCreate();return;}
    if(e.target.closest("#btn-generate")){doGenerate();return;}
    if(e.target.closest("#btn-web-search")){doWebSearch();return;}
    const act=e.target.closest("[data-action]");if(act){runAction(act.getAttribute("data-action"),parseInt(act.closest("[data-id]")?.getAttribute("data-id")||act.getAttribute("data-id"),10));}
  });
}

function styles(){
  if(document.getElementById("rc-s4"))return;
  const s=document.createElement("style");s.id="rc-s4";
  s.textContent=`.rec-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:20px}.rec-head h2{font-size:1.3rem;font-weight:800;color:var(--text-primary);margin-bottom:4px}.rec-head span{font-size:.78rem;color:var(--text-tertiary)}.rec-head-actions{display:flex;gap:10px;flex-wrap:wrap}.rec-toolbar{padding:16px 18px;margin-bottom:20px}.rec-search-row,.rec-web-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.rec-search-row{margin-bottom:12px}.rec-search-row #rec-search{min-width:240px;flex:1}.rec-web-row{padding-top:12px;border-top:1px solid var(--border-subtle)}.rec-web-row input{flex:1;min-width:220px}.fsel,.finp,.fi{padding:8px 11px;font-size:.78rem;background:var(--bg-surface);color:var(--text-primary);border:1px solid var(--border-subtle);border-radius:8px}.fi{width:100%;font-size:.82rem}.fsel:focus,.finp:focus,.fi:focus{outline:none;border-color:var(--accent-blue);box-shadow:0 0 0 2px rgba(0,122,255,.08)}.rec-check{display:inline-flex;align-items:center;gap:6px;font-size:.76rem;color:var(--text-secondary);white-space:nowrap}.rec-tabs{display:flex;gap:6px;flex-wrap:wrap}.rtab{padding:5px 13px;border-radius:14px;font-size:.73rem;font-weight:600;color:var(--text-tertiary);background:transparent;cursor:pointer}.rtab:hover{color:var(--text-primary);background:var(--bg-hover)}.rtab.active{background:rgba(0,122,255,.08);color:var(--accent-blue)}.rec-card{position:relative;padding:20px;display:flex;flex-direction:column;min-height:286px}.rec-card.is-pinned{border-left:3px solid var(--accent-blue)}.rec-card.is-dismissed{opacity:.68}.rec-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:10px}.rec-title-wrap{min-width:0}.rec-card h3{font-size:.94rem;font-weight:750;line-height:1.35;color:var(--text-primary);margin-bottom:5px}.rec-meta{display:flex;gap:8px;flex-wrap:wrap;font-size:.68rem;color:var(--text-tertiary)}.rec-actions{display:flex;gap:4px;flex-shrink:0}.ract{min-width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;padding:0 7px;font-size:.76rem;color:var(--text-secondary);cursor:pointer}.ract:hover{background:rgba(0,0,0,.06);color:var(--text-primary)}.rec-desc{font-size:.82rem;color:var(--text-secondary);line-height:1.55;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.rec-score{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:.72rem;color:var(--text-tertiary);margin-bottom:10px}.stars{color:var(--accent-orange);letter-spacing:0}.rec-tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.rec-pre{font-size:.72rem;color:var(--text-tertiary);line-height:1.45;margin-bottom:14px}.rec-card-footer{display:flex;gap:8px;align-items:center;margin-top:auto;flex-wrap:wrap}.rec-pages{display:flex;justify-content:center;gap:7px;margin-top:20px}.pgbtn{padding:7px 12px;border-radius:8px;font-size:.78rem;font-weight:600;color:var(--text-secondary);background:var(--bg-surface);border:1px solid var(--border-subtle);cursor:pointer}.pgbtn.active{background:var(--accent-blue);color:#fff;border-color:transparent}.pgbtn:disabled{opacity:.4;cursor:not-allowed}.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:var(--accent-teal);color:#fff;padding:10px 24px;border-radius:12px;font-weight:650;font-size:.8rem;opacity:0;visibility:hidden;transition:all .25s;z-index:1400}.toast.bad{background:var(--accent-red)}.toast.show{opacity:1;visibility:visible}.rec-form label{display:block;font-size:.78rem;font-weight:600;color:var(--text-secondary);margin-bottom:12px}.rec-form label .fi{margin-top:5px}.rec-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px;flex-wrap:wrap}.rec-detail p{font-size:.86rem;color:var(--text-secondary);line-height:1.65}.rec-detail section{margin-top:16px}.rec-detail h4{font-size:.78rem;color:var(--text-primary);margin-bottom:8px}.rec-detail ul{padding-left:18px;color:var(--text-secondary);font-size:.82rem;line-height:1.75}.rec-detail a{color:var(--accent-blue)}.rec-detail-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:14px}.rec-detail-metrics span{padding:10px;border:1px solid var(--border-subtle);border-radius:8px;font-size:.72rem;color:var(--text-tertiary)}.rec-detail-metrics strong{display:block;font-size:.84rem;color:var(--text-primary);margin-top:3px}.outline-content{max-height:60vh;overflow:auto;font-size:.86rem;line-height:1.7;color:var(--text-secondary);padding:16px}.outline-content h1{font-size:1.3rem;font-weight:700;color:var(--text-primary);margin:20px 0 12px;padding-bottom:8px;border-bottom:1px solid var(--border-subtle)}.outline-content h2{font-size:1.1rem;font-weight:600;color:var(--text-primary);margin:16px 0 10px}.outline-content h3{font-size:.95rem;font-weight:600;color:var(--text-primary);margin:12px 0 8px}.outline-content p{margin:8px 0}.outline-content ul{padding-left:20px;margin:8px 0}.outline-content li{margin:4px 0}.outline-content strong{color:var(--text-primary);font-weight:600}.outline-content code{background:var(--bg-terminal);padding:2px 6px;border-radius:4px;font-family:var(--font-mono);font-size:.82rem}.confirm-box{text-align:center;padding:8px 0}.confirm-box p:first-child{font-size:.95rem;color:var(--text-primary);margin-bottom:8px}.confirm-box p:nth-child(2){font-size:.8rem;color:var(--text-tertiary)}.web-results>p{font-size:.82rem;color:var(--text-secondary);line-height:1.6;margin-bottom:12px}.web-item{display:flex;gap:10px;padding:12px;border:1px solid var(--border-subtle);border-radius:10px;margin-bottom:8px;cursor:pointer}.web-item strong{display:block;color:var(--text-primary);font-size:.86rem;margin-bottom:4px}.web-item em{display:block;font-style:normal;color:var(--text-secondary);font-size:.78rem;line-height:1.45}.web-item small{display:block;color:var(--text-tertiary);font-size:.7rem;margin-top:5px}.tag-orange{background:rgba(255,149,0,.12);color:#FF9500}.tag-green{background:rgba(52,199,89,.12);color:#34C759}.tag-purple{background:rgba(175,82,222,.12);color:#AF52DE}.tag-gray{background:rgba(142,142,147,.12);color:#8E8E93}.deep-search-results{max-height:70vh;overflow-y:auto}.recommend-card:hover{border-color:var(--accent-blue);box-shadow:0 4px 12px rgba(0,122,255,.1)}@media(max-width:900px){.rec-detail-metrics{grid-template-columns:repeat(2,1fr)}.rec-form-grid{grid-template-columns:1fr}}`;
  document.head.appendChild(s);
}

async function mountRecs(container){
  root=container;state.lastItems=[];
  container.innerHTML=`${header()}${toolbar()}<div id="rec-list" class="bento-grid grid-fill"></div><div id="rec-pagination"></div><div id="rec-toast" class="toast"></div>`;
  styles();bind();await load();
}

window.mountRecs=mountRecs;
})();
