import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/candle-${name}.webp`,
  caption: { zh, en },
})

export const FILM_CANDLE: PortfolioProject = {
  id: 'candle',
  title: { zh: '《烛火未灭》暗黑哥特水粉动画短片', en: 'Before the Candle Dies — Gothic Gouache Animation' },
  subtitle: {
    zh: '41.5 秒单场景悬疑反转 · 法式无描边水粉 × HappyWan 1.0 三段连戏 × 123.7 BPM 精确卡点',
    en: '41.5s single-location twist · Lineless French gouache × HappyWan 1.0 3-clip continuity × 123.7 BPM beat sync',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 风格化动画短片', en: 'AIGC Stylized Animation' },
  period: '2026.12',
  role: {
    zh: '独立导演与制作 · 剧本反转、法式水粉美术设定、节拍拆解、HappyWan 生成与后期卡点合片',
    en: 'Solo Director & Producer · Story Twist, Gouache Art Direction, Beat Mapping, HappyWan Generation & Compositing',
  },
  cover: './media/posters/candle-cover-en.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '哥特动画 · 42s', en: 'Gothic Film · 42s' },
  tags: ['HappyWan 1.0', 'Nano Banana 3', 'Ark Studio', '123.7 BPM', '法式水粉', '悬疑反转'],
  metrics: [
    { value: '41.5s', label: { zh: '1080p / 24fps 单场景闭环', en: '1080p / 24fps Single-Location Arc' } },
    { value: '3 段 + 1 帧', label: { zh: 'HappyWan 连戏 + 钴蓝冲击帧', en: 'HappyWan Clips + Impact Frame' } },
    { value: '123.7 BPM', label: { zh: '实测波形精确帧卡点', en: 'Waveform-Locked Beat Cuts' } },
  ],
  background: {
    zh: '女猎手潜入寂静的哥特教堂，误以为黑袍教徒与黑鸦正在举行邪教祭祀，果断捏熄中央白蜡烛并在第一重重拍爆点将其悉数斩散。然而落地黑袍骤然瘪成空衣——他们原是跪守封印的“守墓人”。最后一缕青烟散尽同拍，远端钴蓝玫瑰彩窗轰然皲裂，黑暗深渊睁开苍白巨眼，猎人瞬间明白自己亲手熄灭了镇压封印。全片采用法式无描边水粉手绘风格，依托自研 Ark Studio 工作台调用阿里云百炼 HappyWan 1.0 完成 3 段单场景纵深连戏，并与《Iron Cathedral》123.7 BPM 实测波形逐帧咬合。',
    en: 'A silver-haired hunter infiltrates a silent gothic cathedral, mistaking robed figures and ravens around a lone white candle for a dark ritual. She pinches out the flame and cuts them down on the musical drop—only to watch their robes collapse into empty cloth. They were guardians keeping a seal alive. As the final wisp of smoke vanishes, the cobalt stained-glass rose window shatters and colossal abyssal eyes open behind the altar. Produced in lineless French gouache via my custom Ark Studio workbench calling DashScope HappyWan 1.0 across three continuous shots synced frame-by-frame to Iron Cathedral (123.7 BPM).',
  },
  productionProcess: [
    {
      title: { zh: '实测配乐波形与 24fps 节拍地图', en: 'Waveform Beat Mapping at 24 fps' },
      detail: {
        zh: '先对 45 秒配乐《Iron Cathedral》做逐帧波形拆解，锁定 123.7 BPM 下的关键戏剧拍点：8.10s–9.80s 1.70 秒骤停静音真空带（捏熄蜡烛）、9.85s 核爆 Drop（反相冲击帧破阵）、19.10s 二次重锤与 33.05s 彩窗碎裂反转重击。',
        en: 'Analyzed the 45-second score Iron Cathedral frame-by-frame at 123.7 BPM, locking key dramatic beats: the 1.70s silence drop (8.10–9.80s), 9.85s impact drop, 19.10s second slam, and 33.05s stained-glass twist hit.',
      },
      tools: ['Iron Cathedral.wav', 'Python / 波形拆解'],
    },
    {
      title: { zh: '统一法式无描边水粉美术资产', en: 'Unified Lineless French Gouache Assets' },
      detail: {
        zh: '锁定灰冷教堂石墙、纯黑剪影与电光钴蓝三色体系，产出笔触参考、白发女猎手头身设定、无面黑袍教徒、黑鸦、教堂纵深空镜、钴蓝反相冲击帧及彩窗碎裂巨眼反转关键帧。',
        en: 'Locked a palette of cool gothic stone, graphic black silhouettes and electric cobalt blue across style references, hunter head/body sheets, faceless cultists, ravens, cathedral layout, cobalt impact frame and shattered-altar keyframe.',
      },
      tools: ['Nano Banana 3', '风格锚定 / Style Lock'],
    },
    {
      title: { zh: 'Ark Studio × HappyWan 1.0 三段单场景连戏', en: 'Three-Clip Continuity via Ark Studio & HappyWan 1.0' },
      detail: {
        zh: '全程不切外部场景，沿「教堂入口 → 中央烛台 → 远端彩窗圣坛」一条纵深动线，通过自研工作台调用 HappyWan 1.0 生成 Clip 1（10s）、Clip 2（16s）、Clip 3（15s），以前段末帧连戏图锁定空间透视与角色一致。',
        en: 'Maintained one continuous spatial axis from entrance to candle to altar across three HappyWan 1.0 clips (10s, 16s, 15s) dispatched from Ark Studio, chaining each clip’s end frame to preserve perspective and character identity.',
      },
      tools: ['Ark Studio 工作台', '阿里云百炼 · HappyWan 1.0'],
    },
    {
      title: { zh: '冲击帧硬卡与终版 1080p 成片合成', en: 'Impact-Frame Sync & 1080p Master Export' },
      detail: {
        zh: '在 9.85s 爆点精确插入 10 帧钴蓝反相冲击帧承接清场动势，对三段视频做精确裁切、声画对齐与 v2 终版精修，导出 41.5 秒 1080p / 24fps 成片，并同步制作中文 3:4 与英文 9:16 海报封面。',
        en: 'Inserted a 10-frame inverted cobalt impact cut at the 9.85s drop, tightened timing across all three clips into the 41.5s 1080p/24fps v2 master, and delivered Chinese 3:4 and English 9:16 release posters.',
      },
      tools: ['FFmpeg / 剪辑合片', '中英文封面包装'],
    },
  ],
  achievements: [
    {
      title: { zh: '40 秒内跑通完整“误杀守墓人”悬疑反转', en: 'Complete Mystery Twist in 40 Seconds' },
      detail: {
        zh: '无一句台词，全靠蜡烛熄灭、黑袍瘪成空衣与彩窗巨眼睁开三组强视觉信息完成叙事反转。',
        en: 'Zero dialogue—visual cues alone (extinguished flame, collapsing empty robes, awakening abyssal eyes) deliver the full twist.',
      },
    },
    {
      title: { zh: '多厂商工作台实战落地验证', en: 'Real-World Validation of Multi-Provider Ark Studio' },
      detail: {
        zh: '直接用新接入阿里云百炼的 Ark Studio 工作台驱动 HappyWan 1.0 完成全片三段长镜头生成，验证了跨模型生产链路。',
        en: 'Produced all three long takes directly through Ark Studio’s newly integrated DashScope HappyWan 1.0 adapter.',
      },
    },
    {
      title: { zh: '末帧连戏 + 冲击帧稳住单场景空间', en: 'End-Frame Chaining & Impact-Frame Precision' },
      detail: {
        zh: '通过 Clip 1 / Clip 2 末帧参考与统一教堂空镜透视，避免多段生成跳景，同时用 10 帧反相冲击帧放大重拍爆发力。',
        en: 'Chained end-frame references with a locked cathedral perspective to eliminate jump cuts while amplifying the drop with a 10-frame impact flash.',
      },
    },
  ],
  video: {
    src: './media/videos/candle-web-v1.mp4',
    previewSrc: './media/videos/candle-preview-v1.mp4',
    hlsSrc: './media/streams/candle-v1/master.m3u8',
    poster: './media/posters/candle.webp',
    aspect: '16:9',
    duration: '00:42',
    caption: { zh: '《烛火未灭》完整成片 v2 · 1080p 24fps', en: 'Before the Candle Dies — Complete Film v2' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 角色与阵营设定', en: '01 / Character & Faction Sheets' },
      title: { zh: '白发银链女猎手 × 无面黑袍守墓人', en: 'Silver-Chained Hunter × Faceless Guardians' },
      description: {
        zh: '采用大头照与全身照分离锁定女猎手面部与风衣轮廓，搭配无面黑袍教徒与黑鸦资产，在法式无描边水粉笔触下保持极高剪影辨识度。',
        en: 'Separated head and full-body references lock the hunter’s likeness and silhouette alongside faceless robed guardians and ravens in crisp gouache brushwork.',
      },
      layout: 'grid',
      images: [
        asset('hunter-head', '女猎手面部特写 · 身份锚定参考', 'Hunter Close-Up · Facial Identity Anchor'),
        asset('hunter-body', '女猎手全身设定 · 黑风衣与银链刃', 'Hunter Full-Body · Trench Coat & Silver Chain'),
        asset('cultist', '无面黑袍教徒 · 实为镇压封印的守墓人', 'Faceless Cultists · Secret Guardians of the Seal'),
        asset('raven', '黑鸦群演 · 与黑袍共同营造误导悬念', 'Ravens · Visual Misdirection Ensemble'),
      ],
    },
    {
      eyebrow: { zh: '02 / 空间与反转关键帧', en: '02 / Cathedral Space & Twist Keyframes' },
      title: { zh: '从寂静哥特圣堂，到钴蓝彩窗碎裂的终极反转', en: 'From Silent Cathedral to the Shattered-Glass Twist' },
      description: {
        zh: '全片锁定单一教堂纵深空间：开场空镜锚定石柱与中央白烛，9.85s 爆点插入钴蓝反相冲击帧，33.05s 切入彩窗皲裂与深渊巨眼关键帧收束悬念。',
        en: 'One locked cathedral axis carries the entire story: the empty hall establishes depth, the cobalt impact frame hits at 9.85s, and the shattered-altar keyframe delivers the 33.05s twist.',
      },
      layout: 'grid',
      images: [
        asset('cathedral', '教堂纵深空镜 · 全片单场景空间锚点', 'Cathedral Establishing View · Single-Location Anchor'),
        asset('keyframe', '9.85s 核爆 Drop · 全屏钴蓝反相冲击帧', '9.85s Drop · Full-Screen Cobalt Impact Frame'),
        asset('altar', '33.05s 反转关键帧 · 彩窗碎裂与深渊巨眼睁开', '33.05s Twist Keyframe · Shattered Window & Abyssal Eyes'),
        asset('style', '法式无描边水粉笔触参考 · 统一全片质感', 'Lineless French Gouache Brushwork Reference'),
      ],
    },
    {
      eyebrow: { zh: '03 / 三段连戏锚点', en: '03 / Multi-Clip Continuity Anchors' },
      title: { zh: '末帧承接，把三段 HappyWan 生成缝成一条纵深动线', en: 'Chaining Three HappyWan Clips into One Continuous Arc' },
      description: {
        zh: '提取 Clip 1 与 Clip 2 的末帧作为下一段参考图输入，确保清场动作与空袍倒地的光影、人物站位与教堂纵深无缝衔接。',
        en: 'End frames extracted from Clip 1 and Clip 2 feed directly into the next generation pass, preserving lighting, blocking and architectural continuity.',
      },
      layout: 'grid',
      images: [
        asset('clip1-end', 'Clip 1 末帧连戏图 · 承接 9.85s 爆点后清场', 'Clip 1 End-Frame Reference · Bridges into Combat'),
        asset('clip2-end', 'Clip 2 末帧连戏图 · 承接空袍坍塌与终极反转', 'Clip 2 End-Frame Reference · Bridges into the Twist'),
      ],
    },
    {
      eyebrow: { zh: '04 / 发布包装', en: '04 / Release Artwork' },
      title: { zh: '一支白烛、破碎彩窗与深渊凝视，浓缩为 3:4 电影海报', en: 'Candle, Shattered Glass & Abyssal Gaze in One Poster' },
      description: {
        zh: '英文版 3:4 电影海报（BEFORE THE CANDLE DIES · THE FLAME WAS THE SEAL）将手执微燃白烛的白发女猎手与风衣下方的哥特圣堂、破碎钴蓝彩窗及深渊巨眼并置，直接点明“烛火即是封印”的核心反转。',
        en: 'The English 3:4 theatrical poster (BEFORE THE CANDLE DIES · THE FLAME WAS THE SEAL) juxtaposes the silver-haired hunter holding the lit candle against the cathedral nave and awakening eyes beneath her coat, distilling the core twist.',
      },
      layout: 'portrait-split',
      images: [{ src: './media/posters/candle-cover-en.webp', caption: { zh: '《烛火未灭》英文版 3:4 电影海报 · 864 × 1152', en: 'Before the Candle Dies · English 3:4 Poster · 864 × 1152' } }],
    },
  ],
  credits: [
    { label: { zh: '创作与导演', en: 'Created & Directed by' }, value: { zh: '被叫醒的装睡人 / 孟赛', en: 'Sai Meng / 被叫醒的装睡人' } },
    { label: { zh: '美术与视频生成', en: 'Art & Video Generation' }, value: { zh: 'Nano Banana 3（角色/场景/关键帧）；阿里云百炼 HappyWan 1.0（通过自研 Ark Studio 调用）', en: 'Nano Banana 3 (assets & keyframes); DashScope HappyWan 1.0 via Ark Studio' } },
    { label: { zh: '配乐与后期', en: 'Music & Post-Production' }, value: { zh: '《Iron Cathedral》（123.7 BPM）；Python 波形节拍拆解 + FFmpeg / 剪辑精确卡点', en: 'Iron Cathedral (123.7 BPM); Python beat mapping + FFmpeg compositing' } },
    { label: { zh: '交付与网页预览', en: 'Master & Web Preview' }, value: { zh: '成片：1920 × 1080 / 24fps / H.264，41.50s；网页：480p/720p 自适应 HLS + 360p 悬停预览', en: 'Master: 1920 × 1080 / 24 fps / H.264, 41.50s; web: adaptive 480p/720p HLS + 360p hover preview' } },
  ],
  gallery: [],
}
