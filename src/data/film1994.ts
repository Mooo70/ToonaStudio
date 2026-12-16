import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/199-4-${name}.webp`,
  caption: { zh, en },
})

// Based on the creator's production record and the project's archived assets.
export const FILM_1994: PortfolioProject = {
  id: '199-4',
  title: { zh: '《199.4》美式公路叙事短片', en: '199.4 — A Salt-Flats Short Film' },
  subtitle: {
    zh: '一辆老车、一场三十年前的赌约 · 从剧本与视觉开发到 77 秒完整成片',
    en: 'An aging muscle car, a thirty-year-old promise · From script and visual development to a 77-second film',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 叙事短片', en: 'AIGC Narrative Film' },
  period: '2026.12',
  role: { zh: '独立制作 · 创意、剧本、分镜、视觉、AI 生成与后期统筹', en: 'Solo Creator · Story, Directing, Visual Development, AI Generation & Post-Production' },
  cover: './media/posters/199-4-cover.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '叙事短片 · 77s', en: 'Narrative · 77s' },
  tags: ['Seedance 2.5', 'Seedream / GPT-Image / Nano Banana', 'CapCut', 'Codex', 'Lyria'],
  metrics: [
    { value: '77s', label: { zh: '完整叙事成片', en: 'Complete Narrative Film' } },
    { value: '6', label: { zh: '分段生成与连续剪辑', en: 'Generated Sequences' } },
    { value: '12', label: { zh: '从立项到发布的制作环节', en: 'Production Steps' } },
  ],
  background: {
    zh: '65 岁的汉克驾驶锈红色 77 号赛车驶上 Bonneville 盐湖，想兑现三十年前与妻子立下的 200 MPH 赌约。最终的 199.4 MPH，比约定差了 0.6，也成为片名与情绪落点。我独立统筹创意、剧本、导演分镜、视觉设定、AI 影像生成、剪辑、视效、声音和发布物料，并用 AI 工具辅助各阶段制作。以下过程结合制作记录、实际参考资产和成片画面，展示这部短片如何逐步完成。',
    en: 'Sixty-five-year-old Hank takes his rusty number 77 car onto the Bonneville Salt Flats to honor a 200 mph promise made to his wife thirty years earlier. The final 199.4 mph result—0.6 short—becomes both the title and the emotional resolution. I led the production from concept, script and storyboards through visual development, AI footage, editing, VFX, sound and release artwork, using AI tools throughout. The case study connects my production record with the actual references and film frames.',
  },
  productionProcess: [
    {
      title: { zh: '立项、剧本与导演分镜', en: 'Concept, Script & Storyboards' },
      detail: {
        zh: '从《八秒》的叙事获得灵感，与 Gemini 推敲故事、台词和双时间线；再用 Antigravity 辅助拆镜，安排起跑、加速、回忆、副驾揭示与结尾，控制每个切点向观众释放的信息。',
        en: 'Inspired by Eight Seconds, I developed the story, dialogue and two timelines with Gemini. Antigravity helped break the script into shots, shaping what the audience learns at the start, during acceleration, in the flashback, at the passenger-seat reveal and in the ending.',
      },
      tools: ['Gemini', 'Antigravity'],
    },
    {
      title: { zh: '角色、赛车与场景资产', en: 'Characters, Car & Scene Assets' },
      detail: {
        zh: '比较三种生图模型的角色方案，分别锁定老年汉克、年轻汉克和妻子；建立赛车三视图、左舵座舱和道具参考。车库从 2.39:1 扩到 16:9 时，只延展上下画面，保护人物、腕巾与原有光色。',
        en: 'Compared character studies from three image models, then established older Hank, young Hank and his wife alongside car, cabin and prop references. For the garage’s 2.39:1-to-16:9 expansion, I extended only the top and bottom to protect the faces, scarf, poses and lighting.',
      },
      tools: ['Seedream', 'GPT-Image', 'Nano Banana'],
    },
    {
      title: { zh: '六段生成、选片与剪辑', en: 'Six Sequences, Selection & Editing' },
      detail: {
        zh: '按分镜生成 Clip 1–6，先用样片确认动作、构图与连续性，再处理选定画面。粗剪先保证故事可读，精剪重点调整 Clip 2→3 的现实/回忆切换，以及加速段和副驾遗物的停留时间。',
        en: 'Generated Clip 1–6 from the storyboard, using drafts to check motion, framing and continuity before refining selected footage. The rough cut established a readable story; later passes focused on the Clip 2-to-3 flashback transition and the balance between acceleration and time to read the passenger-seat details.',
      },
      tools: ['Seedance 2.5', '剪映 / CapCut'],
    },
    {
      title: { zh: '数字视效与声音迭代', en: 'Display VFX & Sound Iteration' },
      detail: {
        zh: '生成时让测速屏保持空白，后期用红色点阵 LED 合成精确读数；调整透视、辉光、位置和缩放关键帧，并逐帧修正偏心、漏显和跳动。声音阶段用 Lyria 做配乐试混，也单独试听妻子笑声作为回忆提示的效果。',
        en: 'Kept speed displays blank during generation, then composited precise red LED readings with perspective, glow, position and scale keyframes, correcting alignment, missing frames and jitter. Sound iterations used Lyria music test mixes and a separately auditioned laugh as a possible flashback cue.',
      },
      tools: ['Codex', '剪映 / CapCut', 'Lyria'],
    },
    {
      title: { zh: '超分、双语字幕与片名包装', en: 'Upscaling, Subtitles & Titles' },
      detail: {
        zh: '先超分画面，再叠加独立字幕轨，避免字幕字形随底片一起处理。对话采用英文在上、中文在下的排版；片头随音乐起势，片尾以呼应的片名字体收束，再切黑场职员表。',
        en: 'Upscaled the footage before adding separate subtitle tracks to preserve letterforms. Dialogue uses English above Chinese. The opening title follows the musical entrance; an echoed closing title resolves the film before the black-screen credits.',
      },
      tools: ['剪映 / CapCut', 'Codex'],
    },
    {
      title: { zh: '封面设计与发布准备', en: 'Cover Design & Release Preparation' },
      detail: {
        zh: '沿用同一辆 77 号车，为盐湖冲刺、车内情感、极简俯拍、赛车档案和后视镜五个方向编写封面提示词，明确参考职责、4:3 构图与标题位置。作品集采用盐湖赛车与大号「199.4」标题的封面。',
        en: 'Reused the number 77 car to write five cover briefs: salt-flat sprint, cabin emotion, minimal overhead, racing archive and rearview mirror. Each specified reference roles, 4:3 composition and title placement. This portfolio uses the salt-flat car artwork with the large 199.4 title.',
      },
      tools: ['Nano Banana 3', '3:4 Poster'],
    },
  ],
  achievements: [
    {
      title: { zh: '让数字和道具承担叙事', en: 'Tell the Story through Numbers & Props' },
      detail: {
        zh: '200 MPH 是目标，199.4 MPH 是结果；0.6 的差值构成克制的告别。红围巾从妻子的手腕转到副驾的骨灰罐，用同一件物件连接两个时空。',
        en: '200 mph is the goal and 199.4 mph the outcome; the 0.6 gap shapes a restrained farewell. The red scarf moves from the wife’s wrist to the urn on the passenger seat, connecting the two timelines through one object.',
      },
    },
    {
      title: { zh: '把参考图拆成明确职责', en: 'Give Every Reference a Clear Role' },
      detail: {
        zh: '面部、服装、车辆轮廓、左舵内饰和时空分别建立基准。年轻回忆的仪表台单独清理黑盒与旧划痕，减少未来道具进入过去场景的风险。',
        en: 'Separated facial identity, wardrobe, car silhouette, left-hand-drive interior and timeline references. Cleaned the flashback dashboard of the modern speed box and aging marks to reduce present-day details leaking into the past.',
      },
    },
    {
      title: { zh: '把可控信息留给后期', en: 'Reserve Precise Information for Post' },
      detail: {
        zh: '测速数字、字幕、音乐与片名分开制作，在统一时间线上对齐。逐帧检查和局部修正替代整段重做，让生成素材进入可编辑、可复盘的制作流程。',
        en: 'Built speed numbers, subtitles, music and titles separately and aligned them on one timeline. Frame-level review and local corrections made generated footage editable and reviewable without rebuilding entire sequences.',
      },
    },
  ],
  video: {
    src: './media/videos/199-4-web-v2.mp4', previewSrc: './media/videos/199-4-preview-v1.mp4', poster: './media/posters/199-4.webp',
    hlsSrc: './media/streams/199-4-v1/master.m3u8',
    aspect: '16:9', duration: '01:17', caption: { zh: '《199.4》完整成片', en: '199.4 — Complete Film' },
  },
  showcase: [
    {
      eyebrow: { zh: '视觉开发 · 多模型探索', en: 'Visual Development · Model Studies' },
      title: { zh: '先比较角色方案，再锁定人物基准', en: 'Compare Character Studies before Locking the Identity' },
      description: {
        zh: '同一份角色设定分别在 GPT-Image、Nano Banana 与 Seedream 中测试，比较骨相、皱纹、服装油污、头盔和护目镜。保留这些探索图，可以说明最终人物参考是如何从多个方案中逐步收敛的。',
        en: 'Tested the same character brief in GPT-Image, Nano Banana and Seedream, comparing facial structure, wrinkles, wardrobe weathering, helmet and goggles. These archived studies show the exploration before the production references were settled.',
      },
      layout: 'grid', imageColumns: 3,
      images: [asset('study-gpt', 'GPT-Image · 汉克角色四视图探索', 'GPT-Image · Hank Character Study'), asset('study-nano', 'Nano Banana · 同设定视觉探索', 'Nano Banana · The Same Character Brief'), asset('study-seedream', 'Seedream · 同设定视觉探索', 'Seedream · The Same Character Brief')],
    },
    {
      eyebrow: { zh: '人物连续性 · 两个时代', en: 'Character Continuity · Two Timelines' },
      title: { zh: '同一个汉克，跨越三十年', en: 'One Hank, Thirty Years Apart' },
      description: {
        zh: '老年汉克、年轻汉克和妻子分别建立面部参考，服装另用全身图锚定。让身份与着装各有职责，再将人物带入座舱和车库，而不是依靠每一镜重新描述一遍人物。',
        en: 'Created separate face references for older Hank, young Hank and his wife, with full-body references handling wardrobe. Separating identity from clothing gave each reference a clear role when placing the characters in the cabin and garage.',
      },
      layout: 'grid', imageColumns: 3,
      images: [asset('older-face', '老年汉克 · 当下时间线面部参考', 'Older Hank · Present-Day Face Reference'), asset('young-face', '年轻汉克 · 回忆时间线面部参考', 'Young Hank · Flashback Face Reference'), asset('wife-face', '妻子 · 回忆时间线面部参考', 'Wife · Flashback Face Reference')],
    },
    {
      eyebrow: { zh: '车辆一致性 · 从设定到镜头', en: 'Vehicle Continuity · Reference to Film' },
      title: { zh: '让不同机位里始终是同一辆 77 号车', en: 'Keep the Same Number 77 Car across Camera Angles' },
      description: {
        zh: '选定赛车三视图后，反复复用锈红漆、银灰补片、手绘车号、进气口和车身轮廓。把设定图与成片前后机位并排，可以直接检查关键外观是否贯穿镜头。',
        en: 'Reused the selected multi-view car reference to carry the rusty red paint, silver repair panels, hand-painted number, intake and body silhouette across shots. The reference and film frames make those continuity checks visible.',
      },
      layout: 'grid', imageColumns: 3,
      images: [asset('car', '实际采用的赛车三视图 · S 版', 'Selected Car Multi-View Reference · S Version'), asset('car-rear', '成片实帧 · 后侧低机位', 'Final Film Frame · Low Rear Angle'), asset('car-front', '成片实帧 · 正面冲刺', 'Final Film Frame · Frontal Sprint')],
    },
    {
      eyebrow: { zh: '时空与道具 · 回忆到现实', en: 'Time & Props · Memory to Present' },
      title: { zh: '用一条红围巾连接两个时空', en: 'Connect Two Timelines with One Red Scarf' },
      description: {
        zh: '车库中鲜红的腕巾，后来缠在副驾黄铜骨灰罐上，成为人物动机的线索。车库画面从约 2.39:1 适配到 16:9 时，限定只延展上下区域，保护人物、姿态、腕巾与原有暖色光线。',
        en: 'The bright scarf on the wife’s wrist later wraps the brass urn, revealing the emotional reason for the run. When adapting the garage reference from roughly 2.39:1 to 16:9, I limited expansion to the top and bottom to protect the characters, poses, scarf and warm lighting.',
      },
      layout: 'grid',
      images: [asset('garage-before', '画幅适配前 · 约 2.39:1 车库参考', 'Before Adaptation · Roughly 2.39:1 Garage Reference'), asset('garage-after', '画幅适配后 · 16:9，补屋梁与发动机舱', 'After Adaptation · 16:9, Extending Beams & Engine Bay'), asset('memory', '成片实帧 · 回忆中手腕上的红围巾', 'Final Film Frame · The Red Scarf in the Memory'), asset('passenger-props', '道具参考 · 头盔、红围巾与黄铜骨灰罐', 'Prop Reference · Helmet, Red Scarf & Brass Urn')],
    },
    {
      eyebrow: { zh: '内饰控制 · 参考图的分工', en: 'Interior Control · Reference Roles' },
      title: { zh: '现实与回忆，使用不同的仪表台参考', en: 'Use Different Dashboard References for Present and Past' },
      description: {
        zh: '左舵座舱全景锁定座椅、方向盘与副驾道具位置；现实仪表台保留旧划痕与黑屏测速盒。回忆段单独准备清理后的仪表参考，去掉后来加装的设备与岁月痕迹，只保留年轻时刻下的「200 MPH」。',
        en: 'The cabin reference fixes the left-hand-drive layout, bench seat and passenger props. The present-day dashboard retains aging and a blank speed box; a separately cleaned flashback reference removes later equipment and weathering while keeping the freshly carved 200 MPH promise.',
      },
      layout: 'grid', imageColumns: 3,
      images: [asset('cabin', '左舵车舱全景 · 空间与道具位置基准', 'Left-Hand-Drive Cabin · Spatial Reference'), asset('dashboard-present', '当下仪表台 · 旧刻痕与黑屏测速盒', 'Present-Day Dashboard · Aging & Blank Speed Box'), asset('dashboard-past', '回忆专用仪表台 · 清理黑盒与旧划痕', 'Flashback Dashboard · Equipment & Aging Removed')],
    },
    {
      eyebrow: { zh: '影像生成 · 样片与选片', en: 'Footage Generation · Drafts & Selection' },
      title: { zh: '把一条故事拆成六段可生成、可剪辑的素材', en: 'Build the Story from Six Editable Sequences' },
      description: {
        zh: '以下为归档的 Clip 1–6 样片截图，展示六段如何各自承担一段叙事任务。先检查动作和镜头，再看相邻段落能否衔接；已经可用的镜头沿用，需要修正的部分单独处理。',
        en: 'These frames come from the archived Clip 1–6 drafts. Each sequence has a distinct story function. I reviewed action and framing within each clip, then checked adjacent cuts, retaining usable footage and revising only the parts that needed work.',
      },
      bullets: [
        { zh: '样片阶段先以 480p 检查构图和动作，再处理选定画面；这里展示的是生成素材，不是最终输出画质。', en: 'Used 480p drafts to check framing and motion before refining selections. These images show generation materials rather than final output quality.' },
        { zh: 'Clip 6 的样片曾从两个版本中拼合可用镜头，避开背景器材和护目镜穿帮；剪辑阶段另行检查 Clip 2→3 的回忆转场。', en: 'The Clip 6 draft combined usable shots from two versions to avoid background equipment and goggle continuity errors. Editing also addressed the Clip 2-to-3 flashback transition.' },
      ],
      layout: 'grid', imageColumns: 3,
      images: [asset('clip-1', 'Clip 1 样片 · 起跑与汉克出场', 'Clip 1 Draft · Starting Line & Hank'), asset('clip-2', 'Clip 2 样片 · 弹射与机械动作', 'Clip 2 Draft · Launch & Mechanical Action'), asset('clip-3', 'Clip 3 样片 · 车库里的赌约', 'Clip 3 Draft · The Garage Promise'), asset('clip-4', 'Clip 4 样片 · 加速压力与副驾揭示', 'Clip 4 Draft · Pressure & Passenger-Seat Reveal'), asset('clip-5', 'Clip 5 样片 · 失速与终点测速', 'Clip 5 Draft · Failure & Final Speed'), asset('clip-6', 'Clip 6 样片 · 头盔与告别', 'Clip 6 Draft · Helmets & Farewell')],
    },
    {
      eyebrow: { zh: '后期视效 · 从空屏到读数', en: 'Post-Production VFX · Blank Screen to Speed Reading' },
      title: { zh: '「199.4」由后期精确控制', en: 'Build the Exact 199.4 Reading in Post' },
      description: {
        zh: '不让生成模型承担精确数字：先准备空白测速牌，再制作独立红色点阵 LED 图层。在剪映中贴合透视和平面位置，调整亮度、辉光与柔焦；镜头前移时，用位置和缩放关键帧跟随屏幕，并逐帧修正偏心、漏显和跳动。',
        en: 'Prepared a blank sign instead of asking the model to render exact digits, then built a separate red dot-matrix layer. In CapCut I aligned perspective and placement, tuned brightness, glow and softness, and used position and scale keyframes for camera movement, checking alignment, missing digits and jitter frame by frame.',
      },
      layout: 'grid', imageColumns: 3,
      images: [asset('sign-blank', '生成参考 · 空白黑屏测速牌', 'Generation Reference · Blank Speed Sign'), asset('led-layer', '后期素材 · 独立点阵 LED 数字图层', 'Post Asset · Separate Dot-Matrix LED Layer'), asset('sign-final', '成片实帧 · 数字合入终点测速牌', 'Final Film Frame · Composited Speed Reading')],
    },
    {
      eyebrow: { zh: '声音、字幕与发布包装', en: 'Sound, Subtitles & Release Artwork' },
      title: { zh: '让声音、字幕与片名在同一条时间线上收束', en: 'Resolve Sound, Subtitles & Titles on One Timeline' },
      description: {
        zh: '围绕 Lyria 配乐《199.4 — The Run》做过试混，试听鼓点起势、回忆段压低音乐和副驾揭示处的留白；妻子笑声也作为回忆提示单独测试。画面先超分，再叠上英文在上、中文在下的字幕。片头片尾呼应同一片名，黑场显示职员表，发布封面沿用相同赛车。',
        en: 'Test mixes around the Lyria track 199.4 — The Run explored the drum entrance, quieter flashback and space for the passenger-seat reveal; a laugh was separately tested as a memory cue. I upscaled the picture before adding English-over-Chinese subtitles, echoed the title at both ends, and carried the same car into the release cover.',
      },
      layout: 'grid',
      images: [asset('subtitle-frame', '成片实帧 · 英文在上、中文在下的独立字幕', 'Final Film Frame · English-over-Chinese Subtitles'), asset('end-credits', '片尾素材 · 黑场职员表与 AI 协作署名', 'End-Credit Asset · Production & AI Collaboration Credits')],
    },
  ],
  credits: [
    { label: { zh: '独立制作', en: 'Independent Production' }, value: { zh: '被叫醒的装睡人 · 全流程统筹与 AI 工具协作', en: '被叫醒的装睡人 · End-to-End Production with AI Assistance' } },
    { label: { zh: '灵感来源', en: 'Inspiration' }, value: { zh: '@人字拖和百达通《八秒》', en: 'Eight Seconds by @人字拖和百达通' } },
    { label: { zh: '创意与剧本', en: 'Concept & Script' }, value: { zh: '被叫醒的装睡人、Gemini', en: '被叫醒的装睡人, Gemini' } },
    { label: { zh: '导演与分镜', en: 'Directing & Storyboards' }, value: { zh: '被叫醒的装睡人、Antigravity', en: '被叫醒的装睡人, Antigravity' } },
    { label: { zh: '视觉与 AI 影像', en: 'Visuals & AI Footage' }, value: { zh: 'Seedream、GPT-Image、Nano Banana、Seedance', en: 'Seedream, GPT-Image, Nano Banana, Seedance' } },
    { label: { zh: '剪辑与视效', en: 'Editing & VFX' }, value: { zh: '被叫醒的装睡人、剪映、Codex', en: '被叫醒的装睡人, CapCut, Codex' } },
    { label: { zh: '声音设计', en: 'Sound Design' }, value: { zh: 'Lyria', en: 'Lyria' } },
  ],
}
