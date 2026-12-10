"""Build the public AIGC portfolio from verified resume facts and local work samples.

Primary factual source: D:/简历/最新简历与作品集/定向投递版/
孟赛-AIGC内容生产创作者实习生.docx (2026-12-10 11:23).
Older profile notes and portfolio scripts contain superseded employment wording.
Run with Python + reportlab + Pillow; outputs the website PDF in public/docs.
"""
from pathlib import Path
from io import BytesIO
from PIL import Image, ImageOps
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/docs/toona-aigc-portfolio.pdf'
W, H = 595.276, 841.89
INK, GRAY, GREEN, PALE, LINE = '#181b1a', '#555e59', '#356950', '#eef4ef', '#d9e2dc'
SITE = 'https://toonastudio.pages.dev/'
pdfmetrics.registerFont(TTFont('YH', r'C:\Windows\Fonts\msyh.ttc', subfontIndex=0))
pdfmetrics.registerFont(TTFont('YHB', r'C:\Windows\Fonts\msyhbd.ttc', subfontIndex=0))
pdfmetrics.registerFontFamily('YH', normal='YH', bold='YHB', italic='YH', boldItalic='YHB')
OUT.parent.mkdir(parents=True, exist_ok=True)
c = canvas.Canvas(str(OUT), pagesize=(W, H))
c.setTitle('孟赛 | AIGC 内容创作作品集')
c.setAuthor('孟赛 / Toona')
c.setSubject('创意策划、原创 IP、AI 视频、角色资产与制作 SOP')

def text(s, x, y, size=10, color=INK, bold=False):
    c.setFillColor(HexColor(color)); c.setFont('YHB' if bold else 'YH', size)
    c.drawString(x, H-y-size, s)

def para(s, x, y, width=507, size=10, color=GRAY, leading=None):
    style = ParagraphStyle('body', fontName='YH', fontSize=size, leading=leading or size*1.65,
                           textColor=HexColor(color), wordWrap='CJK')
    p = Paragraph(s, style); _, height = p.wrap(width, H)
    if y + height > 790: raise ValueError(f'Content overflows page: {s[:30]}')
    p.drawOn(c, x, H-y-height)
    return y+height

def rule(y):
    c.setStrokeColor(HexColor(LINE)); c.setLineWidth(.6); c.line(44,H-y,W-44,H-y)

def box(x,y,w,h,fill=PALE):
    c.setFillColor(HexColor(fill)); c.roundRect(x,H-y-h,w,h,9,stroke=0,fill=1)

def image(file,x,y,w,h,contain=False):
    p=ROOT/'public/media'/file
    with Image.open(p) as im:
        im=im.convert('RGB')
        if contain:
            fitted=ImageOps.contain(im,(int(w*3),int(h*3)))
            bg=Image.new('RGB',(int(w*3),int(h*3)),'#f2f3f0')
            bg.paste(fitted,((bg.width-fitted.width)//2,(bg.height-fitted.height)//2)); im=bg
        else: im=ImageOps.fit(im,(int(w*3),int(h*3)))
        encoded=BytesIO()
        im.save(encoded,format='JPEG',quality=88,optimize=True)
        encoded.seek(0)
        c.drawImage(ImageReader(encoded),x,H-y-h,w,h)

def link(label,x,y,url,size=10):
    text(label,x,y,size,INK,True)
    width=pdfmetrics.stringWidth(label,'YHB',size)
    c.setStrokeColor(HexColor(INK)); c.setLineWidth(.45)
    c.line(x,H-y-size-3,x+width,H-y-size-3)
    c.linkURL(url,(x,H-y-size-5,x+width,H-y+2),relative=0,thickness=0)

def start(n,kicker,title,sub):
    text('孟赛 / TOONA',44,29,10,INK,True)
    text('AIGC CONTENT PORTFOLIO',320,31,9,GREEN)
    rule(56)
    text(kicker,44,76,9,GREEN,True)
    text(title,44,98,25,INK,True)
    para(sub,44,141,size=10)
    rule(792)
    text('孟赛 · AIGC 内容创作作品集 · 公开版 / 2026.12',44,804,8,GRAY)
    text(f'{n:02d} / 06',503,804,8,GRAY)

def block(label,body,x,y,width=507):
    text(label,x,y,12,INK,True)
    return para(body,x,y+24,width,10)+16

start(1,'CREATIVE WORK / 作品与方法','AIGC 内容创作作品集','创意策划 / 脚本分镜 / 角色资产 / AI 生成 / 剪辑与发布')
para('我把脑洞做成可以观看的短片，也把制作中反复遇到的问题整理成下一次能复用的方法。独立完成选题、分镜、角色素材、AI 生成、声音设计和后期发布；作品覆盖原创萌宠 IP、超现实奇观与情绪型短视频。',44,187,size=11,leading=19)
for i,(file,label) in enumerate([('meow-cowboy.webp','原创 IP · Meowlogy'),('bureau-sky.webp','概念短片 · 天空物业'),('naiwa-blessing-v2.webp','传播案例 · 奶蛙的祝福')]):
    x=44+i*174
    image('posters/'+file,x,282,159,234)
    text(label,x,528,9,INK,True)
for i,(v,l) in enumerate([('400 万+','抖音单条自然播放'),('30 万+','代表作点赞'),('15+','可复用 Skill')]):
    x=44+i*174; box(x,572,159,79)
    text(v,x+14,583,23,GREEN,True); text(l,x+14,623,9,GRAY)
para('杭州 · 2027 届本科 · 英语六级<br/>浙江工商大学杭州商学院 / 会计学 / GPA 3.88（前 10%）',44,680,size=10)
link('在线查看全部成片',44,741,SITE)
text('公开联系：17805819892@163.com',269,741,10,GRAY)
c.showPage()

start(2,'01 / ORIGINAL IP','Meowlogy：让角色持续有戏','自营抖音 / TikTok / Instagram 原创三猫 IP · 独立负责角色、剧情与发布')
items=[('meow-cowboy','海边牛仔猫'),('meow-band','深夜摇滚乐队'),('meow-fish','游戏本烧烤摊'),('meow-cards','三奶猫纸牌局'),('meow-domino','工程队多米诺'),('meow-banana','剥出小香蕉猫')]
for i,(file,label) in enumerate(items):
    x=44+(i%3)*174; y=190+(i//3)*187
    image('posters/'+file+'.webp',x,y,159,150)
    text(label,x,y+158,10,INK,True)
    c.linkURL(SITE+'#portfolio/meowlogy',(x,H-y-175,x+159,H-y),relative=0,thickness=0)
y=block('创意：用生活场景承接荒诞反差','固定小花、小白、小狸三个角色，在书桌、海边等日常场景里设置意外事件。先让观众看懂场景，再用角色反应与结尾反转形成记忆点。',44,580)
block('连续生产：角色资产先行，节奏标准跟进','拆解 59 条对标作品，建立四视图、模型专用参考图、节日造型与声音资产；按角色、用途和版本归档。将画风、动作逻辑、镜头节奏与声音检查沉淀为规范，持续制作系列短片。',44,y)
link('观看原创系列与制作说明',44,751,SITE+'#portfolio/meowlogy')
c.showPage()

start(3,'02 / CONCEPT & ART DIRECTION','天空物业：把大自然当设备维护','Bureau of Wonders · 冬季运维部 / 30 秒 / 6 个固定机位奇观')
image('posters/bureau-sky.webp',44,192,210,358)
y=block('概念与世界观','自然现象被设定成需要人工维护的城市设施：工人吸走浓雾、筛落云雪、补刷彩虹、调试极光、拧动云海发条、把夕阳塞回原位。',278,194,273)
y=block('视觉语言','先用参考图固定褪色粉彩、胶片颗粒与微暗角，再为不同工种设计独立服装配色，让六个镜头共享同一套世界观。',278,y+10,273)
block('从分镜到声音','Seedream 生成配对首尾帧，Seedance 完成动作。固定机位强化物理因果；保留吸尘器、滚筒、机械等拟音，后期统一加入氛围配乐。',278,y+10,273)
box(44,585,507,125)
text('可继续生长的系列设定',60,602,12,INK,True)
para('每集围绕同一条世界规则展开，每个镜头只解决一个具体“维修任务”。将创意、角色、风格参考、首尾帧与声音要求整理成流水线，后续能沿工种、天气和季节继续扩展选题。',60,631,475,size=10)
link('观看完整短片与制作拆解',44,751,SITE+'#portfolio/bureau-sky')
c.showPage()

start(4,'03 / REACH & CRAFT','奶蛙的祝福：情绪与成片质感','热门角色二创案例 / 抖音 / 零付费投流 / 400 万+ 播放 · 30 万+ 点赞')
for x,file,label in [(44,'blessing-before.webp','生成原片：偏软、局部偏色'),(305,'blessing-after.webp','后期提质：校色与清晰度增强')]:
    image('images/'+file,x,191,246,252,contain=True)
    text(label,x,455,10,INK,True)
y=block('为什么选择“送祝福”','把萌系角色与生日祝福结合，让观众快速理解内容，也给转发一个具体理由。固定机位、角色依次亮相与聚合收尾，让短片的情绪表达集中。',44,500)
y=block('我完成了哪些制作环节','独立完成创意、脚本分镜、角色素材、AI 生成、声音设计、剪辑和发布。针对黄奶蛙偏橙的问题进行局部 HSV 校色，再使用超分与补帧改善清晰度和动作连贯性。',44,y)
para('复盘重点：将传播数据作为结果证据，把选题、出场节奏、色彩一致性与后期提质作为可继续验证的制作方法；该案例为二创作品，不归入原创角色 IP。',44,y,size=9)
link('查看抖音原视频与公开数据',44,751,'https://www.douyin.com/video/7705039725698482319')
c.showPage()

start(5,'04 / PRODUCTION EXPERIENCE','海外社媒内容：从画面到发布','北京即剪网络科技有限公司 / AI 内容创作岗 / 2026.08 - 2026.12')
for i,(file,label) in enumerate([('nemo-tennis-champion.webp','小猫网球冠军'),('nemo-pizza-delivery.webp','小猫披萨配送'),('nemo-zero-calorie-chips.webp','小猫零卡薯片')]):
    x=44+i*174; image('posters/'+file,x,193,159,220)
    text(label,x,426,9,INK,True)
y=block('内容生产与角色准备','参与海外社媒短视频制作，完成选题、角色设定、AI 生成、剪辑与英文宣发。围绕 @meowgic.vibe 的 Milo 与 Luna 建立可复用角色资产，控制形象一致性与镜头节奏，形成从素材准备到成片发布的完整制作流程。',44,477)
y=block('让重复打包变成自动化流','将片尾 CTA 拼接、画质增强、音量平衡、英文发布文案与归档做成可复用流程，单条后期打包从约 25 分钟压至约 1 分钟。该数据指打包环节，不包含选题、素材生成与人工审核。',44,y)
para('交付前检查：角色与画面是否统一、镜头是否连贯、字幕和声音是否清晰、封面与文案是否符合真实内容。接收反馈后回到对应环节修改。',44,y,size=10)
link('查看 Reels 成片与制作流程',44,751,SITE+'#portfolio/nemovideo-reels')
c.showPage()

start(6,'05 / REUSABLE WORKFLOW','把实测经验变成下一次的起点','创意到交付独立推进 · 提示词 Skill · 内容资产库 · 制作 SOP')
steps=[('01 创意与分镜','拆解参考的叙事、画面与节奏，形成可执行的选题和镜头说明。'),('02 角色与模型适配','准备角色、场景、风格和声音资产，按图像或视频模型分工编写提示词。'),('03 样片与质量检查','先验证镜头与动作，再检查角色漂移、物理逻辑、偏色和声音问题。'),('04 后期、发布与复盘','剪辑、音效、字幕、校色与封面包装；归档成片、提示词和修改记录。')]
for i,(label,body) in enumerate(steps):
    x=44+(i%2)*261; y=192+(i//2)*105; box(x,y,246,92)
    text(label,x+13,y+12,11,INK,True); para(body,x+13,y+37,220,size=9,leading=14)
image('images/ark-studio-ui.webp',44,417,210,133,contain=True)
text('自研 Ark Studio 创作工作台',44,561,9,GRAY)
text('工具服务制作效率',278,418,12,INK,True)
para('Ark Studio 用于生成测试、效果比较与素材管理；Toona 安卓工具统一五平台视频与图集的识别、预览和下载归档。针对不同模型编写提示词 Skill，固定素材分工、角色一致性、镜头节奏与音画约束，让想法快速转成可执行指令。',278,447,273,size=10)
text('常用制作工具',44,609,12,INK,True)
para('常用生图：Seedream 5.5 / NanoBanana Pro / GPT-Image 2.6<br/>常用视频：Seedance 2.5 / Omni 1.2 Flash<br/>尝试过：Midjourney / FLUX / MiniMax / Wan<br/>后期与视觉：剪映（CapCut）/ FFmpeg / Photoshop / Canva / Photopea<br/>创意与工具辅助：Codex / Antigravity / Gemini / WorkBuddy',44,635,size=9.5)
link('在线作品与完整制作复盘',44,751,SITE)
link('开源工具',335,751,'https://github.com/Mooo70')
c.save()
print(OUT)
