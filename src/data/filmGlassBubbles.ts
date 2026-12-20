import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/glass-bubbles-${name}.webp`,
  caption: { zh, en },
})

export const FILM_GLASS_BUBBLES: PortfolioProject = {
  id: 'glass-bubbles',
  title: { zh: '《琉璃泡泡》油画棒绘本风动画短片', en: 'Glass Bubbles — Oil-Pastel Animated Short' },
  subtitle: {
    zh: '24 秒竖屏治愈寓言 · 粗粝油画棒牛皮纸画风 × Kling 4.5 首尾双锁两段连戏 × 华尔兹配乐版',
    en: '24s vertical oil-pastel fable · Kraft-paper crayon texture × Kling 4.5 first/last-frame chaining × Storybook Waltz score',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 风格化动画短片', en: 'AIGC Stylized Animation' },
  period: '2026.12',
  role: {
    zh: '独立导演与制作 · 绘本故事脚本、油画棒风格锚定、Kling 4.5 首尾双锁生成、帧精确去重合片与配乐混音',
    en: 'Solo Director & Producer · Fable Concept, Oil-Pastel Style Anchor, Kling 4.5 Generation, Frame-Exact Assembly & Mixing',
  },
  cover: './media/posters/glass-bubbles-cover-en.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '油画棒短片 · 24s', en: 'Oil-Pastel Short · 24s' },
  tags: ['Kling 4.5 Preview', 'Nano Banana 3', '油画棒绘本', '9:16 竖屏', '480p→1080p', 'FFmpeg'],
  metrics: [
    { value: '24s', label: { zh: '1080p / 24fps 中文水印配乐版', en: '1080p / 24fps Scored Final' } },
    { value: '2 段', label: { zh: '首尾双锁 + 实拍尾帧接力', en: 'Dual-Locked End-Frame Clips' } },
    { value: '574 帧', label: { zh: '固定牛皮纸舞台零漂移合片', en: 'Zero-Drift Fixed-Stage Cut' } },
  ],
  background: {
    zh: '一张纯平暖燕麦粗纹牛皮纸上，一只炭黑色油画棒小火龙一心想吹出肥皂泡，却两次被自己的喷火天性搞砸——第一根塑料泡泡棒瞬间焦黑，第二根也在一个喷火大喷嚏中彻底化作灰烬。就在它熏黑脸颊委屈瘫坐时，一只老工匠的旧皮手套温柔伸入画框，替它拂去黑灰、收走碎渣，并递上一根吹玻璃铁管。小火龙不再压抑天性，全力喷火吹出漫天发光的彩色琉璃泡泡——原来不是你做错了，只是你还没找到属于你的那根管子。',
    en: 'On a single flat sheet of warm oatmeal kraft paper, a chubby charcoal-black baby dragon tries to blow soap bubbles—only for its fiery nature to melt the first plastic wand and sneeze the second into ashes. As it slumps in defeat with a soot-smudged snout, a craftsman’s worn leather-gloved hand enters the frame, wipes away the soot, clears the ashes, and hands over a glassblower’s iron blowpipe. Letting its flame roar free, the little dragon fills the sky with luminous colored glass bubbles—turning its flaw into its gift.',
  },
  productionProcess: [
    {
      title: { zh: '锁定油画棒牛皮纸画风与固定平面舞台', en: 'Lock Oil-Pastel Kraft-Paper Style & Flat Stage' },
      detail: {
        zh: '用 Nano Banana 3 确立粗粝厚涂油画棒、干性粉彩颗粒与暖燕麦牛皮纸底色，严格限定纯平二维静止机位与上方三分之二大面积留白，确保全片无三维透视穿帮，像一本被翻活的欧洲独立绘本。',
        en: 'Anchored thick oil-pastel grain and warm oatmeal kraft paper in Nano Banana 3 with a strictly locked flat 2D camera and generous negative space above, keeping the entire short feeling like a hand-drawn European picture book.',
      },
      tools: ['Nano Banana 3', 'StyleAnchor_D 风格锚定'],
    },
    {
      title: { zh: '首尾关键帧四联设计与情感反转闭环', en: 'Four-Beat Keyframe Arc & Emotional Turn' },
      detail: {
        zh: '预先绘制开场举棒、熏黑泄气瘫坐、吹出漫天琉璃球与怀抱琉璃球四张核心关键帧，把“两次失败 → 温柔接纳 → 天赋绽放”的情绪转折全部浓缩进干净的角色肢体与纸面道具变化中。',
        en: 'Designed four core keyframes—opening bubble wand, soot-smudged slump, glass-blowing climax, and hugging a glowing orb—encoding the entire failure-to-acceptance arc through silhouette and minimal props.',
      },
      tools: ['KF01–KF04 关键帧体系', '9:16 竖屏构图'],
    },
    {
      title: { zh: 'Kling 4.5 首尾双锁生成与实拍尾帧接力', en: 'Kling 4.5 Dual-Locked Clips & End-Frame Relay' },
      detail: {
        zh: '采用 480p 样片验证喜剧节奏与表演弹性，满意后一键 1080p 升清：Clip 1（12s）首尾锁死从开场到熏黑泄气，再无损截取 Clip 1 实拍尾帧作 Clip 2 首帧接力至吹出琉璃球，生成端严禁 BGM 与字幕以保留纯物理拟音。',
        en: 'Validated comedic timing in 480p drafts before 1080p upscaling in Kling 4.5 Preview: Clip 1 (12s) bridges the opening to the soot-smudged slump, then its exact extracted end frame feeds Clip 2 to preserve grain and blocking while keeping native foley BGM-free.',
      },
      tools: ['Kling 4.5 Preview', '480p Draft → 1080p'],
    },
    {
      title: { zh: '帧精确去重合片、华尔兹配乐与水印包装', en: 'Frame-Exact Assembly, Waltz Score & Watermark' },
      detail: {
        zh: '编写 `build_final_cut.py` 精确去除 Clip 1/Clip 2 接缝重复静止帧（574 帧 / 23.92s），在音频接缝做 0.05s 交叉淡化与片尾 0.35s 风铃淡出，叠加原创配乐《Storybook Waltz》与暖炭棕底部纸边水印，并产出英文 3:4 影展风海报。',
        en: 'Wrote `build_final_cut.py` to strip duplicate seam frames (574 frames / 23.92s), crossfade audio across the cut with a gentle 0.35s bell fade-out, mix in the Storybook Waltz score with a paper-edge watermark, and package with an English 3:4 festival poster.',
      },
      tools: ['Python / FFmpeg', 'Storybook Waltz.wav'],
    },
  ],
  achievements: [
    {
      title: { zh: '无一句台词，24 秒讲完治愈系成长寓言', en: 'Wordless 24-Second Healing Fable' },
      detail: {
        zh: '全片仅靠塑料棒焦黑化灰、老工匠轻拭鼻尖与铁管吹出琉璃球三组视觉动作，完成极具共鸣的“天生缺陷变成专属天赋”叙事反转。',
        en: 'Pure visual storytelling—melted plastic, a gentle wipe of soot, and glowing glass orbs—delivers an emotional twist without a single spoken word.',
      },
    },
    {
      title: { zh: '粗粝油画棒与牛皮纸肌理全程零漂移', en: 'Rock-Solid Oil-Pastel & Paper Grain Stability' },
      detail: {
        zh: '通过纯平静止机位约束、实拍尾帧接力与去重帧精确合片，让炭黑小火龙体型、牛皮纸底纹和蜡笔抖动质感跨段浑然一体。',
        en: 'Combining a locked flat stage, extracted end-frame chaining and frame-exact seam trimming keeps the charcoal dragon and paper texture seamlessly consistent.',
      },
    },
    {
      title: { zh: '物理拟音与华尔兹配乐的细腻听觉融合', en: 'Tactile Foley Blended with a Gentle Waltz' },
      detail: {
        zh: '保留泡泡破裂、喷火喷嚏、皮手套轻抚与琉璃风铃等干脆拟音，再以《Storybook Waltz》轻盈托底，放大绘本动画的温暖治愈感。',
        en: 'Blends crisp native foley—bubble pops, fiery sneezes, leather scuffs and glass chimes—with Storybook Waltz for a warm theatrical finish.',
      },
    },
  ],
  video: {
    src: './media/videos/glass-bubbles-web-v1.mp4',
    previewSrc: './media/videos/glass-bubbles-preview-v1.mp4',
    hlsSrc: './media/streams/glass-bubbles-v1/master.m3u8',
    poster: './media/posters/glass-bubbles.webp',
    aspect: '9:16',
    duration: '00:24',
    caption: { zh: '《琉璃泡泡》中文水印配乐版 · 1080p 24fps', en: 'Glass Bubbles — Scored Final · 1080p 24fps' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 核心关键帧四联', en: '01 / Core Keyframe Arc' },
      title: { zh: '从两次喷火翻车，到吹出漫天发光琉璃球', en: 'From Fiery Mishaps to Luminous Glass Bubbles' },
      description: {
        zh: '四张关键帧串联起完整情感曲线：开场跃跃欲试举起泡泡棒、两次失败熏黑泄气瘫坐、接过吹玻璃铁管全力喷火吹出彩色琉璃球，以及怀抱琉璃球的温暖概念延展。',
        en: 'Four keyframes map the complete emotional arc: eager opening with a plastic wand, soot-smudged slump after two fiery mishaps, blowing radiant glass orbs through the iron pipe, and a warm concept beat hugging a glowing sphere.',
      },
      layout: 'grid',
      images: [
        asset('kf01', 'KF01 · 段1 开场首帧：举起浅蓝塑料泡泡棒跃跃欲试', 'KF01 · Opening Frame: Eagerly Holding the Bubble Wand'),
        asset('kf02', 'KF02 · 段1 尾帧：两次喷火化灰后熏黑圆脸委屈瘫坐', 'KF02 · Clip 1 End: Soot-Smudged & Defeated Beside Ashes'),
        asset('kf03', 'KF03 · 画风锚点与段2 尾帧：全力喷火吹出漫天彩色琉璃球', 'KF03 · Style Anchor & Climax: Blowing Luminous Glass Bubbles'),
        asset('kf04', 'KF04 · 概念延展关键帧：怀抱发光琉璃球满足微笑', 'KF04 · Concept Beat: Embracing a Glowing Glass Orb'),
      ],
    },
    {
      eyebrow: { zh: '02 / 实拍尾帧连戏锚点', en: '02 / Real End-Frame Continuity' },
      title: { zh: '无损截取实拍尾帧接力，锁住牛皮纸底纹与小龙站位', en: 'Extracted End Frames Lock Paper Grain & Blocking' },
      description: {
        zh: 'Clip 1 升清 1080p 后直接截取最后一帧作为 Clip 2 的首帧输入，避免设计稿与实拍帧之间的细微明暗与位置偏差；合片脚本自动裁除接缝重复静止帧，实现零顿挫衔接。',
        en: 'The exact final frame of the 1080p Clip 1 master feeds directly into Clip 2, preventing subtle lighting or silhouette shifts while the assembly script strips duplicate seam frames.',
      },
      layout: 'grid',
      images: [
        asset('clip1-end', 'Clip 1 实拍尾帧 · 作为段2 首帧承接老工匠皮手套入画', 'Clip 1 Real End Frame · Feeds the Leather-Glove Entrance'),
        asset('clip2-end', 'Clip 2 实拍尾帧 · 1080p 成片高潮定格，五彩琉璃球飘升', 'Clip 2 Real End Frame · 1080p Climax with Floating Glass Orbs'),
      ],
    },
    {
      eyebrow: { zh: '03 / 发布包装', en: '03 / Release Artwork' },
      title: { zh: '暗夜蓝底衬起炽热琉璃球，凝练影展级绘本海报', en: 'Festival-Style Oil-Pastel Poster in Deep Twilight Blue' },
      description: {
        zh: '采用英文版 3:4 影展风电影海报《GLASS BUBBLES — BORN FROM A SPARK》：深靛蓝夜空衬托炭黑小火龙仰望巨大发光油画棒琉璃球的瞬间，点题“生于火星的奇迹”。',
        en: 'Features the English 3:4 festival poster (GLASS BUBBLES — BORN FROM A SPARK): against deep twilight indigo, the tiny charcoal dragon reaches toward a giant luminous oil-pastel orb born from its own spark.',
      },
      layout: 'portrait-split',
      images: [
        {
          src: './media/posters/glass-bubbles-cover-en.webp',
          caption: { zh: '《琉璃泡泡》英文版 3:4 电影海报 · 864 × 1152', en: 'Glass Bubbles · English 3:4 Poster · 864 × 1152' },
        },
      ],
    },
  ],
  credits: [
    { label: { zh: '创作与导演', en: 'Created & Directed by' }, value: { zh: '被叫醒的装睡人 / 孟赛 · 绘本剧本、美术设定、帧精确合片与配乐混音', en: 'Sai Meng / 被叫醒的装睡人 · Story, Art Direction, Assembly & Mixing' } },
    { label: { zh: '美术锚定与关键帧', en: 'Style Anchor & Keyframes' }, value: { zh: 'Nano Banana 3（油画棒牛皮纸风格锚点、KF01–KF04 与影展风海报）', en: 'Nano Banana 3 (oil-pastel style anchor, KF01–KF04 & festival poster)' } },
    { label: { zh: 'AI 影像生成', en: 'AI Video Generation' }, value: { zh: '快手可灵 Kling 4.5 Preview（两段首尾双锁 480p 样片 → 1080p 升清，原生拟音）', en: 'Kling 4.5 Preview (2 dual-locked clips, 480p drafts to 1080p with native foley)' } },
    { label: { zh: '配乐与后期合片', en: 'Score & Post Assembly' }, value: { zh: '《Storybook Waltz》；Python / Pillow / FFmpeg（`build_final_cut.py` 574 帧精确合片与水印）', en: 'Storybook Waltz; Python, Pillow & FFmpeg (`build_final_cut.py` 574-frame assembly)' } },
    { label: { zh: '交付与网页预览', en: 'Master & Web Delivery' }, value: { zh: '成片：1072 × 1888 / 24fps / H.264，23.92s；网页：480p/720p 自适应 HLS + 静音悬停预览', en: 'Master: 1072 × 1888 / 24 fps / H.264, 23.92s; web: adaptive 480p/720p HLS + silent hover preview' } },
  ],
  gallery: [],
}
