/* 音乐仓 · 首期示例数据模块（零依赖 UMD；浏览器挂载 window.MW.data，Node 可直接 require）
 * 数据口径与 docs/PRD-v1.3.md、prototype/yinyuecang-prototype-v1.3.html 保持一致：
 * 12 张专辑、5 家唱片店、6 个故事、73 首曲目金句（每句 ≤ 20 字）。
 * 所有封面均为 CSS 程序化占位，不含真实专辑封面或音频文件。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MW = root.MW || {};
    root.MW.data = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* ================= 专辑（12） ================= */
  var albums = {
    kiss: {
      title: '吻别', ct: '吻别', artist: '张学友', year: 1993, label: '宝丽金', media: '黑胶', region: '华语',
      edition: '港版首版 · 黑胶 LP', condition: '封套 85 新 · 唱片 92 新', status: '只陈列', cover: 'cv-kiss', lab: '', store: 'azhe',
      tags: ['华语经典', '90s', '镇店之宝'], likes: 2481, stickers: 1206,
      quote: '他把歌留在了音响里，我把这张碟留在了店里。',
      story: [
        '这是我爸留下的唯一一张他自己买的专辑。1993 年它刚出的时候，他咬着牙花掉小半个月工资，把它从音像店带回了家。后来每个星期天早上，我家那台老音响都会准时响起《吻别》，然后我妈在厨房里喊：小一点声。',
        '2019 年他走了。这张碟的盒脊有点裂，歌词本被他翻得起了毛边。我没舍得卖，把它摆在店里最显眼的地方——不卖，只想让路过的人知道，有个人曾经这样认真地爱过一首歌。如果你也听过，就在留言板跟我说说你爸的歌吧。'
      ],
      tracks: ['吻别', '情网', '一路上有你', '秋意浓', '你给我的爱最多', '明日世界终结时'],
      comments: [
        { id: 'kiss-c1', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', text: '路过你的店，被这张《吻别》留住了。我爸当年也有一盘，后来被我妈借给邻居，再也没还回来。', time: '2 小时前', likes: 36 },
        { id: 'kiss-c2', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '听到第一句就想起我爸的车载音响。那时候不懂歌词，只记得他跟着哼的样子。', time: '昨天', likes: 21 }
      ]
    },
    lera: {
      title: '乐与怒', ct: '乐与怒', artist: 'Beyond', year: 1993, label: '华纳唱片', media: '卡带', region: '华语',
      edition: '港版原版卡带 · 带歌词折页', condition: '90 新 · A 面轻微掉磁', status: '可交流', cover: 'cv-lera', lab: '', store: 'azhe',
      tags: ['华语经典', '90s', '粤语', '摇滚'], likes: 1902, stickers: 843,
      quote: '课桌上刻下「海阔天空」的那年，我们以为自由就在高考后面。',
      story: [
        '高三那年，同桌老周有一台银色的随身听。晚自习下课，我们一人一只耳机，在操场上绕圈，把《海阔天空》听了一遍又一遍。他说等考上大学，一定要去广州听一场 live。',
        '后来他真的去了南方，临走把这盘卡带塞给我：等你来广州，我带你去。十几年过去，我去了很多次广州，live 也听了不少，但这盘港版原版带，我还是留在了店里。A 面有点掉磁，可那句「原谅我这一生不羁放纵爱自由」一出来，还是会起鸡皮疙瘩。'
      ],
      tracks: ['海阔天空', '爸爸妈妈', '长城', '农民', '不可一世', '遥远的 Paradise'],
      comments: [
        { id: 'lera-c1', who: '老K', av: 'av-laok', store: '老K的摇滚修理铺', text: '掉磁的卡带才有灵魂。我这台的压带轮还能转，改天拿来我帮你保养。', time: '3 小时前', likes: 44 },
        { id: 'lera-c2', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', text: '年轻人听的是歌，我们听的是那股气。好。', time: '昨天', likes: 17 }
      ]
    },
    sky: {
      title: '天空', ct: '天空', artist: '王菲', year: 1994, label: '新艺宝 · 福茂', media: '黑胶', region: '华语',
      edition: '台湾版黑胶 · 首批压片', condition: '92 新 · 封套轻微褪色', status: '只陈列', cover: 'cv-sky', lab: 'lab-violet', store: 'xiaoman',
      tags: ['华语经典', '90s', '粤语', '深夜'], likes: 2210, stickers: 1056,
      quote: '王菲一开口，整座城市的灯都替我关了。',
      story: [
        '做电台夜班编辑的第三年，我开始整夜整夜地失眠。凌晨两点下了节目，回到出租屋，房间里安静得能听见冰箱的声音。那段时间，随身听里永远循环着《天空》，王菲的声音一出来，好像整座城市的灯都替我关了。',
        '这张台版黑胶是去年在旧货市场淘的，花了一整个下午。封套有点褪色，但王菲靠在窗边的那张照片还是清清冷冷的。现在每到下雨的夜里，我都会把它抽出来放在唱机上——不一定播放，光是看着它转，就觉得安心。'
      ],
      tracks: ['天空', '棋子', '矜持', '不变', '誓言', '挣脱'],
      comments: [
        { id: 'sky-c1', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', text: '每张唱片都有自己的时区。《天空》这样的歌，要在夜深人静的时候听。', time: '1 小时前', likes: 58 },
        { id: 'sky-c2', who: '阿哲', av: 'av-azhe', store: '阿哲的旧时光唱片行', text: '「我反正闲着也是闲着」——当年不懂这句话，后来才懂。', time: '昨天', likes: 25 }
      ]
    },
    fantasy: {
      title: '范特西', ct: '范特西', artist: '周杰伦', year: 2001, label: '阿尔发音乐', media: 'CD', region: '华语',
      edition: '台湾版 CD · 带塑封', condition: '98 新 · 几乎全新', status: '只陈列', cover: 'cv-fantasy', lab: 'lab-gold', store: 'ashu',
      tags: ['华语经典', '00s', '千禧年'], likes: 2064, stickers: 978,
      quote: '复读机里转着的不只是磁带，是 2001 年的整个初二。',
      story: [
        '2001 年，我初二。同桌有一台复读机，名义上用来听英语，实际上大部分时间在放《范特西》。班主任没收过一次，我们全班在操场上给她合唱《简单爱》，她红着脸把复读机还了回来。',
        '去年在广州的一家二手店看到这张台版，封面居然还带着当年的塑封，我连价都没还就拿下了。现在它放在店里最顺手的位置，来的人一进门就能看见。'
      ],
      tracks: ['爱在西元前', '简单爱', '忍者', '开不了口', '上海一九四三', '双截棍', '安静'],
      comments: [
        { id: 'fantasy-c1', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '这张就是本店的镇店之宝，欢迎来广州亲眼看。', time: '2 小时前', likes: 31 },
        { id: 'fantasy-c2', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', text: '《安静》前奏的钢琴，是我整个初中的闹钟。', time: '昨天', likes: 19 }
      ]
    },
    sweet: {
      title: '甜蜜蜜', ct: '甜蜜蜜', artist: '邓丽君', year: 1979, label: '丽风 · 宝丽金', media: '黑胶', region: '华语',
      edition: '香港版黑胶 · 原版封套', condition: '88 新 · 有岁月痕迹 · 播放正常', status: '可交流', cover: 'cv-sweet', lab: 'lab-gold', store: 'chenbo',
      tags: ['华语经典', '70s', '年代记忆'], likes: 1688, stickers: 712,
      quote: '那时候，一台收音机就能装下整个海峡。',
      story: [
        '我今年六十二，在泉州。八十年代那会儿，夜里要把收音机贴在耳边，一点一点拧，才能从短波里找到她的歌。第一次听见邓丽君，像有人隔着海，轻声问你吃过饭没有。',
        '这张黑胶跟了我三十多年，封套有些旧了，唱片播放正常。放在店里，谁来我都愿意放给他听。真要交流给懂她的人也行——只聊歌，不谈别的，在留言里聊。'
      ],
      tracks: ['甜蜜蜜', '月亮代表我的心', '何日君再来', '小城故事', '但愿人长久'],
      comments: [
        { id: 'sweet-c1', who: '阿哲', av: 'av-azhe', store: '阿哲的旧时光唱片行', text: '陈伯的店我去过，留声机一开，整条街都慢了半拍。', time: '3 天前', likes: 92 },
        { id: 'sweet-c2', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '「歌还是老的好」，在陈伯店里听到这句，记到现在。', time: '4 天前', likes: 27 }
      ]
    },
    luo: {
      title: '之乎者也', ct: '之乎者也', artist: '罗大佑', year: 1982, label: '滚石唱片', media: '卡带', region: '华语',
      edition: '台湾首版卡带 · 封面有旧主字迹', condition: '90 新 · 歌词纸泛黄', status: '只陈列', cover: 'cv-luo', lab: 'lab-red', store: 'azhe',
      tags: ['华语经典', '80s', '时代'], likes: 1420, stickers: 604,
      quote: '二十岁听不懂罗大佑，听懂的时候已经回不去了。',
      story: [
        '大学时在旧书店淘到的，封面被前任主人用圆珠笔写了「1994.6」。那年夏天我第一次离开家，坐上绿皮火车去北方念书，车厢里反复放着《鹿港小镇》。',
        '「台北不是我的家，我的家乡没有霓虹灯」——我们这代人也是一样，从小镇一路挤进大城市。现在偶尔把它拿出来，歌词纸已经发黄，但每个字都还清晰。'
      ],
      tracks: ['鹿港小镇', '恋曲1980', '童年', '之乎者也', '光阴的故事', '亚细亚的孤儿', '错误'],
      comments: [
        { id: 'luo-c1', who: '老K', av: 'av-laok', store: '老K的摇滚修理铺', text: '八十年代的卡带，按键按下去那声「咔」，比什么都真。', time: '5 小时前', likes: 38 },
        { id: 'luo-c2', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', text: '歌里唱的，我们都经历过。', time: '昨天', likes: 22 }
      ]
    },
    u87: {
      title: 'U87', ct: 'U87', artist: '陈奕迅', year: 2005, label: '新艺宝', media: 'CD', region: '华语',
      edition: '港版 CD · 完整歌词本', condition: '97 新', status: '可交流', cover: 'cv-u87', lab: 'lab-cyan', store: 'azhe',
      tags: ['华语经典', '00s', '粤语'], likes: 1311, stickers: 588,
      quote: '《浮夸》唱的是他，也是那个不敢大声说话的我们。',
      story: [
        '大学宿舍熄灯以后，室友阿宇会搬出他那台破音箱，循环《浮夸》，整层楼都跟着嚎。那是 2005 年，这张港版 CD 是他去香港交流时带回来的。',
        '毕业那天，他把碟塞进我的行李箱：「送你了，反正你比我更需要。」后来他去了另一座城市，红馆的票我们俩谁也没抢到过。这张是我后来自己又收的一张，多出来的，想给它找个同样听懂的人——留言板聊，请我喝杯咖啡就行。'
      ],
      tracks: ['浮夸', '夕阳无限好', '葡萄成熟时', '阿牛', '不良嗜好', '怕死'],
      comments: [
        { id: 'u87-c1', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '「那年十八，母校舞会，站着如喽啰」——谁没当过喽啰呢。', time: '6 小时前', likes: 66 },
        { id: 'u87-c2', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', text: '《夕阳无限好》，在多云转晴的傍晚听最合适。', time: '昨天', likes: 14 }
      ]
    },
    foryou: {
      title: 'FOR YOU', ct: 'FOR YOU', artist: '山下达郎', year: 1982, label: 'AIR RECORDS', media: '黑胶', region: '海外',
      edition: '日版黑胶 · 中古盘', condition: '93 新 · 封套轻微边角磨损', status: '只陈列', cover: 'cv-foryou', lab: 'lab-gold', store: 'xiaoman',
      tags: ['海外作品', '80s', 'City Pop'], likes: 1176, stickers: 521,
      quote: '夏夜、高架桥、没关紧的车窗——City Pop 是给城市人的一颗糖。',
      story: [
        '第一次听到《SPARKLE》，是在凌晨下班的出租车上。司机师傅放着这首歌，窗外高架桥的灯一排排向后退，那一刻我觉得这座城市好像也没那么冷。',
        '后来托去日本的朋友，从中古店带回了这张日版黑胶。封面有一点旧，唱片很干净。店里专门留了一个格子放海外作品——好音乐不分海。'
      ],
      tracks: ['SPARKLE', 'MUSIC BOOK', 'LOVE TALKIN\'', 'HEY REPORTER!', 'LADY BLUE', 'FOR YOU'],
      comments: [
        { id: 'foryou-c1', who: '阿哲', av: 'av-azhe', store: '阿哲的旧时光唱片行', text: '在店里放过一次，下午的阳光突然就有了声音。', time: '4 小时前', likes: 29 },
        { id: 'foryou-c2', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: 'City Pop 永远和夏天、汽水、没写完的作业绑在一起。', time: '昨天', likes: 12 }
      ]
    },
    cherish: {
      title: '宠爱', ct: '宠爱', artist: '张国荣', year: 1995, label: '滚石唱片', media: 'CD', region: '华语',
      edition: '港版 CD · 封套一角有贴纸', condition: '94 新', status: '可交流', cover: 'cv-cherish', lab: 'lab-violet', store: 'azhe',
      tags: ['华语经典', '90s', '粤语', '想念'], likes: 1594, stickers: 733,
      quote: '哥哥的温柔，是隔了三十年依然会烫手的那种。',
      story: [
        '我妈是张国荣的影迷。这张《宠爱》是她结婚时朋友送的礼物，封套一角还贴着她当年最喜欢的贴纸。',
        '以前每天做早饭，《当爱已成往事》前奏一响起，她就会停下手里的活，站在厨房门口听完那一段。后来我开了店，她翻出这张碟交给我：「放你那儿吧，让年轻人也听听。」'
      ],
      tracks: ['当爱已成往事', '追', '深情相拥', '夜半歌声', '今生今世', '一辈子失去了你'],
      comments: [
        { id: 'cherish-c1', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', text: '《追》的前奏一出来，眼眶就热了。谢谢阿姨的收藏。', time: '3 小时前', likes: 47 },
        { id: 'cherish-c2', who: '老K', av: 'av-laok', store: '老K的摇滚修理铺', text: '这张碟的品相，对得起那个年代。', time: '昨天', likes: 15 }
      ]
    },
    '2000': {
      title: '我去2000年', ct: '2000', artist: '朴树', year: 1999, label: '麦田音乐', media: '卡带', region: '华语',
      edition: '内地首版卡带', condition: '91 新 · A 面转动略慢', status: '只陈列', cover: 'cv-2000', lab: 'lab-cyan', store: 'azhe',
      tags: ['华语经典', '90s', '千禧年'], likes: 1088, stickers: 472,
      quote: '朴树的 1999，是一代人的合上书页。',
      story: [
        '中考前，表哥把随身听借给我，说听着这个就不紧张了。那天放学，我在操场的台阶上听完了《那些花儿》，夕阳把教学楼照成橘色。',
        '卡带是内地首版，A 面转得有点慢，但《白桦林》的吉他声一响，我依然能回到那个夏天。那年我们都以为 2000 年来了，一切就会不一样。'
      ],
      tracks: ['那些花儿', '白桦林', '我去2000年', '别，千万别', 'New Boy', '妈妈，我……'],
      comments: [
        { id: '2000-c1', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '「她们已经被风吹走，散落在天涯。」', time: '昨天', likes: 33 }
      ]
    },
    tsai: {
      title: '民歌蔡琴', ct: '民歌蔡琴', artist: '蔡琴', year: 1996, label: '点将唱片', media: '黑胶', region: '华语',
      edition: '台湾点将首版 · 黑胶', condition: '93 新', status: '可交流', cover: 'cv-tsai', lab: 'lab-gold', store: 'azhe',
      tags: ['华语经典', '90s', '发烧人声'], likes: 964, stickers: 418,
      quote: '《被遗忘的时光》一响，时间就有了形状。',
      story: [
        '发烧友都知道这张碟。我爸那台老音响试音的时候，放的第一首永远是《被遗忘的时光》。他眯着眼睛说：「听，蔡琴在跟你说话。」',
        '后来我在唱片展上收了一张点将首版黑胶，才明白什么叫声音的厚度。多出来一张，转给有缘人，留言板聊。'
      ],
      tracks: ['被遗忘的时光', '出塞曲', '你的眼神', '恰似你的温柔', '渡口', '抉择'],
      comments: [
        { id: 'tsai-c1', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', text: '「是谁在敲打我窗」，好碟。', time: '2 天前', likes: 26 }
      ]
    },
    yanzi: {
      title: '天黑黑', ct: '天黑黑', artist: '孙燕姿', year: 2000, label: '华纳音乐', media: 'CD', region: '华语',
      edition: '内地引进版 CD', condition: '95 新', status: '只陈列', cover: 'cv-yanzi', lab: 'lab-gold', store: 'azhe',
      tags: ['华语经典', '00s', '千禧年'], likes: 1012, stickers: 463,
      quote: '天黑黑，欲落雨——外婆的歌，唱到了后来的我们。',
      story: [
        '2000 年，孙燕姿穿着白 T 恤站在海边。那时候还没有「出道即巅峰」这个词，只是全班的随身听里，都有一首《天黑黑》。',
        '这张内地引进版是大学社团的学姐毕业时送的。她说：「以后想哭的时候听一遍。」我在店里给它留了一个位置，提醒自己：想哭就哭吧。'
      ],
      tracks: ['天黑黑', '爱情证书', '超快感', '浓眉毛', '终于', '很好'],
      comments: [
        { id: 'yanzi-c1', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', text: '「我爱上让我奋不顾身的一个人」——当年以为是爱情，后来才知道是生活。', time: '昨天', likes: 24 }
      ]
    }
  };

  /* ================= 唱片店（5） ================= */
  var stores = {
    azhe: {
      name: '阿哲的旧时光唱片行', owner: '阿哲', av: 'av-azhe', initial: '哲', age: '34 岁', city: '上海', est: '2026',
      since: '2026 年 3 月开店', code: 'NO.0117', sign: '#ffb347', tint: 'rgba(255,160,70,.38)', theme: 'amber', stickers: 342,
      motto: '“把 90 年代的声音，留给还愿意按下播放键的人。”',
      albums: ['kiss', 'lera', 'sky', 'fantasy', 'u87', 'luo', 'sweet', 'cherish', '2000', 'tsai', 'yanzi', 'foryou'],
      storyQ: '“我爸走后，我把他的卡带全搬来了。”',
      storyP: [
        '店里的第一面墙，是我爸留下的。他走后的那个冬天，我在老房子的储物间里翻出三只纸箱：卡带、CD，还有一台早就转不动的随身听。每一盘盒脊上，都有他用圆珠笔写下的年份。',
        '我舍不得扔，也舍不得卖。索性租下这间小铺子，把它们一张张擦干净、摆上墙。后来，来逛的人也开始把自己的唱片带来，讲他们的故事。这家店，就不只是我的了。'
      ],
      storySign: '—— 阿哲，写于 2026 年春天'
    },
    xiaoman: {
      name: '小满的午夜电台', owner: '小满', av: 'av-xiaoman', initial: '满', age: '29 岁', city: '成都', est: '2026',
      since: '2026 年 4 月开店', code: 'NO.0231', sign: '#b18cff', tint: 'rgba(123,92,255,.42)', theme: 'violet', stickers: 268,
      motto: '“凌晨一点以后，这里只放慢歌。”',
      albums: ['sky', 'foryou', 'kiss', 'tsai'],
      storyQ: '“失眠的人，需要一盏不刺眼的灯。”',
      storyP: [
        '我是电台夜班编辑。每天晚上下了节目，城市安静下来，总有听众给我留言说睡不着。我想，那就开一家线上的唱片店吧。',
        '把那些陪我熬过夜的唱片放在墙上，谁路过都可以进来坐一会儿。不用说话，听歌就好。'
      ],
      storySign: '—— 小满，写于 2026 年夏夜'
    },
    ashu: {
      name: '阿树的千禧年杂货铺', owner: '阿树', av: 'av-ashu', initial: '树', age: '31 岁', city: '广州', est: '2026',
      since: '2026 年 5 月开店', code: 'NO.0315', sign: '#3ee0ff', tint: 'rgba(62,224,255,.32)', theme: 'cyan', stickers: 214,
      motto: '“把 2000 年的夏天，连同塑封一起留住。”',
      albums: ['fantasy', 'yanzi', 'u87', '2000'],
      storyQ: '“2000 年，我们都以为未来会闪闪发光。”',
      storyP: [
        '我是个收集癖。复读机、干脆面卡片、塑封都还在的 CD——只要是千禧年前后的东西，我都舍不得丢。',
        '这家店是我给自己找的一个借口：把它们摆出来，让路过的人也想起自己十几岁时，曾经那么期待过一个新世纪。'
      ],
      storySign: '—— 阿树，写于 2026 年夏天'
    },
    chenbo: {
      name: '陈伯的留声机', owner: '陈伯', av: 'av-chenbo', initial: '伯', age: '62 岁', city: '泉州', est: '2026',
      since: '2026 年 2 月开店', code: 'NO.0042', sign: '#ffcf6b', tint: 'rgba(255,207,107,.34)', theme: 'amber', stickers: 389,
      motto: '“歌还是老的好，人还是旧的好。”',
      albums: ['sweet', 'tsai', 'cherish', 'kiss'],
      storyQ: '“这台留声机，比店里好多客人的年纪都大。”',
      storyP: [
        '我今年六十二，在泉州住了大半辈子。年轻时用收音机偷偷听邓丽君，后来攒钱买了留声机，一用就是三十多年。',
        '店是孙女帮我开的，说现在年轻人都上网逛店。也好，谁想听老歌，随时来，我放给他听。'
      ],
      storySign: '—— 陈伯，写于 2026 年元宵'
    },
    laok: {
      name: '老K的摇滚修理铺', owner: '老K', av: 'av-laok', initial: 'K', age: '38 岁', city: '北京', est: '2026',
      since: '2026 年 6 月开店', code: 'NO.0408', sign: '#ff5f6d', tint: 'rgba(255,95,109,.36)', theme: 'pink', stickers: 176,
      motto: '“唱片会旧，脾气不会。”',
      albums: ['luo', 'lera', 'foryou', '2000'],
      storyQ: '“修了半辈子机器，后来发现有些东西修不好。”',
      storyP: [
        '我修随身听、修音箱、修一切老家伙。修着修着发现，很多人拿来修的其实不是机器，是一段舍不得放手的记忆。',
        '所以我就顺手也「修」起了唱片店——把它们摆出来，放上合适的曲子。'
      ],
      storySign: '—— 老K，写于 2026 年秋天'
    }
  };
  var storeOrder = ['azhe', 'xiaoman', 'ashu', 'chenbo', 'laok'];

  /* ================= 故事（6）与话题 ================= */
  var topics = [
    { k: 'all', label: '全部' },
    { k: 'dad', label: '# 我爸的磁带' },
    { k: 'cry', label: '# 第一次听哭' },
    { k: 'night', label: '# 深夜' },
    { k: 'y2k', label: '# 千禧年' },
    { k: 'oversea', label: '# 海外寻宝' },
    { k: 'era', label: '# 时代' }
  ];
  var stories = [
    {
      id: 's1', title: '我爸走后，我把他的卡带全搬来了', topic: 'dad', topicLabel: '#我爸的磁带', author: '阿哲', av: 'av-azhe',
      storeId: 'azhe', store: '阿哲的旧时光唱片行', album: 'kiss', likes: 1286, cmts: 86, mins: 4, date: '2026.12.18',
      excerpt: '他走后的那个冬天，我在老房子里翻出三只纸箱。每一盘盒脊上，都有他用圆珠笔写下的年份。我舍不得扔，也舍不得卖，索性开了一家店。',
      body: [
        '我爸不是个爱说话的人。他这辈子最大的爱好，就是那台老音响。每个星期天早上，他会把《吻别》放得整条楼道都听得见，然后我妈在厨房里喊：小一点声。',
        '他走后的那个冬天，我在老房子里整理遗物，翻出三只纸箱：卡带、CD，还有一台早就转不动的随身听。每一盘盒脊上，都有他用圆珠笔写下的年份。1993、1994、1996……字歪歪扭扭的，却一笔一划。',
        '我原本只想找个地方把它们放好。后来想想，不如开一家店吧，把它们一张张擦干净，摆上墙，让路过的人也能看见。开店那天，我把《吻别》放在最显眼的位置，用我爸的音响放了一遍。',
        '现在店里有了很多别人的唱片、别人的故事。可每次看到那张《吻别》，我还是会想起他哼歌时眯着眼睛的样子。如果你也听过，欢迎在留言板跟我说说你爸的歌。'
      ]
    },
    {
      id: 's2', title: '高考前最后一晚，操场上的《海阔天空》', topic: 'cry', topicLabel: '#第一次听哭', author: '阿哲', av: 'av-azhe',
      storeId: 'azhe', store: '阿哲的旧时光唱片行', album: 'lera', likes: 964, cmts: 121, mins: 3, date: '2026.12.10',
      excerpt: '晚自习下课，我和同桌一人一只耳机，在操场上绕了一圈又一圈。他说等考上大学，一定要去广州听一场 live。',
      body: [
        '高三那年的六月，热得睡不着。晚自习下课铃一响，老周从口袋里掏出那台银色随身听，分我一只耳机。',
        '我们沿着操场的跑道走了一圈又一圈，《海阔天空》也循环了一遍又一遍。走到第三圈的时候，他忽然说：等考上大学，我一定要去广州，听一场他们的 live。我说好啊，到时候你带我。',
        '后来他真的去了广州。再后来，我们在不同的城市忙着自己的生活。那盘卡带，他临走时塞给了我。',
        '前几天在店里放起这首歌，一个来逛店的男生站在唱片墙前，安安静静地听完了整整一首。他走的时候说：谢谢老板。我忽然觉得，那个夏天其实一直没走远。'
      ]
    },
    {
      id: 's3', title: '失眠的第 37 个夜里，王菲替我关了灯', topic: 'night', topicLabel: '#深夜', author: '小满', av: 'av-xiaoman',
      storeId: 'xiaoman', store: '小满的午夜电台', album: 'sky', likes: 1024, cmts: 86, mins: 4, date: '2026.12.14',
      excerpt: '凌晨两点下了节目，房间里安静得能听见冰箱的声音。那段时间，随身听里永远循环着《天空》。',
      body: [
        '做电台夜班编辑的第三年，我开始整夜整夜地失眠。凌晨两点下了节目，回到出租屋，窗外的城市终于安静下来，安静得能听见冰箱的声音。',
        '那段时间，随身听里永远循环着《天空》。王菲的声音一出来，好像整座城市的灯都替我关了。我不再数羊，也不再数自己还剩几个小时能睡，只是听。',
        '后来在旧货市场淘到这张台版黑胶，花了一整个下午。封套有点褪色，但王菲靠在窗边的那张照片，还是清清冷冷的，像凌晨一点半。',
        '现在每个下雨的夜里，我都会把它抽出来放在唱机上。不一定播放，光是看着它转，就觉得安心。如果你也睡不着，欢迎来我的店里坐坐，这里只放慢歌。'
      ]
    },
    {
      id: 's4', title: '复读机、同桌和你：2001 年的范特西', topic: 'y2k', topicLabel: '#千禧年', author: '阿树', av: 'av-ashu',
      storeId: 'ashu', store: '阿树的千禧年杂货铺', album: 'fantasy', likes: 876, cmts: 64, mins: 3, date: '2026.12.06',
      excerpt: '复读机名义上用来听英语，实际上大部分时间在放《范特西》。班主任收了三次，我们在操场上唱歌给她听。',
      body: [
        '2001 年，我读初二。同桌阿珊有一台复读机，她爸买来让她练英语听力，实际上那里面转得最多的，是一盘翻录的《范特西》。',
        '上课偷偷听，下课光明正大地听。班主任没收过一次，我们全班在操场上给她合唱《简单爱》，她红着脸把复读机还了回来，说：下不为例。',
        '毕业那天，阿珊在我的同学录上写：安静的时候听《安静》。后来我们去了不同的高中，再没见过。',
        '去年我在广州一家二手店看到这张台版，封面居然还带着塑封。我站在货架前看了很久，把它带回了家。现在它放在我店里最顺手的位置——好像那个夏天，只要按下播放键，就还能再回来一次。'
      ]
    },
    {
      id: 's5', title: '在东京中古店，我替夏夜找到了一张 FOR YOU', topic: 'oversea', topicLabel: '#海外寻宝', author: '小满', av: 'av-xiaoman',
      storeId: 'xiaoman', store: '小满的午夜电台', album: 'foryou', likes: 732, cmts: 52, mins: 3, date: '2026.11.29',
      excerpt: '第一次听到《SPARKLE》，是在凌晨下班的出租车上。窗外高架桥的灯一排排向后退，我突然觉得，这座城市好像也没那么冷。',
      body: [
        '第一次听到《SPARKLE》，是在凌晨下班的出租车上。司机师傅随手放着歌，窗外高架桥的灯一排排向后退，那天我刚被听众在节目里说「声音好温柔」，开心了一整晚。',
        '后来托去日本玩的朋友，专门去中古店帮我找这张《FOR YOU》。她发来好几张照片让我挑，我选了一张封套边角有点磨的——老板说那是被谁真心听过很多遍的痕迹。',
        '送到那天，我在直播间放了整张唱片。有听众留言：主播，我好像闻到了汽水的味道。',
        '我想，好音乐从来不分海。我的唱片墙上一直留着一个格子给它，也留给所有路过这座城市、需要一点甜的人。'
      ]
    },
    {
      id: 's6', title: '罗大佑的旧卡带，和我坐过的绿皮火车', topic: 'era', topicLabel: '#时代', author: '老K', av: 'av-laok',
      storeId: 'laok', store: '老K的摇滚修理铺', album: 'luo', likes: 653, cmts: 41, mins: 4, date: '2026.11.20',
      excerpt: '封面被前任主人用圆珠笔写了「1994.6」。那年夏天我第一次离开家，坐上绿皮火车去北方念书。',
      body: [
        '我这人没什么文化，修东西的。但这盘卡带我一直留着——大学时在旧书店淘的，封面被前任主人用圆珠笔写了「1994.6」。',
        '那年夏天我第一次离开家，坐上绿皮火车去北方念书。车厢里不知谁放起了《鹿港小镇》，「台北不是我的家，我的家乡没有霓虹灯」，我靠着窗户，突然就有点想哭。',
        '后来我修了半辈子机器，随身听、音箱、黑胶唱机。很多人拿来修的其实不是机器，是一段舍不得放手的记忆。',
        '所以我在店里留了一面墙放唱片。这盘《之乎者也》就在中间。二十岁听不懂罗大佑，听懂的时候已经回不去了。'
      ]
    }
  ];

  /* ================= 高潮金句（每首歌一句，≤ 20 字；店主手记/短引用示意，上线前替换为授权内容） ================= */
  var hooks = {
    kiss: ['我和你吻别 在无人的街', '情网：一张挣不脱的网', '一路上有你 苦一点也愿意', '秋意浓 离人心上秋', '你给我的爱最多', '明日世界终结时 我依然等你'],
    lera: ['原谅我这一生不羁放纵爱自由', '爸爸妈妈 给我一个家', '长城：一声呐喊，唱尽千年', '农民：把汗水唱成了诗', '不可一世：少年气盛，理直气壮', '遥远的 Paradise：写给远方的歌'],
    sky: ['我的天空 为何挂满湿的泪', '棋子：进退都由不得自己', '矜持：欲言又止的喜欢', '不变：给时间一个答案', '誓言：说给风听', '挣脱：把夜甩在身后'],
    fantasy: ['我给你的爱写在西元前', '我想就这样牵着你的手不放开', '忍者：屋顶上的影子', '开不了口：话到嘴边又咽下', '上海一九四三：老弄堂里的旧时光', '双截棍：快使用双截棍 哼哼哈兮', '安静：只剩下钢琴陪我谈了一天'],
    sweet: ['甜蜜蜜 你笑得甜蜜蜜', '你问我爱你有多深', '何日君再来：等一个人回来', '小城故事多 充满喜和乐', '但愿人长久 千里共婵娟'],
    luo: ['台北不是我的家 我的家乡没有霓虹灯', '恋曲1980：青春停在那一页', '童年：池塘边的榕树上', '之乎者也：一场关于时代的提问', '流水它带走光阴的故事', '亚细亚的孤儿：风中飘荡的呼喊', '错误：错过也是一首诗'],
    u87: ['有人问我 我就会讲 但是无人来', '夕阳无限好 只是近黄昏', '葡萄成熟时：要等，也要信', '阿牛：笨拙又认真', '不良嗜好：爱得理直气壮', '怕死：因为舍不得'],
    foryou: ['SPARKLE：夏夜霓虹的闪烁', 'MUSIC BOOK：翻到旧日那一页', 'LOVE TALKIN\'：电话那头的温柔', 'HEY REPORTER!：城市情书', 'LADY BLUE：写给蓝色的她', 'FOR YOU：这一首，只为你'],
    cherish: ['往事不要再提 人生已多风雨', '这一生也在进取 这分钟却挂念谁', '深情相拥：此刻即永远', '夜半歌声：唱给夜色听', '今生今世：说好的一辈子', '一辈子失去了你：遗憾唱成了歌'],
    '2000': ['她们都老了吧 她们在哪里呀', '白桦林：雪落无声的等待', '我去2000年：新世纪在门外', '别，千万别：一句认真的挽留', 'New Boy：新世界的孩子', '妈妈，我……：说不出口的那一句'],
    tsai: ['是谁在敲打我窗', '出塞曲：唱给远方的风', '你的眼神：一眼就认出了你', '恰似你的温柔：淡淡地来 好好地去', '渡口：送别也是祝福', '抉择：人生总有一次转身'],
    yanzi: ['天黑黑 欲落雨', '爱情证书：写给认真的我们', '超快感：心跳比风快', '浓眉毛：小小的倔强', '终于：等到了那一天', '很好：我很好 你好吗']
  };

  /* ================= 装修主题（4） ================= */
  var themes = {
    amber: { key: 'amber', label: '琥珀暖光', sub: '旧时光 · 复古', sign: '#ffb347', tint: 'rgba(255,160,70,.38)' },
    pink: { key: 'pink', label: '霓虹玫红', sub: '千禧街头 · 热烈', sign: '#ff4fa0', tint: 'rgba(255,61,129,.4)' },
    cyan: { key: 'cyan', label: '赛博青蓝', sub: '午夜电台 · 清冷', sign: '#3ee0ff', tint: 'rgba(62,224,255,.32)' },
    violet: { key: 'violet', label: '午夜紫电', sub: 'City Pop · 梦幻', sign: '#b18cff', tint: 'rgba(123,92,255,.44)' }
  };

  /* ================= 平台跳转配置（只跳搜索页，不内嵌播放器） ================= */
  var platforms = {
    qq: { id: 'qq', label: 'QQ 音乐', url: 'https://y.qq.com/n/ryqq/search?w={query}', tip: '去 QQ 音乐听整首' },
    netease: { id: 'netease', label: '网易云音乐', url: 'https://music.163.com/#/search/m/?s={query}&type=1', tip: '去网易云音乐听整首' },
    apple: { id: 'apple', label: 'Apple Music', url: 'https://music.apple.com/cn/search?term={query}', tip: '去 Apple Music 听整首' }
  };
  var platformOrder = ['qq', 'netease', 'apple'];

  /* ================= 贴纸（6 类） ================= */
  var stickers = [
    { id: 'treasure', symbol: '✦', label: '镇店之宝', count: 128, big: true },
    { id: 'cry', symbol: '🌙', label: '深夜听哭了', count: 86 },
    { id: 'dad', symbol: '📼', label: '我爸也有这盘', count: 64 },
    { id: 'youth', symbol: '🔥', label: '爷青回', count: 41 },
    { id: 'gift', symbol: '💌', label: '想把这张送给你', count: 23 },
    { id: 'y2k', symbol: '🪩', label: '千禧年 forever', count: 12 }
  ];

  /* ================= 店铺留言（示例，阿哲店与原型一致） ================= */
  var storeComments = {
    azhe: [
      { id: 'azhe-m1', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', time: '2 小时前', pill: '同城 · 成都', pillClass: 'violet', text: '路过你的店，被那张《吻别》留住了。我爸当年也有一盘，后来被我妈借给邻居，再也没还回来。下次去上海，想去你店里坐坐。', likes: 36 },
      { id: 'azhe-m2', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', time: '昨天', pill: '求同款', pillClass: 'cyan', text: '店主的《乐与怒》卡带还在吗？我有一张《范特西》台版，想和你换着听，不买卖，纯交个朋友。', likes: 18 },
      { id: 'azhe-m3', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', time: '3 天前', pill: '', pillClass: '', text: '年轻人，店开得好。歌还是老的好，人还是旧的好。愿你店里的灯，一直亮着。', likes: 92 }
    ],
    xiaoman: [
      { id: 'xiaoman-m1', who: '阿哲', av: 'av-azhe', store: '阿哲的旧时光唱片行', time: '1 小时前', pill: '深夜听众', pillClass: 'violet', text: '每次失眠都会来你的电台坐一会儿。《天空》放完，差不多就能睡着了。', likes: 41 },
      { id: 'xiaoman-m2', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', time: '昨天', pill: '', pillClass: '', text: '成都的慢歌和广州的夏天，原来可以放在同一面墙上。', likes: 12 }
    ],
    ashu: [
      { id: 'ashu-m1', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', time: '2 小时前', pill: '千禧同好', pillClass: 'cyan', text: '《范特西》还带着塑封，太犯规了。下次去广州一定去你的店看看。', likes: 28 },
      { id: 'ashu-m2', who: '老K', av: 'av-laok', store: '老K的摇滚修理铺', time: '昨天', pill: '', pillClass: '', text: '复读机要是转不动了，拿来我帮你修。', likes: 9 }
    ],
    chenbo: [
      { id: 'chenbo-m1', who: '阿哲', av: 'av-azhe', store: '阿哲的旧时光唱片行', time: '2 天前', pill: '后辈来访', pillClass: 'gold', text: '陈伯的留声机一开，整条街都慢了半拍。改天再去听您放《甜蜜蜜》。', likes: 57 },
      { id: 'chenbo-m2', who: '小满', av: 'av-xiaoman', store: '小满的午夜电台', time: '3 天前', pill: '', pillClass: '', text: '“歌还是老的好，人还是旧的好”，记在小本本上了。', likes: 33 }
    ],
    laok: [
      { id: 'laok-m1', who: '阿树', av: 'av-ashu', store: '阿树的千禧年杂货铺', time: '4 小时前', pill: '修机预约', pillClass: 'pink', text: '我有一台 2001 年的复读机，按键有点黏，改天带去给你看看。', likes: 16 },
      { id: 'laok-m2', who: '陈伯', av: 'av-chenbo', store: '陈伯的留声机', time: '昨天', pill: '', pillClass: '', text: '修东西的人，心都静。好手艺。', likes: 22 }
    ]
  };

  /* ================= 线下活动 ================= */
  var events = {
    featured: {
      id: 'event-kiss',
      pill: '本周主推 · 限量 60 席',
      title: '《吻别》三十三周年 · 冬夜黑胶试听夜',
      titleLines: ['《吻别》三十三周年', '冬夜黑胶试听夜'],
      date: '2027.01.16',
      dateShort: '2027.01.16 · 上海 · 衡山路留声酒馆',
      time: '周六 19:00 – 21:30',
      place: '上海 · 衡山路 · 留声酒馆（地下黑胶室）',
      host: '阿哲的旧时光唱片行',
      summary: '整张黑胶从头听到尾，听阿哲讲他爸的唱片，也带上你的第一张实体专辑。首期仅作预告与意向登记。',
      intro: '不讲课，不推销。只是把一张 1993 年的唱片，从封套里抽出来，放下唱针，从头听到尾。像小时候某个星期天的早上。',
      flow: [
        { time: '19:00', title: '入场', text: '签到，唱片墙自由参观' },
        { time: '19:30', title: '整张试听', text: '《吻别》黑胶 A / B 面完整播放' },
        { time: '20:15', title: '店主分享', text: '阿哲：我爸的唱片与 90 年代' },
        { time: '20:45', title: '自由交流', text: '带上你的第一张实体专辑' },
        { time: '21:30', title: '散场', text: '想多坐一会儿的，可以留到打烊' }
      ],
      baseIntents: 46
    },
    upcoming: [
      { id: 'event-cantopop', date: '2027.01.23 · 周六 19:30', title: '粤语黄金年代 · 卡带之夜', desc: '整晚只放卡带。从 Beyond 到张国荣，把随身听和复读机都带来。', host: '阿树的千禧年杂货铺', av: 'av-ashu', city: '广州 · 越秀', pill: '预告', pillClass: 'cyan', color: '#3ee0ff' },
      { id: 'event-citypop', date: '2027.02.06 · 周六 17:00', title: 'City Pop 日落派对', desc: '天台、落日、山下达郎。欢迎带来你从海外淘回的那张唱片。', host: '小满的午夜电台', av: 'av-xiaoman', city: '成都 · 天台', pill: '预告 · 海外作品', pillClass: 'violet', color: '#b18cff' },
      { id: 'event-folk', date: '2027.02.20 · 周六 14:00', title: '民谣与诗 · 冬末朗读会', desc: '读一首诗，放一首歌。带上《之乎者也》或任何一张让你想起远方的唱片。', host: '老K的摇滚修理铺', av: 'av-laok', city: '北京 · 东城', pill: '预告', pillClass: 'pink', color: '#ff5f6d' }
    ],
    future: [
      { title: '小型漫展合作', desc: '和本地漫展、复古市集联合出摊，把唱片墙搬到现场。' },
      { title: '唱片店联名', desc: '同城唱片店与个人店铺联名企划，一起办试听会。' },
      { title: '网站广告位', desc: '面向唱片、音响、演出等调性相符的品牌开放，探索中。' }
    ]
  };

  /* ================= 同好广场 ================= */
  var square = {
    topics: [
      { tag: '#我的第一张华语专辑', count: '1.2k' },
      { tag: '#Beyond', count: '856' },
      { tag: '#王菲', count: '734' },
      { tag: '#我爸的磁带', count: '612' },
      { tag: '#千禧年', count: '508' },
      { tag: '#CityPop · 海外作品', count: '321' }
    ],
    owners: [
      { storeId: 'azhe', name: '阿哲', store: '阿哲的旧时光唱片行', av: 'av-azhe', initial: '哲', no: '01' },
      { storeId: 'xiaoman', name: '小满', store: '小满的午夜电台', av: 'av-xiaoman', initial: '满', no: '02' },
      { storeId: 'ashu', name: '阿树', store: '阿树的千禧年杂货铺', av: 'av-ashu', initial: '树', no: '03' },
      { storeId: 'chenbo', name: '陈伯', store: '陈伯的留声机', av: 'av-chenbo', initial: '伯', no: '04' }
    ],
    feed: [
      {
        id: 'f1', type: 'store', who: '阿树', av: 'av-ashu', initial: '树', action: '开了一家新店', accent: '阿树的千禧年杂货铺', time: '12 分钟前',
        text: '坐标广州。店里的第一面墙，留给 2001 年的那个夏天。欢迎来逛，空手来也欢迎。',
        ref: { kind: 'store', storeId: 'ashu', title: '阿树的千禧年杂货铺', sub: '“把 2000 年的夏天，连同塑封一起留住。”', cover: 'fantasy' },
        likeLabel: '✦ 贴贴纸', likes: 26, cmts: 8
      },
      {
        id: 'f2', type: 'story', who: '小满', av: 'av-xiaoman', initial: '满', action: '写了一个新故事', time: '1 小时前',
        ref: { kind: 'story', storyId: 's3', title: '失眠的第 37 个夜里，王菲替我关了灯', sub: '#深夜 · 4 分钟读完 · ♡ 1,024', cover: 'sky' },
        likeLabel: '♡ 共鸣', likes: 1024, cmts: 86
      },
      {
        id: 'f3', type: 'album', who: '陈伯', av: 'av-chenbo', initial: '伯', action: '把一张唱片请上了唱片墙', time: '2 小时前',
        text: '《甜蜜蜜》上墙了。这张黑胶陪了我三十多年，现在放在店里，谁想听，我都愿意放给他听。',
        ref: { kind: 'album', albumId: 'sweet', storeId: 'chenbo', title: '《甜蜜蜜》· 邓丽君', sub: '陈伯的留声机 · 黑胶 · 可交流', cover: 'sweet' },
        likeLabel: '✦ 贴贴纸', likes: 43, cmts: 5
      },
      {
        id: 'f4', type: 'talk', who: '老K', av: 'av-laok', initial: 'K', action: '发了一条动态', time: '3 小时前',
        text: '今天修好一台 1987 年的随身听，顺便把《乐与怒》从头听到尾。A 面有点掉磁，可《海阔天空》前奏一响，还是起了一身鸡皮疙瘩。谁手里还有能用的随身听？来广场聊聊。#Beyond',
        tag: '#Beyond', likeLabel: '♡ 共鸣', likes: 57, cmts: 12
      },
      {
        id: 'f5', type: 'story', who: '老K', av: 'av-laok', initial: 'K', action: '写了一个新故事', time: '昨天',
        ref: { kind: 'story', storyId: 's6', title: '罗大佑的旧卡带，和我坐过的绿皮火车', sub: '#时代 · 5 分钟读完 · ♡ 653', cover: 'luo' },
        likeLabel: '♡ 共鸣', likes: 653, cmts: 41
      },
      {
        id: 'f6', type: 'store', who: '小满', av: 'av-xiaoman', initial: '满', action: '开了一家新店', accent: '小满的午夜电台', time: '昨天',
        text: '成都的夜猫子们，凌晨一点以后来。这里只放慢歌，只聊旧唱片。',
        ref: { kind: 'store', storeId: 'xiaoman', title: '小满的午夜电台', sub: '“凌晨一点以后，这里只放慢歌。”', cover: 'sky' },
        likeLabel: '✦ 贴贴纸', likes: 31, cmts: 6
      }
    ],
    feedComments: {
      f1: [{ id: 'f1-c1', who: '小满', av: 'av-xiaoman', initial: '满', text: '第一面墙就留给千禧年，懂你。', time: '8 分钟前' }],
      f4: [{ id: 'f4-c1', who: '阿哲', av: 'av-azhe', initial: '哲', text: '我这儿还有一台能转的，改天拿来给你看看。', time: '2 小时前' }]
    }
  };

  /* ================= 我的空间（本机游客示例角色：阿哲） ================= */
  var me = {
    profile: {
      name: '阿哲', av: 'av-azhe', initial: '哲',
      bio: '上海 · 34 岁 · 店主，也是个爱听歌的人'
    },
    favoriteAlbums: ['sky', 'sweet', 'foryou', 'fantasy', '2000', 'cherish', 'tsai', 'lera'],
    followedStores: ['xiaoman', 'ashu', 'chenbo'],
    givenStickers: [
      { sticker: '🌙 深夜听哭了', target: '小满的午夜电台', count: 3 },
      { sticker: '📼 我爸也有这盘', target: '阿树的千禧年杂货铺', count: 2 },
      { sticker: '✦ 镇店之宝', target: '陈伯的留声机', count: 5 }
    ]
  };

  /* ================= 首页 ================= */
  var homeStats = [
    { value: 1286, label: '间个人唱片店' },
    { value: 23904, label: '张被珍藏的专辑' },
    { value: 8712, label: '个音乐故事' }
  ];
  var homeStorePicks = ['azhe', 'xiaoman', 'ashu', 'chenbo'];
  var browse = {
    eras: [
      { label: '80s · 卡带年代', query: '80s' },
      { label: '90s · 华语黄金年代', query: '90s' },
      { label: '00s · 千禧记忆', query: '00s' },
      { label: '10s · 后来的歌', query: '10s' }
    ],
    artists: [
      { label: '邓丽君', query: '邓丽君' },
      { label: '张国荣', query: '张国荣' },
      { label: '王菲', query: '王菲' },
      { label: '周杰伦', query: '周杰伦' },
      { label: 'Beyond', query: 'Beyond' },
      { label: '陈奕迅', query: '陈奕迅' },
      { label: '罗大佑', query: '罗大佑' }
    ],
    moods: [
      { label: '🕰 怀旧', query: '怀旧' },
      { label: '🌙 深夜', query: '深夜' },
      { label: '☀️ 治愈', query: '治愈' },
      { label: '🔥 热血', query: '热血' },
      { label: '💌 想念', query: '想念' }
    ]
  };

  /* ================= 关于/公约/反馈文案 ================= */
  var infoPages = {
    about: {
      title: '关于音乐仓',
      body: [
        '音乐仓是一个以个人唱片店、音乐故事和同好交流为核心的静态音乐社区。',
        '首期聚焦华语经典实体专辑（黑胶 / CD / 卡带），也允许自由展示海外作品。我们不提供价格、购买、下单、支付或线下交易担保；「可交流」只表示店主愿意线下自行联系。'
      ]
    },
    rules: {
      title: '社区公约',
      body: [
        '友善交流，尊重每一位店主和听众；不发布广告、诈骗、辱骂或违法内容。',
        '首期仅支持评论、贴纸、共鸣与收藏，不做私信、群组和直播；平台不参与任何交易。',
        '站内不存放、不播放音频，曲目区只展示高潮金句与平台搜索跳转。金句为店主手记或短引用，版权归原权利人；如权利人认为内容不妥，可通过反馈入口联系下架。'
      ]
    },
    feedback: {
      title: '意见反馈',
      body: [
        '首期网站为无后端的静态站点，所有互动（装修、贴纸、评论、意向登记）只保存在当前浏览器 localStorage 中。',
        '正式上线后，反馈入口将接入站长邮箱或轻量表单。上线前如需提交意见，请直接联系项目 owner。'
      ]
    }
  };

  /* 发布前基础敏感词过滤（保守演示列表，真实上线应接入更完整的词库与人工审核） */
  var blockedWords = ['代购', '加微信', '加V', '出售', '黄牛', '刷单', '赌博', '色情', '诈骗', '私聊', '低价出', '包邮', '转账'];

  return {
    version: '1.0.0',
    albums: albums,
    stores: stores,
    storeOrder: storeOrder,
    stories: stories,
    topics: topics,
    hooks: hooks,
    themes: themes,
    platforms: platforms,
    platformOrder: platformOrder,
    stickers: stickers,
    storeComments: storeComments,
    events: events,
    square: square,
    me: me,
    homeStats: homeStats,
    homeStorePicks: homeStorePicks,
    browse: browse,
    infoPages: infoPages,
    blockedWords: blockedWords
  };
}));
