import type { SkillGroup, ToolItem } from '../types'

export const TOOLS: ToolItem[] = [
  {
    id: 'ark-cli',
    name: 'ark-cli',
    tagline: {
      zh: '零第三方依赖的火山方舟 Seedance / Seedream 出片控制台与无限画布',
      en: 'Zero-Dependency Volcengine Seedance / Seedream Studio Console & Infinite Canvas',
    },
    status: { zh: '已开源 · 主力自用', en: 'Open Source · Daily Driver' },
    category: { zh: 'AI 创作工作台', en: 'AI Creation Studio' },
    stack: ['Node.js (Zero Deps)', 'Vanilla HTML/CSS/JS', 'Volcengine SigV4', 'ffprobe', 'Seedance 2.5', 'Seedream 5.0'],
    metrics: [
      { label: { zh: '运行依赖', en: 'Runtime Deps' }, value: '0 npm pkgs' },
      { label: { zh: '离线自检', en: 'Offline Tests' }, value: { zh: '34 项断言', en: '34 Assertions' } },
      { label: { zh: '多供应商', en: 'Canvas & Batch' }, value: { zh: '无限画布 + 批处理', en: 'Canvas + Batch' } },
    ],
    screenshot: './media/images/ark-seedream-ui.webp',
    secondaryScreenshot: './media/images/ark-greenscreen-preset.webp',
    screenshotAspect: 'wide',
    repoUrl: 'https://github.com/Mooo70/ark-cli',
    problem: {
      zh: '官方网页控制台无法做批量多模型横评、缺少前置防呆预检与费用透明度，且每次切模型都要反复核对参数和防重复扣费。',
      en: 'Official web consoles lacked multi-model A/B comparison, preflight media validation, clear draft-vs-final pricing, and idempotent polling against accidental double-billing.',
    },
    architecture: {
      zh: '坚持零外部依赖原则，用 `node:crypto` 手写火山签名 v4 直查余额与免费额度；前后端共享 `normalizeVideoOptions` 单一真相源；打通 CLI + 本地单页控制台 + `/canvas` 节点无限画布（支持尾帧续拍、断线按任务 ID 恢复轮询、项目工作区与批量执行）。',
      en: 'Built with zero npm dependencies using hand-rolled `node:crypto` Volcengine SigV4, shared `normalizeVideoOptions` truth source across CLI & Web UI, `/canvas` node graph with last-frame continuation, crash-safe task polling, and batch workspaces.',
    },
    pitfalls: [
      {
        title: { zh: 'API 费用防误扣纪律', en: 'Anti-Double-Charge Guardrail' },
        symptom: { zh: '网络波动或重启页面时若重发 POST 建任务请求会导致重复计费', en: 'Retrying POST task creation on network jitter causes silent double charges' },
        fix: { zh: '严禁自动重试 POST，仅允许重试 GET 轮询；页面刷新只按已落盘任务 ID 恢复查询', en: 'Forbade POST retries completely; allowed GET polling retries only and persisted task IDs for crash recovery' },
      },
      {
        title: { zh: '两段式样片 720p 回落陷阱', en: 'Two-Stage Draft 720p Fallback Trap' },
        symptom: { zh: '`--draft` 固定出 480p，转正式片若忘显式传 `-R 1080p` 会默认回落 720p 白花钱', en: 'Converting a 480p `--draft` without explicit `-R 1080p` silently downgraded to 720p' },
        fix: { zh: '界面显式拆解样片与正式片费用，并由共享校验层锁定升级分辨率参数', en: 'Exposed explicit draft vs. final cost breakdown and locked target resolution in the shared validator' },
      },
      {
        title: { zh: '端口冲突静默 +1 连错旧进程', en: 'Silent Port Increment Drift' },
        symptom: { zh: '重复双击启动脚本会自动占新端口，导致用户连到旧代码实例', en: 'Re-launching bumped port +1 silently, confusing active instances' },
        fix: { zh: '检测 `5299` 已有 `ark` 实例时直接复用并展示 `pid` 与启动时间', en: 'Detected existing `ark` server on port `5299`, reused it, and displayed `pid` + uptime' },
      },
    ],
  },
  {
    id: 'toona-app',
    name: 'Toona Android App',
    tagline: {
      zh: '手机本地运行的 5 平台视频/图集下载器（服务海内外爆款素材拆解 SOP）',
      en: 'On-Device 5-Platform Video & Carousel Downloader App for Global Content Research',
    },
    status: { zh: '已开源 · 真机运行', en: 'Open Source · On-Device' },
    category: { zh: '移动端素材工具', en: 'Mobile Research Tool' },
    stack: ['Kotlin', 'Jetpack Compose', 'Chaquopy (Python 3.12)', 'yt-dlp', 'Android MediaMuxer'],
    metrics: [
      { label: { zh: '覆盖平台', en: 'Platforms' }, value: { zh: '5 大平台', en: '5 Platforms' } },
      { label: { zh: '云端依赖', en: 'Cloud Server' }, value: { zh: '0 (纯端侧)', en: '0 (On-Device)' } },
      { label: { zh: '取消响应', en: 'Cancel Latency' }, value: '0.2s' },
    ],
    screenshot: './media/images/tool-toona-app.webp',
    screenshotAspect: 'phone',
    repoUrl: 'https://github.com/Mooo70/Toona',
    problem: {
      zh: '日常刷抖音、小红书、B站、Instagram、YouTube 收集海外与国内爆款参考素材时，第三方解析网站广告多、限画质、图集散乱且有隐私风险。',
      en: 'Collecting reference reels/carousels across Douyin, Xiaohongshu, Bilibili, Instagram & YouTube via shady web parsers suffers ads, low bitrate, and privacy leaks.',
    },
    architecture: {
      zh: '完全端侧运行，无云端服务器：Kotlin + Jetpack Compose 负责原生体验与 MediaStore 相册写入，通过 Chaquopy 17.2 在 Android 16 真机内嵌 Python 3.12 解析层，并用 Android 原生 `MediaExtractor + MediaMuxer` 无损合流（无需打包庞大的 FFmpeg）。',
      en: '100% local on Android 16: Kotlin/Compose UI + MediaStore gallery saving backed by embedded Python 3.12 (Chaquopy 17.2) and native `MediaExtractor + MediaMuxer` lossless muxing (no heavy bundled FFmpeg).',
    },
    pitfalls: [
      {
        title: { zh: 'B 站 PC 链接 mcdn 超时卡死', en: 'Bilibili mcdn Timeout Fix' },
        symptom: { zh: 'yt-dlp 默认选非标准端口 mcdn 线路导致手机读超时且取消卡顿', en: 'Default mcdn routes timed out on mobile and hung cancellation' },
        fix: { zh: '捕获已签名 WBI playinfo 并保留 backupUrl 优先 HTTPS 重试；取消时主动关流，响应压到 0.2s', en: 'Captured signed WBI playinfo with HTTPS backupUrl failover and active stream abort (0.2s cancel)' },
      },
      {
        title: { zh: 'Instagram VP9 封装必败的务实取舍', en: 'Pragmatic Instagram VP9 Fallback' },
        symptom: { zh: 'IG 1080p DASH 为 VP9+AAC，Android 原生 MediaMuxer 无法封装 VP9 到 MP4', en: 'IG 1080p DASH uses VP9+AAC, unsupported by Android MediaMuxer MP4 container' },
        fix: { zh: '不盲目塞入几十 MB 的 FFmpeg，务实切回已合并单文件 progressive MP4 先保证稳定可用', en: 'Avoided bloating APK with FFmpeg and switched to reliable progressive single-file MP4' },
      },
      {
        title: { zh: '上游 Skill 只读隔离与 SHA-256 基线', en: 'Upstream Skill Isolation' },
        symptom: { zh: '移动端魔改解析逻辑容易反向污染 PC 端通用下载 Skill', en: 'Mobile tweaks risked breaking desktop video-download-pipeline Skill' },
        fix: { zh: '严格隔离上游 `D:\\Skills\\video-download-pipeline` 只读不改，用 SHA-256 基线校验边界', en: 'Kept upstream Skill strictly read-only, enforced with SHA-256 baseline verification' },
      },
    ],
  },
  {
    id: 'watch-to-action',
    name: 'Watch to Action',
    tagline: {
      zh: '本地优先的视频 → Whisper 转写 → 关键帧防幻觉校验 → 结构化 Obsidian 笔记系统',
      en: 'Local-First Video → Whisper ASR → Keyframe Anti-Hallucination → Obsidian Note Pipeline',
    },
    status: { zh: 'V0.1 端到端稳定', en: 'V0.1 Production Active' },
    category: { zh: '知识沉淀流水线', en: 'Knowledge Pipeline' },
    stack: ['Python 3.11 (Stdlib)', 'Local Whisper ASR', 'FFmpeg Keyframes', 'JSON Schema', 'Obsidian MD'],
    metrics: [
      { label: { zh: '核心流程', en: 'CLI Stages' }, value: 'doctor/prepare/finalize' },
      { label: { zh: '单元测试', en: 'Unit Tests' }, value: '9/9 Pass' },
      { label: { zh: '防幻觉设计', en: 'Anti-Hallucination' }, value: { zh: '视觉帧+证据分级', en: 'Visual + Evidence' } },
    ],
    screenshotAspect: 'terminal',
    problem: {
      zh: '刷到干货 AI 视频总是“收藏吃灰”，而只靠语音转写总结视频又经常出现同音字幻觉、漏看画面贴纸/UI 细节、甚至把低水视频强行注水成笔记。',
      en: 'Bookmarked AI tutorials gather dust, while transcript-only summaries hallucinate homophones, miss on-screen overlays/UI details, and pad low-value videos.',
    },
    architecture: {
      zh: '纯 Python 标准库编写 `wta.py`，串联下载验收 → 本机 Whisper 分段转写 → FFmpeg 抽关键帧 → 强约束 `analysis.schema.json` → 预览并写入 `D:\\Toona_Base\\Watch to Action\\Video Notes`，打通“刷到好视频 → 可执行选题/技能迭代”的闭环。',
      en: 'Pure Python stdlib pipeline (`wta.py`) chaining verified download → local Whisper chunked ASR → FFmpeg keyframes → strict `analysis.schema.json` → dry-run preview & Obsidian Markdown output.',
    },
    pitfalls: [
      {
        title: { zh: '反幻觉双模态核验机制', en: 'Multimodal Anti-Hallucination Design' },
        symptom: { zh: '纯语音转写把画面核心金句错听成同音字，且容易把博主口述数据当事实', en: 'Audio-only ASR misheard key phrases and treated unverified creator claims as facts' },
        fix: { zh: '强制 Agent 逐张查验 `frames/` 关键帧，严格区分「作者声称 vs 画面实证」，允许标 `worth_keeping: false` 拒收水货', en: 'Mandated visual frame inspection, separated "creator claim vs. verified evidence", and added `worth_keeping: false` rejection' },
      },
      {
        title: { zh: 'Windows 沙箱与编码容错兜底', en: 'Windows Encoding & Resume Resilience' },
        symptom: { zh: '子进程 stdout 编码异常导致 JSON 解析中断、白跑下载', en: 'Subprocess stdout encoding quirks broke JSON parsing mid-run' },
        fix: { zh: '增加已下载媒体扫描兜底与 `resume` 断点恢复命令，单元测试改用工作区可控目录绕开 ACL 异常', en: 'Added downloaded-media scan fallback, `resume` command, and workspace-local temp dir for clean ACL testing' },
      },
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: { zh: '跨 Agent 记忆与元技能', en: 'Cross-Agent Memory & Meta Skills' },
    count: 5,
    items: [
      { name: 'obsidian-context-os', custom: true, desc: { zh: '读写 Obsidian 跨 Agent 个人上下文、项目卡与技能树', en: 'Read/write Obsidian personal context hub across agents' } },
      { name: 'prompt-skill', custom: true, desc: { zh: '两段式元技能生成器，把成熟工作流固化为 SKILL.md', en: 'Meta-skill compiler turning proven workflows into SKILL.md' } },
      { name: 'project-handoff', desc: { zh: '单项目对话切换时自动维护 AGENTS.md 与 worklog', en: 'Single-project handoff via AGENTS.md & worklog' } },
      { name: 'recall-prior-work', desc: { zh: '新会话自动核对端口、进程与 git 现场状态', en: 'Verify live ports, processes & git state on cold start' } },
      { name: 'hindsight-coding-agent', desc: { zh: '长程编程记忆检索与经验复用配置', en: 'Long-horizon coding memory integration' } },
    ],
  },
  {
    name: { zh: 'AIGC 视频创作与素材管线', en: 'AIGC Video & Media Pipelines' },
    count: 4,
    items: [
      { name: 'character-turnaround-sheet', custom: true, desc: { zh: '双模式角色锁定（四视图 / 大头照+全身照）防漂移', en: 'Dual-mode character anchor (4-view / Head+Full-Body)' } },
      { name: 'video-download-pipeline', custom: true, desc: { zh: '多平台视频下载、画质字幕控制与媒体验收', en: 'Multi-platform media downloader & verification pipeline' } },
      { name: 'byted-ark-seedance-pe', desc: { zh: '粗糙创意一键改写为 Seedance 工程化结构提示词', en: 'Rewrite rough briefs into structured Seedance prompts' } },
      { name: 'byted-ark-seedance-guide', desc: { zh: '火山方舟 Seedance 官方参数、计费与排错手册', en: 'Official Seedance API spec, pricing & troubleshooting' } },
    ],
  },
  {
    name: { zh: '求职文档与知识解析', en: 'Career Docs & Knowledge Parsing' },
    count: 3,
    items: [
      { name: 'jd-resume-tailor', custom: true, desc: { zh: '输入岗位 JD 保留原版式定向改写简历并导出 docx/pdf', en: 'Tailor resume to any JD preserving exact layout (docx/pdf)' } },
      { name: 'ppt-master', desc: { zh: 'AI 驱动可编辑 PPTX 生成与视觉重构工作流', en: 'Editable PPTX generation & visual refinement' } },
      { name: 'xaction-markitdown', desc: { zh: 'PDF/Word/PPT/音视频多格式转 Markdown 入库', en: 'Convert multi-format docs into clean Markdown' } },
    ],
  },
]
