import type { PortfolioProject, ProjectGalleryItem, ProjectVideoEpisode } from '../types'
import { MEOWLOGY_EARLY_EPISODES } from './meowlogyEpisodes'

const image = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/meow-${name}.webp`, caption: { zh, en },
})

const WINTER_EPISODES: ProjectVideoEpisode[] = [
  { id: 'meow-ginkgo', title: { zh: '银杏叶隐身猫', en: 'Ginkgo Leaf Camouflage' }, duration: '00:09', src: './media/videos/meow-ginkgo.mp4', poster: './media/posters/meow-ginkgo.webp', caption: { zh: '秋日篇 · 银杏叶里隐身的小猫队列', en: 'Autumn Series · Kittens Hiding Under Ginkgo Leaves' } },
  { id: 'meow-birthday', title: { zh: '吹生日蜡烛', en: 'Birthday Candle Kittens' }, duration: '00:07', src: './media/videos/meow-birthday.mp4', poster: './media/posters/meow-birthday.webp', caption: { zh: '日常篇 · 五只小猫齐吹生日蜡烛', en: 'Everyday Series · Five Kittens Blowing Out Birthday Candles' } },
  { id: 'meow-coconut', title: { zh: '小猫大青椰', en: 'Coconut Spa Kittens' }, duration: '00:09', src: './media/videos/meow-coconut.mp4', poster: './media/posters/meow-coconut.webp', caption: { zh: '日常篇 · 戴草帽泡在大青椰里的三只小猫', en: 'Everyday Series · Three Kittens Chilling Inside a Fresh Coconut' } },
  { id: 'meow-croissant', title: { zh: '小猫可颂', en: 'Croissant Kittens' }, duration: '00:09', src: './media/videos/meow-croissant.mp4', poster: './media/posters/meow-croissant.webp', caption: { zh: '日常篇 · 掰开酥脆可颂惊现小猫抬头', en: 'Everyday Series · Kittens Peeking Out of a Croissant' } },
  { id: 'meow-fries', title: { zh: '小猫吃薯条', en: 'French Fries Kittens' }, duration: '00:10', src: './media/videos/meow-fries.mp4', poster: './media/posters/meow-fries.webp', caption: { zh: '日常篇 · 薯条盒里的小猫偷吃现场', en: 'Everyday Series · Kittens Snacking on French Fries' } },
  { id: 'meow-slippers', title: { zh: '圣诞棉拖鞋搬运队', en: 'Christmas Slipper Crew' }, duration: '00:09', src: './media/videos/meow-slippers.mp4', poster: './media/posters/meow-slippers.webp', caption: { zh: '冬季篇 · 圣诞棉拖鞋小猫搬运队', en: 'Winter Series · The Christmas Slipper Delivery Crew' } },
  { id: 'meow-tailblanket', title: { zh: '巨型猫尾挡风被', en: 'Snowy Night Tail Blanket' }, duration: '00:11', src: './media/videos/meow-tailblanket.mp4', poster: './media/posters/meow-tailblanket.webp', caption: { zh: '冬季篇 · 大雪深夜的巨型猫尾挡风被', en: 'Winter Series · Giant Cat-Tail Blanket on a Snowy Night' } },
  { id: 'meow-tree', title: { zh: '开灯圣诞树', en: 'Christmas Tree Lights' }, duration: '00:08', src: './media/videos/meow-tree.mp4', poster: './media/posters/meow-tree.webp', caption: { zh: '冬季篇 · 小猫开灯圣诞树', en: 'Winter Series · Kittens & Christmas Tree Lights' } },
  { id: 'meow-gifts', title: { zh: '圣诞送礼小队', en: 'Christmas Gift Crew' }, duration: '00:11', src: './media/videos/meow-gifts.mp4', poster: './media/posters/meow-gifts.webp', caption: { zh: '冬季篇 · 小猫圣诞送礼', en: 'Winter Series · The Christmas Gift Crew' } },
  { id: 'meow-bedtime', title: { zh: '小猫陪睡', en: 'Bedtime Companions' }, duration: '00:10', src: './media/videos/meow-bedtime.mp4', poster: './media/posters/meow-bedtime.webp', caption: { zh: '日常篇 · 小猫陪睡', en: 'Everyday Series · Bedtime Companions' } },
  { id: 'meow-snowman', title: { zh: '小猫堆雪人', en: 'Snowman Helpers' }, duration: '00:12', src: './media/videos/meow-snowman.mp4', poster: './media/posters/meow-snowman.webp', caption: { zh: '冬季篇 · 小猫堆雪人', en: 'Winter Series · Snowman Helpers' } },
  { id: 'meow-jacket', title: { zh: '羽绒服拉链猫猫', en: 'Puffer Jacket Kittens' }, duration: '00:09', src: './media/videos/meow-jacket.mp4', poster: './media/posters/meow-jacket.webp', caption: { zh: '日常篇 · 羽绒服拉链里的小猫', en: 'Everyday Series · Kittens inside a Puffer Jacket' } },
]

const EPISODES = [...WINTER_EPISODES, ...MEOWLOGY_EARLY_EPISODES]

export const MEOWLOGY_PROJECT: PortfolioProject = {
  id: 'meowlogy',
  title: { zh: `Meowlogy · 原创猫咪短片系列（${EPISODES.length} 条精选）`, en: `Meowlogy — Original Cat Short Series (${EPISODES.length} Clips)` },
  subtitle: {
    zh: '日常微缩喜剧、冬季节日与音乐篇 · 从三猫班底到十猫家族与统一服装开发',
    en: 'Miniature everyday comedy, winter stories and music · From a three-cat cast to a ten-character family and shared wardrobe',
  },
  category: 'aigc', categoryLabel: { zh: 'AIGC 原创系列', en: 'Original AIGC Series' },
  period: '2026.11 – 至今',
  role: { zh: '原创系列主理人 · 选题、角色开发、脚本、生成与剪辑', en: 'Series Creator · Concepts, Characters, Scripts, Generation & Editing' },
  cover: './media/posters/meow-croissant.webp',
  badge: { zh: `${EPISODES.length} 条精选 · 持续更新`, en: `${EPISODES.length} Clips · Ongoing Series` },
  tags: ['Original IP', '10-Cat Cast', 'Character Development', 'Seedance', 'Seasonal Stories'],
  metrics: [
    { value: String(EPISODES.length), label: { zh: '已收录视频，可切换观看', en: 'Selected Videos to Watch' } },
    { value: '10', label: { zh: '新版角色四视图已齐备', en: 'Character Turnaround Sheets' } },
    { value: '40', label: { zh: '四套圣诞装 × 十猫静态素材', en: 'Costume Sheets · 4 Looks × 10 Cats' } },
  ],
  background: {
    zh: 'Meowlogy（meowlogy.vibe）是我持续开发的原创猫咪短片系列，面向 Instagram、TikTok、抖音与小红书的内容表达。早期以小花、小白、小狸三只猫的日常微缩喜剧起步，现已扩展到银杏叶隐身、吹生日蜡烛、小猫大青椰、可颂、吃薯条、圣诞棉拖鞋搬运队、大雪深夜猫尾挡风被、陪睡、羽绒服、堆雪人、圣诞送礼与开灯圣诞树等 21 条精选成片，并保留海边演唱等音乐特别篇。角色开发也从早期双形态与三周龄资产，推进到更紧凑、拟人化的十猫家族。上方合集收录实际完成的视频，下方展示新版角色、统一换装和动作复盘；新资产与既有成片分阶段推进。',
    en: 'Meowlogy (meowlogy.vibe) is my ongoing original cat short-video series, developed for Instagram, TikTok, Douyin and Xiaohongshu. It began with miniature everyday comedy starring Xiaohua, Xiaobai and Xiaoli, and now spans 21 selected clips—including ginkgo-leaf camouflage, birthday candles, fresh coconut spa, croissant and french-fries surprises, Christmas slipper movers, snowy-night giant tail blanket, bedtime, puffer-jacket, snowman and holiday stories alongside music specials. Character development has progressed from the early dual-form and newborn references to a compact, more anthropomorphic ten-cat family. The collection above contains completed videos; the case study below documents newer character assets, shared costumes and motion reviews as separate stages of development.',
  },
  video: {
    src: WINTER_EPISODES[0].src, poster: WINTER_EPISODES[0].poster, aspect: '9:16',
    duration: WINTER_EPISODES[0].duration, caption: WINTER_EPISODES[0].caption,
  },
  videoEpisodes: EPISODES,
  productionProcess: [
    {
      title: { zh: '把选题整理成可持续的系列', en: 'Build a Repeatable Story Series' },
      detail: { zh: '将日常奇观、微缩喜剧、节日内容和音乐企划归档。12 月 10 日的去重创意库已有 66 条选题；按已生成、待制作与可选优化区分进度，视频是否发布另外记录。', en: 'Organized everyday surprises, miniature comedy, seasonal stories and music ideas. The December 10 archive contains 66 deduplicated concepts, with generated work, future ideas and optional refinements tracked separately from publication.' },
      tools: ['Story Development', 'Production Tracking'],
    },
    {
      title: { zh: '更新角色方向，而非固定旧模板', en: 'Evolve the Character Design' },
      detail: { zh: '保留早期角色与三周龄资产作历史版本。新版以已认可的小白 v5 为统一形体基准，追求圆脸、紧凑躯干、短腿和自然低位前爪，再延展其他品种花色；不再把旧的新生奶猫解剖要求套到所有新角色上。', en: 'Retained the early and newborn references as earlier versions. The new family uses the accepted Xiaobai v5 body reference: a round face, compact torso, short legs and relaxed low paws, then varies coat identity across breeds rather than applying the older newborn anatomy to every character.' },
      tools: ['Character Design', 'GPT-Image', 'Nano Banana'],
    },
    {
      title: { zh: '建立十猫身份与多视图资产', en: 'Develop Ten Distinct Character References' },
      detail: { zh: '先统一正面比例，再补齐十只角色的面部特写、正面、侧面和背面参考。分别保留三花白纵纹、狸花 M 纹、蓝白开脸和银渐层深色毛尖等身份差异，造型版本与确认记录随资产归档。', en: 'Established shared front-view proportions before completing face, front, side and back references for ten characters. Distinctive calico markings, tabby M, blue-white mask and silver-tipped fur preserve identity, with design versions and review status recorded alongside the assets.' },
      tools: ['Reference Assets', 'Turnaround Sheets'],
    },
    {
      title: { zh: '先试装，再扩展同款服装', en: 'Test One Outfit, then Extend the Look' },
      detail: { zh: '先在小白上比较经典圣诞老人、森林精灵、暖冬针织、姜饼小烘焙师四款，再逐只迁移同一服装设计，形成四套 × 十猫的 40 张四视图。当前这批成果为静态角色素材，视频动作效果另行验证。', en: 'Compared four looks on Xiaobai—Santa, forest elf, winter knit and gingerbread baker—then applied each shared design to the other cats, producing 40 turnaround sheets. This batch is a static asset library; performance in motion is evaluated separately.' },
      tools: ['GPT-Image', 'Costume Development'],
    },
    {
      title: { zh: '用场景和可见动作组织短片', en: 'Direct Visible Action within Each Scene' },
      detail: { zh: '以日常物件和人手建立袖珍尺度，安排留人钩子、各猫独立微动作与场景专属收尾。时长由内容决定；需要保留后段时区分视频编辑和向前延长，减少整条重做。', en: 'Used familiar objects and human hands to establish miniature scale, then directed the hook, individual character actions and a scene-specific ending. Duration follows the story; editing and backward extension serve different revision needs when useful later footage can be retained.' },
      tools: ['Seedance', 'CapCut', 'FFmpeg'],
    },
    {
      title: { zh: '分开验收造型、动作与成片', en: 'Review Design, Motion & Finished Clips Separately' },
      detail: { zh: '小白步态测试已观察到双脚换步与身份保持，但自然摆臂和整体动作质感仍需改进。后续先锁定共用形体和参考资产，不因一张站姿图更新就宣布走跑问题已解决；经验持续回写制作规范。', en: 'The Xiaobai gait test showed alternating steps and retained identity, while arm swing and overall motion quality still needed improvement. Later work prioritizes the shared body and reference assets, without treating an improved standing image as proof that locomotion is solved.' },
      tools: ['Frame Review', 'Versioned Assets', 'Production Notes'],
    },
  ],
  achievements: [
    {
      title: { zh: '从三猫班底扩展为十猫家族', en: 'Grow from Three Leads to a Ten-Cat Family' },
      detail: { zh: '保留小花、小白、小狸的系列辨识度，并补充小橘、小黑、奶牛、暹罗、小蓝、蓝白与银渐层。不同故事可以轮换选角，角色库与单集剧情相互独立。', en: 'Retained the three original leads and added orange, black, black-and-white, Siamese, blue, blue-white and silver-shaded characters. Stories can vary their cast while the reference library develops independently of any one episode.' },
    },
    {
      title: { zh: '从单条喜剧走向日常与节日连载', en: 'Expand beyond Individual Comedy Gags' },
      detail: { zh: '在纸牌、骨牌、家电和海边演奏之外，加入陪睡、冬装、雪人和圣诞场景。保留手机随手拍质感、巨物比例尺与多猫互动，按题材调整节奏和声音，而非套用同一结尾。', en: 'Added bedtime, winter clothing, snowman and Christmas settings to the earlier cards, dominoes, appliances and beach performance. Candid phone framing, scale cues and character interaction remain useful, while pacing, sound and endings follow each subject.' },
    },
    {
      title: { zh: '把实际问题沉淀成制作方法', en: 'Turn Production Findings into a Working Method' },
      detail: { zh: '围绕角色漂移、空容器后凭空出现、体型显大、动作端爪和静止段拖沓持续复盘。规范随项目更新，记录已完成、候选与待验证事项，代替早期固定“六条铁律”的概括。', en: 'Continuously reviewed identity drift, empty-container reveals, scale, stiff paws and long inactive beats. The playbook now tracks completed assets, candidates and open motion work rather than reducing the evolving project to its early six-rule summary.' },
    },
  ],
  showcase: [
    {
      eyebrow: { zh: '角色演进 · 历史版本到新版基准', en: 'Character Evolution · Earlier Designs to the New Basis' },
      title: { zh: '写实尺度保留，拟人化方向继续更新', en: 'Keep the Miniature World while Evolving the Characters' },
      description: { zh: '三组素材对应不同阶段：早期直立形态、三周龄袖珍奶猫，以及已认可的小白 v5 新形体。新方向强调猫的外观与接近小人的动作组织；历史素材继续保留，不混写成同一套最终模板。', en: 'These references document three stages: the early upright form, newborn miniature kittens and the accepted Xiaobai v5 body. The newer direction combines a cat’s appearance with more human-like performance, while earlier assets remain traceable as separate versions.' },
      layout: 'grid', imageColumns: 3,
      images: [image('early-white', '早期直立形态 · 历史角色参考', 'Early Upright Form · Historical Reference'), image('newborn-white', '三周龄袖珍形态 · 历史角色参考', 'Newborn Miniature Form · Historical Reference'), image('basis-v5', '小白 v5 · 新版家族形体基准', 'Xiaobai v5 · New Family Body Reference')],
    },
    {
      eyebrow: { zh: '新版角色库 · 十猫四视图', en: 'New Character Library · Ten Turnarounds' },
      title: { zh: '共用比例，各自保留身份花色', en: 'Shared Proportions, Distinct Coat Identities' },
      description: { zh: '十只角色的新版四视图已齐备。面部特写与正、侧、背面全身让后续镜头可以分别引用身份、体型和花色；这些是角色开发素材，部分新图仍按各自确认记录继续调整。', en: 'The new library contains ten turnaround sheets. Face, front, side and back views support separate identity, body and coat references for future shots. These are development assets, with individual revisions and approvals retained in the production record.' },
      layout: 'grid', imageColumns: 3,
      images: [image('cast-white', '小白 · 纯白', 'Xiaobai · White'), image('cast-calico', '小花 · 三花', 'Xiaohua · Calico'), image('cast-tabby', '小狸 · 狸花白袜', 'Xiaoli · Tabby & White Paws'), image('cast-orange', '小橘 · 橘白', 'Orange & White'), image('cast-black', '小黑 · 纯黑', 'Black'), image('cast-cow', '奶牛 · 黑白', 'Black & White'), image('cast-siamese', '暹罗 · 重点色', 'Siamese'), image('cast-blue', '小蓝 · 蓝灰', 'Blue-Grey'), image('cast-blue-white', '蓝白 · 蓝灰与白', 'Blue & White'), image('cast-silver', '银渐层 · 银灰毛尖', 'Silver-Shaded')],
    },
    {
      eyebrow: { zh: '服装开发 · 四套设计', en: 'Wardrobe Development · Four Looks' },
      title: { zh: '先用同一只角色比较服装', en: 'Compare Costume Designs on One Character' },
      description: { zh: '四套统一圣诞装先放在小白上比较。设计保留可辨认的耳朵、前爪、短腿与尾巴，再以对应小白图作为各套服装母版，控制帽子、衣领、配色与装饰的一致性。', en: 'Compared all four Christmas looks on Xiaobai first. Each design keeps ears, paws, short legs and tail readable; the corresponding Xiaobai sheet then serves as the wardrobe reference for consistent hats, collars, colors and details.' },
      layout: 'grid',
      images: [image('costume-santa', 'A · 经典圣诞老人装', 'A · Classic Santa'), image('costume-elf', 'B · 森林圣诞精灵装', 'B · Forest Elf'), image('costume-knit', 'C · 暖冬针织圣诞装', 'C · Winter Knit'), image('costume-gingerbread', 'D · 姜饼小烘焙师', 'D · Gingerbread Baker')],
    },
    {
      eyebrow: { zh: '身份 × 服装 · 40 张静态资产', en: 'Identity × Wardrobe · 40 Static Assets' },
      title: { zh: '同款服装延展到十猫，保留各自花色', en: 'Extend a Shared Look without Losing Character Identity' },
      description: { zh: '四套设计均已扩展到十只猫，共 40 张四视图，并完成数量、解码、尺寸与文件校验。以下为跨角色示例；这批服装的成果目前属于静态资产，尚未完成整套视频动作验证。', en: 'All four designs have been extended across ten cats, producing 40 sheets checked for count, decoding, dimensions and file integrity. These examples show the cross-character application. The wardrobe batch is complete as static assets; full video motion validation remains a separate step.' },
      layout: 'grid', imageColumns: 3,
      images: [image('costume-calico-santa', '小花 × 圣诞老人装', 'Xiaohua × Santa'), image('costume-black-elf', '小黑 × 森林精灵装', 'Black Cat × Forest Elf'), image('costume-silver-gingerbread', '银渐层 × 姜饼装', 'Silver-Shaded × Gingerbread Baker')],
    },
    {
      eyebrow: { zh: '动作复盘 · 阶段性测试', en: 'Motion Review · Work in Progress' },
      title: { zh: '形象稳定与自然走跑，分开判断', en: 'Evaluate Identity and Natural Movement Separately' },
      description: { zh: '早期候选 A 的小跑测试中，双脚换步和身份保持已有表现，但前爪仍偏固定、肩胸参与不足，未通过自然小跑质感验收。该测试保留为问题样本，随后优先校准新版共用形体；这里不将其作为新版角色的最终动作展示。', en: 'The earlier candidate A test retained identity and showed alternating steps, but its paws remained stiff and shoulder participation was limited. It did not pass the natural-jog review. It is retained as a diagnostic example, followed by work on the shared body, rather than presented as final movement for the new family.' },
      layout: 'grid',
      images: [image('gait-reference', '早期候选 A · 步态测试参考图', 'Earlier Candidate A · Gait-Test Reference'), image('gait-frame', '测试视频实帧 · 动作问题复盘', 'Test Footage Frame · Motion Review')],
    },
    {
      eyebrow: { zh: '新近视频 · 日常与冬季场景', en: 'Recent Videos · Everyday & Winter Settings' },
      title: { zh: '系列内容从桌面喜剧延伸到生活仪式感', en: 'Expand the Series into Everyday Rituals' },
      description: { zh: '最新追加银杏叶隐身、吹生日蜡烛与大青椰三条精剪超分成片，连同可颂、薯条、圣诞棉拖鞋搬运队与大雪深夜猫尾挡风被，合集已扩展至 21 条视频可直接切换观看。', en: 'Added three new clips—Ginkgo Leaf Camouflage, Birthday Candle Kittens and Coconut Spa Kittens—expanding the playable collection above to 21 videos alongside croissant, fries and winter holiday stories.' },
      layout: 'grid', imageColumns: 3,
      images: [
        { src: './media/posters/meow-ginkgo.webp', caption: { zh: '成片实帧 · 银杏叶隐身猫', en: 'Video Frame · Ginkgo Leaf Camouflage' } },
        { src: './media/posters/meow-birthday.webp', caption: { zh: '成片实帧 · 吹生日蜡烛', en: 'Video Frame · Birthday Candle Kittens' } },
        { src: './media/posters/meow-coconut.webp', caption: { zh: '成片实帧 · 小猫大青椰', en: 'Video Frame · Coconut Spa Kittens' } },
      ],
    },
  ],
}
