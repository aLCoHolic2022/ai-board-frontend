/**
 * API 调用封装 — 纯前端 localStorage 实现，无需后端服务器
 * 直接打开 index.html 即可使用
 */
console.log("[api.js] 模块已加载 v4");

/* ============================================================
 * 种子数据 — Stage1 全部项目
 * ============================================================ */
const SEED_VERSION = 10;

const SEED_PROJECTS = [
  /* ===== 科研/工具项目 ===== */
  {
    id: 1, title: "超声 NDT 信号批量处理器", slug: "ultrasound-ndt-processor",
    description: "工业超声无损检测信号批量处理与声速反演软件。核心流程：读 CSV → 滤波 → Hilbert 包络 → 双波峰定位 → TOF/声速反演 → 可视化校验 → 批量导出报告。适用于船舶水润滑轴承 PEEK 材料厚度测量。",
    category: "tool_development", status: "in_progress", progress_pct: 70, priority: "high",
    repo_url: null, tags: ["NDT", "ultrasound", "signal-processing", "PEEK", "Hilbert"],
    total_milestones: 8, completed_milestones: 6, start_date: "2026-03-01", target_date: "2026-05-30",
    created_at: "2026-03-01T00:00:00Z", updated_at: "2026-05-22T15:00:00Z",
    is_pinned: true,
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建项目目录，规划 CSV 读取、信号处理、可视化模块" },
      { name: "2. CSV 数据读取", status: "done", desc: "多通道超声信号 CSV 导入，时间序列解析" },
      { name: "3. 信号滤波模块", status: "done", desc: "Butterworth/FIR 带通滤波，降噪处理" },
      { name: "4. Hilbert 包络提取", status: "done", desc: "解析信号 → 希尔伯特变换 → 包络曲线" },
      { name: "5. 双波峰定位算法", status: "done", desc: "自动识别界面回波与底面回波，TOF 计算" },
      { name: "6. 声速反演与厚度推算", status: "done", desc: "TOF → 声速反演 → PEEK 材料厚度测量" },
      { name: "7. 可视化校验界面", status: "in_progress", desc: "PyQt/Tkinter GUI，波形显示、参数调整" },
      { name: "8. 批量导出报告", status: "pending", desc: "PDF/Excel 批量导出，统计分析" },
    ]
  },
  {
    id: 2, title: "船舶轴承多物理场 FEM 求解器", slug: "marine-bearing-fem-solver",
    description: "面向船舶水润滑轴承无损检测的二维多物理场数值仿真平台。采用 OOP 架构，实现弹性动力学（交错网格 FDM）+ 瞬态热传导 + PML 吸收边界 + 多物理场耦合器，支持虚拟传感器阵列信号采集。",
    category: "tool_development", status: "in_progress", progress_pct: 40, priority: "high",
    repo_url: null, tags: ["FEM", "multiphysics", "MATLAB", "elastodynamics", "PML", "NDT"],
    total_milestones: 10, completed_milestones: 4, start_date: "2026-02-15", target_date: "2026-08-01",
    created_at: "2026-02-15T00:00:00Z", updated_at: "2026-05-22T15:00:00Z",
    is_pinned: false,
    milestones: [
      { name: "1. 搭建求解器框架", status: "done", desc: "OOP 架构设计，BasePhysics 基类，模块化接口" },
      { name: "2. 网格生成 Mesh2D", status: "done", desc: "二维有限元网格生成，节点与单元定义" },
      { name: "3. 弹性动力学求解器", status: "done", desc: "Elastodynamics2D，交错网格 FDM，Virieux 格式" },
      { name: "4. PML 吸收边界", status: "done", desc: "PML2D 实现，消除边界反射，吸收出射波" },
      { name: "5. 瞬态热传导求解器", status: "in_progress", desc: "HeatTransfer2D，温度场演化，热-力耦合" },
      { name: "6. 压力声学求解器", status: "in_progress", desc: "PressureAcoustics2D，水层声传播" },
      { name: "7. 声固耦合器", status: "pending", desc: "AcousticStructureCoupling，界面连续条件" },
      { name: "8. 虚拟传感器阵列", status: "pending", desc: "信号采集，A-scan 仿真" },
      { name: "9. 验证与实验对比", status: "pending", desc: "PMMA 标准试块验证，实验数据对比" },
      { name: "10. macOS App 集成", status: "pending", desc: "SwiftUI 入口，案例运行界面" },
    ]
  },
  {
    id: 3, title: "AI R&D Dashboard", slug: "ai-rd-dashboard",
    description: "本地轻量级 AI 学习项目进度监控与灵感推荐系统。FastAPI + 纯原生 HTML/JS，深色极客风 UI。逻辑与视图绝对解耦，后端纯 JSON，前端纯渲染。",
    category: "tool_development", status: "in_progress", progress_pct: 65, priority: "high",
    repo_url: null, tags: ["fullstack", "FastAPI", "vanilla-js", "dashboard"],
    total_milestones: 6, completed_milestones: 4, start_date: "2026-05-10", target_date: "2026-05-25",
    created_at: "2026-05-10T00:00:00Z", updated_at: "2026-06-05T21:31:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "FastAPI 后端 + 纯原生 HTML/JS 前端，深色极客风 UI" },
      { name: "2. 后端 API 开发", status: "done", desc: "项目 CRUD、灵感推荐 API、仪表盘统计" },
      { name: "3. 前端路由与状态管理", status: "done", desc: "Hash-based SPA 路由、localStorage 持久化" },
      { name: "4. 项目列表与详情页", status: "done", desc: "项目卡片、进度环、里程碑展示" },
      { name: "5. 灵感推荐池", status: "done", desc: "AI 生成灵感、分类筛选、搜索排序" },
      { name: "6. 介绍网页生成", status: "in_progress", desc: "为游戏项目生成深色/浅色双主题介绍网页" },
    ]
  },
  {
    id: 4, title: "文献全景分析工具", slug: "literature-panoramic-analyzer",
    description: "自动化文献全景分析与知识提取工具，采用多模态混合双轨架构（文本轨 + 视觉轨 + 融合层）。支持 PDF 页面预判与双轨路由，极致优化 LLM API 调用成本。",
    category: "tool_development", status: "planning", progress_pct: 15, priority: "medium",
    repo_url: null, tags: ["LLM", "multimodal", "literature", "PDF", "RAG"],
    total_milestones: 10, completed_milestones: 1, start_date: "2026-05-05", target_date: "2026-09-01",
    created_at: "2026-05-05T00:00:00Z", updated_at: "2026-05-22T15:00:00Z",
    milestones: [
      { name: "1. 需求分析与架构设计", status: "done", desc: "多模态混合双轨架构设计，文本轨 + 视觉轨 + 融合层" },
      { name: "2. PDF 解析模块", status: "pending", desc: "PDF 页面预判，文本/图像提取" },
      { name: "3. 文本轨处理", status: "pending", desc: "文本分块、Embedding、向量检索" },
      { name: "4. 视觉轨处理", status: "pending", desc: "图表识别、OCR、视觉特征提取" },
      { name: "5. 融合层设计", status: "pending", desc: "多模态信息融合，跨模态检索" },
      { name: "6. LLM 集成", status: "pending", desc: "LLM API 调用，成本优化，缓存策略" },
      { name: "7. RAG 检索增强", status: "pending", desc: "检索增强生成，上下文注入" },
      { name: "8. Web UI 开发", status: "pending", desc: "文献上传、分析结果展示、交互界面" },
      { name: "9. 性能优化", status: "pending", desc: "批量处理、并发优化、缓存策略" },
      { name: "10. 测试与部署", status: "pending", desc: "单元测试、集成测试、部署文档" },
    ]
  },
  /* ===== Stage1 游戏项目 ===== */
  {
    id: 5, title: "2048 (Pygame 复刻)", slug: "pygame-2048",
    description: "Pygame 实现的 2048 游戏，支持键盘操作与撤销。含 AI 自动求解器（Monte Carlo / Expectimax），支持 headless 批量 benchmark 与可视化测试。",
    category: "exploration", status: "completed", progress_pct: 100, priority: "low",
    repo_url: "file:///Users/linchenhao/Projects/Stage1/2048/2048网页/index.html", tags: ["pygame", "AI", "game", "Monte-Carlo", "benchmark"],
    total_milestones: 12, completed_milestones: 12, start_date: "2026-03-10", target_date: "2026-04-20",
    created_at: "2026-05-15T01:52:00Z", updated_at: "2026-05-22T15:05:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建 2048/ 目录，规划 config.py、logic.py、ui.py、main.py 四层架构" },
      { name: "2. config.py 全局配置", status: "done", desc: "定义窗口尺寸 500×650、网格 4×4、CellSize=106、GAP=12、颜色字典 ColorDict" },
      { name: "3. logic.py 核心数据结构", status: "done", desc: "实现 GameCore 类、4×4 矩阵 matrix、score 分数、GameState NamedTuple" },
      { name: "4. _slide_left 单行合并算法", status: "done", desc: "compress 去零 → merge 相邻相同合并 → compress → pad 右侧补零" },
      { name: "5. 矩阵变换函数", status: "done", desc: "实现 _transpose 转置、_reverse_rows 行反转，统一上下右滑动为左滑动" },
      { name: "6. 游戏核心逻辑", status: "done", desc: "reset 重置、add_random_tile 随机生成 2/4、move 方向滑动、is_game_over 判定" },
      { name: "7. ui.py 渲染层", status: "done", desc: "GameUI 类、颜色映射、分数面板、方块绘制、Game Over 半透明遮罩" },
      { name: "8. main.py 入口与主循环", status: "done", desc: "pygame.init、事件循环、键盘 WASD/方向键、R 重置、帧率控制" },
      { name: "9. storage.py 存档功能", status: "done", desc: "JSON 持久化最高分、游戏状态保存与恢复" },
      { name: "10. ai.py AI 求解器", status: "done", desc: "Monte Carlo 随机模拟 1000 次 + Expectimax 期望最大化搜索" },
      { name: "11. bench.py 与 visual_test.py", status: "done", desc: "headless 批量 benchmark、可视化测试、性能统计" },
      { name: "12. 介绍网页", status: "done", desc: "深色主题展示页、算法详解、AI 接口文档、版本时间线" },
    ]
  },
  {
    id: 6, title: "弹球 (Breakout) 物理引擎", slug: "breakout-physics-engine",
    description: "抛弃 Pygame 内置碰撞检测，自研确定性物理引擎。支持精确碰撞法线/穿透深度/接触点计算，物理层与渲染层完全解耦，为后续强化学习训练环境做准备。",
    category: "exploration", status: "completed", progress_pct: 100, priority: "low",
    repo_url: "file:///Users/linchenhao/Projects/Stage1/弹球/弹球网页/index.html", tags: ["pygame", "physics-engine", "collision-detection", "RL-ready"],
    total_milestones: 10, completed_milestones: 10, start_date: "2026-04-01", target_date: "2026-05-01",
    created_at: "2026-05-15T02:15:00Z", updated_at: "2026-05-21T21:02:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建弹球/ 目录，规划 physics.py + ui.py + main.py 三层分离架构" },
      { name: "2. config.py 物理常量", status: "done", desc: "定义窗口尺寸、球速、挡板尺寸、砖块布局、颜色常量" },
      { name: "3. AABB 碰撞检测算法", status: "done", desc: "重叠检测 overlap_x/overlap_y、穿透深度四方向计算" },
      { name: "4. 碰撞法线与速度反射", status: "done", desc: "最小穿透轴即为法线方向、速度向量在碰撞轴上取反" },
      { name: "5. physics.py BreakoutEnv 类", status: "done", desc: "状态管理 ball/paddle/bricks、step() 推进一帧、奖励计算" },
      { name: "6. 确定性物理保证", status: "done", desc: "相同状态+相同动作=相同结果，numpy 数组状态序列化" },
      { name: "7. ui.py 渲染层", status: "done", desc: "BreakoutUI 类、纯投影只读、不修改任何游戏状态" },
      { name: "8. main.py 入口", status: "done", desc: "事件循环、帧率控制、键盘/鼠标动作映射" },
      { name: "9. 架构文档编写", status: "done", desc: "breakout_architecture.md、AABB 数学原理、穿透深度公式" },
      { name: "10. 介绍网页", status: "done", desc: "深色主题展示页、物理引擎架构图、算法详解" },
    ]
  },
  {
    id: 7, title: "扫雷 (Minesweeper)", slug: "minesweeper-pygame",
    description: "Pygame 扫雷实现，采用双层状态矩阵设计：真实地雷矩阵 + 玩家可见矩阵。首次点击安全生成、右键标记、递归展开空白格。逻辑层零 Pygame 依赖，纯数据驱动。",
    category: "exploration", status: "completed", progress_pct: 100, priority: "low",
    repo_url: "file:///Users/linchenhao/Projects/Stage1/扫雷/扫雷网页/index.html", tags: ["pygame", "game", "state-machine", "matrix"],
    total_milestones: 10, completed_milestones: 10, start_date: "2026-04-15", target_date: "2026-04-28",
    created_at: "2026-05-15T02:15:00Z", updated_at: "2026-05-22T15:07:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建扫雷/ 目录，规划 config.py + logic.py + ui.py + main.py 四层架构" },
      { name: "2. config.py 难度配置", status: "done", desc: "定义 ROWS/COLS/MINES 常量、CELL_SIZE 像素尺寸、颜色映射" },
      { name: "3. 双层状态矩阵设计", status: "done", desc: "_mine_board 真实地雷矩阵 (-1=雷, 0~8=周围雷数)、_revealed 可见矩阵 (0=隐藏, 1=翻开, 2=插旗)" },
      { name: "4. 首次点击安全布雷算法", status: "done", desc: "首次点击后才生成地雷、排除点击位置及 8 邻域、random.shuffle 随机布雷" },
      { name: "5. 泛洪展开 Flood Fill", status: "done", desc: "BFS/递归 DFS、数字格阻挡扩展、空白区域自动展开" },
      { name: "6. logic.py 纯逻辑层", status: "done", desc: "MinesweeperCore 类、零 Pygame 依赖、纯函数式接口" },
      { name: "7. ui.py 渲染层", status: "done", desc: "网格绘制、数字颜色 (1~8)、地雷图标、旗帜标记" },
      { name: "8. main.py 入口", status: "done", desc: "游戏主循环、左键翻开/右键插旗、坐标映射 mx//CELL_SIZE" },
      { name: "9. 胜负判定", status: "done", desc: "踩雷=游戏失败、所有非雷格子翻开=游戏胜利" },
      { name: "10. 介绍网页", status: "done", desc: "深色主题展示页、双层矩阵可视化、泛洪展开动画" },
    ]
  },
  {
    id: 8, title: "贪吃蛇 (Snake)", slug: "snake-pygame",
    description: "Pygame 贪吃蛇，Fixed Update + Variable Render 架构。逻辑层 10 tick/s 低频更新，渲染层 60 FPS 高频插值消除网格跳跃感。完整状态机（菜单→游玩→暂停→结算），预留 step() 接口兼容 Gym RL 训练。",
    category: "exploration", status: "completed", progress_pct: 100, priority: "low",
    repo_url: "file:///Users/linchenhao/Projects/Stage1/贪吃蛇/贪吃蛇网页/index.html", tags: ["pygame", "game", "state-machine", "interpolation", "RL-ready"],
    total_milestones: 10, completed_milestones: 10, start_date: "2026-04-20", target_date: "2026-05-05",
    created_at: "2026-05-15T02:00:00Z", updated_at: "2026-05-21T15:48:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建贪吃蛇/ 目录，规划 logic.py + ui.py + main.py 三层架构" },
      { name: "2. config.py 游戏配置", status: "done", desc: "定义 GRID_SIZE、CELL_SIZE、LOGIC_TPS=10、RENDER_FPS=60、颜色常量" },
      { name: "3. logic.py SnakeCore 类", status: "done", desc: "蛇身坐标队列、食物生成、碰撞检测、长度增长" },
      { name: "4. Fixed Update + Variable Render", status: "done", desc: "逻辑层 10 tick/s 固定更新、渲染层 60 FPS 高频绘制" },
      { name: "5. 时间累积器 Accumulator", status: "done", desc: "经典固定时间步长模式、dt 累积、消费逻辑步、计算 alpha 插值" },
      { name: "6. Lerp 线性插值动画", status: "done", desc: "prev_snake/curr_snake 快照、lerp(a,b,alpha) 平滑过渡" },
      { name: "7. UI 状态机设计", status: "done", desc: "MENU → PLAYING → PAUSED → GAME_OVER 完整生命周期流转" },
      { name: "8. ui.py 渲染层", status: "done", desc: "蛇身平滑绘制、食物动画、分数显示、状态界面切换" },
      { name: "9. RL 接口预留", status: "done", desc: "step() 返回 (reward, done)、兼容 Gym 式训练" },
      { name: "10. 介绍网页", status: "done", desc: "深色主题展示页、动画原理图解、状态机流转图" },
    ]
  },
  {
    id: 9, title: "俄罗斯方块 (Tetris)", slug: "tetris-pygame",
    description: "Pygame 俄罗斯方块，SRS 旋转系统 + 7-bag 随机。逻辑层严格禁止导入 Pygame，所有状态计算通过纯函数完成。支持分数/等级/行数统计。",
    category: "exploration", status: "completed", progress_pct: 100, priority: "low",
    repo_url: "file:///Users/linchenhao/Projects/Stage1/俄罗斯方块/俄罗斯方块网页/index.html", tags: ["pygame", "game", "tetris", "SRS", "state-machine"],
    total_milestones: 10, completed_milestones: 10, start_date: "2026-04-10", target_date: "2026-04-25",
    created_at: "2026-05-15T02:15:00Z", updated_at: "2026-05-21T15:50:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "创建俄罗斯方块/ 目录，规划 config.py + logic.py + ui.py + main.py 四层架构" },
      { name: "2. config.py 全局配置", status: "done", desc: "定义 COLS=10、ROWS=22（含 2 行隐藏缓冲区）、CELL_SIZE=30、7 种方块形状 SHAPES" },
      { name: "3. 7 种方块数据结构", status: "done", desc: "I/O/T/S/Z/J/L 方块定义、shape_id、rotation 状态、cells 坐标、color 颜色" },
      { name: "4. SRS 旋转算法", status: "done", desc: "3×3/4×4 包围盒旋转公式、状态 0→R→2→L 四种旋转态" },
      { name: "5. Wall Kick 墙踢机制", status: "done", desc: "5 次偏移尝试、JLSTZ 与 I 方块分别定义、碰撞检测 + 位置校正" },
      { name: "6. logic.py TetrisCore 类", status: "done", desc: "spawn_piece 生成、move 平移、rotate_cw/ccw 旋转、hard_drop 硬降、lock_piece 锁定" },
      { name: "7. 消行与分数系统", status: "done", desc: "clear_lines 消行、score 计分、level 升级、lines_cleared 统计" },
      { name: "8. ui.py 渲染层", status: "done", desc: "Ghost Piece 硬降预览、颜色映射、分数/等级/行数面板、Game Over 遮罩" },
      { name: "9. AI 接口预留", status: "done", desc: "get_state() 状态快照、apply_action() 支持 6 种操作指令" },
      { name: "10. 介绍网页", status: "done", desc: "深色主题展示页、SRS 旋转演示、7 种方块可视化" },
    ]
  },
  /* ===== Stage1 工具/应用项目 ===== */
  {
    id: 10, title: "Token Calculator", slug: "token-calculator",
    description: "本地优先的个人 token 用量看板，记录、筛选和分析不同 AI provider / model 的每日 token 消耗与预估费用。Monorepo 架构（apps/web + packages/api, database, shared）。",
    category: "tool_development", status: "in_progress", progress_pct: 55, priority: "medium",
    repo_url: null, tags: ["web", "dashboard", "token", "monorepo", "AI-cost"],
    total_milestones: 6, completed_milestones: 3, start_date: "2026-05-21", target_date: "2026-06-15",
    created_at: "2026-05-21T14:15:00Z", updated_at: "2026-05-22T04:32:00Z",
    milestones: [
      { name: "1. 搭建 Monorepo 架构", status: "done", desc: "apps/web + packages/api, database, shared 目录结构" },
      { name: "2. 数据库设计", status: "done", desc: "SQLite schema，token 记录表、provider/model 维度" },
      { name: "3. API 后端开发", status: "done", desc: "Node.js/Express，CRUD 接口，数据聚合统计" },
      { name: "4. Web 前端开发", status: "in_progress", desc: "React + Vite，看板 UI，图表展示" },
      { name: "5. 数据筛选与分析", status: "pending", desc: "按日期/provider/model 筛选，费用预估" },
      { name: "6. 部署与文档", status: "pending", desc: "本地部署脚本，使用文档" },
    ]
  },
  {
    id: 11, title: "智能录音笔", slug: "smart-recorder",
    description: "智能会议录音与纪要总结系统。现代 Web 前端 (React + Vite) + 本地 Node.js 轻量级后端，支持实时录音、语音转文字、LLM 会议纪要自动生成。保障低延迟与大模型接口调用安全性。",
    category: "tool_development", status: "in_progress", progress_pct: 40, priority: "high",
    repo_url: null, tags: ["React", "Node.js", "recording", "LLM", "meeting-minutes"],
    total_milestones: 8, completed_milestones: 3, start_date: "2026-05-22", target_date: "2026-07-01",
    created_at: "2026-05-22T05:06:00Z", updated_at: "2026-06-03T09:16:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "React + Vite 前端 + Node.js 后端，WebSocket 通信" },
      { name: "2. 录音模块开发", status: "done", desc: "Web Audio API，实时录音，音频流处理" },
      { name: "3. 语音转文字集成", status: "done", desc: "Whisper API / 本地 ASR，实时转写" },
      { name: "4. LLM 会议纪要生成", status: "in_progress", desc: "LLM API 调用，纪要模板，摘要提取" },
      { name: "5. 文件管理与导出", status: "pending", desc: "录音文件存储，纪要导出 Markdown/PDF" },
      { name: "6. UI 优化与交互", status: "pending", desc: "录音波形显示，播放回放，编辑功能" },
      { name: "7. 安全与隐私", status: "pending", desc: "本地存储，API Key 安全，数据加密" },
      { name: "8. 测试与部署", status: "pending", desc: "端到端测试，部署文档" },
    ]
  },
  {
    id: 12, title: "掼蛋 (Guandan)", slug: "guandan-macos",
    description: "基于 SwiftUI 开发的 macOS 原生掼蛋游戏，支持四人对局、双副牌、等级进贡等完整玩法。原生 macOS 应用，流畅的动画与交互体验。",
    category: "exploration", status: "in_progress", progress_pct: 30, priority: "medium",
    repo_url: null, tags: ["SwiftUI", "macOS", "card-game", "native-app"],
    total_milestones: 6, completed_milestones: 2, start_date: "2026-05-22", target_date: "2026-07-15",
    created_at: "2026-05-22T04:33:00Z", updated_at: "2026-06-03T21:37:00Z",
    milestones: [
      { name: "1. 搭建 SwiftUI 项目", status: "done", desc: "macOS 原生项目，SwiftUI 框架，MVVM 架构" },
      { name: "2. 扑克牌数据模型", status: "done", desc: "双副牌定义，花色/点数/牌型枚举" },
      { name: "3. 游戏规则引擎", status: "in_progress", desc: "掼蛋出牌规则，牌型判断，大小比较" },
      { name: "4. AI 对手开发", status: "pending", desc: "简单 AI 策略，出牌决策" },
      { name: "5. UI 与动画", status: "pending", desc: "牌桌布局，出牌动画，交互体验" },
      { name: "6. 多人对局与联机", status: "pending", desc: "本地多人，网络联机（可选）" },
    ]
  },
  {
    id: 13, title: "日历编辑器 (LICRM)", slug: "calendar-editor",
    description: "本地智能日程与提醒事项管理器 (Local Intelligence Calendar & Reminders Manager)。基于 macOS 原生生态与大模型自然语言解析的 Pro 级本地效率工具。Python 后端 + 前端 Web UI。",
    category: "tool_development", status: "in_progress", progress_pct: 50, priority: "medium",
    repo_url: null, tags: ["Python", "calendar", "LLM", "macOS", "productivity"],
    total_milestones: 7, completed_milestones: 3, start_date: "2026-05-20", target_date: "2026-06-30",
    created_at: "2026-05-20T19:49:00Z", updated_at: "2026-06-04T17:37:00Z",
    milestones: [
      { name: "1. 搭建项目框架", status: "done", desc: "Python 后端 + Web UI，SQLite 存储" },
      { name: "2. 日历核心功能", status: "done", desc: "日程 CRUD，日/周/月视图，事件提醒" },
      { name: "3. LLM 自然语言解析", status: "done", desc: "LLM API 集成，自然语言创建日程" },
      { name: "4. macOS 系统集成", status: "in_progress", desc: "日历同步，通知提醒，Spotlight 集成" },
      { name: "5. 智能提醒", status: "pending", desc: "上下文感知提醒，智能建议" },
      { name: "6. 数据导入导出", status: "pending", desc: "iCal 格式，CSV 导入导出" },
      { name: "7. UI 优化与测试", status: "pending", desc: "交互优化，端到端测试" },
    ]
  },
];

const SEED_RECOMMENDATIONS = [
  {
    id: 1, title: "PEEK 材料声速-温度耦合模型实验验证",
    description: "设计一套系统实验，测量 PEEK 在不同温度梯度下的纵波声速变化曲线，建立声速-温度耦合经验模型，为求解器提供更准确的材料参数输入。",
    source_type: "system_generated", relevance_score: 0.92, difficulty_level: "advanced", estimated_days: 14,
    tags: ["PEEK", "ultrasound", "material-characterization", "experiment"],
    reference_links: [{ title: "Palanisamy 等 - Accurate Ultrasonic Thickness Measurement", url: "#" }],
    prerequisite_knowledge: ["超声检测基础", "材料力学", "Python/MATLAB"],
    category: "research",
    is_pinned: true, is_dismissed: false,
  },
  {
    id: 2, title: "多频率超声信号融合去噪方法研究",
    description: "研究小波变换 + 经验模态分解 (EMD) + 稀疏表示等方法的组合去噪效果，对比不同频率探头在 PEEK 检测中的信噪比提升。",
    source_type: "system_generated", relevance_score: 0.85, difficulty_level: "intermediate", estimated_days: 10,
    tags: ["signal-processing", "denoising", "wavelet", "EMD", "ultrasound"],
    reference_links: [], prerequisite_knowledge: ["信号处理", "MATLAB", "Python Scipy"],
    category: "research",
    is_pinned: true, is_dismissed: false,
  },
  {
    id: 3, title: "FEM 求解器 GPU 加速可行性调研",
    description: "调研 MATLAB Parallel Computing Toolbox 及 CUDA MEX 对交错网格 FDM 的加速效果，评估将热弹性耦合求解迁移至 GPU 的工作量与预期收益。",
    source_type: "system_generated", relevance_score: 0.78, difficulty_level: "advanced", estimated_days: 7,
    tags: ["FEM", "GPU", "CUDA", "HPC", "MATLAB"],
    reference_links: [], prerequisite_knowledge: ["数值计算", "GPU编程", "MATLAB"],
    category: "tool",
    is_pinned: false, is_dismissed: false,
  },
  {
    id: 4, title: "基于深度学习的超声信号波峰自动识别",
    description: "用 CNN/Transformer 替代传统 Hilbert 包络 + 阈值法进行波峰检测，训练端到端的 TOF 预测模型，探索在小样本实验数据上的迁移学习方案。",
    source_type: "system_generated", relevance_score: 0.81, difficulty_level: "advanced", estimated_days: 21,
    tags: ["deep-learning", "CNN", "ultrasound", "peak-detection", "TOF"],
    reference_links: [], prerequisite_knowledge: ["Python", "PyTorch", "信号处理"],
    category: "research",
    is_pinned: false, is_dismissed: false,
  },
  {
    id: 5, title: "文献分析工具接入本地 LLM (Ollama)",
    description: "将文献阅读器从云端 API 切换到本地 Ollama 部署的开源模型（如 Qwen3/Llama-3），对比分析成本/延迟/质量 trade-off，实现完全离线运行。",
    source_type: "manual", relevance_score: 0.88, difficulty_level: "intermediate", estimated_days: 5,
    tags: ["Ollama", "local-LLM", "文献分析", "offline"],
    reference_links: [{ title: "Ollama", url: "https://ollama.com" }],
    prerequisite_knowledge: ["Python", "LLM基础"],
    category: "tool",
    is_pinned: true, is_dismissed: false,
  },
  {
    id: 6, title: "求解器验证：PMMA 标准试块超声 A-scan 对比",
    description: "使用求解器仿真 PMMA 标准试块的超声 A-scan 信号，与实际实验数据对比验证弹性动力学求解精度，建立仿真-实验闭环验证流程。",
    source_type: "system_generated", relevance_score: 0.75, difficulty_level: "intermediate", estimated_days: 10,
    tags: ["FEM", "validation", "PMMA", "A-scan", "ultrasound"],
    reference_links: [], prerequisite_knowledge: ["数值仿真", "超声实验", "MATLAB"],
    category: "research",
    is_pinned: false, is_dismissed: false,
  },
  {
    id: 7, title: "强化学习玩 Breakout：DQN/PPO 实现",
    description: "基于已完成的自研物理引擎，实现 DQN 和 PPO 算法训练 Breakout 智能体。利用引擎的 headless 模式和确定性物理优势进行大规模并行训练。",
    source_type: "system_generated", relevance_score: 0.72, difficulty_level: "advanced", estimated_days: 14,
    tags: ["RL", "DQN", "PPO", "Breakout", "physics-engine"],
    reference_links: [{ title: "OpenAI Gym", url: "https://gymnasium.farama.org" }],
    prerequisite_knowledge: ["Python", "PyTorch", "强化学习基础"],
    category: "research",
    is_pinned: false, is_dismissed: false,
  },
  {
    id: 8, title: "Dashboard 数据持久化与自动备份",
    description: "为 AI R&D Dashboard 添加定时自动备份 SQLite 到 JSON 导出功能，支持一键恢复历史快照。可扩展为 Git hook 自动 commit 数据库变更。",
    source_type: "manual", relevance_score: 0.68, difficulty_level: "beginner", estimated_days: 3,
    tags: ["backup", "SQLite", "DevOps", "dashboard"],
    reference_links: [], prerequisite_knowledge: ["Python", "FastAPI"],
    category: "tool",
    is_pinned: false, is_dismissed: false,
  },
];

/* 项目模块结构（用于 /projects/{id}/structure） */
const PROJECT_STRUCTURES = {
  1: {
    summary: { total: 8, done: 5, in_progress: 1, pending: 2, progress_pct: 63 },
    modules: [
      { name: "CSV 读取与解析", desc: "支持多通道超声信号 CSV 导入", file: "csv_reader.py", status: "done" },
      { name: "信号滤波模块", desc: "Butterworth / FIR 带通滤波", file: "filters.py", status: "done" },
      { name: "Hilbert 包络提取", desc: "解析信号 → 希尔伯特变换 → 包络曲线", file: "hilbert.py", status: "done" },
      { name: "双波峰定位算法", desc: "自动识别界面回波与底面回波", file: "peak_detect.py", status: "done" },
      { name: "TOF / 声速反演", desc: "飞行时间计算 → 声速反演 → 厚度推算", file: "tof_solver.py", status: "done" },
      { name: "可视化校验界面", desc: "交互式波形查看与标注工具", file: "visualizer.py", status: "in_progress" },
      { name: "批量处理引擎", desc: "目录扫描 → 并行处理 → 进度回调", file: null, status: "pending" },
      { name: "报告生成器", desc: "PDF/Excel 报告导出与统计汇总", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/ultrasound-ndt-processor",
    md_files: ["ARCHITECTURE.md", "SIGNAL_PIPELINE.md"],
  },
  2: {
    summary: { total: 7, done: 3, in_progress: 1, pending: 3, progress_pct: 43 },
    modules: [
      { name: "几何建模器", desc: "参数化轴承截面与网格生成", file: "geometry.m", status: "done" },
      { name: "弹性动力学求解器", desc: "交错网格 FDM + Newmark-β 时间积分", file: "elastodynamics.m", status: "done" },
      { name: "瞬态热传导求解器", desc: "FEM 热传导方程时域求解", file: "thermal_solver.m", status: "done" },
      { name: "PML 吸收边界", desc: "完美匹配层消除边界反射", file: "pml_boundary.m", status: "in_progress" },
      { name: "多物理场耦合器", desc: "热-弹性双向耦合迭代框架", file: null, status: "pending" },
      { name: "虚拟传感器阵列", desc: "模拟超声探头信号采集", file: null, status: "pending" },
      { name: "后处理与可视化", desc: "波场动画、频谱分析、报告生成", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/marine-bearing-fem-solver",
    md_files: ["ARCHITECTURE.md", "FEM_FORMULATION.md", "COUPLING_STRATEGY.md"],
  },
  3: {
    summary: { total: 6, done: 4, in_progress: 1, pending: 1, progress_pct: 67 },
    modules: [
      { name: "后端 API 服务", desc: "FastAPI RESTful API + Uvicorn", file: "backend/main.py", status: "done" },
      { name: "数据模型层", desc: "SQLAlchemy 2.0 异步 ORM + Pydantic v2", file: "backend/models/", status: "done" },
      { name: "前端 UI 视图", desc: "原生 HTML/JS SPA + 深色极客风", file: "frontend/", status: "done" },
      { name: "动画引擎", desc: "GSAP 物理动效 + Chart.js 可视化", file: "frontend/js/animation.js", status: "done" },
      { name: "数据持久化", desc: "SQLite + 定时备份 + JSON 导出", file: "data/dashboard.db", status: "in_progress" },
      { name: "AI 推荐引擎", desc: "DeepSeek API 集成 + 灵感生成", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/AI Borad",
    md_files: ["TDD.md", "CLAUDE.md"],
  },
  4: {
    summary: { total: 7, done: 1, in_progress: 0, pending: 6, progress_pct: 14 },
    modules: [
      { name: "PDF 解析引擎", desc: "页面级 PDF 解析与预处理", file: "pdf_parser.py", status: "done" },
      { name: "文本分析轨", desc: "纯文本 NLP 管线（分词/摘要/实体）", file: null, status: "pending" },
      { name: "视觉分析轨", desc: "图表/公式 OCR + 视觉理解", file: null, status: "pending" },
      { name: "融合决策层", desc: "双轨结果加权融合", file: null, status: "pending" },
      { name: "知识图谱构建", desc: "实体关系抽取 → 图数据库", file: null, status: "pending" },
      { name: "LLM 成本优化器", desc: "Token 预算分配与缓存策略", file: null, status: "pending" },
      { name: "报告输出生成", desc: "结构化知识报告导出", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/literature-panoramic-analyzer",
    md_files: ["ARCHITECTURE.md"],
  },
  5: {
    summary: { total: 5, done: 5, in_progress: 0, pending: 0, progress_pct: 100 },
    modules: [
      { name: "游戏核心逻辑", desc: "2048 状态机 + 移动/合并算法", file: "game.py", status: "done" },
      { name: "AI 求解器", desc: "Monte Carlo + Expectimax 算法", file: "ai.py", status: "done" },
      { name: "Pygame 渲染层", desc: "绘制棋盘、方块、动画", file: "ui.py", status: "done" },
      { name: "动画系统", desc: "方块移动/合并/弹出动画", file: "animation.py", status: "done" },
      { name: "Benchmark 系统", desc: "headless 批量测试与统计", file: "bench.py", status: "done" },
    ],
    desktop_path: "~/Projects/Stage1/2048",
    md_files: ["architecture.md", "ai_test_mode.md"],
  },
  6: {
    summary: { total: 5, done: 5, in_progress: 0, pending: 0, progress_pct: 100 },
    modules: [
      { name: "确定性物理引擎", desc: "碰撞法线/穿透深度/接触点计算", file: "physics.py", status: "done" },
      { name: "游戏逻辑层", desc: "关卡/分数/砖块/挡板/球体", file: "main.py", status: "done" },
      { name: "渲染层", desc: "Pygame 场景绘制与特效", file: "ui.py", status: "done" },
      { name: "广告系统", desc: "游戏内广告展示模块", file: null, status: "done" },
      { name: "Headless 测试", desc: "无渲染高速模拟验证", file: null, status: "done" },
    ],
    desktop_path: "~/Projects/Stage1/弹球",
    md_files: ["breakout_architecture.md", "AD_TECHNICAL_DOC.md"],
  },
  7: {
    summary: { total: 4, done: 4, in_progress: 0, pending: 0, progress_pct: 100 },
    modules: [
      { name: "底层地雷矩阵", desc: "真实地雷分布与邻域计算", file: "logic.py", status: "done" },
      { name: "玩家可见矩阵", desc: "已揭开/标记状态管理", file: "logic.py", status: "done" },
      { name: "Pygame 渲染层", desc: "棋盘绘制与格子状态显示", file: "ui.py", status: "done" },
      { name: "游戏状态机", desc: "菜单/游戏中/胜利/失败", file: "main.py", status: "done" },
    ],
    desktop_path: "~/Projects/Stage1/扫雷",
    md_files: ["minesweeper_architecture.md"],
  },
  8: {
    summary: { total: 5, done: 5, in_progress: 0, pending: 0, progress_pct: 100 },
    modules: [
      { name: "Fixed Update 逻辑层", desc: "10 tick/s 蛇移动/食物/碰撞", file: "logic.py", status: "done" },
      { name: "Variable Render 渲染层", desc: "60 FPS 插值消除网格感", file: "ui.py", status: "done" },
      { name: "用户交互层", desc: "键盘输入 + 暂停控制", file: "main.py", status: "done" },
      { name: "游戏状态机", desc: "菜单/游玩/暂停/结算", file: "main.py", status: "done" },
      { name: "RL 训练接口", desc: "step() 接口兼容 Gym", file: null, status: "done" },
    ],
    desktop_path: "~/Projects/Stage1/贪吃蛇",
    md_files: ["architecture.md", "snake_architecture.md"],
  },
  9: {
    summary: { total: 4, done: 4, in_progress: 0, pending: 0, progress_pct: 100 },
    modules: [
      { name: "SRS 旋转系统", desc: "Super Rotation System 旋转踢墙", file: "logic.py", status: "done" },
      { name: "纯函数逻辑层", desc: "零 Pygame 依赖的状态计算", file: "logic.py", status: "done" },
      { name: "Pygame 渲染层", desc: "方块/网格/UI 绘制", file: "ui.py", status: "done" },
      { name: "分数统计系统", desc: "分数/等级/行数/消行连锁", file: "main.py", status: "done" },
    ],
    desktop_path: "~/Projects/Stage1/俄罗斯方块",
    md_files: ["tetris_architecture.md"],
  },
  10: {
    summary: { total: 5, done: 3, in_progress: 1, pending: 1, progress_pct: 60 },
    modules: [
      { name: "Web 前端", desc: "React + Vite 看板 UI", file: "apps/web/", status: "done" },
      { name: "API 服务", desc: "数据查询与聚合接口", file: "packages/api/", status: "done" },
      { name: "数据库层", desc: "SQLite token 用量存储", file: "packages/database/", status: "done" },
      { name: "Provider 适配器", desc: "多 AI provider 数据采集", file: "packages/shared/", status: "in_progress" },
      { name: "费用分析引擎", desc: "按 model/provider 费用统计", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/token calculator",
    md_files: ["readme.md"],
  },
  11: {
    summary: { total: 6, done: 2, in_progress: 2, pending: 2, progress_pct: 33 },
    modules: [
      { name: "录音客户端", desc: "React + Vite 前端录音界面", file: "client/", status: "done" },
      { name: "Node.js 后端", desc: "Express 服务 + SQLite 存储", file: "server/server.js", status: "done" },
      { name: "语音转文字", desc: "实时 ASR 引擎集成", file: "server/", status: "in_progress" },
      { name: "LLM 纪要生成", desc: "大模型会议纪要自动总结", file: "server/mimoService.js", status: "in_progress" },
      { name: "会议模板系统", desc: "可配置的纪要输出模板", file: null, status: "pending" },
      { name: "历史记录管理", desc: "录音/纪要历史查询与导出", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/录音笔",
    md_files: ["architecture_design.md"],
  },
  12: {
    summary: { total: 5, done: 2, in_progress: 1, pending: 2, progress_pct: 40 },
    modules: [
      { name: "牌型识别引擎", desc: "掼蛋牌型判断与大小比较", file: "GuandanApp/", status: "done" },
      { name: "游戏规则引擎", desc: "进贡/还贡/升级规则", file: "GuandanApp/", status: "done" },
      { name: "AI 对手", desc: "基础出牌策略 AI", file: "GuandanApp/", status: "in_progress" },
      { name: "SwiftUI 界面", desc: "原生 macOS 游戏界面", file: null, status: "pending" },
      { name: "动画系统", desc: "出牌/结算动画效果", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/掼蛋",
    md_files: ["readme.md"],
  },
  13: {
    summary: { total: 6, done: 3, in_progress: 1, pending: 2, progress_pct: 50 },
    modules: [
      { name: "Python 后端", desc: "Flask/FastAPI 日程 API", file: "app.py", status: "done" },
      { name: "LLM 自然语言解析", desc: "大模型解析日程/提醒语句", file: "services/llm_service.py", status: "done" },
      { name: "脚本驱动引擎", desc: "自动化日程操作脚本", file: "services/script_driver.py", status: "done" },
      { name: "Web 前端界面", desc: "日历/提醒 UI", file: "static/", status: "in_progress" },
      { name: "macOS 原生集成", desc: "系统日历/提醒事项同步", file: null, status: "pending" },
      { name: "智能推荐", desc: "基于习惯的日程建议", file: null, status: "pending" },
    ],
    desktop_path: "~/Projects/Stage1/日历编辑器",
    md_files: ["readme.md"],
  },
};

/* ============================================================
 * localStorage 持久化
 * ============================================================ */
const STORAGE_KEY = "ai_monitor_data";
let _db = null;

function _load() {
  if (_db) return _db;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // 验证数据完整性
      if (parsed.version === SEED_VERSION && Array.isArray(parsed.projects) && Array.isArray(parsed.recommendations)) {
        _db = _normalizeDb(parsed);
        console.log("[api.js] 从 localStorage 加载:", _db.projects.length, "个项目");
        _save();
        return _db;
      }
      console.log("[api.js] 数据版本不匹配或结构损坏，重置");
    }
  } catch (e) { console.log("[api.js] localStorage 读取失败:", e.message); }
  // 初始化种子数据
  _db = {
    version: SEED_VERSION,
    projects: JSON.parse(JSON.stringify(SEED_PROJECTS)),
    recommendations: JSON.parse(JSON.stringify(SEED_RECOMMENDATIONS)),
    nextProjectId: SEED_PROJECTS.length + 1,
    nextRecId: SEED_RECOMMENDATIONS.length + 1,
  };
  _db = _normalizeDb(_db);
  _save();
  console.log("[api.js] 初始化种子数据:", _db.projects.length, "个项目");
  return _db;
}

function _save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(_db)); } catch (e) { /* ignore */ }
}

function _normalizeDb(db) {
  const now = new Date().toISOString();
  db.projects = Array.isArray(db.projects) ? db.projects : [];
  db.recommendations = Array.isArray(db.recommendations) ? db.recommendations : [];
  db.projects.forEach((p, i) => {
    if (!p.id) p.id = i + 1;
    if (!p.created_at) p.created_at = now;
    if (!p.updated_at) p.updated_at = p.created_at;
    if (!Array.isArray(p.tags)) p.tags = [];
    if (p.is_pinned === undefined) p.is_pinned = false;
  });
  db.recommendations.forEach((r, i) => {
    if (!r.id) r.id = i + 1;
    if (!r.source_type) r.source_type = "manual";
    if (r.relevance_score === undefined || r.relevance_score === null) r.relevance_score = 0.5;
    if (!r.difficulty_level) r.difficulty_level = "intermediate";
    if (!Array.isArray(r.tags)) r.tags = [];
    if (!Array.isArray(r.reference_links)) r.reference_links = [];
    if (!Array.isArray(r.prerequisite_knowledge)) r.prerequisite_knowledge = [];
    if (r.is_pinned === undefined) r.is_pinned = false;
    if (r.is_dismissed === undefined) r.is_dismissed = false;
    if (!r.created_at) r.created_at = new Date(Date.now() - (db.recommendations.length - i) * 86400000).toISOString();
    // 自动匹配分类
    if (!r.category) {
      const t = (r.title || "").toLowerCase() + " " + (r.description || "").toLowerCase();
      if (/论文|研究|实验|算法|学术|paper|research|模型|训练|数据集|benchmark|sota/.test(t)) r.category = "research";
      else if (/学习|教程|入门|课程|learn|tutorial|course|指南|笔记|阅读/.test(t)) r.category = "learning";
      else if (/工具|插件|脚本|自动化|效率|tool|plugin|script|automation|cli|gui|编辑器|ide/.test(t)) r.category = "tool";
      else if (/生活|健康|运动|习惯|效率|笔记|日记|health|fitness|habit|diary/.test(t)) r.category = "life";
      else if (/项目|产品|应用|开发|系统|平台|project|app|system|platform/.test(t)) r.category = "project";
      else r.category = "other";
    }
  });
  db.nextProjectId = Math.max(db.nextProjectId || 1, ...db.projects.map(p => p.id + 1), 1);
  db.nextRecId = Math.max(db.nextRecId || 1, ...db.recommendations.map(r => r.id + 1), 1);
  return db;
}

/* ============================================================
 * 辅助函数
 * ============================================================ */
function ok(data) { return { success: true, data, error: null }; }
function fail(code, message) { return { success: false, data: null, error: { code, message } }; }

function paginate(items, page, pageSize) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const p = Math.min(Math.max(1, page), totalPages);
  const start = (p - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    pagination: { page: p, page_size: pageSize, total, total_pages: totalPages },
  };
}

function _score(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0.5;
}

/* ============================================================
 * API 实现
 * ============================================================ */
const api = {
  /** 健康检查 */
  health() {
    return Promise.resolve(ok({ status: "ok", version: "1.0.0-local" }));
  },

  /** GET 请求 — 路由分发 */
  get(path, params = {}) {
    const db = _load();

    /* --- dashboard summary --- */
    if (path === "/dashboard/summary") {
      const active = db.projects.filter(p => p.status === "in_progress").length;
      const avgProgress = db.projects.length
        ? Math.round(db.projects.reduce((s, p) => s + p.progress_pct, 0) / db.projects.length * 10) / 10
        : 0;
      const catBreak = {};
      db.projects.forEach(p => { catBreak[p.category] = (catBreak[p.category] || 0) + 1; });
      const recent = db.projects
        .slice()
        .sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""))
        .slice(0, 8)
        .map(p => ({
          type: "progress_update",
          project_id: p.id,
          project_title: p.title,
          description: `进度 ${p.progress_pct}%，里程碑 ${p.completed_milestones}/${p.total_milestones}`,
          timestamp: p.updated_at || new Date().toISOString(),
        }));
      return Promise.resolve(ok({
        total_projects: db.projects.length,
        active_projects: active,
        completed_projects: db.projects.filter(p => p.status === "completed").length,
        blocked_projects: db.projects.filter(p => p.status === "blocked").length,
        overall_progress_pct: avgProgress,
        recommendation_count: db.recommendations.filter(r => !r.is_dismissed).length,
        category_breakdown: catBreak,
        recent_activity: recent,
      }));
    }

    /* --- projects list (支持排序) --- */
    if (path === "/projects") {
      let items = db.projects.slice();
      if (params.status) items = items.filter(p => p.status === params.status);
      if (params.category) items = items.filter(p => p.category === params.category);
      if (params.priority) items = items.filter(p => p.priority === params.priority);
      if (params.search) {
        const q = params.search.toLowerCase();
        items = items.filter(p =>
          p.title.toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.tags || []).some(t => t.toLowerCase().includes(q))
        );
      }
      // 排序
      const sort = params.sort || "created_desc";
      switch (sort) {
        case "progress_desc":
          items.sort((a, b) => b.progress_pct - a.progress_pct);
          break;
        case "progress_asc":
          items.sort((a, b) => a.progress_pct - b.progress_pct);
          break;
        case "created_desc":
          items.sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
          break;
        case "created_asc":
          items.sort((a, b) => (a.created_at || "").localeCompare(b.created_at || ""));
          break;
        case "updated_desc":
          items.sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""));
          break;
        case "updated_asc":
          items.sort((a, b) => (a.updated_at || "").localeCompare(b.updated_at || ""));
          break;
        default:
          items.sort((a, b) => b.id - a.id);
      }
      // 置顶优先，已归档排最后
      items.sort((a, b) => {
        // 置顶优先
        if (a.is_pinned && !b.is_pinned) return -1;
        if (!a.is_pinned && b.is_pinned) return 1;
        // 已归档排最后
        if (a.status === "archived" && b.status !== "archived") return 1;
        if (a.status !== "archived" && b.status === "archived") return -1;
        return 0;
      });
      const pageSize = parseInt(params.page_size) || 12;
      const page = parseInt(params.page) || 1;
      return Promise.resolve(ok(paginate(items, page, pageSize)));
    }

    /* --- single project --- */
    const projMatch = path.match(/^\/projects\/(\d+)$/);
    if (projMatch) {
      const id = parseInt(projMatch[1]);
      const p = db.projects.find(x => x.id === id);
      return p ? Promise.resolve(ok(p)) : Promise.resolve(fail("NOT_FOUND", "项目不存在"));
    }

    /* --- project structure --- */
    const structMatch = path.match(/^\/projects\/(\d+)\/structure$/);
    if (structMatch) {
      const id = parseInt(structMatch[1]);
      const s = PROJECT_STRUCTURES[id];
      return s ? Promise.resolve(ok(s)) : Promise.resolve(fail("NOT_FOUND", "无结构数据"));
    }

    /* --- recommendations list --- */
    if (path === "/recommendations") {
      let items = db.recommendations.filter(r => !r.is_dismissed);
      if (params.difficulty) items = items.filter(r => r.difficulty_level === params.difficulty);
      if (params.source_type) items = items.filter(r => r.source_type === params.source_type);
      if (params.category) items = items.filter(r => r.category === params.category);
      // 排序：先按置顶，再按 sort_by 参数
      const sortKey = params.sort_by || "relevance_score";
      items.sort((a, b) => {
        // 先按置顶排序
        if (b.is_pinned !== a.is_pinned) return b.is_pinned ? 1 : -1;
        // 再按指定字段排序
        switch (sortKey) {
          case "created_at":
            return (b.created_at || "").localeCompare(a.created_at || "");
          case "estimated_days":
            return (b.estimated_days || 0) - (a.estimated_days || 0);
          case "difficulty": {
            const order = { advanced: 3, intermediate: 2, beginner: 1 };
            return (order[b.difficulty_level] || 0) - (order[a.difficulty_level] || 0);
          }
          case "relevance_score":
          default:
            return (b.relevance_score || 0) - (a.relevance_score || 0);
        }
      });
      const pageSize = parseInt(params.page_size) || 12;
      const page = parseInt(params.page) || 1;
      return Promise.resolve(ok(paginate(items, page, pageSize)));
    }

    /* --- web search --- */
    if (path.startsWith("/recommendations/search-web")) {
      const q = params.query || "AI";
      // 尝试调用真实后端 API
      return fetch(`/api/recommendations/search-web?query=${encodeURIComponent(q)}`)
        .then(resp => resp.ok ? resp.json() : null)
        .then(data => {
          if (data && data.success) return data;
          // 后端不可用时返回 mock 数据
          return ok({
            analysis: "基于关键词「" + q + "」的搜索结果（本地模式）",
            items: [
              { title: q + " 入门教程", description: "一个高质量的 " + q + " 学习资源集合", stars: 1200, difficulty: "intermediate", days: 7, url: "https://github.com/search?q=" + encodeURIComponent(q) },
              { title: q + " 实战项目", description: "包含多个 " + q + " 实际应用案例", stars: 850, difficulty: "advanced", days: 14, url: "https://github.com/topics/" + encodeURIComponent(q.toLowerCase()) },
            ],
            next_action: "可以选择保存到灵感池进一步研究",
          });
        })
        .catch(() => ok({
          analysis: "基于关键词「" + q + "」的搜索结果（本地模式）",
          items: [
            { title: q + " 入门教程", description: "一个高质量的 " + q + " 学习资源集合", stars: 1200, difficulty: "intermediate", days: 7, url: "https://github.com/search?q=" + encodeURIComponent(q) },
            { title: q + " 实战项目", description: "包含多个 " + q + " 实际应用案例", stars: 850, difficulty: "advanced", days: 14, url: "https://github.com/topics/" + encodeURIComponent(q.toLowerCase()) },
          ],
          next_action: "可以选择保存到灵感池进一步研究",
        }));
    }

    return Promise.resolve(fail("NOT_FOUND", `未知路径: ${path}`));
  },

  /** POST 请求 */
  post(path, body = {}) {
    const db = _load();

    /* --- create project --- */
    if (path === "/projects") {
      const now = new Date().toISOString();
      const p = {
        id: db.nextProjectId++,
        title: body.title || "未命名项目",
        slug: (body.title || "untitled").toLowerCase().replace(/\s+/g, "-"),
        description: body.description || "",
        category: body.category || "exploration",
        status: "planning",
        progress_pct: 0,
        priority: body.priority || "medium",
        repo_url: null,
        tags: body.tags || [],
        total_milestones: 0,
        completed_milestones: 0,
        start_date: null,
        target_date: null,
        created_at: now,
        updated_at: now,
      };
      db.projects.push(p);
      _save();
      return Promise.resolve(ok(p));
    }

    /* --- AI check (mock) --- */
    const aiCheckMatch = path.match(/^\/projects\/(\d+)\/ai-check$/);
    if (aiCheckMatch) {
      const id = parseInt(aiCheckMatch[1]);
      const p = db.projects.find(x => x.id === id);
      if (!p) return Promise.resolve(fail("NOT_FOUND", "项目不存在"));
      return Promise.resolve(ok({
        analysis: `项目「${p.title}」当前进度 ${p.progress_pct}%，已完成 ${p.completed_milestones}/${p.total_milestones} 个里程碑。整体进展顺利，建议继续保持当前节奏。`,
        new_files: [],
        new_modules: [],
        updates: [],
        next_action: "建议继续推进当前进行中的模块",
      }));
    }

    /* --- generate recommendations (mock) --- */
    if (path === "/recommendations/generate") {
      const count = body.count || 5;
      const titles = [
        "Transformer 在超声信号处理中的应用",
        "基于 Diffusion Model 的缺陷图像生成",
        "FEM 求解器自适应网格细化策略",
        "Pygame 游戏性能优化最佳实践",
        "RAG 系统在技术文档检索中的应用",
      ];
      for (let i = 0; i < Math.min(count, titles.length); i++) {
        db.recommendations.push({
          id: db.nextRecId++,
          title: titles[i],
          description: `由 AI 生成的探索方向：${titles[i]}。`,
          source_type: "system_generated",
          relevance_score: +(0.6 + Math.random() * 0.3).toFixed(2),
          difficulty_level: ["intermediate", "advanced"][Math.floor(Math.random() * 2)],
          estimated_days: 7 + Math.floor(Math.random() * 14),
          tags: ["AI-generated"],
          reference_links: [],
          prerequisite_knowledge: [],
          category: "research",
          is_pinned: false,
          is_dismissed: false,
        });
      }
      _save();
      return Promise.resolve(ok({ generated_count: Math.min(count, titles.length) }));
    }

    /* --- create recommendation (from web search save) --- */
    if (path === "/recommendations") {
      const r = {
        id: db.nextRecId++,
        title: body.title || "未命名推荐",
        description: body.description || "",
        source_type: "manual",
        relevance_score: 0.7,
        difficulty_level: body.difficulty_level || "intermediate",
        estimated_days: body.estimated_days || 7,
        tags: body.tags || [],
        reference_links: body.reference_links || [],
        prerequisite_knowledge: body.prerequisite_knowledge || [],
        category: body.category || "other",
        is_pinned: false,
        is_dismissed: false,
      };
      db.recommendations.push(r);
      _save();
      return Promise.resolve(ok(r));
    }

    /* --- outline (mock) --- */
    const outlineMatch = path.match(/^\/recommendations\/(\d+)\/outline$/);
    if (outlineMatch) {
      const id = parseInt(outlineMatch[1]);
      const r = db.recommendations.find(x => x.id === id);
      const title = r ? r.title : "推荐项目";
      return Promise.resolve(ok({
        outline: `# ${title}\n\n## 1. 背景与目标\n- 明确研究动机\n- 定义关键指标\n\n## 2. 技术方案\n- 选型与对比\n- 架构设计\n\n## 3. 实施步骤\n- 第一阶段：原型验证 (1-2 周)\n- 第二阶段：核心开发 (2-4 周)\n- 第三阶段：测试优化 (1 周)\n\n## 4. 预期成果\n- 可运行的 demo\n- 性能对比报告\n- 技术文档`,
      }));
    }

    /* --- convert recommendation to project --- */
    const convertMatch = path.match(/^\/recommendations\/(\d+)\/convert-project$/);
    if (convertMatch) {
      const id = parseInt(convertMatch[1]);
      const r = db.recommendations.find(x => x.id === id);
      if (!r) return Promise.resolve(fail("NOT_FOUND", "推荐不存在"));

      const now = new Date().toISOString();
      const p = {
        id: db.nextProjectId++,
        title: r.title,
        slug: r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        description: r.description || "",
        category: "exploration",
        status: "planning",
        progress_pct: 0,
        priority: "medium",
        repo_url: null,
        tags: r.tags || [],
        total_milestones: 0,
        completed_milestones: 0,
        start_date: null,
        target_date: null,
        created_at: now,
        updated_at: now,
      };
      db.projects.push(p);
      _save();
      return Promise.resolve(ok({ project: p }));
    }

    return Promise.resolve(fail("NOT_FOUND", `未知路径: ${path}`));
  },

  /** PATCH 请求 */
  patch(path, body = {}) {
    const db = _load();

    /* --- update project --- */
    const projMatch = path.match(/^\/projects\/(\d+)$/);
    if (projMatch) {
      const id = parseInt(projMatch[1]);
      const p = db.projects.find(x => x.id === id);
      if (!p) return Promise.resolve(fail("NOT_FOUND", "项目不存在"));
      const fields = ["title", "description", "category", "status", "priority", "progress_pct",
        "completed_milestones", "total_milestones", "tags", "start_date", "target_date", "is_pinned"];
      for (const k of fields) {
        if (body[k] !== undefined) p[k] = body[k];
      }
      p.updated_at = new Date().toISOString();
      _save();
      return Promise.resolve(ok(p));
    }

    /* --- update recommendation --- */
    const recMatch = path.match(/^\/recommendations\/(\d+)$/);
    if (recMatch) {
      const id = parseInt(recMatch[1]);
      const r = db.recommendations.find(x => x.id === id);
      if (!r) return Promise.resolve(fail("NOT_FOUND", "推荐不存在"));
      if (body.is_pinned !== undefined) r.is_pinned = body.is_pinned;
      if (body.is_dismissed !== undefined) r.is_dismissed = body.is_dismissed;
      _save();
      return Promise.resolve(ok(r));
    }

    return Promise.resolve(fail("NOT_FOUND", `未知路径: ${path}`));
  },

  /** DELETE 请求 */
  del(path) {
    const db = _load();

    const projMatch = path.match(/^\/projects\/(\d+)$/);
    if (projMatch) {
      const id = parseInt(projMatch[1]);
      const idx = db.projects.findIndex(x => x.id === id);
      if (idx === -1) return Promise.resolve(fail("NOT_FOUND", "项目不存在"));
      db.projects.splice(idx, 1);
      _save();
      return Promise.resolve(ok({ deleted: id }));
    }

    const recMatch = path.match(/^\/recommendations\/(\d+)$/);
    if (recMatch) {
      const id = parseInt(recMatch[1]);
      const idx = db.recommendations.findIndex(x => x.id === id);
      if (idx === -1) return Promise.resolve(fail("NOT_FOUND", "推荐不存在"));
      db.recommendations.splice(idx, 1);
      _save();
      return Promise.resolve(ok({ deleted: id }));
    }

    return Promise.resolve(fail("NOT_FOUND", `未知路径: ${path}`));
  },
};

window.api = api;
