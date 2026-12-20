import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/crimson-thief-${name}.webp`,
  caption: { zh, en },
})

export const FILM_CRIMSON_THIEF: PortfolioProject = {
  id: 'crimson-thief',
  title: { zh: '《红裙大盗》暗夜都市追逐动画短片', en: 'The Crimson Thief — Midnight Heist Animation' },
  subtitle: {
    zh: '38 秒无描边水粉追逐短片 · Kling 4.5 Preview 480p 抽卡升清 × 4 段实拍尾帧连戏 × Lyria 原创配乐对白避让',
    en: '38s lineless gouache heist chase · Kling 4.5 Preview 480p-to-1080p workflow × 4-clip end-frame continuity × Lyria score with dialogue ducking',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 风格化动画短片', en: 'AIGC Stylized Animation' },
  period: '2026.12',
  role: {
    zh: '独立导演与制作 · 九层水粉提示词体系、角色道具锁定、Kling 4.5 分段升清、帧级接缝车速匹配与配乐混音',
    en: 'Solo Director & Producer · 9-Layer Gouache Prompting, Asset Locking, Kling 4.5 Upscaling, Frame-Exact Speed Matching & Mixing',
  },
  cover: './media/posters/crimson-thief-cover.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '中印英字 · 38s', en: 'Subtitled Final · 38s' },
  tags: ['Kling 4.5 Preview', 'Nano Banana 3', 'Google Lyria', '无描边水粉', '480p→1080p', 'FFmpeg'],
  metrics: [
    { value: '38s', label: { zh: '1080p / 24fps 最终配乐成片', en: '1080p / 24fps Final Master' } },
    { value: '4 段', label: { zh: 'Kling 4.5 实拍尾帧无缝连戏', en: 'Kling 4.5 End-Frame Continuity' } },
    { value: '912 帧', label: { zh: '接缝去重 + 车速匹配精剪', en: 'De-Duplicated & Speed-Matched Cut' } },
  ],
  background: {
    zh: '深夜博物馆展厅中，身着高饱和深红长裙的女盗取走硕大红宝石，被黑风衣侦探正面撞破。全片在 38 秒内一气呵成完成“展厅撞破 → 石柱大厅跃上玻璃穹顶 → 灰调现代都市楼顶追逐惊起鸽群 → 飞跃高架列车隐入巨幅海报”的完整暗夜追逐与悬念收尾。视觉上采用无描边复古欧洲社论水粉平涂风格，全片色盘严格克制在雾灰、灰蓝与炭黑，让唯一的高饱和深红始终聚焦在女盗长裙与右手宝石上。',
    en: 'Inside a darkened museum gallery, a thief in a vivid crimson dress claims a palm-sized ruby just as a trench-coated detective closes in. Across 38 seamless seconds, the chase vaults from the gallery to the glass dome ribs, across rain-gray modern rooftops scattering pigeons, and past an elevated night train before she vanishes into a giant poster. Rendered in lineless European editorial gouache, the entire palette stays muted in fog gray, slate blue, and charcoal so crimson belongs exclusively to her dress and the gem in her right hand.',
  },
  productionProcess: [
    {
      title: { zh: '无描边水粉画风锚定与角色道具三件套', en: 'Lineless Gouache Anchor & Locked Asset Trio' },
      detail: {
        zh: '先通过两轮风格测试锁定哑光水粉平涂、纸面颗粒与“雾灰夜色 + 唯一深红”规则，再在 Nano Banana 3 中分别定稿红裙女盗（平刘海短发 + 几何化脸型 + 高开衩长裙）、黑风衣侦探（无饱和色剪影 + 敞领白衬衫）与方形块面星芒红宝石，确保跨段身份与道具零漂移。',
        en: 'Locked matte lineless gouache, paper grain, and the crimson-only accent rule across two style-test rounds, then finalized character and prop sheets in Nano Banana 3 for the thief, detective, and faceted ruby to prevent cross-clip identity drift.',
      },
      tools: ['Nano Banana 3', '风格锚点 / 角色道具锁定'],
    },
    {
      title: { zh: '九层作者式导演提示词与 480p 样片先行', en: '9-Layer Director Prompts & 480p Draft-to-1080p' },
      detail: {
        zh: '放弃机械式短提示词，采用「首帧继承 → 美术/色彩/笔触/角色锁定 → 逐秒分镜 → 声音设计 → 负向约束」九层结构驱动 Kling 4.5 Preview。每段均先以 480p 样片低成本抽卡验证动作、台词与构图，满意后再升清 1080p，大幅压低试错成本。',
        en: 'Built a 9-layer prompt architecture—first-frame inheritance, style/color/character locks, second-by-second blocking, sound design, and explicit no-BGM/no-subtitle constraints—for Kling 4.5 Preview, validating every sequence in 480p drafts before 1080p upscaling.',
      },
      tools: ['Kling 4.5 Preview', '480p Draft → 1080p Upscale'],
    },
    {
      title: { zh: '四段实拍尾帧连戏与帧级车速匹配精剪', en: '4-Clip End-Frame Chaining & Speed-Matched Cut' },
      detail: {
        zh: 'Clip 1 用展厅首帧与穹顶尾帧跨空间过渡，Clip 2–4 均截取上段 1080p 实拍尾帧作下段首帧消除色温与姿态跳变；合片时逐帧剔除 Clip 3/4 开头 2 帧重复静止帧、剪除 Clip 4 局部变形段，并对 Clip 4 宽景列车段做 2.4× 抽帧加速（16px/帧）以无缝衔接 Clip 3 车速，最终定格 912 帧 / 38.00 秒。',
        en: 'Bridged gallery to glass dome via first/last frames in Clip 1, then chained extracted 1080p end frames across Clips 2–4. In post, stripped duplicate static frames at cut points, excised a brief Clip 4 warp, and sped up Clip 4’s wide train shot by 2.4× (16 px/frame) to match Clip 3’s velocity at an exact 912 frames (38.00s).',
      },
      tools: ['实拍尾帧连戏', 'FFmpeg / Python 帧级精剪'],
    },
    {
      title: { zh: 'Lyria 原创配乐与 VAD 自动对白避让混音', en: 'Google Lyria Score & VAD Dialogue Ducking' },
      detail: {
        zh: '生成视频时全段强制“无背景音乐、无字幕”以保留干净的英文对白与动作音效；后期接入 Google Lyria 原创配乐《Midnight Heist》，通过 Silero VAD 定位五处英文对白区间，在 -13 dB 基础配乐层上额外平滑避让 -7 dB 并做 2 kHz 宽频让位，无损直通视频流导出 -22.58 LUFS 成片。',
        en: 'Kept all four generated clips BGM-free and subtitle-free to preserve clean English dialogue and foley. Layered the Google Lyria score Midnight Heist at -13 dB with Silero VAD-driven -7 dB ducking across five dialogue cues and a 2 kHz EQ pocket, exporting at -22.58 LUFS with stream-copied video.',
      },
      tools: ['Google Lyria', 'Silero VAD / 混音脚本'],
    },
  ],
  achievements: [
    {
      title: { zh: '用单一饱和色法则建立高辨识度电影视觉', en: 'Instant Visual Identity via Single-Accent Color Discipline' },
      detail: {
        zh: '全片取消警报红灯与杂色招牌，将高饱和深红严格限定在红裙与红宝石上，在雾灰都市夜色中形成极强视觉引导与复古动画质感。',
        en: 'Eliminated competing red alarms and neon signs so saturated crimson belongs exclusively to the thief’s dress and ruby against a fog-gray nocturnal skyline.',
      },
    },
    {
      title: { zh: '跨段实拍尾帧 + 帧级车速匹配消除 AI 拼接感', en: 'Seamless 4-Clip Stitching with Velocity Matching' },
      detail: {
        zh: '不仅用实拍尾帧保证接缝色温与构图连续，更在后期量化测量列车横移像素速度（16px/帧）并对 Clip 4 做 2.4× 局部重定时，彻底消除切镜减速与停顿。',
        en: 'Paired extracted end-frame chaining with quantitative motion-speed matching (16 px/frame across the Clip 3–4 train cut) to eliminate both pause frames and abrupt deceleration.',
      },
    },
    {
      title: { zh: '原声对白与原创 BGM 的自动化精混闭环', en: 'Automated Dialogue-Preserving Score Mixing' },
      detail: {
        zh: '完整保留 Kling 4.5 原生英文对白与脚步、风声、鸽群音效，通过 VAD 自动避让与频段让位脚本将 Lyria 配乐自然融入，实现零削波电影级听感。',
        en: 'Preserved native Kling 4.5 English dialogue and foley untouched while blending the Lyria score via automated VAD ducking and spectral carving with zero clipping.',
      },
    },
  ],
  video: {
    src: './media/videos/crimson-thief-web-v2.mp4',
    previewSrc: './media/videos/crimson-thief-preview-v2.mp4',
    hlsSrc: './media/streams/crimson-thief-v2/master.m3u8',
    poster: './media/posters/crimson-thief.webp',
    aspect: '16:9',
    duration: '00:38',
    caption: { zh: '《红裙大盗》英文字幕中文水印版 v2 · 1080p 24fps', en: 'The Crimson Thief — English-Subtitled Final v2 · 1080p 24fps' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 角色与道具设定', en: '01 / Character & Prop Sheets' },
      title: { zh: '红裙女盗、黑风衣侦探与唯一红宝石三件套锁定', en: 'Locked Trio: The Thief, Detective & Faceted Ruby' },
      description: {
        zh: '在 Nano Banana 3 中分别锁定无描边几何水粉造型：女盗以齐刘海短发与高开衩深红长裙构成全片唯一亮色；侦探以无内部线条的黑风衣与敞领白衬衫退入暗调剪影；红宝石以方形切面与大号米白星芒作为跨段手持道具锚点。',
        en: 'Finalized in Nano Banana 3 with zero outlines: the bob-haired thief in a high-slit crimson dress as the lone saturated accent, the trench-coated detective reduced to crisp charcoal planes and a white collar, and a palm-sized star-glinting ruby anchored to her right hand.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('thief', '红裙女盗终版设定 · 齐刘海短发与无描边深红长裙', 'The Thief · Bob Hair & Lineless Crimson Dress'),
        asset('detective', '黑风衣侦探终版设定 · 灰黑剪影与敞领白衬衫', 'The Detective · Charcoal Trench & White Collar'),
        asset('gemstone', '红宝石道具终版设定 · 方形块面与多角米白星芒', 'The Ruby · Faceted Crimson Block & Star Glint'),
      ],
    },
    {
      eyebrow: { zh: '02 / 风格锚点与关键帧设计', en: '02 / Style Anchor & Keyframes' },
      title: { zh: '从博物馆展厅到玻璃穹顶，再跃向灰调现代都市楼顶', en: 'From Museum Gallery to Glass Dome & Nocturnal Rooftops' },
      description: {
        zh: '以第 2 轮水粉夜戏测试图为画风锚点，依次绘制展厅开场首帧、穹顶举宝石对峙尾帧以及灰调都市夜景楼顶关键帧，先在静帧阶段把光影冷暖过渡与空间纵深彻底定死。',
        en: 'Anchored to the locked night-gouache style test, three bespoke keyframes establish the spatial arc—from the warm gallery theft to the cool glass-dome standoff and out onto gray nocturnal city rooftops.',
      },
      layout: 'grid',
      images: [
        asset('style', '画风锚点 · 雾灰蓝夜戏水粉平涂与纸面颗粒', 'Style Anchor · Fog-Gray Night Gouache & Paper Grain'),
        asset('gallery', '段1 开场首帧 · 博物馆展厅取走红宝石瞬间', 'Clip 1 Opening Keyframe · Gallery Ruby Heist'),
        asset('dome', '段1 尾帧设计 · 玻璃穹顶钢肋高举红宝石对峙', 'Clip 1 End Keyframe · Glass Dome Standoff'),
        asset('rooftop', '段2 尾帧设计 · 灰调现代都市夜景楼顶奔逃', 'Clip 2 Target Keyframe · Nocturnal Rooftop Escape'),
      ],
    },
    {
      eyebrow: { zh: '03 / 四段实拍尾帧连戏', en: '03 / Real End-Frame Continuity' },
      title: { zh: '直接抽取上段 1080p 实拍尾帧，把四段生成缝成一气呵成的追逐', en: 'Chaining Extracted 1080p End Frames Across All Four Clips' },
      description: {
        zh: '为避免设计图与生成画面之间的细微色温及衣摆差异，Clip 2、Clip 3 与 Clip 4 均直接截取前一段 1080p 定稿的最后一帧作为首帧输入，配合后期去重与车速匹配，让全片四段过渡顺滑无跳变。',
        en: 'To eliminate subtle color and silhouette drift between concept art and rendered footage, Clips 2–4 each start from the exact final frame of the previous 1080p master clip, followed by frame-exact cut de-duplication and train-speed matching.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('clip1-end', 'Clip 1 实拍尾帧 · 承接段2 穹顶脱身与跃向楼顶', 'Clip 1 Real End Frame · Bridges into Rooftop Escape'),
        asset('clip2-end', 'Clip 2 实拍尾帧 · 承接段3 都市奔跃与鸽群惊起', 'Clip 2 Real End Frame · Bridges into Pigeon Scatter'),
        asset('clip3-end', 'Clip 3 实拍尾帧 · 承接段4 高架列车与海报隐入', 'Clip 3 Real End Frame · Bridges into Train & Poster Finale'),
      ],
    },
    {
      eyebrow: { zh: '04 / 发布包装', en: '04 / Release Artwork' },
      title: { zh: '以《沙丘》式宏大尺度与香槟金标题，凝练暗夜盗影海报', en: 'Monumental Cinema Poster in Gouache & Champagne Gold' },
      description: {
        zh: '采用英文版 3:4 电影海报《THE CRIMSON THIEF — SHE WAS NEVER THERE》：前景巨幅女盗手持星芒红宝石，深红裙摆横贯暗夜高楼与玻璃穹顶之上，远端桥面孤立的黑风衣侦探剪影点出全片猫鼠追逐与“她从未存在过”的悬念余韵。',
        en: 'Features the English 3:4 theatrical poster (THE CRIMSON THIEF — SHE WAS NEVER THERE): the towering thief and sweeping crimson fabric frame the distant glass dome and lone detective silhouette, distilling the entire midnight chase into a single monumental image.',
      },
      layout: 'portrait-split',
      images: [
        {
          src: './media/posters/crimson-thief-cover.webp',
          caption: { zh: '《红裙大盗》英文版 3:4 电影海报 · 1086 × 1448', en: 'The Crimson Thief · English 3:4 Poster · 1086 × 1448' },
        },
      ],
    },
  ],
  credits: [
    { label: { zh: '创作与导演', en: 'Created & Directed by' }, value: { zh: '被叫醒的装睡人 / 孟赛 · 全流程导演、美术设定、帧级精剪与混音', en: 'Sai Meng / 被叫醒的装睡人 · Directing, Art Direction, Editing & Mixing' } },
    { label: { zh: '视觉设定与关键帧', en: 'Visual Development & Keyframes' }, value: { zh: 'Nano Banana 3（画风锚点、角色道具三件套与多段关键帧）', en: 'Nano Banana 3 (style anchor, character/prop sheets & keyframes)' } },
    { label: { zh: 'AI 影像生成', en: 'AI Video Generation' }, value: { zh: '快手可灵 Kling 4.5 Preview（4 段 480p 样片验证 → 1080p 升清，原生英文对白与音效）', en: 'Kling 4.5 Preview (4 clips, 480p drafts to 1080p with native English dialogue & SFX)' } },
    { label: { zh: '配乐与后期混音', en: 'Music & Post Mixing' }, value: { zh: 'Google Lyria 原创配乐《Midnight Heist》；Silero VAD 自动对白避让 + Python / FFmpeg 912 帧精剪', en: 'Google Lyria original score Midnight Heist; Silero VAD dialogue ducking + Python/FFmpeg 912-frame cut' } },
    { label: { zh: '交付与网页预览', en: 'Master & Web Delivery' }, value: { zh: '成片：1888 × 1072 / 24fps / H.264，38.00s；网页：480p/720p 自适应 HLS + 360p 静音悬停预览', en: 'Master: 1888 × 1072 / 24 fps / H.264, 38.00s; web: adaptive 480p/720p HLS + silent 360p hover preview' } },
  ],
  gallery: [],
}
