import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/leaf-falls-${name}.webp`,
  caption: { zh, en },
})

// Based on the project's storyboard, visual development prompts, Seedance 2.5 prompt manual and build_final_cut.py.
export const FILM_LEAF_FALLS: PortfolioProject = {
  id: 'leaf-falls',
  title: { zh: '《一叶未落》风格化水粉武士短片', en: 'Before the Leaf Falls — Stylized Gouache Samurai Short' },
  subtitle: {
    zh: '法式无描边水粉画风 × 92.3 BPM 冷锋爵士 · 从秋日枯山水破阵到冬夜雪桥宿敌对决，约 46 秒中文水印终版',
    en: 'Lineless gouache animation × 92.3 BPM jazz · From an autumn courtyard to a snowy bridge duel, in the 46-second Chinese-watermarked final',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 风格化动画短片', en: 'AIGC Stylized Animation' },
  period: '2026.12',
  role: {
    zh: '独立制作 · 创意、节拍分镜、视觉设定、AI 影像生成、程序化转场与后期混音',
    en: 'Solo Creator · Concept, Beat Storyboard, Visual Development, AI Footage, Procedural Transitions & Mixing',
  },
  cover: './media/posters/leaf-falls-cover-en.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '中文水印终版 · 46s', en: 'Watermarked Final · 46s' },
  tags: ['Seedance 2.5', 'Nano Banana 3', 'Seedream 5.5', 'Python / PIL', 'FFmpeg', '92.3 BPM'],
  metrics: [
    { value: '46s', label: { zh: '1080p 24fps 中文水印终版', en: '1080p 24fps Watermarked Final' } },
    { value: '4', label: { zh: '分段生成 + 毫秒对拍合片', en: 'Generated Sequences' } },
    { value: '2', label: { zh: '秋冬双幕视觉与宿敌叙事', en: 'Seasonal Acts & Duel' } },
  ],
  background: {
    zh: '《一叶未落》是一部 2D 风格化几何水粉动画武士短片，网页展示约 46 秒的中文水印终版，含片尾署名。最初围绕 92.3 BPM 配乐《冷锋爵士》搭建“秋日枯山水一叶未落、热茶未凉”的庭院破阵，随后在制作中延展为秋冬双幕结构：前两段在暖米白与朱红枫叶间完成五刺客破阵，经红枫擦屏转入深靛蓝冬夜雪桥，与银发白衣女剑客隔桥对峙并正面交锋，最终在 40.75 秒最强铜管峰以全屏朱红反相一闪收束，与 10.44 秒首次爆发首尾呼应。',
    en: 'Before the Leaf Falls is a stylized 2D gouache samurai short timed to a 92.3 BPM jazz track. The website presents the 46-second Chinese-watermarked final, including closing credits. What began as an autumn karesansui courtyard sequence expanded into two seasonal acts: after breaking a five-assassin ambush among warm white gravel and vermilion maple leaves, a full-screen maple wipe shifts the story to a midnight-indigo snowy bridge for a duel with a silver-haired rival, resolving on the 40.75-second brass peak with a vermilion-and-black impact frame that echoes the 10.44-second opening drop.',
  },
  productionProcess: [
    {
      title: { zh: '音乐节拍拆解与双幕结构设计', en: 'Beat Mapping & Two-Act Structure' },
      detail: {
        zh: '先围绕《冷锋爵士》92.3 BPM 划出强拍、静音真空与爆发节点：09.85s–10.44s 留出屏息停顿，10.44s 切入首次全屏朱红反相冲击；20.87s 转入第二幕冬夜雪桥，40.75s 落于全曲最强铜管峰完成终极一闪。',
        en: 'Mapped the 92.3 BPM track into beat accents, silence gaps and drops: a breath-holding pause leads into the 10.44s vermilion impact frame, the scene transitions to the winter bridge at 20.87s, and the final clash freezes on the 40.75s brass peak.',
      },
      tools: ['冷锋爵士 · 92.3 BPM', '导演分镜表 / Beat Map'],
    },
    {
      title: { zh: '锁死无描边水粉画风与三色配比', en: 'Lock Lineless Gouache Style & Color Ratio' },
      detail: {
        zh: '提取干净的水粉笔触参考图作为统一样式锚点，约束全片保持无黑线平涂块面与纸面肌理。第一幕执行 75% 暖米白、17% 墨黑、8% 高饱和朱红配比；第二幕以男主设定图为样式基准，延续同一套笔触过渡到深靛蓝大雪夜。',
        en: 'Anchored the whole project to a clean brushwork reference to enforce lineless gouache planes and subtle paper grain. Act I follows a 75% off-white, 17% ink-black and 8% vermilion ratio; Act II carries the same brushwork from the protagonist sheet into a deep indigo snow night.',
      },
      tools: ['Nano Banana 3', 'Seedream 5.5'],
    },
    {
      title: { zh: '双主角四视图与群演剪影分工', en: 'Lead Turnarounds & Silhouette Ensemble' },
      detail: {
        zh: '分别建立黑衣男武士与银发白衣女剑客的四视图，用“墨黑羽织 + 素白 V 领”与“素白红边羽织 + 朱红油纸伞”构成镜像对比。五名刺客统一设定为压低圆锥竹斗笠与面巾的无五官几何剪影，避免多人打斗出现崩脸与抢戏。',
        en: 'Built turnaround sheets for the black-clad samurai and the silver-haired rival as visual mirrors—black haori with white V-collar against white red-trimmed haori with a vermilion umbrella. Five assassins stay faceless geometric silhouettes under conical hats to avoid crowd face drift.',
      },
      tools: ['Nano Banana 3', '角色四视图 / Turnarounds'],
    },
    {
      title: { zh: '四段参考生视频与零 BGM 污染约束', en: 'Four Reference Clips with Clean SFX' },
      detail: {
        zh: '用 Seedance 2.5 分 4 段生成 1080p 素材（Clip 1–4），先以 480p 样片验证构图与招式连贯性。Clip 2 抽取 Clip 1 五刺客合围实帧替代空庭院作连戏参考；全程不传参考音频并在提示词首尾双写禁乐，仅保留纯动作音效供后期精混。',
        en: 'Generated four 1080p sequences in Seedance 2.5 after validating motion in 480p drafts. Clip 2 reused a five-assassin frame extracted from Clip 1 for spatial continuity. Prompts explicitly forbade background music so only clean foley and sword effects entered post.',
      },
      tools: ['Seedance 2.5', '480p Draft → 1080p'],
    },
    {
      title: { zh: 'Python 程序化特效与毫秒级合片', en: 'Procedural Python VFX & Frame-Exact Assembly' },
      detail: {
        zh: '编写 `build_final_cut.py` 精确控制 24fps 帧数与变速，零漂移对齐节拍：在 10.417s 前加入双黑频闪与红黑顿挫微震；用 PIL 绘制 480 片水粉红枫生成 8 帧满屏擦屏转场衔接秋冬两幕；结尾以 2 帧闪黑接 40.75s 红黑定格收尾。',
        en: 'Wrote `build_final_cut.py` to lock exact 24 fps frame counts against the music: double-black strobes and hit-stop camera shake before 10.44s, an 8-frame procedural wipe of 480 gouache maple leaves bridging autumn to winter, and a 2-frame strobe into the final freeze.',
      },
      tools: ['Python', 'Pillow', 'NumPy', 'FFmpeg'],
    },
    {
      title: { zh: '无损配乐分轨混音与竖版封面包装', en: 'Lossless Stem Mixing & Cover Packaging' },
      detail: {
        zh: '将无损原曲与 4 段同步动作音效分层混音，在 09.55s 静音真空期单独提亮金属刀镡咔哒声，并在 10.417s 与 40.750s 精准对准斩击音效。封面采用斜切双幕构图的中文竖版海报，网页提供 480p/720p 自适应分段播放与悬停静音预览。',
        en: 'Mixed the lossless score with four synced SFX layers, boosting the metallic sword-guard click during the 09.55s silence and aligning slash peaks at 10.417s and 40.750s. Packaged with a split-season Chinese portrait cover and adaptive 480p/720p web streaming.',
      },
      tools: ['NumPy / WAV Mix', 'FFmpeg HLS', '3:4 Cover'],
    },
  ],
  achievements: [
    {
      title: { zh: '用节制色彩与无血腥刀风建立风格辨识度', en: 'Build Style with Restrained Color & Dry-Brush Motion' },
      detail: {
        zh: '全程禁用血迹与发光特效，只依靠纯白干笔刷刀风、削飞的黑斗笠、白砂留白与两次全屏朱红反相冲击帧来建立节奏张力与画面记忆点。',
        en: 'Avoided blood and glowing VFX entirely, relying on pure-white dry-brush arcs, sliced bamboo hats, disturbed gravel and two vermilion-black impact frames to carry the visual punch.',
      },
    },
    {
      title: { zh: '用实帧连戏与明确职责稳住跨段一致性', en: 'Hold Continuity with Extracted Frames & Role Separation' },
      detail: {
        zh: '角色、场景、反相关键帧和合围站位各自承担单一参考职责；通过抽取上一幕实帧作为下一段参考，让人物站位、茶盏与黑白镜像服装跨 4 段自然衔接。',
        en: 'Assigned one job per reference—character sheets, empty stages, impact keyframes and an extracted encirclement frame—keeping positions, props and mirrored wardrobes consistent across all four clips.',
      },
    },
    {
      title: { zh: '把卡点、转场与混音放进可复现代码管线', en: 'Move Beat Sync, Transitions & Mixing into Code' },
      detail: {
        zh: '通过脚本统一完成精确帧数对齐、双黑频闪、顿挫微震、水粉红枫满屏擦屏以及分轨软限幅混音，让每一次节奏微调都可精确到单帧复现。',
        en: 'Handled frame-exact timing, black strobes, hit-stop shake, the procedural maple leaf wipe and soft-limited audio mixing in Python, making every timing tweak reproducible to the single frame.',
      },
    },
  ],
  video: {
    src: './media/videos/leaf-falls-web-v3.mp4',
    previewSrc: './media/videos/leaf-falls-preview-v2.mp4',
    hlsSrc: './media/streams/leaf-falls-v2/master.m3u8',
    poster: './media/posters/leaf-falls.webp',
    aspect: '16:9',
    duration: '00:46',
    caption: { zh: '《一叶未落》中文水印终版 · 网页自适应播放', en: 'Before the Leaf Falls — Chinese-Watermarked Final · Adaptive Web Playback' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 角色设定', en: '01 / Character Design' },
      title: { zh: '双主角镜像设定，群演以纯黑几何剪影退居背景', en: 'Mirrored Leads & Faceless Geometric Assassins' },
      description: {
        zh: '先锁定男主武士的半垂狭长眼、高马尾与“墨黑羽织 + 素白 V 领”色块，再以同一套水粉笔触衍生银发素白红边羽织女剑客，形成一黑一白宿敌对照；刺客群演全部压低竹斗笠不露五官，既强化构图锋利感，也消除群戏崩脸风险。',
        en: 'Established the male samurai’s half-lidded eyes, ponytail and black-over-white V-collar first, then derived the silver-haired rival in the exact same gouache brushwork as his white-clad mirror. Assassins remain faceless silhouettes under conical hats to keep group fights sharp and drift-free.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('samurai', '男主武士四视图 · 墨黑羽织与素白 V 领锚点', 'Samurai Turnaround · Black Haori & White V-Collar'),
        asset('assassin', '黑斗笠刺客群演设定 · 弓箭手与持刀双姿态', 'Assassin Sheet · Faceless Archer & Swordsman'),
        asset('rival', '霜华女剑客四视图 · 素白红边羽织与朱红伞', 'Rival Swordswoman · White Haori & Vermilion Umbrella'),
      ],
    },
    {
      eyebrow: { zh: '02 / 视觉舞台', en: '02 / Visual Stages' },
      title: { zh: '从暖白秋日枯山水，切入深靛蓝冬夜雪桥', en: 'From Autumn Karesansui to a Midnight Snowy Bridge' },
      description: {
        zh: '第一幕庭院严格控制红叶面积，只留右上角一株古枫与几片落叶衬托大面积白砂；第二幕在保留同一套水粉纸面肌理的前提下，准备正侧面宽幅全景与桥面纵深正视角两张空镜，分别服务于隔桥对峙与近身拼刀。',
        en: 'The autumn courtyard keeps vermilion leaves restrained to one corner maple against expansive raked white gravel. For Act II, two empty bridge plates—side-profile panorama and straight-on deck depth—preserve the same gouache texture for the standoff and close-quarters duel.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('courtyard', '秋日枯山水空镜 · 75% 暖米白 / 17% 墨黑 / 8% 朱红', 'Autumn Courtyard · 75% Off-White / 17% Black / 8% Vermilion'),
        asset('bridge-side', '冬夜朱红长桥 · 正侧面满月宽幅全景空镜', 'Winter Bridge · Side-Profile Moonlit Panorama'),
        asset('bridge-front', '冬夜朱红长桥 · 桥面纵深正视角空间参考', 'Winter Bridge · Front Deck Depth Reference'),
      ],
    },
    {
      eyebrow: { zh: '03 / 第一幕连戏与爆发', en: '03 / Act I Continuity & Drop' },
      title: { zh: '实帧锁定五刺客站位，10.44s 红黑反相破阵', en: 'Lock Positions with an Extracted Frame & Hit the 10.44s Drop' },
      description: {
        zh: 'Clip 2 生成时不用空庭院，而是抽取 Clip 1 第 6.5 秒五刺客合围帧作为空间参考，并锁定 10.44s 全屏朱红反相刀光作为首帧；回到庭院后，刀风在白砂上扫出留白、削飞斗笠，石台上的热茶始终未动。',
        en: 'Instead of reusing the empty courtyard for Clip 2, an extracted five-assassin frame from Clip 1 locked every fighter’s position while the 10.44s vermilion impact keyframe anchored frame one. Back in the courtyard, dry-brush sword wind clears the gravel while the steaming teacup stays untouched.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('5assassins', 'Clip 1 连戏抽帧 · 锁定五名刺客初始站位', 'Clip 1 Extracted Frame · Five-Assassin Spatial Lock'),
        asset('impact-10s', '10.44s 冲击关键帧 · 朱红反相与纯白干笔刷刀光', '10.44s Impact Keyframe · Vermilion & Dry-Brush Slash'),
        asset('courtyard-slash', '成片实帧 · 庭院旋斩削飞黑斗笠，热茶未凉', 'Final Film Frame · Courtyard Spin Slash & Untouched Tea'),
      ],
    },
    {
      eyebrow: { zh: '04 / 转场与第二幕', en: '04 / Transition & Act II' },
      title: { zh: '480 片程序化水粉红枫擦屏，无缝切入雪桥对峙', en: '480 Procedural Gouache Maple Leaves Bridge Autumn to Winter' },
      description: {
        zh: '在 Clip 2 与 Clip 3 接缝处，用 Python/PIL 程序化绘制 480 片水粉红枫组成 8 帧满屏横扫擦屏，自然遮盖硬切并带出冬夜雪桥；Clip 3 以三个慢推镜头完成一黑一白隔桥对峙，并在女剑客抬起朱红伞沿露眸处收束蓄势。',
        en: 'Across the seam between Clip 2 and Clip 3, a Python/PIL script renders 480 hand-styled gouache maple leaves sweeping across 8 frames to hide the cut into winter. Clip 3 unfolds in three measured pushes—from symmetrical bridge standoff to the rival lifting her vermilion umbrella.',
      },
      layout: 'grid',
      imageColumns: 3,
      images: [
        asset('maple-wipe', '程序化转场 · 480 片水粉红枫 8 帧满屏擦屏', 'Procedural Wipe · 480 Gouache Leaves over 8 Frames'),
        asset('bridge-standoff', 'Clip 3 实帧 · 黑衣武士与白衣女剑客隔桥对峙', 'Clip 3 Frame · Black & White Standoff on the Bridge'),
        asset('rival-eyes', 'Clip 3 尾帧 · 缓缓抬起朱红伞沿，冷灰眼眸直视镜头', 'Clip 3 Closing Frame · Umbrella Lifts to Reveal Her Gaze'),
      ],
    },
    {
      eyebrow: { zh: '05 / 终章对决与卡点收官', en: '05 / Final Duel & Beat-Synced Finale' },
      title: { zh: '雪桥白刃交锋，40.75s 铜管峰首尾呼应定格', en: 'Snow-Bridge Sword Clash & Echoing Impact Finale at 40.75s' },
      description: {
        zh: 'Clip 4 切入雪桥近身拼刀与 45° 卷雪旋斩，继续以纯白干笔刷刀风表现速度与力量；在 40.667s 插入 2 帧纯黑频闪清空视网膜，紧接着在 40.75s 全曲最强铜管峰炸出双人交错的朱红反相终极一闪，配微震与缓推定格落幕。',
        en: 'Clip 4 moves into close-quarters steel clashes and snow-whirling arcs driven by white dry-brush strokes. A 2-frame pure black strobe at 40.667s clears the eye right before the 40.75s brass peak triggers the dual-silhouette vermilion impact freeze with micro-shake and slow push-in.',
      },
      layout: 'grid',
      images: [
        asset('bridge-clash', '成片实帧 · 雪桥近身拼刀与纯白干笔刷卷雪刀风', 'Final Film Frame · Snow-Bridge Clash & Dry-Brush Arc'),
        asset('final-slash', '成片实帧 · 40.75s 终极朱红反相一闪，与 10.44s 首尾呼应', 'Final Film Frame · 40.75s Final Impact Echoing 10.44s'),
      ],
    },
    {
      eyebrow: { zh: '06 / 发布包装', en: '06 / Release Artwork' },
      title: { zh: '斜切双幕构图，把秋冬宿敌收进一张封面', en: 'One Diagonal Split Bringing Both Seasons Together' },
      description: {
        zh: '采用英文版 3:4 电影海报（UNFALLEN · BEFORE THE LEAF FALLS）：上方暖米白纸面呈现枯枝、孤叶与黑衣武士，下方深靛蓝雪月夜呈现撑朱红伞的银发女剑客，以一道水粉白笔触斜切分隔两幕时空，与横屏正片共同构成完整呈现。',
        en: 'Uses the English 3:4 theatrical poster (UNFALLEN · BEFORE THE LEAF FALLS): warm off-white paper with a bare branch, falling maple leaf and black-clad samurai above a diagonal gouache slash, mirrored by the moonlit snowy night and silver-haired rival below.',
      },
      layout: 'portrait-split',
      images: [
        {
          src: './media/posters/leaf-falls-cover-en.webp',
          caption: { zh: '《一叶未落》英文版 3:4 电影海报 · 1152 × 1536', en: 'Before the Leaf Falls · English 3:4 Poster · 1152 × 1536' },
        },
      ],
    },
  ],
  credits: [
    { label: { zh: '独立制作', en: 'Independent Production' }, value: { zh: '被叫醒的装睡人 / 孟赛 · 全流程导演、美术统筹与后期代码合片', en: 'Sai Meng / 被叫醒的装睡人 · Directing, Art Direction & Post Pipeline' } },
    { label: { zh: '视觉设定与关键帧', en: 'Visual Development & Keyframes' }, value: { zh: 'Nano Banana 3、Seedream 5.5', en: 'Nano Banana 3, Seedream 5.5' } },
    { label: { zh: 'AI 影像生成', en: 'AI Video Generation' }, value: { zh: 'Seedance 2.5（Clip 1–4，480p 样片验证 → 1080p 成片）', en: 'Seedance 2.5 (Clips 1–4, 480p drafts to 1080p)' } },
    { label: { zh: '后期合片与混音', en: 'Post Assembly & Mixing' }, value: { zh: 'Python、Pillow、NumPy、FFmpeg（`build_final_cut.py` 毫秒级对拍）', en: 'Python, Pillow, NumPy, FFmpeg (`build_final_cut.py`)' } },
    { label: { zh: '配乐与网页预览', en: 'Music & Web Delivery' }, value: { zh: '《冷锋爵士 (High Energy Edit)》92.3 BPM；网页：480p/720p 自适应 HLS + 360p 静音预览', en: 'Cold Front Jazz (High Energy Edit), 92.3 BPM; web: adaptive 480p/720p HLS + silent 360p preview' } },
  ],
  gallery: [],
}
