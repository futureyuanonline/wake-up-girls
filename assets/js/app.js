/* ===== Wake Up Girls 共用脚本：三语切换 + 站内渲染 ===== */
var state = { lang: null };
try { state.lang = localStorage.getItem('wug-lang') || 'zh-CN'; } catch (e) { state.lang = 'zh-CN'; }

/* ---------- 界面文案字典 ---------- */
var UI = {
  'zh-CN': {
    'nav.latest': '最新', 'nav.archive': '往期', 'nav.works': '作品检索',
    'nav.about': '关于', 'nav.subscribe': '订阅', 'nav.submit': '投稿', 'nav.shop': '好物',
    'nav.topic': '专题', 'home.topicCta': '长期追踪 · 阿富汗女性 →',
    'nav.columns': '专栏',
      'nav.ventures': '全球女性创业机会',
    'col.label': 'Columns · 按议题浏览',
    'col.title': '五个专栏',
    'col.intro': '把周报里的新闻和作品库里的作品，按议题归到一起。每周更新，长期积累。',
    'col.news': '本栏新闻',
    'col.works': '本栏作品',
    'col.back': '← 返回专栏列表',
    'col.empty': '本栏内容正在积累中。',
    'col.all_works': '在作品检索库中查看全部',
    'mail.sent': '已收到，谢谢你。我们会在 7 天内回复，无论是否采用。',
    'mail.sending': '提交中…',
    'mail.failed': '站内提交暂时不可用，已为你生成邮件内容（下面的按钮可复制）',
    'mail.thanks_sub': '订阅成功，谢谢你。每周五你会收到一封邮件，随时可以退订。',
    'mail.title': '邮件内容已生成',
    'mail.howto': '很多电脑和手机没有配置邮件程序，所以我们不自动跳转。请点下面的按钮复制，然后打开你的邮箱（网页版或 App），粘贴并发送到：',
    'mail.copy_all': '复制全部内容',
    'mail.copy_mail': '复制邮箱地址',
    'mail.open_app': '或：用邮件程序打开',
    'mail.copied': '已复制 ✓',
    'mail.copied_cn': '已复制「收件人：futureyuan39@gmail.com」✓',
    'detail.label': 'Detail · 细节',
    'detail.home_label': '每期一个问题',
    'detail.read': '读这一期的问题 →',
    'detail.sources': '资料来源',
    'detail.related': '本站相关的女性艺术家与作品',
    'detail.author_label': '本期作者',
    'detail.more': '往期细节',
    'detail.empty': '「细节」栏目即将开始：每期一个问题，把它拆到可核查的细节里。',
    'detail.notfound': '未找到这一篇',
    'detail.back': '返回往期',
    'detail.works_link': '在作品库中查看',
    'submit.guide_label': '投稿与约稿规范',
    'submit.g1_t': '征稿方向',
    'submit.g1_d': '与周报同一批议题：劳动与无偿照护、身体与医疗、教育与职业中断、公共空间、艺术史中的缺失、女性知识如何被命名、AI 与性别偏见等。也欢迎人物访谈与田野记录。',
    'submit.g2_t': '篇幅与形式',
    'submit.g2_d': '800–3000 字；也可以是 300 字左右的一条观察。中文优先，英文或繁体亦可。需要事实来源，数字与机构名请附原文链接。',
    'submit.g3_t': '授权与署名',
    'submit.g3_d': '默认要求原创首发；作者保留著作权，本站获得非独家的长期展示与转载授权（会标注作者与来源）。如已在别处发表，请在来信中说明。',
    'submit.g4_t': '稿酬与周期',
    'submit.g4_d': '本站目前为个人公益项目，稿酬按篇协商（部分专题有预算）；选题通过后 7 天内回复，未通过也会回复。',
    'footer.collab': '合作与征稿',
    'footer.collab_shop': '品牌合作：女性自主创业商品',
    'footer.collab_link': '友情链接交换（虚位以待）',
    'footer.collab_submit': '征稿启事与投稿规范',
    'shop.label': 'Shop · 好物',
    'shop.title': '好物：本站自营与她的推荐',
    'shop.intro': '这里有两类东西：① 本站自营、合作工厂直发的日用小物（会标明「本站自营」）；② 由女性创办或主理、我们了解的品牌推荐（不收费换推荐）。两类都会写明我们与商品的关系。',
    'shop.how_t': '我们的筛选标准',
    'shop.how_d': '① 女性创办或主理（会写明是哪一种）　② 中价可获得，不推高价奢侈品与冲动消费　③ 我们自己用过或深入了解过　④ 不接受付费上榜与软文，收益来自明确的联盟链接或自营',
    'shop.slots_t': '首批推荐位',
    'shop.slots_d': '推荐位正在选品中。我们优先考虑女性创办的家居、健康、文具、母婴与工装类品牌；如果你在经营这样的品牌，欢迎来信自荐（附品牌介绍与创始人信息）。',
    'shop.contact_t': '品牌合作与读者推荐',
    'shop.contact_d': '品牌方：请来信说明创始人、品牌与商品，我们不收取上榜费用。读者：如果你用过值得推荐、由女性创办的商品，也欢迎写信告诉我们。',
    'shop.disclosure_t': '收益与标注',
    'shop.disclosure_d': '每条推荐都会标明：价格区间、是否联盟链接、我们与品牌的关系。本站所有内容仍然免费开放，推荐收益只用于维持网站运行。',
    'nav.cta': '订阅周刊',
    'brand.tag': '全球女性议题周报',
    'hero.label': 'VOL. 001 · 2026年9月第三周',
    'hero.line1': '她们活成了别人',
    'hero.line2': '没写过的样子。',
    'hero.mission': '记录女性正在经历的世界，也记录女性正在创造的世界。',
    'note.label': '策展人手记',
    'note.week': '第 {n} 周',
    'watch.label': '本周，一位值得你认识的女性',
    'watch.sub': '每期一位 · 她可能不是名人',
    'watch.more': '关于她 →',
    'hero.lead': '每周，我们为你筛选来自全球的女性权益、性别平等与社会变革重要新闻；建立女性电影、图书、艺术作品检索库——让每一位女性创作者被看见、被找到。',
    'hero.img_caption': '配图 · 示意图',
    'hero.btn.read': '阅读本期 →',
    'hero.btn.works': '进入作品检索库',
    'hero.btn.subscribe': '免费订阅',
    'sec.digest_label': 'The Digest · 本期精选',
    'sec.digest_title': '第 001 期 · 本周要闻',
    'sec.more_archive': '往期全部 →',
    'sec.featured_label': 'Featured · 她的作品',
    'sec.featured_title': '本周推荐',
    'sec.more_works': '进入完整检索库 →',
    'home.read_full': '阅读完整本期 →',
    'footer.tagline': '全球女性议题周报 · 每周五更新',
    'footer.col1': '栏目', 'footer.col2': '关于', 'footer.col3': '使命',
    'footer.mission1': '她们活成了别人没写过的样子。',
    'footer.mission2': '记录女性正在经历的世界，也记录女性正在创造的世界。',
    'footer.contact': '联系：futureyuan39@gmail.com',
    'footer.copyright': '© 2026 Wake Up Girls',
    'footer.note': '内容仅供参考 · 欢迎勘误与投稿',
    'footer.images': '图片来源：作品封面与部分配图来自豆瓣、维基共享资源等公开渠道，版权归原作者及权利方所有；本站仅用于作品介绍与资讯检索，不作商业用途。如涉侵权或异议请联系：',
    'ticker.hint': '按地区浏览作品库',
    'archive.label': 'Archive · 往期周报',
    'archive.title': '往期周报',
    'archive.empty': '暂无往期内容。',
    'issue.notfound': '未找到该期',
    'issue.back': '← 返回往期列表',
    'issue.src': '来源',
    'item.why': '为什么值得关注　',
    'item.vpn_hint': '可能需科学上网',
    'item.search_cn': '搜中文报道',
    'item.agg_note': '原文为聚合跳转，站内已附完整摘要',
    'issue.read_more': '阅读完整报道 →',
    'news.notfound': '未找到该报道',
    'news.origin': '本文由 Wake Up Girls 编辑部综合整理。原文来源：',
    'news.disclaimer': '内容仅供参考，版权归原作者及原媒体所有。',
    'news.img_caption': '题图 · 示意图',
    'news.img_note': '配图为示意图，非事件现场照片。',
    'news.back_issue': '← 返回本期周报',
    'news.back_home': '回首页',
    'works.label': 'Directory · 她的作品',
    'works.title': '作品检索库',
    'works.intro': '收录女性导演的电影、女性作家的图书与女性艺术家的创作。点击卡片进入站内详情页。',
    'works.placeholder': '搜索：作品名 / 创作者 / 国家 / 关键词…',
    'works.all': '全部', 'works.film': '电影', 'works.book': '图书', 'works.art': '艺术', 'works.theme': '女性题材',
    'works.sort_label': '排序', 'works.sort_default': '默认', 'works.sort_year': '年代', 'works.sort_country': '国家', 'works.sort_alpha': '字母',
    'works.region_all': '全部地区',
    'works.f_country': '国家', 'works.f_decade': '年代', 'works.f_letter': '字母', 'works.f_sort': '排序',
    'works.all_countries': '全部国家', 'works.all_decades': '全部年代', 'works.all_letters': '全部字母',
    'works.sort_new': '年代（新→旧）', 'works.sort_az': '字母 A–Z', 'works.sort_country': '按国家',
    'works.sort_default': '默认顺序',
    'works.count': '共找到 {n} 项',
    'works.keyword': '（关键词：{k}）',
    'works.empty': '没有匹配的作品，换个关键词试试。',
    'work.notfound': '未找到该作品',
    'err.label': '404 · 页面不存在',
    'err.title': '这一页走丢了',
    'err.desc': '你访问的链接可能已失效、或地址输错了。可以回首页看本周精选，或去作品检索库逛逛。',
    'err.home': '回首页',
    'err.works': '作品检索库',
    'work.label': 'Directory · 作品详情',
    'work.coverSrc': '封面图片来自豆瓣 / 维基共享资源等公开渠道，版权归权利人所有，此处仅用于作品介绍。',
    'work.ownPoster': '海报为本站原创设计。',
    'work.award': '荣誉',
    'work.tags': '标签',
    'work.links': '相关链接',
    'work.douban': '在豆瓣检索',
    'work.baike': '在百科检索',
    'work.pd': '免费下载 / 在线阅读（公有领域）',
    'work.pd_note': '该作品已进入公有领域，可合法免费获取。',
    'work.back': '← 返回作品检索库',
    'about.label': '关于我们',
    'about.why_title': '为什么需要 Wake Up Girls',
    'about.why_text': '在信息过载的时代，全球每天都有关于女性权益、性别平等与社会变革的重要新闻发生。但这些声音，往往被淹没在噪音之中。Wake Up Girls 存在的意义，就是让这些声音被听见。',
    'about.mission_label': '我们的使命',
    'about.mission_text': '每周，为中文读者筛选、整理并呈现全球最重要的女性议题新闻——让更多人了解、关注、并参与推动性别平等。',
    'about.v1_t': '独立', 'about.v1_d': '我们不收软文与政治赞助。为保障网站在国内长期运行，我们只推荐「女性自主创业」的商品，价格与是否联盟链接都会明确标注，收益全部用于维持网站运行（服务器、域名与接口费用）。我们的立场只服务于事实与女性权益。',
    'about.v2_t': '全球视野', 'about.v2_d': '从亚洲到非洲，从欧洲到拉丁美洲，我们关注每一个角落的女性故事。',
    'about.v3_t': '公益精神', 'about.v3_d': 'Wake Up Girls 是一个完全公益的项目，所有内容免费开放，永远如此。',
    'about.v4_t': '行动导向', 'about.v4_d': '我们不只报道，我们希望每一篇内容都能激发读者的思考与行动。',
    'about.story_label': '从一个人的阅读习惯，到一份公益周报',
    'about.s1': 'Wake Up Girls 诞生于一个简单的习惯：每周花几个小时，阅读来自全球的女性议题新闻，然后把最重要的内容整理出来，分享给身边的朋友。',
    'about.s2': '慢慢地，这份分享变成了一份周报。周报的读者越来越多，我们意识到，这不只是个人爱好，而是一种需要——中文世界需要一个专注于全球女性议题的独立媒体窗口。',
    'about.s3': '我们没有大团队，没有风险投资，只有一群相信性别平等的人，用业余时间做着这件事。这是我们的选择，也是我们的骄傲。',
    'about.team_label': '我们是谁',
    'about.team_text': 'Wake Up Girls 由一群分布在世界各地的志愿者共同维护。我们来自不同背景，但共同相信：信息是改变的起点。',
    'about.member1_n': '袁秀中', 'about.member1_r': '创始人 & 主编',
    'about.member1_d': '长期关注女性议题与媒体生态，相信每一个被记录的故事都有改变世界的力量。',
    'about.member2_n': '志愿编辑团队', 'about.member2_r': '内容编辑',
    'about.member2_d': '来自全球各地的志愿者，每周共同筛选、翻译并整理新闻内容。',
    'about.join_t': '加入我们',
    'about.join_d': '如果你也相信性别平等，欢迎订阅我们的周报，或者联系我们成为志愿编辑。',
    'about.join_btn': '联系我们',
    'about.subscribe_label': '订阅周报',
    'about.subscribe_text': '每周五，一封邮件，带你了解全球女性议题最新动态。免费订阅，随时退订。',
    'about.contact_label': '联系我们',
    'about.contact_text': '欢迎投稿、勘误，或申请成为志愿编辑。',
    'about.contact_line': '联系与投稿：futureyuan39@gmail.com',
    'subscribe.label': 'Subscribe · 订阅',
    'subscribe.title': '不错过每一个她的故事',
    'subscribe.p': '每周五，一封邮件，带你了解全球女性议题最新动态。免费订阅，随时退订。',
    'subscribe.placeholder': '你的邮箱地址',
    'subscribe.btn': '一键订阅（邮件已预填）',
    'subscribe.note': '点按钮会打开你的邮件程序，主题和正文已经写好——只需按发送。也可以直接发邮件到 futureyuan39@gmail.com，标题写「订阅」。',
    'subscribe.privacy': '隐私说明：你留下的邮箱只会用于发送每周周报，不会用于其他用途，也不会提供给任何第三方。想退订随时回信写「退订」即可，我会立即从名单中移除。',
    'submit.label': 'Submit · 投稿与勘误',
    'submit.title': '把她的故事交给我们',
    'submit.p': '欢迎投稿：新闻线索、选题建议、作品条目（女性创作者的电影 / 图书 / 艺术作品），以及内容勘误。',
    'submit.name': '你的称呼（可不填）',
    'submit.topic': '主题（新闻线索 / 作品条目 / 勘误）',
    'submit.content': '写下内容与来源链接…',
    'submit.btn': '生成邮件内容',
    'submit.note': 'We receive it and reply within 7 days either way. If in-site submit is unavailable, the page gives you a ready-to-copy email instead.'
  },
  'zh-Hant': {
    'nav.latest': '最新', 'nav.archive': '往期', 'nav.works': '作品檢索',
    'nav.about': '關於', 'nav.subscribe': '訂閱', 'nav.submit': '投稿', 'nav.shop': '好物',
    'nav.topic': '專題', 'home.topicCta': '長期追蹤 · 阿富汗女性 →',
    'nav.columns': '專欄',
      'nav.ventures': '全球女性創業機會',
    'col.label': 'Columns · 按議題瀏覽',
    'col.title': '五個專欄',
    'col.intro': '把週報裡的新聞和作品庫裡的作品，按議題歸到一起。每週更新，長期積累。',
    'col.news': '本欄新聞',
    'col.works': '本欄作品',
    'col.back': '← 返回專欄列表',
    'col.empty': '本欄內容正在積累中。',
    'col.all_works': '在作品檢索庫中查看全部',
    'mail.sent': '已收到，謝謝你。我們會在 7 天內回覆，無論是否採用。',
    'mail.sending': '提交中…',
    'mail.failed': '站內提交暫時不可用，已為你生成郵件內容（下面的按鈕可複製）',
    'mail.thanks_sub': '訂閱成功，謝謝你。每週五你會收到一封郵件，隨時可以退訂。',
    'mail.title': '郵件內容已生成',
    'mail.howto': '很多電腦和手機沒有配置郵件程式，所以我們不自動跳轉。請點下面的按鈕複製，然後打開你的信箱（網頁版或 App），貼上並寄到：',
    'mail.copy_all': '複製全部內容',
    'mail.copy_mail': '複製信箱地址',
    'mail.open_app': '或：用郵件程式開啟',
    'mail.copied': '已複製 ✓',
    'mail.copied_cn': '已複製「收件人：futureyuan39@gmail.com」✓',
    'detail.label': 'Detail · 細節',
    'detail.home_label': '每期一個問題',
    'detail.read': '讀這一期的問題 →',
    'detail.sources': '資料來源',
    'detail.related': '本站相關的女性藝術家與作品',
    'detail.author_label': '本期作者',
    'detail.more': '往期細節',
    'detail.empty': '「細節」欄目即將開始：每期一個問題，把它拆到可核查的細節裡。',
    'detail.notfound': '未找到這一篇',
    'detail.back': '返回往期',
    'detail.works_link': '在作品庫中查看',
    'submit.guide_label': '投稿與約稿規範',
    'submit.g1_t': '徵稿方向',
    'submit.g1_d': '與週報同一批議題：勞動與無償照護、身體與醫療、教育與職業中斷、公共空間、藝術史中的缺失、女性知識如何被命名、AI 與性別偏見等。也歡迎人物訪談與田野記錄。',
    'submit.g2_t': '篇幅與形式',
    'submit.g2_d': '800–3000 字；也可以是 300 字左右的一條觀察。中文優先，英文或繁體亦可。需要事實來源，數字與機構名請附原文連結。',
    'submit.g3_t': '授權與署名',
    'submit.g3_d': '預設要求原創首發；作者保留著作權，本站獲得非獨家的長期展示與轉載授權（會標注作者與來源）。如已在別處發表，請在來信中說明。',
    'submit.g4_t': '稿酬與週期',
    'submit.g4_d': '本站目前為個人公益項目，稿酬按篇協商（部分專題有預算）；選題通過後 7 天內回覆，未通過也會回覆。',
    'footer.collab': '合作與徵稿',
    'footer.collab_shop': '品牌合作：女性自主創業商品',
    'footer.collab_link': '友情連結交換（虛位以待）',
    'footer.collab_submit': '徵稿啟事與投稿規範',
    'shop.label': 'Shop · 好物',
    'shop.title': '好物：本站自營與她的推薦',
    'shop.intro': '這裡有兩類東西：① 本站自營、合作工廠直發的日用小物（會標明「本站自營」）；② 由女性創辦或主理、我們了解的品牌推薦（不收費換推薦）。兩類都會寫明我們與商品的關係。',
    'shop.how_t': '我們的篩選標準',
    'shop.how_d': '① 女性創辦或主理（會寫明是哪一種）　② 中價可獲得，不推高價奢侈品與衝動消費　③ 我們自己用過或深入了解過　④ 不接受付費上榜與軟文，收益來自明確的聯盟連結或自營',
    'shop.slots_t': '首批推薦位',
    'shop.slots_d': '推薦位正在選品中。我們優先考慮女性創辦的家居、健康、文具、母嬰與工裝類品牌；如果你在經營這樣的品牌，歡迎來信自薦（附品牌介紹與創始人資訊）。',
    'shop.contact_t': '品牌合作與讀者推薦',
    'shop.contact_d': '品牌方：請來信說明創始人、品牌與商品，我們不收取上榜費用。讀者：如果你用過值得推薦、由女性創辦的商品，也歡迎寫信告訴我們。',
    'shop.disclosure_t': '收益與標注',
    'shop.disclosure_d': '每條推薦都會標明：價格區間、是否聯盟連結、我們與品牌的關係。本站所有內容仍然免費開放，推薦收益只用於維持網站運行。',
    'nav.cta': '訂閱週刊',
    'brand.tag': '全球女性議題週報',
    'hero.label': 'VOL. 001 · 2026年9月第三週',
    'hero.line1': '她們活成了別人',
    'hero.line2': '沒寫過的樣子。',
    'hero.mission': '記錄女性正在經歷的世界，也記錄女性正在創造的世界。',
    'note.label': '策展人手記',
    'note.week': '第 {n} 週',
    'watch.label': '本週，一位值得你認識的女性',
    'watch.sub': '每期一位 · 她可能不是名人',
    'watch.more': '關於她 →',
    'hero.lead': '每週，我們為你篩選來自全球的女性權益、性別平等與社會變革重要新聞；建立女性電影、圖書、藝術作品檢索庫——讓每一位女性創作者被看見、被找到。',
    'hero.img_caption': '配圖 · 示意圖',
    'hero.btn.read': '閱讀本期 →',
    'hero.btn.works': '進入作品檢索庫',
    'hero.btn.subscribe': '免費訂閱',
    'sec.digest_label': 'The Digest · 本期精選',
    'sec.digest_title': '第 001 期 · 本週要聞',
    'sec.more_archive': '往期全部 →',
    'sec.featured_label': 'Featured · 她的作品',
    'sec.featured_title': '本週推薦',
    'sec.more_works': '進入完整檢索庫 →',
    'home.read_full': '閱讀完整本期 →',
    'footer.tagline': '全球女性議題週報 · 每週五更新',
    'footer.col1': '欄目', 'footer.col2': '關於', 'footer.col3': '使命',
    'footer.mission1': '她們活成了別人沒寫過的樣子。',
    'footer.mission2': '記錄女性正在經歷的世界，也記錄女性正在創造的世界。',
    'footer.contact': '聯繫：futureyuan39@gmail.com',
    'footer.copyright': '© 2026 Wake Up Girls',
    'footer.note': '內容僅供參考 · 歡迎勘誤與投稿',
    'footer.images': '圖片來源：作品封面與部分配圖來自豆瓣、維基共享資源等公開渠道，版權歸原作者及權利方所有；本站僅用於作品介紹與資訊檢索，不作商業用途。如涉侵權或異議請聯繫：',
    'ticker.hint': '按地區瀏覽作品庫',
    'archive.label': 'Archive · 往期週報',
    'archive.title': '往期週報',
    'archive.empty': '暫無往期內容。',
    'issue.notfound': '未找到該期',
    'issue.back': '← 返回往期列表',
    'issue.src': '來源',
    'item.why': '為什麼值得關注　',
    'item.vpn_hint': '可能需科學上網',
    'item.search_cn': '搜中文報導',
    'item.agg_note': '原文為聚合跳轉，站內已附完整摘要',
    'issue.read_more': '閱讀完整報導 →',
    'news.notfound': '未找到該報導',
    'news.origin': '本文由 Wake Up Girls 編輯部綜合整理。原文來源：',
    'news.disclaimer': '內容僅供參考，版權歸原作者及原媒體所有。',
    'news.img_caption': '題圖 · 示意圖',
    'news.img_note': '配圖為示意圖，非事件現場照片。',
    'news.back_issue': '← 返回本期週報',
    'news.back_home': '回首頁',
    'works.label': 'Directory · 她的作品',
    'works.title': '作品檢索庫',
    'works.intro': '收錄女性導演的電影、女性作家的圖書與女性藝術家的創作。點擊卡片進入站內詳情頁。',
    'works.placeholder': '搜索：作品名 / 創作者 / 國家 / 關鍵詞…',
    'works.all': '全部', 'works.film': '電影', 'works.book': '圖書', 'works.art': '藝術', 'works.theme': '女性題材',
    'works.sort_label': '排序', 'works.sort_default': '預設', 'works.sort_year': '年代', 'works.sort_country': '國家', 'works.sort_alpha': '字母',
    'works.region_all': '全部地區',
    'works.f_country': '國家', 'works.f_decade': '年代', 'works.f_letter': '字母', 'works.f_sort': '排序',
    'works.all_countries': '全部國家', 'works.all_decades': '全部年代', 'works.all_letters': '全部字母',
    'works.sort_new': '年代（新→舊）', 'works.sort_az': '字母 A–Z', 'works.sort_country': '按國家',
    'works.sort_default': '預設順序',
    'works.count': '共找到 {n} 項',
    'works.keyword': '（關鍵詞：{k}）',
    'works.empty': '沒有匹配的作品，換個關鍵詞試試。',
    'work.notfound': '未找到該作品',
    'err.label': '404 · 頁面不存在',
    'err.title': '這一頁走丟了',
    'err.desc': '你訪問的連結可能已失效、或地址輸錯了。可以回首頁看本週精選，或去作品檢索庫逛逛。',
    'err.home': '回首頁',
    'err.works': '作品檢索庫',
    'work.label': 'Directory · 作品詳情',
    'work.coverSrc': '封面圖片來自豆瓣／維基共享資源等公開渠道，版權歸權利人所有，此處僅用於作品介紹。',
    'work.ownPoster': '海報為本站原創設計。',
    'work.award': '榮譽',
    'work.tags': '標籤',
    'work.links': '相關連結',
    'work.douban': '在豆瓣檢索',
    'work.baike': '在百科檢索',
    'work.pd': '免費下載 / 線上閱讀（公有領域）',
    'work.pd_note': '該作品已進入公有領域，可合法免費獲取。',
    'work.back': '← 返回作品檢索庫',
    'about.label': '關於我們',
    'about.why_title': '為什麼需要 Wake Up Girls',
    'about.why_text': '在資訊過載的時代，全球每天都有關於女性權益、性別平等與社會變革的重要新聞發生。但這些聲音，往往被淹沒在噪音之中。Wake Up Girls 存在的意義，就是讓這些聲音被聽見。',
    'about.mission_label': '我們的使命',
    'about.mission_text': '每週，為中文讀者篩選、整理並呈現全球最重要的女性議題新聞——讓更多人了解、關注、並參與推動性別平等。',
    'about.v1_t': '獨立', 'about.v1_d': '我們不收軟文與政治贊助。為保障網站在國內長期運行，我們只推薦「女性自主創業」的商品，價格與是否聯盟連結都會明確標注，收益全部用於維持網站運行（伺服器、網域與介面費用）。我們的立場只服務於事實與女性權益。',
    'about.v2_t': '全球視野', 'about.v2_d': '從亞洲到非洲，從歐洲到拉丁美洲，我們關注每一個角落的女性故事。',
    'about.v3_t': '公益精神', 'about.v3_d': 'Wake Up Girls 是一個完全公益的項目，所有內容免費開放，永遠如此。',
    'about.v4_t': '行動導向', 'about.v4_d': '我們不只報導，我們希望每一篇內容都能激發讀者的思考與行動。',
    'about.story_label': '從一個人的閱讀習慣，到一份公益週報',
    'about.s1': 'Wake Up Girls 誕生於一個簡單的習慣：每週花幾個小時，閱讀來自全球的女性議題新聞，然後把最重要的內容整理出來，分享給身邊的朋友。',
    'about.s2': '慢慢地，這份分享變成了一份週報。週報的讀者越來越多，我們意識到，這不只是個人愛好，而是一種需要——中文世界需要一個專注於全球女性議題的獨立媒體窗口。',
    'about.s3': '我們沒有大團隊，沒有風險投資，只有一群相信性別平等的人，用業餘時間做著這件事。這是我們的選擇，也是我們的驕傲。',
    'about.team_label': '我們是誰',
    'about.team_text': 'Wake Up Girls 由一群分佈在世界各地的志願者共同維護。我們來自不同背景，但共同相信：資訊是改變的起點。',
    'about.member1_n': '袁秀中', 'about.member1_r': '創始人 & 主編',
    'about.member1_d': '長期關注女性議題與媒體生態，相信每一個被記錄的故事都有改變世界的力量。',
    'about.member2_n': '志願編輯團隊', 'about.member2_r': '內容編輯',
    'about.member2_d': '來自全球各地的志願者，每週共同篩選、翻譯並整理新聞內容。',
    'about.join_t': '加入我們',
    'about.join_d': '如果你也相信性別平等，歡迎訂閱我們的週報，或者聯繫我們成為志願編輯。',
    'about.join_btn': '聯繫我們',
    'about.subscribe_label': '訂閱週報',
    'about.subscribe_text': '每週五，一封郵件，帶你了解全球女性議題最新動態。免費訂閱，隨時退訂。',
    'about.contact_label': '聯繫我們',
    'about.contact_text': '歡迎投稿、勘誤，或申請成為志願編輯。',
    'about.contact_line': '聯繫與投稿：futureyuan39@gmail.com',
    'subscribe.label': 'Subscribe · 訂閱',
    'subscribe.title': '不錯過每一個她的故事',
    'subscribe.p': '每週五，一封郵件，帶你了解全球女性議題最新動態。免費訂閱，隨時退訂。',
    'subscribe.placeholder': '你的郵箱地址',
    'subscribe.btn': '一鍵訂閱（郵件已預填）',
    'subscribe.note': '點按鈕會開啟你的郵件程式，主旨與內文已經寫好——只需按傳送。也可以直接寄信到 futureyuan39@gmail.com，標題寫「訂閱」。',
    'subscribe.privacy': '隱私說明：你留下的郵箱只會用於寄送每週週報，不會用於其他用途，也不會提供給任何第三方。想退訂隨時回信寫「退訂」即可，我會立即從名單中移除。',
    'submit.label': 'Submit · 投稿與勘誤',
    'submit.title': '把她的故事交給我們',
    'submit.p': '歡迎投稿：新聞線索、選題建議、作品條目（女性創作者的電影 / 圖書 / 藝術作品），以及內容勘誤。',
    'submit.name': '你的稱呼（可不填）',
    'submit.topic': '主題（新聞線索 / 作品條目 / 勘誤）',
    'submit.content': '寫下內容與來源連結…',
    'submit.btn': '生成郵件內容',
    'submit.note': '提交後我們會收到，並會在 7 天內回覆（無論是否採用）。若站內提交暫時不可用，頁面會給你一段可直接複製的郵件內容。'
  },
  en: {
    'nav.latest': 'Latest', 'nav.archive': 'Archive', 'nav.works': 'Directory',
    'nav.about': 'About', 'nav.subscribe': 'Subscribe', 'nav.submit': 'Submit', 'nav.shop': 'Shop',
    'nav.topic': 'Special', 'home.topicCta': 'Tracking · Afghan Women →',
    'nav.columns': 'Columns',
      'nav.ventures': 'Opportunities',
    'col.label': 'Columns · browse by issue',
    'col.title': 'Five columns',
    'col.intro': 'Weekly news and library works gathered by issue. Updated each week, accumulating over time.',
    'col.news': 'News in this column',
    'col.works': 'Works in this column',
    'col.back': '← Back to columns',
    'col.empty': 'This column is still building up.',
    'col.all_works': 'See everything in the directory',
    'mail.sent': 'Received — thank you. We reply within 7 days either way.',
    'mail.sending': 'Sending…',
    'mail.failed': 'In-site submit is unavailable — your message is ready to copy below',
    'mail.thanks_sub': 'Subscribed — thank you. One email each Friday, unsubscribe anytime.',
    'mail.title': 'Your message is ready',
    'mail.howto': 'Many computers and phones have no mail app set up, so we do not auto-redirect. Copy below, then open your email (web or app), paste and send to:',
    'mail.copy_all': 'Copy everything',
    'mail.copy_mail': 'Copy address',
    'mail.open_app': 'Or: open in your mail app',
    'mail.copied': 'Copied ✓',
    'mail.copied_cn': 'Address copied ✓',
    'detail.label': 'Detail',
    'detail.home_label': 'One question per issue',
    'detail.read': 'Read this issue’s question →',
    'detail.sources': 'Sources',
    'detail.related': 'Related artists in our library',
    'detail.author_label': 'Written by',
    'detail.more': 'Previous questions',
    'detail.empty': 'Coming soon: one question each issue, broken down into checkable detail.',
    'detail.notfound': 'Not found',
    'detail.back': 'Back to archive',
    'detail.works_link': 'View in the directory',
    'submit.guide_label': 'Submission guidelines',
    'submit.g1_t': 'What we want',
    'submit.g1_d': 'Themes aligned with our weekly digest: unpaid care work, bodies and healthcare, career interruptions, public space, what is missing from art history, how women’s knowledge gets named, AI and gender bias — plus interviews and field notes.',
    'submit.g2_t': 'Length and form',
    'submit.g2_d': '800–3000 words, or a single 300-word observation. Chinese preferred; English or Traditional Chinese welcome. Facts need sources — link original material for any figure or institution.',
    'submit.g3_t': 'Rights and credit',
    'submit.g3_d': 'Original, first-publication by default. You keep copyright; we get a non-exclusive licence to publish and repost long-term with credit. If it appeared elsewhere, tell us.',
    'submit.g4_t': 'Payment and timing',
    'submit.g4_d': 'This is currently a personal non-profit project; payment is negotiated per piece (some themed issues have a budget). We reply within 7 days either way.',
    'footer.collab': 'Collaboration',
    'footer.collab_shop': 'Brands: women-founded products',
    'footer.collab_link': 'Link exchange (open slots)',
    'footer.collab_submit': 'Call for pitches & guidelines',
    'shop.label': 'Shop',
    'shop.title': 'Shop: our own picks and her recommendations',
    'shop.intro': 'Two kinds of things live here: (1) our own small everyday goods, shipped directly by the partner factory and clearly labelled “our own pick”; (2) recommendations from brands founded or led by women that we know — never paid placement. We state our relationship with every item.',
    'shop.how_t': 'How we choose',
    'shop.how_d': '① Founded or led by women (we say which)　② Mid-priced and accessible — no luxury or impulse buys　③ We have used it or know it in depth　④ No paid placement, no sponsored posts; proceeds come from disclosed affiliate links or our own stock',
    'shop.slots_t': 'First slots',
    'shop.slots_d': 'Slots are being filled. We are prioritising women-founded brands in home, health, stationery, mother-and-baby and workwear. If you run one, write to us with the brand and founder details.',
    'shop.contact_t': 'Brands and reader picks',
    'shop.contact_d': 'Brands: tell us about the founder, the brand and the product — there is no listing fee. Readers: if you have used something good from a women-founded brand, tell us too.',
    'shop.disclosure_t': 'Disclosure',
    'shop.disclosure_d': 'Every recommendation states the price range, whether it is an affiliate link, and our relationship with the brand. All editorial content stays free; recommendation income only covers running costs.',
    'nav.cta': 'Subscribe',
    'brand.tag': 'Global Women\'s Issues Weekly',
    'hero.label': 'VOL. 001 · THIRD WEEK OF SEPTEMBER 2026',
    'hero.line1': 'They became',
    'hero.line2': 'what no one wrote for them.',
    'hero.mission': 'Recording the world women are living through — and the world women are creating.',
    'note.label': "Curator's Note",
    'note.week': 'Week {n}',
    'watch.label': 'Woman to Watch',
    'watch.sub': 'One woman each issue — not always a household name',
    'watch.more': 'About her →',
    'hero.lead': 'Every week we curate the world\'s most important news on women\'s rights, gender equality and social change — and build a searchable directory of films, books and art by women, so every woman creator can be seen and found.',
    'hero.img_caption': 'Illustrative image',
    'hero.btn.read': 'Read this issue →',
    'hero.btn.works': 'Browse the directory',
    'hero.btn.subscribe': 'Subscribe free',
    'sec.digest_label': 'The Digest · This Week',
    'sec.digest_title': 'Issue 001 · Top Stories',
    'sec.more_archive': 'All issues →',
    'sec.featured_label': 'Featured · Her Works',
    'sec.featured_title': 'This Week\'s Picks',
    'sec.more_works': 'Full directory →',
    'home.read_full': 'Read the full issue →',
    'footer.tagline': 'Global Women\'s Issues Weekly · Every Friday',
    'footer.col1': 'Sections', 'footer.col2': 'About', 'footer.col3': 'Mission',
    'footer.mission1': 'They became what no one had written for them.',
    'footer.mission2': 'Recording the world women are living through — and the world women are creating.',
    'footer.contact': 'Contact: futureyuan39@gmail.com',
    'footer.copyright': '© 2026 Wake Up Girls',
    'footer.note': 'For reference only · Corrections & submissions welcome',
    'footer.images': 'Image credits: covers and some illustrations come from public sources such as Douban and Wikimedia Commons; all rights remain with their original owners. They are shown here for reference and discovery only, not for commercial use. Takedown or objections:',
    'ticker.hint': 'Browse the directory by region',
    'archive.label': 'Archive · Past Issues',
    'archive.title': 'Past Issues',
    'archive.empty': 'No past issues yet.',
    'issue.notfound': 'Issue not found',
    'issue.back': '← Back to archive',
    'issue.src': 'Source',
    'item.why': 'Why it matters　',
    'item.vpn_hint': 'may need a VPN',
    'item.search_cn': 'Search Chinese coverage',
    'item.agg_note': 'Original link is an aggregator redirect; full summary is on this page',
    'issue.read_more': 'Read the full story →',
    'news.notfound': 'Story not found',
    'news.origin': 'This article was compiled by the Wake Up Girls editorial team. Original source: ',
    'news.disclaimer': 'For reference only. Copyright belongs to the original author and outlet.',
    'news.img_caption': 'Illustrative image',
    'news.img_note': 'This is an illustrative image, not a photo of the event.',
    'news.back_issue': '← Back to this issue',
    'news.back_home': 'Home',
    'works.label': 'Directory · Her Works',
    'works.title': 'Works Directory',
    'works.intro': 'Films by women directors, books by women writers, and art by women artists. Click a card to open its on-site detail page.',
    'works.placeholder': 'Search: title / creator / country / keyword…',
    'works.all': 'All', 'works.film': 'Films', 'works.book': 'Books', 'works.art': 'Art', 'works.theme': 'Women-themed',
    'works.sort_label': 'Sort', 'works.sort_default': 'Default', 'works.sort_year': 'Year', 'works.sort_country': 'Country', 'works.sort_alpha': 'A–Z',
    'works.region_all': 'All regions',
    'works.f_country': 'Country', 'works.f_decade': 'Decade', 'works.f_letter': 'Letter', 'works.f_sort': 'Sort',
    'works.all_countries': 'All countries', 'works.all_decades': 'All decades', 'works.all_letters': 'All letters',
    'works.sort_new': 'Newest first', 'works.sort_az': 'A–Z', 'works.sort_country': 'By country',
    'works.sort_default': 'Default',
    'works.count': '{n} item(s) found',
    'works.keyword': ' (keyword: {k})',
    'works.empty': 'No matches. Try another keyword.',
    'work.notfound': 'Work not found',
    'err.label': '404 · Page not found',
    'err.title': 'This page went missing',
    'err.desc': "The link may have expired, or the address was mistyped. Head back home for this week's picks, or browse the directory.",
    'err.home': 'Back home',
    'err.works': 'Directory',
    'work.label': 'Directory · Detail',
    'work.coverSrc': 'Cover image sourced from public channels such as Douban / Wikimedia Commons; rights belong to their owners. Shown here for reference only.',
    'work.ownPoster': 'Poster designed by Wake Up Girls.',
    'work.award': 'Recognition',
    'work.tags': 'Tags',
    'work.links': 'Links',
    'work.douban': 'Search on Douban',
    'work.baike': 'Search on Baidu Baike',
    'work.pd': 'Free download / read online (public domain)',
    'work.pd_note': 'This work is in the public domain and can be obtained legally for free.',
    'work.back': '← Back to the directory',
    'about.label': 'About Us',
    'about.why_title': 'Why Wake Up Girls Exists',
    'about.why_text': 'In an age of information overload, important news about women\'s rights, gender equality and social change happens somewhere in the world every single day. Too often, those voices drown in the noise. Wake Up Girls exists to make them heard.',
    'about.mission_label': 'Our Mission',
    'about.mission_text': 'Every week we select, organise and present the world\'s most important stories on women\'s issues for Chinese-language readers — so more people understand, care, and take part in advancing gender equality.',
    'about.v1_t': 'Independent', 'about.v1_d': 'We take no sponsored posts and no political funding. To keep this site running in mainland China over the long term, we only recommend products from women-founded businesses; prices and any affiliate links are always disclosed, and all proceeds go to running costs (servers, domain, APIs). Our position serves facts and women’s rights only.',
    'about.v2_t': 'Global Perspective', 'about.v2_d': 'From Asia to Africa, from Europe to Latin America, we follow women\'s stories in every corner of the world.',
    'about.v3_t': 'Non-profit Spirit', 'about.v3_d': 'Wake Up Girls is a fully non-profit project. All content is free and open, always.',
    'about.v4_t': 'Action-oriented', 'about.v4_d': 'We don\'t just report — we hope every piece sparks reflection and action in our readers.',
    'about.story_label': 'From a Personal Reading Habit to a Non-profit Weekly',
    'about.s1': 'Wake Up Girls began with a simple habit: spending a few hours each week reading news about women\'s issues from around the world, then sorting out the most important parts and sharing them with friends.',
    'about.s2': 'Gradually the sharing turned into a weekly newsletter. As its readers grew, we realised this was not just a personal hobby but a need — the Chinese-speaking world needs an independent window focused on global women\'s issues.',
    'about.s3': 'We have no big team and no venture capital — just a group of people who believe in gender equality, doing this in their spare time. It is our choice, and our pride.',
    'about.team_label': 'Who We Are',
    'about.team_text': 'Wake Up Girls is maintained by a group of volunteers around the world. We come from different backgrounds, but share one belief: information is where change begins.',
    'about.member1_n': 'Yuan Xiuzhong', 'about.member1_r': 'Founder & Editor-in-Chief',
    'about.member1_d': 'Long focused on women\'s issues and the media landscape, believing every recorded story has the power to change the world.',
    'about.member2_n': 'Volunteer Editors', 'about.member2_r': 'Content Editors',
    'about.member2_d': 'Volunteers from around the world who every week help select, translate and organise news content.',
    'about.join_t': 'Join Us',
    'about.join_d': 'If you also believe in gender equality, subscribe to our weekly — or contact us to become a volunteer editor.',
    'about.join_btn': 'Contact Us',
    'about.subscribe_label': 'Subscribe to the Weekly',
    'about.subscribe_text': 'One email every Friday, bringing you the latest on global women\'s issues. Free to subscribe, unsubscribe anytime.',
    'about.contact_label': 'Contact Us',
    'about.contact_text': 'Submissions, corrections and volunteer applications are all welcome.',
    'about.contact_line': 'Contact & submissions: futureyuan39@gmail.com',
    'subscribe.label': 'Subscribe · Weekly Email',
    'subscribe.title': 'Never Miss Her Story',
    'subscribe.p': 'One email every Friday, bringing you the latest on global women\'s issues. Free to subscribe, unsubscribe anytime.',
    'subscribe.placeholder': 'Your email address',
    'subscribe.btn': 'Subscribe in one click (email prefilled)',
    'subscribe.note': 'The button opens your mail app with the subject and body already written — just hit send. Or email futureyuan39@gmail.com with the subject "subscribe".',
    'subscribe.privacy': "Privacy: your email is used only to send the weekly digest, never for anything else and never shared with third parties. Reply 'unsubscribe' at any time and I will remove you immediately.",
    'submit.label': 'Submit · Tips & Corrections',
    'submit.title': 'Send Us Her Story',
    'submit.p': 'Welcome: news tips, story ideas, directory entries (films / books / art by women), and corrections.',
    'submit.name': 'Your name (optional)',
    'submit.topic': 'Topic (news tip / directory entry / correction)',
    'submit.content': 'Write your content and source links…',
    'submit.btn': 'Send submission email',
    'submit.note': '提交后我们会收到，并会在 7 天内回复（无论是否采用）。若站内提交临时不可用，页面会给你一段可直接复制的邮件内容。'
  }
};

var REGION_EN = { '全球': 'Global', '欧洲': 'Europe', '北美': 'North America', '拉美': 'Latin America',
  '中东': 'Middle East', '非洲': 'Africa', '南亚': 'South Asia', '东亚': 'East Asia',
  '大洋洲': 'Oceania', '中国': 'China' };
var COUNTRY_EN = { '美国': 'USA', '英国': 'UK', '法国': 'France', '中国': 'China', '丹麦': 'Denmark',
  '意大利': 'Italy', '加拿大': 'Canada', '新西兰': 'New Zealand', '日本': 'Japan', '韩国': 'South Korea',
  '中国香港': 'Hong Kong, China', '中国台湾': 'Taiwan, China', '墨西哥': 'Mexico', '北马其顿': 'North Macedonia',
  '尼日利亚': 'Nigeria', '塞尔维亚': 'Serbia', '法国/美国': 'France/USA', '日本/美国': 'Japan/USA',
  '加拿大/美国': 'Canada/USA' };

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function isEn() { return state.lang === 'en'; }
function t(key) {
  var d = UI[state.lang] || UI['zh-CN'];
  if (d[key] !== undefined) return d[key];
  return UI['zh-CN'][key] !== undefined ? UI['zh-CN'][key] : key;
}
function L(obj, field) {
  if (!obj) return '';
  if (isEn() && obj.en && obj.en[field] !== undefined) return obj.en[field];
  return obj[field] !== undefined ? obj[field] : '';
}
function fmt(str, map) {
  return String(str).replace(/\{(\w+)\}/g, function (m, k) { return map[k] !== undefined ? map[k] : m; });
}
function dataIssues() { return state.lang === 'zh-Hant' ? (window.ISSUES_HANT || window.ISSUES) : window.ISSUES; }
function dataWorks() { return state.lang === 'zh-Hant' ? (window.WORKS_HANT || window.WORKS) : window.WORKS; }
function regionName(r) { return isEn() ? (REGION_EN[r] || r) : r; }
function catName(sec) { return isEn() ? (sec.en_cat || sec.cat) : sec.cat; }
function countryName(c) { return isEn() ? (COUNTRY_EN[c] || c) : c; }
function workTitle(w) {
  if (isEn()) { var e = window.WORKS_EN && window.WORKS_EN[w.title]; if (e && e.t) return e.t; }
  return w.title;
}
function workCreator(w) {
  if (isEn()) { var e = window.WORKS_EN && window.WORKS_EN[w.title]; if (e && e.c) return e.c; }
  return w.creator;
}
function typeName(c) {
  if (isEn()) return { film: 'Film', book: 'Book', art: 'Art', theme: 'Women-themed' }[c] || c;
  return { film: '电影', book: '图书', art: '艺术', theme: '女性题材' }[c] || c;
}
function workLink(w) {
  var q = encodeURIComponent(w.title.replace(/[《》]/g, ""));
  if (w.c === "film") return "https://search.douban.com/movie/subject_search?search_text=" + q;
  if (w.c === "book") return "https://search.douban.com/book/subject_search?search_text=" + q;
  return "https://www.baidu.com/s?wd=" + encodeURIComponent(w.creator + " " + w.title);
}

/* ---------- 导航高亮 / 语言切换 / 移动菜单 ---------- */
(function () {
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll("nav.menu a[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.classList.add("active");
    });
  }
  var sw = document.getElementById("langSwitch");
  if (sw) {
    sw.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        state.lang = b.getAttribute("data-lang");
        try { localStorage.setItem("wug-lang", state.lang); } catch (e) {}
        applyLang();
      });
    });
  }
  /* 移动端菜单：点汉堡展开；点链接 / 点空白 / 按 ESC / 转桌面宽度 均收起 */
  var burger = document.getElementById("navBurger");
  var menu = document.getElementById("navMenu");
  if (burger && menu) {
    function setMenu(open) {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    }
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-controls", "navMenu");
    burger.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenu(!menu.classList.contains("open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (!menu.contains(e.target) && e.target !== burger && !burger.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }
})();

function applyLang() {
  document.documentElement.lang = state.lang === 'zh-Hant' ? 'zh-Hant' : (state.lang === 'en' ? 'en' : 'zh-CN');
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var v = t(el.getAttribute("data-i18n"));
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    el.placeholder = t(el.getAttribute("data-i18n-ph")) || "";
  });
  var te = document.querySelector("title");
  if (te) {
    var base = te.getAttribute("data-zh") || te.textContent;
    if (state.lang === 'en' && te.getAttribute("data-en")) document.title = te.getAttribute("data-en");
    else if (state.lang === 'zh-Hant' && te.getAttribute("data-hant")) document.title = te.getAttribute("data-hant");
    else document.title = base;
  }
  var hl = document.getElementById("heroLabel");
  if (hl) hl.textContent = t('hero.label');
  var sw = document.getElementById("langSwitch");
  if (sw) sw.querySelectorAll("button").forEach(function (b) {
    b.classList.toggle("on", b.getAttribute("data-lang") === state.lang);
  });
  renderAll();
  afterRender();
}

/* ---------- 配图 ---------- */
function imgBlock(item, catLabel, cls) {
  if (item && item.img) {
    return '<div class="' + cls + '"><img src="' + esc(item.img) + '" alt="' + esc(L(item, 't')) + '" loading="lazy" /></div>';
  }
  return '<div class="' + cls + ' ph-img"><span>' + esc(catLabel || 'Wake Up Girls') + "</span></div>";
}

/* ---------- 滚动动效 / 页面过渡 / 跑马灯 ---------- */
function initChrome() {
  if (!document.querySelector(".atmosphere")) {
    var atmo = document.createElement("div");
    atmo.className = "atmosphere";
    atmo.setAttribute("aria-hidden", "true");
    atmo.innerHTML =
      '<span class="wave w1"></span><span class="wave w2"></span><span class="wave w3"></span>' +
      '<span class="caustic c1"></span><span class="caustic c2"></span>';
    document.body.insertBefore(atmo, document.body.firstChild);
  }
  if (!document.getElementById("scrollBar")) {
    var bar = document.createElement("div");
    bar.id = "scrollBar"; bar.className = "scroll-bar";
    document.body.appendChild(bar);
  }
  if (!document.getElementById("toTop")) {
    var bt = document.createElement("button");
    bt.id = "toTop"; bt.className = "to-top"; bt.type = "button";
    bt.setAttribute("aria-label", "Back to top"); bt.innerHTML = "↑";
    bt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.body.appendChild(bt);
  }
  if (!document.getElementById("pageVeil")) {
    var veil = document.createElement("div");
    veil.id = "pageVeil"; veil.className = "page-veil leaving";
    document.body.appendChild(veil);
    // 入场：遮罩由不透明渐隐，形成柔和过渡
    requestAnimationFrame(function () {
      setTimeout(function () {
        veil.classList.remove("leaving");
        veil.classList.add("gone");
      }, 60);
    });
  }
}

function initScrollFX() {
  var bar = document.getElementById("scrollBar");
  var header = document.querySelector("header.site");
  var toTop = document.getElementById("toTop");
  var hero = document.querySelector(".hero-ed");
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(y / h, 1) : 0) + ")";
    if (header) header.classList.toggle("scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 600);
    if (hero) {
      var hh = hero.offsetHeight || 1;
      var p = Math.min(y / hh, 1);
      hero.style.setProperty("--hero-shift", (y * 0.12) + "px");
      hero.style.setProperty("--hero-fade", (1 - p * 0.8).toFixed(3));
      hero.style.setProperty("--hero-glow", p.toFixed(3));
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  var els = document.querySelectorAll(".reveal:not(.in)");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });
  els.forEach(function (e) { io.observe(e); });
}

function initTransitions() {
  document.body.classList.add("page-in");
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || a.target === "_blank" || a.hasAttribute("download")) return;
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    var veil = document.getElementById("pageVeil");
    var go = function () { location.href = href; };
    if (veil) {
      veil.classList.remove("gone");
      veil.classList.add("entering");
      document.body.classList.add("page-out");
      setTimeout(go, 320);
    } else {
      document.body.classList.add("page-out");
      setTimeout(go, 260);
    }
  });
}

function renderTicker() {
  var el = document.getElementById("regionTicker");
  if (!el) return;
  /* 每个地区有多少件作品；点击跳到已按该地区筛选的作品库 */
  var all = dataWorks() || [];
  var counts = {};
  all.forEach(function (w) { if (w.region) counts[w.region] = (counts[w.region] || 0) + 1; });
  var order = ["全球", "欧洲", "北美", "拉美", "中东", "非洲", "南亚", "东亚", "大洋洲", "中国"];
  var regions = order.filter(function (r) { return counts[r]; });
  if (!regions.length) { el.hidden = true; return; }
  el.hidden = false;
  var one = regions.map(function (r) {
    return '<a class="tick" href="works.html?region=' + encodeURIComponent(r) + '">' +
      esc(regionName(r)) + '<span class="tick-n">' + counts[r] + "</span></a>" +
      '<span class="tick-dot">◆</span>';
  }).join("");
  el.innerHTML = '<div class="ticker-track">' + one + one + "</div>";
}

function afterRender() {
  initReveal();
  renderTicker();
}

/* ---------- 卡片 ---------- */
function coverFor(idx) {
  return (window.COVERS && window.COVERS[idx]) || (window.POSTERS && window.POSTERS[idx]) || "";
}

function workCard(w, idx) {
  if (idx === undefined || idx === null || (dataWorks()[idx] && dataWorks()[idx].title !== w.title)) {
    var fi = (dataWorks() || []).findIndex(function (x) { return x.title === w.title && x.c === w.c; });
    if (fi >= 0) idx = fi;
  }
  var img = coverFor(idx);
  var meta = [workCreator(w), w.year].filter(Boolean).join(" · ");
  return (
    '<div class="card work-card reveal" style="transition-delay:' + ((idx || 0) % 6) * 50 + 'ms">' +
    '<a href="work.html?i=' + idx + '" class="card-media"><div class="card-img poster">' +
    (img ? '<img src="' + esc(img) + '" alt="' + esc(workTitle(w)) + '" loading="lazy" />' : "") +
    '</div></a>' +
    '<div class="work-meta">' +
    '<div class="card-top"><span class="cat">' + typeName(w.c) + '</span><span class="region">' +
    esc(regionName(w.region) || countryName(w.country)) + "</span></div>" +
    '<h3><a href="work.html?i=' + idx + '">' + esc(workTitle(w)) + "</a></h3>" +
    '<div class="meta">' + esc(meta) + "</div>" +
    (w.a ? '<div class="award">★ ' + esc(w.a) + "</div>" : "") +
    "</div></div>"
  );
}

/* ---------- 首页 ---------- */
function renderLatest() {
  var el = document.getElementById("latest");
  if (!el || !dataIssues() || !dataIssues().length) return;
  var issue = dataIssues()[0];
  // 拉平所有条目（保持分类顺序）
  var flat = [];
  issue.sections.forEach(function (sec) {
    sec.items.forEach(function (it) { flat.push({ it: it, sec: sec }); });
  });
  if (!flat.length) { el.innerHTML = '<p class="muted">…</p>'; return; }

  function metaHtml(o) {
    return '<div class="dg-meta"><span class="dg-cat">' + esc(catName(o.sec)) +
      '</span><span class="dg-region">' + esc(regionName(o.it.region)) + "</span></div>";
  }

  // 大卡（col-span-2）
  var lead = flat[0];
  var html =
    '<article class="dg-lead">' +
      '<a class="dg-media" href="news.html?id=' + esc(lead.it.id) + '">' +
        imgBlock(lead.it, catName(lead.sec), "dg-img") +
      "</a>" +
      '<div class="dg-lead-body">' +
        metaHtml(lead) +
        '<h2><a href="news.html?id=' + esc(lead.it.id) + '">' + esc(L(lead.it, 't')) + "</a></h2>" +
        "<p>" + esc(L(lead.it, 'd')) + "</p>" +
        '<a class="dg-more" href="news.html?id=' + esc(lead.it.id) + '">' + esc(t('issue.read_more')) + "</a>" +
      "</div>" +
    "</article>";

  // 右侧列表（8 条，确保铺满大图旁的高度，底部不留空）
  html += '<div class="dg-side">';
  flat.slice(1, 9).forEach(function (o) {
    html +=
      '<article class="dg-item">' +
        '<a class="dg-thumb" href="news.html?id=' + esc(o.it.id) + '">' +
          imgBlock(o.it, catName(o.sec), "dg-timg") +
        "</a>" +
        '<div class="dg-item-body">' +
          metaHtml(o) +
          '<h3><a href="news.html?id=' + esc(o.it.id) + '">' + esc(L(o.it, 't')) + "</a></h3>" +
          "<p>" + esc(L(o.it, 'd')) + "</p>" +
        "</div>" +
      "</article>";
  });
  html += "</div>";
  el.innerHTML = html;
}

/* 每期「她的作品」选品：优先用本期 issue.picks（主理人选品，存作品标题而非下标，避免数据变动后错位）；
   没有 picks 时回退为「按类型各取一件」（旧行为）。 */
/* 书名/片名比对用：去掉《》等符号与空格，避免「好东西」对不上「《好东西》」而回退成第一部 */
function normTitle(x) { return String(x == null ? "" : x).replace(/[《》〈〉「」『』\\s·・]/g, ""); }

function featuredPicks() {
  var all = dataWorks();
  var latest = (dataIssues() || [])[0] || {};
  var p = latest.picks || {};
  var out = [];
  ["film", "book", "art"].forEach(function (c) {
    var want = p[c];
    var idx = -1;
    if (want) idx = all.findIndex(function (w) { return w.c === c && normTitle(w.title) === normTitle(want); });
    if (idx < 0) idx = all.findIndex(function (w) { return w.c === c; });
    if (idx >= 0) out.push({ w: all[idx], i: idx });
  });
  return out;
}

function renderFeatured() {
  var el = document.getElementById("featured");
  if (!el || !dataWorks()) return;
  var picks = featuredPicks();
  el.innerHTML = picks.map(function (o) {
    var img = coverFor(o.i);
    var meta = [workCreator(o.w), o.w.year].filter(Boolean).join(" · ");
    return '<div class="mini-cell">' +
      '<a class="mini-thumb poster" href="work.html?i=' + o.i + '">' +
      (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" />' : "") + "</a>" +
      '<div class="mini-body">' +
      '<div class="mini-meta"><span class="cat">' + typeName(o.w.c) + '</span><span class="region">' +
      esc(regionName(o.w.region) || countryName(o.w.country)) + "</span></div>" +
      '<h3><a href="work.html?i=' + o.i + '">' + esc(workTitle(o.w)) + "</a></h3>" +
      '<div class="meta">' + esc(meta) + "</div>" +
      (o.w.a ? '<div class="award">★ ' + esc(o.w.a) + "</div>" : "") +
      "</div></div>";
  }).join("");
}

/* ---------- 本周，一位值得你认识的女性（issue.watch） ----------
   数据在最新一期里：{ name, name_en, role, role_en, region, why, why_en, url, img }
   没有该字段时整块隐藏。 */
function renderWatch() {
  var sec = document.getElementById("watchSec");
  if (!sec) return;
  var latest = (dataIssues() || [])[0] || {};
  var w = latest.watch;
  if (!w || !w.name) { sec.hidden = true; return; }
  sec.hidden = false;
  var isEn = state.lang === 'en';
  var name = (isEn && w.name_en) ? w.name_en : w.name;
  var role = (isEn && w.role_en) ? w.role_en : w.role;
  var why = (isEn && w.why_en) ? w.why_en : L(w, 'why');
  var host = document.getElementById("watchImg");
  if (host) {
    host.innerHTML = w.img
      ? '<img src="' + esc(w.img) + '" alt="' + esc(name) + '" loading="lazy" />'
      : '<span class="watch-initial">' + esc(String(name).slice(0, 1)) + "</span>";
  }
  var nameEl = document.getElementById("watchName");
  if (nameEl) nameEl.textContent = name;
  var roleEl = document.getElementById("watchRole");
  if (roleEl) roleEl.textContent = [role, regionName(w.region)].filter(Boolean).join(" · ");
  var whyEl = document.getElementById("watchWhy");
  if (whyEl) whyEl.textContent = why || "";
  var linkEl = document.getElementById("watchLink");
  if (linkEl) {
    if (w.url) {
      linkEl.href = w.url;
      linkEl.textContent = t('watch.more');
      linkEl.hidden = false;
    } else { linkEl.hidden = true; }
  }
}

/* ---------- 往期 ---------- */
/* 从网址带入地区筛选：首页跑马灯点进来时用（works.html?region=东亚）
   直接触发作品库页已有的地区按钮，复用它全部筛选逻辑 */
function applyRegionFromUrl() {
  var q = "";
  try { q = new URLSearchParams(location.search).get("region") || ""; } catch (e) { return; }
  if (!q) return;
  var btn = document.querySelector('#regionTabs button[data-region="' + q.replace(/"/g, "") + '"]');
  if (btn) setTimeout(function () { btn.click(); }, 60);
}

function renderArchive() {
  var el = document.getElementById("archive-list");
  if (!el || !dataIssues()) return;
  var list = dataIssues();
  if (!list.length) {
    el.innerHTML = '<p class="muted">' + esc(t('archive.empty')) + "</p>";
    return;
  }
  el.innerHTML = list
    .map(function (iss) {
      var items = 0;
      iss.sections.forEach(function (s) { items += s.items.length; });
      return (
        '<a href="issue.html?id=' + esc(iss.id) + '">' +
        '<div class="card reveal" style="margin-bottom:14px;">' +
        '<div class="card-top"><span class="cat">' + (isEn() ? "Issue " : "第 ") + esc(iss.id) + (isEn() ? "" : " 期") + '</span><span class="region">' + esc(iss.period) + "</span></div>" +
        '<h3 style="font-family:var(--serif);font-size:21px;font-weight:700;">' + esc(L(iss, 'title')) + "</h3>" +
        "<p>" + esc(L(iss, 'summary')) + "</p>" +
        '<div class="src">' + items + " " + (isEn() ? "stories" : "条精选") + " · " + (isEn() ? "Read →" : "点击阅读 →") + "</div>" +
        "</div></a>"
      );
    })
    .join("");
}

/* ---------- 单期详情 ---------- */
function renderIssue() {
  var id = new URLSearchParams(location.search).get("id");
  var issue = (dataIssues() || []).find(function (i) { return i.id === id; });
  var el = document.getElementById("issue");
  if (!el) return;
  if (!issue) {
    el.innerHTML = '<div class="panel"><h2>' + esc(t('issue.notfound')) + '</h2><p class="muted"><a href="archive.html">' + esc(t('issue.back')) + "</a></p></div>";
    return;
  }
  document.title = L(issue, 'title') + " | Wake Up Girls";
  var html =
    (issue.img ? '<div class="issue-cover"><img src="' + esc(issue.img) + '" alt="' + esc(L(issue, 'title')) + '" /></div>' : "") +
    '<div class="card" style="margin-bottom:22px;">' +
    '<div class="card-top"><span class="cat">' + (isEn() ? "Issue " : "第 ") + esc(issue.id) + (isEn() ? "" : " 期") + '</span><span class="region">' + esc(issue.period) + "</span></div>" +
    '<h2 style="font-family:var(--serif);font-size:32px;font-weight:800;margin:8px 0;">' + esc(L(issue, 'title')) + "</h2>" +
    '<p class="muted">' + esc(L(issue, 'summary')) + "</p>" +
    "</div>";
  issue.sections.forEach(function (sec) {
    html += '<div class="sec-heading">' + esc(catName(sec)) + "</div>";
    sec.items.forEach(function (it) {
      var thumb = it.img ? '<img class="issue-thumb" src="' + esc(it.img) + '" alt="" loading="lazy" />' : "";
      html +=
        '<div class="issue-item' + (it.img ? ' has-thumb' : '') + '">' + thumb +
        '<h3><a href="news.html?id=' + esc(it.id) + '">' + esc(L(it, 't')) + "</a></h3>" +
        "<p>" + esc(L(it, 'd')) + "</p>" +
        (it.why ? '<p class="why-line"><span class="why-tag">' + esc(t('item.why')) + "</span>" + esc(L(it, 'why')) + "</p>" : "") +
        '<div class="src">' + esc(regionName(it.region)) + " · " + esc(t('issue.src')) + "：" + esc(it.src) + " · " +
        '<a href="news.html?id=' + esc(it.id) + '" style="color:var(--accent);">' + esc(t('issue.read_more')) + "</a></div>" +
        "</div>";
    });
  });
  html +=
    '<p style="margin-top:28px;"><a class="more" href="archive.html" style="color:var(--accent);">' + esc(t('issue.back')) + '</a>　|　<a class="more" href="index.html" style="color:var(--accent);">' + esc(t('news.back_home')) + "</a></p>";
  el.innerHTML = html;
}

/* ---------- 站内报道页 ---------- */
function renderNews() {
  var id = new URLSearchParams(location.search).get("id");
  var el = document.getElementById("news");
  if (!el) return;
  var item = null, issue = null, sec = null;
  (dataIssues() || []).forEach(function (is) {
    (is.sections || []).forEach(function (s) {
      (s.items || []).forEach(function (it) { if (it.id === id) { item = it; issue = is; sec = s; } });
    });
  });
  if (!item) {
    el.innerHTML = '<div class="panel"><h2>' + esc(t('news.notfound')) + '</h2><p class="muted"><a href="index.html">' + esc(t('news.back_home')) + "</a></p></div>";
    return;
  }
  document.title = L(item, 't') + " | Wake Up Girls";
  var body = (L(item, 'body') || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  el.innerHTML =
    '<div class="card" style="margin-bottom:20px;">' +
    '<div class="card-top"><span class="cat">' + esc(catName(sec)) + '</span><span class="region">' + esc(regionName(item.region)) + " · " + esc(issue.period) + "</span></div>" +
    '<h1 class="news-title">' + esc(L(item, 't')) + "</h1>" +
    '<p class="news-lead">' + esc(L(item, 'd')) + "</p>" +
    "</div>" +
    (item.why ? '<div class="why-box"><span class="why-tag">' + esc(t('item.why')) + "</span><p>" + esc(L(item, 'why')) + "</p></div>" : "") +
    '<figure class="news-figure">' + imgBlock(item, catName(sec), "news-img") +
    "<figcaption>" + esc(t('news.img_caption')) + "　·　" + esc(t('news.img_note')) + "</figcaption></figure>" +
    '<div class="news-body">' + body + "</div>" +
    '<div class="news-source">' +
    sourceBlock(item, L(item, 't')) +
    '<p class="muted" style="font-size:12.5px;">' + esc(t('news.disclaimer')) + "</p>" +
    "</div>" +
    '<p style="margin-top:24px;"><a class="more" href="issue.html?id=' + esc(issue.id) + '" style="color:var(--accent);">' + esc(t('news.back_issue')) + '</a>　|　<a class="more" href="index.html" style="color:var(--accent);">' + esc(t('news.back_home')) + "</a></p>";
}

/* ---------- 作品检索 ---------- */
function renderWorks() {
  var el = document.getElementById("works");
  if (!el || !dataWorks()) return;
  var all = dataWorks();
  var stateW = { cat: "all", region: "all", country: "all", decade: "all", letter: "all", kw: "", sort: "default" };
  var kwInput = document.getElementById("kw");
  var tabs = document.querySelectorAll("#catTabs button");
  var regionTabs = document.querySelectorAll("#regionTabs button");
  var selCountry = document.getElementById("fCountry");
  var selDecade = document.getElementById("fDecade");
  var selLetter = document.getElementById("fLetter");
  var selSort = document.getElementById("fSort");

  function decadeOf(w) {
    var y = parseInt(w.year, 10);
    if (!y || y < 1000) return "";
    return String(Math.floor(y / 10) * 10);
  }
  function decadeLabel(d) { return isEn() ? d + "s" : d + "年代"; }
  function initialOf(i) { return (window.INITIALS && window.INITIALS[i]) || "其他"; }

  /* 填充下拉（值来自数据本身） */
  function fillSelects() {
    if (!selCountry) return;
    var countries = [];
    all.forEach(function (w) { if (w.country && countries.indexOf(w.country) < 0) countries.push(w.country); });
    countries.sort(function (a, b) { return String(a).localeCompare(String(b), "zh-Hans-CN"); });
    var decades = [];
    all.forEach(function (w) { var d = decadeOf(w); if (d && decades.indexOf(d) < 0) decades.push(d); });
    decades.sort(function (a, b) { return parseInt(b, 10) - parseInt(a, 10); });
    var letters = [];
    all.forEach(function (w, i) { var L = initialOf(i); if (letters.indexOf(L) < 0) letters.push(L); });
    letters.sort();

    selCountry.innerHTML = '<option value="all">' + esc(t('works.all_countries')) + "</option>" +
      countries.map(function (c) { return '<option value="' + esc(c) + '">' + esc(countryName(c)) + "</option>"; }).join("");
    selDecade.innerHTML = '<option value="all">' + esc(t('works.all_decades')) + "</option>" +
      decades.map(function (d) { return '<option value="' + d + '">' + esc(decadeLabel(d)) + "</option>"; }).join("");
    selLetter.innerHTML = '<option value="all">' + esc(t('works.all_letters')) + "</option>" +
      letters.map(function (L) { return '<option value="' + esc(L) + '">' + esc(L) + "</option>"; }).join("");
    if (selSort) {
      selSort.innerHTML =
        '<option value="default">' + esc(t('works.sort_default')) + "</option>" +
        '<option value="year">' + esc(t('works.sort_new')) + "</option>" +
        '<option value="alpha">' + esc(t('works.sort_az')) + "</option>" +
        '<option value="country">' + esc(t('works.sort_country')) + "</option>";
    }
    selCountry.value = stateW.country;
    selDecade.value = stateW.decade;
    selLetter.value = stateW.letter;
    if (selSort) selSort.value = stateW.sort;
  }

  function compare(a, b) {
    var wa = a.w, wb = b.w;
    if (stateW.sort === "year") {
      var ya = parseInt(wa.year, 10) || 0, yb = parseInt(wb.year, 10) || 0;
      if (yb !== ya) return yb - ya;
    } else if (stateW.sort === "alpha") {
      return String(workTitle(wa)).localeCompare(String(workTitle(wb)), "zh-Hans-CN");
    } else if (stateW.sort === "country") {
      var c = String(countryName(wa.country)).localeCompare(String(countryName(wb.country)), "zh-Hans-CN");
      if (c !== 0) return c;
      return (parseInt(wb.year, 10) || 0) - (parseInt(wa.year, 10) || 0);
    }
    return a.i - b.i;
  }

  /* ---- 记住筛选状态与滚动位置：从作品详情返回时不再回到"全部" ---- */
  var STORE = "wugWorksFilter";
  var FILTER_KEYS = ["cat", "region", "country", "decade", "letter", "sort", "kw"];
  function saveWorksState() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(stateW));
    } catch (e) {}
    try {
      var q = [];
      FILTER_KEYS.forEach(function (k) {
        if (stateW[k] && stateW[k] !== "all") q.push(k + "=" + encodeURIComponent(stateW[k]));
      });
      history.replaceState(null, "", location.pathname + (q.length ? "?" + q.join("&") : ""));
    } catch (e) {}
  }
  function readWorksState() {
    var out = {};
    try {
      FILTER_KEYS.forEach(function (k) {
        var v = new URLSearchParams(location.search).get(k);
        if (v) out[k] = v;
      });
    } catch (e) {}
    if (!Object.keys(out).length) {
      try {
        var raw = sessionStorage.getItem(STORE);
        if (raw) out = JSON.parse(raw) || {};
      } catch (e) {}
    }
    return out;
  }
  function restoreWorksState() {
    var st = readWorksState();
    if (!st || !Object.keys(st).length) return 0;
    FILTER_KEYS.forEach(function (k) {
      if (st[k] !== undefined && st[k] !== null && st[k] !== "") stateW[k] = st[k];
    });
    /* 同步界面：按钮高亮 + 下拉 + 关键词 */
    tabs.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-cat") === stateW.cat); });
    regionTabs.forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-region") === stateW.region); });
    if (selCountry) selCountry.value = stateW.country;
    if (selDecade) selDecade.value = stateW.decade;
    if (selLetter) selLetter.value = stateW.letter;
    if (selSort) selSort.value = stateW.sort;
    if (kwInput) kwInput.value = stateW.kw || "";
    var sv = 0;
    try { sv = parseInt(sessionStorage.getItem(STORE + ".scroll") || "0", 10) || 0; } catch (e) {}
    return sv;
  }

  function apply() {
    var list = all.map(function (w, i) { return { w: w, i: i }; }).filter(function (o) {
      var w = o.w;
      if (stateW.cat !== "all" && w.c !== stateW.cat) return false;
      if (stateW.region !== "all" && w.region !== stateW.region) return false;
      if (stateW.country !== "all" && w.country !== stateW.country) return false;
      if (stateW.decade !== "all" && decadeOf(w) !== stateW.decade) return false;
      if (stateW.letter !== "all" && initialOf(o.i) !== stateW.letter) return false;
      if (!stateW.kw) return true;
      var hay = [workTitle(w), workCreator(w), w.title, w.creator, w.country, w.region, w.d, (w.tags || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(stateW.kw.toLowerCase()) >= 0;
    });
    list.sort(compare);
    var cnt = document.getElementById("count");
    if (cnt) cnt.textContent = fmt(t('works.count'), { n: list.length }) + (stateW.kw ? fmt(t('works.keyword'), { k: stateW.kw }) : "");
    el.innerHTML = list.length
      ? list.map(function (o) { return workCard(o.w, o.i); }).join("")
      : '<p class="muted">' + esc(t('works.empty')) + "</p>";
    afterRender();
    saveWorksState();
  }

  if (kwInput) kwInput.addEventListener("input", function () { stateW.kw = kwInput.value.trim(); apply(); });
  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      stateW.cat = b.getAttribute("data-cat");
      apply();
    });
  });
  regionTabs.forEach(function (b) {
    b.addEventListener("click", function () {
      regionTabs.forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      stateW.region = b.getAttribute("data-region");
      apply();
    });
  });
  if (selCountry) selCountry.addEventListener("change", function () { stateW.country = selCountry.value; apply(); });
  if (selDecade) selDecade.addEventListener("change", function () { stateW.decade = selDecade.value; apply(); });
  if (selLetter) selLetter.addEventListener("change", function () { stateW.letter = selLetter.value; apply(); });
  if (selSort) selSort.addEventListener("change", function () { stateW.sort = selSort.value; apply(); });

  fillSelects();
  restoreWorksState();
  apply();
}

/* ---------- 作品详情页 ---------- */
function renderWork() {
  var params = new URLSearchParams(location.search);
  var idxParam = params.get("i");
  var key = params.get("id");
  var el = document.getElementById("work");
  if (!el) return;
  var list = dataWorks() || [];
  var w = null;
  if (idxParam !== null && list[+idxParam]) { w = list[+idxParam]; key = String(encodeURIComponent(w.title)); }
  else if (key) { w = list.find(function (x) { return encodeURIComponent(x.title) === key || x.title === key; }); }
  if (!w) {
    el.innerHTML = '<div class="panel"><h2>' + esc(t('work.notfound')) + '</h2><p class="muted"><a href="works.html">' + esc(t('work.back')) + "</a></p></div>";
    return;
  }
  document.title = workTitle(w) + " | Wake Up Girls";
  var idx = (idxParam !== null && !isNaN(+idxParam)) ? +idxParam : (dataWorks() || []).findIndex(function (x) { return x.title === w.title; });
  var coverImg = (window.COVERS && window.COVERS[idx]) || "";
  var posterImg = coverFor(idx);
  var credit = coverImg ? t('work.coverSrc') : t('work.ownPoster');
  var poster = posterImg
    ? '<div class="work-poster"><img src="' + esc(posterImg) + '" alt="' + esc(workTitle(w)) + '" />' +
      (credit ? '<p class="work-credit">' + esc(credit) + "</p>" : "") + "</div>"
    : "";
  var meta = [workCreator(w), String(w.year), countryName(w.country)].filter(Boolean).join(" · ");
  var links =
    '<div class="work-links"><div class="f-label" data-i18n="work.links">' + esc(t('work.links')) + "</div>" +
    '<a class="work-link" href="' + workLink(w) + '" target="_blank" rel="noopener">' + esc(w.c === 'art' ? t('work.baike') : t('work.douban')) + " ↗</a>";
  var pd = (w.c === 'book' && window.PD_LINKS) ? window.PD_LINKS[w.title] : null;
  if (pd) {
    links +=
      '<a class="work-link pd" href="' + pd + '" target="_blank" rel="noopener">' + esc(t('work.pd')) + " ↗</a>" +
      '<div class="muted" style="font-size:12px;margin-top:4px;">' + esc(t('work.pd_note')) + "</div>";
  }
  links += "</div>";
  var tags = (w.tags || []).length ? '<div class="meta">' + esc(t('work.tags')) + "：" + (w.tags || []).map(function (x) { return esc(x); }).join(" / ") + "</div>" : "";
  el.innerHTML =
    '<div class="card work-detail" style="margin-bottom:20px;">' +
    poster +
    '<div class="work-detail-body">' +
    '<div class="card-top"><span class="cat">' + typeName(w.c) + '</span><span class="region">' +
    esc(regionName(w.region) || countryName(w.country)) + "</span></div>" +
    '<h1 class="news-title">' + esc(workTitle(w)) + "</h1>" +
    '<div class="meta" style="font-size:14px;">' + esc(meta) + "</div>" +
    (w.a ? '<div class="award">★ ' + esc(t('work.award')) + "：" + esc(w.a) + "</div>" : "") +
    '<p class="muted" style="font-size:15px;">' + esc(w.d) + "</p>" +
    tags +
    links +
    "</div></div>" +
    '<p><a class="more" href="works.html" style="color:var(--accent);">' + esc(t('work.back')) + "</a></p>";
}


/* ---------- 出站链接可用性（面向中国大陆读者） ----------
   1) news.google.com 是聚合跳转，点了只会到 Google 中介页 → 不作为可点链接
   2) 常见被墙域名加「可能需科学上网」提示
   3) 每条都提供「搜中文报道」入口（百度，墙内可用） */
var CN_BLOCKED = /(^|\.)(google\.[a-z.]+|news\.google\.com|youtube\.com|facebook\.com|instagram\.com|twitter\.com|x\.com|wikipedia\.org|bbc\.(com|co\.uk)|nytimes\.com|washingtonpost\.com|theguardian\.com|economist\.com|ft\.com|bloomberg\.com|wsj\.com|reddit\.com|medium\.com|dw\.com|rfi\.fr|aljazeera\.com|apnews\.com|newyorker\.com|theatlantic\.com|gutenberg\.org)$/i;
function isAggLink(u) { return /news\.google\.com/.test(String(u || "")); }
function mayBlock(u) { var h = ""; try { h = new URL(u).hostname; } catch (e) { return false; } return CN_BLOCKED.test(h); }
function cnSearch(q) { return "https://www.baidu.com/s?wd=" + encodeURIComponent(String(q || "").replace(/[《》]/g, "")); }

/* 生成「原文来源」区块：聚合链接只显示来源名，其余为可点链接，并附中文搜索入口 */
function sourceBlock(item, title) {
  var url = String(item.url || "");
  var agg = isAggLink(url);
  var h = '<p>' + esc(t('news.origin'));
  if (url && !agg) {
    h += '<a href="' + esc(url) + '" target="_blank" rel="noopener" style="color:var(--accent);">' + esc(item.src) + "</a>";
  } else {
    h += "<span>" + esc(item.src) + "</span>";
  }
  if (agg || mayBlock(url)) h += ' <span class="link-tag">' + esc(t('item.vpn_hint')) + "</span>";
  h += ' · <a href="' + esc(cnSearch(title)) + '" target="_blank" rel="noopener" style="color:var(--accent);">' + esc(t('item.search_cn')) + "</a>";
  h += "</p>";
  if (agg) h += '<p class="muted" style="font-size:12.5px;">' + esc(t('item.agg_note')) + "</p>";
  (item.additionalSources || []).forEach(function (source) {
    if (source.url && /^https:\/\//.test(source.url)) {
      h += '<p><a href="' + esc(source.url) + '" target="_blank" rel="noopener" style="color:var(--accent);">' + esc(source.src || source.url) + "</a></p>";
    }
  });
  return h;
}

/* ---------- 策展人手记（首页） ----------
   数据在 data/notes.js：数组为空则整块不显示。
   { id, week, date, title, text, hant:{title,text}, en:{title,text}, by } */
function dataNotes() {
  var list = (state.lang === 'zh-Hant' && window.NOTES_HANT && window.NOTES_HANT.length)
    ? window.NOTES_HANT : (window.NOTES || []);
  return list.slice().sort(function (a, b) { return String(b.id || '').localeCompare(String(a.id || '')); });
}
function noteField(n, k) {
  if (state.lang === 'en') return (n.en && n.en[k]) || n[k] || '';
  if (state.lang === 'zh-Hant') return (n.hant && n.hant[k]) || n[k] || '';
  return n[k] || '';
}
function renderNote() {
  var sec = document.getElementById("noteSec");
  if (!sec) return;
  var list = dataNotes();
  if (!list.length) { sec.hidden = true; return; }
  var n = list[0];                       // 最新一则在最前
  sec.hidden = false;
  var weekEl = document.getElementById("noteWeek");
  if (weekEl) weekEl.textContent = n.week ? t("note.week").replace("{n}", n.week) : (n.date || "");
  var titleEl = document.getElementById("noteTitle");
  if (titleEl) {
    var ti = noteField(n, "title");
    titleEl.textContent = ti;
    titleEl.hidden = !ti;
  }
  var bodyEl = document.getElementById("noteBody");
  if (bodyEl) {
    bodyEl.innerHTML = String(noteField(n, "text") || "")
      .split(/\n{2,}/)
      .filter(function (p) { return p.trim(); })
      .map(function (p) { return "<p>" + esc(p.replace(/\n/g, " ").trim()) + "</p>"; })
      .join("");
  }
  var byEl = document.getElementById("noteBy");
  if (byEl) {
    var by = noteField(n, "by");
    byEl.textContent = by;
    byEl.hidden = !by;
  }
}

/* ---------- 首屏/精选区的期号与链接跟随最新一期 ----------
   这些位置原来写死在 HTML 里，导致每周自动出刊后首页仍显示旧期号。
   （heroLabel 的静态文案只作为无数据时的兜底） */
function syncIssueMeta() {
  var latest = (dataIssues() || [])[0];
  if (!latest) return;
  var isEn = state.lang === 'en';
  var period = latest.period || latest.date || "";
  var hl = document.getElementById("heroLabel");
  if (hl) hl.textContent = (isEn ? "Vol. " : "VOL. ") + latest.id + " · " + period;
  var read = document.querySelector('.hero-btns a[href*="issue.html"]');
  if (read) read.setAttribute("href", "issue.html?id=" + latest.id);
  var vol = document.querySelector(".hero-foot-in .vol");
  if (vol) {
    var ym = String(latest.date || "").slice(0, 7).replace("-", ".");
    vol.textContent = (isEn ? "Vol. " : "VOL. ") + latest.id + (ym ? " — " + ym : "");
  }
  var di = document.querySelector(".digest-issue");
  if (di) di.textContent = isEn ? ("Issue " + latest.id) : ("第 " + latest.id + " 期");
}


/* ---------- 细节（每期一个问题） ---------- */
function dataDetails() {
  var list = (state.lang === 'zh-Hant' && window.DETAILS_HANT && window.DETAILS_HANT.length)
    ? window.DETAILS_HANT : (window.DETAILS || []);
  return list.slice().sort(function (a, b) { return String(b.id || '').localeCompare(String(a.id || '')); });
}
function detailField(x, k) {
  if (state.lang === 'en') return (x.en && x.en[k]) || x[k] || '';
  return x[k] || '';
}

/* 首页预告 + 往期列表（同一函数处理两处容器，缺一个就跳过） */
function renderDetails() {
  var list = dataDetails();
  var sec = document.getElementById("detailSec");
  if (sec) {
    if (!list.length) { sec.hidden = true; }
    else {
      var x = list[0];
      sec.hidden = false;
      var q = document.getElementById("detailQ");
      if (q) q.textContent = detailField(x, 'q');
      var l = document.getElementById("detailLede");
      if (l) l.textContent = detailField(x, 'lede');
      var a = document.getElementById("detailLink");
      if (a) a.setAttribute("href", "detail.html?id=" + x.id);
    }
  }
  var host = document.getElementById("detail-list");
  if (host) {
    if (!list.length) {
      host.innerHTML = '<p class="muted">' + esc(t('detail.empty')) + "</p>";
    } else {
      host.innerHTML = list.map(function (x) {
        return '<div class="card" style="margin-bottom:12px;">' +
          '<div class="card-top"><span class="cat">' + esc(t('detail.label')) + "</span>" +
          '<span class="region">' + esc(x.date || "") + " · 第 " + esc(x.issue || "") + " 期同期</span></div>" +
          '<h3><a href="detail.html?id=' + esc(x.id) + '">' + esc(detailField(x, 'q')) + "</a></h3>" +
          "<p>" + esc(detailField(x, 'lede')) + "</p></div>";
      }).join("");
    }
  }
}

/* 单篇 */
function renderDetail() {
  var el = document.getElementById("detail");
  if (!el) return;
  var id = new URLSearchParams(location.search).get("id");
  var list = dataDetails();
  var x = null;
  if (id) x = list.filter(function (y) { return y.id === id; })[0];
  if (!x) x = list[0];
  if (!x) {
    el.innerHTML = '<div class="panel"><h2>' + esc(t('detail.notfound')) + '</h2>' +
      '<p class="muted"><a href="archive.html">' + esc(t('detail.back')) + "</a></p></div>";
    return;
  }
  document.title = detailField(x, 'q') + " | Wake Up Girls";
  var body = (x.sections || []).map(function (sec2) {
    return '<h2 class="sec-heading">' + esc(sec2.h) + "</h2>" +
      (sec2.p || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }).join("");
  var meta = '<div class="card-top"><span class="cat">' + esc(t('detail.label')) + "</span>" +
    '<span class="region">' + esc(x.date || "") + " · 第 " + esc(x.issue || "") + " 期同期</span></div>";
  var srcs = (x.sources || []).length
    ? '<div class="news-source"><p>' + esc(t('detail.sources')) + "</p><ul>" +
      x.sources.map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a></li>";
      }).join("") + "</ul></div>"
    : "";
  var rel = (x.works || []).length ? relatedWorks(x.works) : "";
  el.innerHTML = '<div class="card" style="margin-bottom:20px;">' + meta +
    '<h1 class="news-title">' + esc(detailField(x, 'q')) + "</h1>" +
    '<p class="news-lead">' + esc(detailField(x, 'lede')) + "</p>" +
    (x.author ? '<p class="note" style="margin-top:12px;">' + esc(t('detail.author_label')) + "：" + esc(x.author) + "</p>" : "") +
    "</div>" +
    '<div class="news-body">' + body + "</div>" + rel + srcs +
    '<p style="margin-top:24px;"><a class="more" href="archive.html" style="color:var(--accent);">' + esc(t('detail.more')) + "</a></p>";
}

/* 文章末尾列出本站作品库里的相关条目（按标题匹配） */
function relatedWorks(titles) {
  var all = dataWorks() || [];
  var found = [];
  (titles || []).forEach(function (t2) {
    var i = all.findIndex(function (w) { return normTitle(w.title) === normTitle(t2) || String(w.title).indexOf(t2) >= 0 || String(w.creator) === t2; });
    if (i >= 0) found.push({ w: all[i], i: i });
  });
  if (!found.length) return "";
  return '<div class="news-source" style="margin-top:22px;"><p>' + esc(t('detail.related')) + "</p><ul>" +
    found.map(function (o) {
      return '<li><a href="work.html?i=' + o.i + '">' + esc(workTitle(o.w)) + "</a> —— " +
        esc([workCreator(o.w), o.w.year].filter(Boolean).join(" · ")) + "</li>";
    }).join("") + "</ul></div>";
}


/* ---------- 专栏（按议题浏览） ---------- */
function dataColumns() {
  return window.COLUMNS || [];
}
function colName(c) { return isEn() ? (c.en || c.name) : c.name; }
function colById(id) {
  var l = dataColumns();
  return l.filter(function (c) { return c.id === id; })[0] || l[0];
}
/* 按 id 在全站周报里找一条新闻 */
function findNews(id) {
  var list = dataIssues() || [];
  for (var i = 0; i < list.length; i++) {
    var secs = list[i].sections || [];
    for (var j = 0; j < secs.length; j++) {
      var items = secs[j].items || [];
      for (var k = 0; k < items.length; k++) {
        if (items[k].id === id) return { it: items[k], cat: secs[j].cat, issue: list[i].id };
      }
    }
  }
  return null;
}
/* 专栏列表页 */
function renderColumns() {
  var el = document.getElementById("columns");
  if (!el) return;
  var list = dataColumns();
  if (!list.length) { el.innerHTML = '<p class="muted">' + esc(t('col.empty')) + "</p>"; return; }
  el.innerHTML = list.map(function (c) {
    return '<a class="col-card" href="column.html?id=' + esc(c.id) + '">' +
      '<img class="col-cover" src="' + esc(c.img) + '" alt="' + esc(colName(c)) + '" loading="lazy" />' +
      '<div class="col-body">' +
      '<div class="col-en">' + esc(c.en || "") + "</div>" +
      "<h3>" + esc(colName(c)) + "</h3>" +
      '<div class="col-sub">' + esc(c.sub || "") + "</div>" +
      '<p class="col-desc">' + esc(c.intro || "") + "</p>" +
      '<div class="col-meta">' + esc(t('col.news')) + " " + ((c.news || []).length) + " · " +
      esc(t('col.works')) + " " + ((c.works || []).length) + "</div>" +
      "</div></a>";
  }).join("");
}
/* 单个专栏页 */
function renderColumn() {
  var el = document.getElementById("column");
  if (!el) return;
  var list = dataColumns();
  if (!list.length) {
    el.innerHTML = '<div class="panel"><h2>' + esc(t('col.empty')) + "</h2></div>";
    return;
  }
  var id = new URLSearchParams(location.search).get("id");
  var c = colById(id);
  document.title = colName(c) + " · " + esc(t('nav.columns')) + " | Wake Up Girls";

  var news = (c.news || []).map(function (nid) {
    var f = findNews(nid);
    if (!f) return "";
    var it = f.it;
    return '<div class="card issue-card">' +
      '<div class="card-top"><span class="cat">' + esc(f.cat || "") + "</span>" +
      '<span class="region">' + esc(regionName(it.region)) + " · 第 " + esc(f.issue) + " 期</span></div>" +
      '<h3><a href="news.html?id=' + esc(it.id) + '">' + esc(it.t) + "</a></h3>" +
      "<p>" + esc(it.d || "") + "</p>" +
      (it.why ? '<p class="why-line">' + esc(t('item.why')) + esc(it.why) + "</p>" : "") +
      '<div class="src">' + esc(it.src || "") + "</div></div>";
  }).join("");

  var all = dataWorks() || [];
  var works = (c.works || []).map(function (idx) {
    return all[idx] ? workCard(all[idx], idx) : "";
  }).join("");

  el.innerHTML =
    '<div class="col-head">' +
      '<img class="col-head-img" src="' + esc(c.img) + '" alt="' + esc(colName(c)) + '" />' +
      '<div><div class="col-en">' + esc(c.en || "") + "</div>" +
      "<h1>" + esc(colName(c)) + "</h1>" +
      '<div class="col-sub">' + esc(c.sub || "") + "</div>" +
      '<p class="col-intro">' + esc(c.intro || "") + "</p></div>" +
    "</div>" +
    '<section class="block"><div class="sec-label"><span>' + esc(t('col.news')) +
      "（" + ((c.news || []).length) + "）</span></div>" +
      '<div class="grid c2">' + (news || '<p class="muted">' + esc(t('col.empty')) + "</p>") + "</div></section>" +
    '<section class="block"><div class="sec-label"><span>' + esc(t('col.works')) +
      "（" + ((c.works || []).length) + "）</span></div>" +
      '<div class="grid works-grid">' + (works || '<p class="muted">' + esc(t('col.empty')) + "</p>") + "</div>" +
      '<p style="margin-top:14px;"><a class="more" href="works.html" style="color:var(--accent);">' +
      esc(t('col.all_works')) + "</a></p></section>" +
    '<p style="margin-top:8px;"><a class="more" href="columns.html" style="color:var(--accent);">' +
      esc(t('col.back')) + "</a></p>";
}


/* ---------- 精选列表结构修复 ----------
   把「本期精选」的条目收进一个独立容器，使它们在右列纵向铺满，
   而不是散在 3 列网格里、让右列下方空出一大片。
   只做 DOM 搬移，不改动渲染函数本身的模板。 */
function restructureDigest() {
  var grid = document.querySelector(".digest-grid");
  if (!grid || grid.querySelector(".dg-list")) return;
  var items = Array.prototype.slice.call(grid.querySelectorAll(".dg-item"));
  if (!items.length) return;
  var wrap = document.createElement("div");
  wrap.className = "dg-list";
  grid.insertBefore(wrap, items[0]);
  items.forEach(function (it) { wrap.appendChild(it); });
}

/* ---------- 入口 ---------- */
function renderAll() {
  renderNote();
  renderDetails();
  renderDetail();
  renderLatest();
  renderFeatured();
  renderWatch();
  syncIssueMeta();
  renderArchive();
  renderIssue();
  renderNews();
  renderWorks();
  renderColumns();
  renderColumn();
  restructureDigest();
  renderWork();
}



/* ---------- 表单：页面内生成邮件内容 + 一键复制 ----------
   为什么不自动跳转 mailto：很多电脑/手机没有配置邮件程序，点击会毫无反应（实测）
   所以改为：生成内容 → 复制 → 读者在自己的邮箱里粘贴发送。这条路径在任何设备上都可用。 */
function mailtoFor(to, subject, body) {
  return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}
function copyText(txt, btn, okText) {
  var flash = function () {
    if (!btn) return;
    var old = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", old);
    btn.textContent = okText || t('mail.copied');
    setTimeout(function () { btn.textContent = old; }, 1800);
  };
  var legacy = function () {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta); flash();
    } catch (e) { window.prompt("请手动复制：", txt); }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(flash, legacy);
  } else { legacy(); }
}
/* 站内提交：先试 /api/submit（Cloudflare Worker + KV），失败回退到复制方案 */
function inlineSubmit(payload, onOk, onFail) {
  if (!window.fetch) { onFail(); return; }
  var done = false;
  var timer = setTimeout(function () { if (!done) { done = true; onFail(); } }, 8000);
  fetch("/api/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  }).then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
    .then(function (j) {
      if (done) return; done = true; clearTimeout(timer);
      if (j && j.ok) { onOk(); } else { onFail(); }
    }).catch(function () {
      if (done) return; done = true; clearTimeout(timer); onFail();
    });
}
function showDone(panelId, msg) {
  var panel = document.getElementById(panelId);
  if (!panel) return;
  panel.hidden = false;
  var h = panel.querySelector("[data-done-text]");
  if (h) h.textContent = msg;
  var m = panel.querySelector(".mail-fallback");
  if (m) m.hidden = true;
  try { panel.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
}

function showMailPanel(panelId, textId, full, to, subject, body) {
  var panel = document.getElementById(panelId);
  var ta = document.getElementById(textId);
  if (!panel || !ta) return false;
  ta.value = full;
  panel.hidden = false;
  var copyAll = panel.querySelector("[data-copy-all]");
  if (copyAll) copyAll.onclick = function () { copyText(full, copyAll); };
  var copyMail = panel.querySelector("[data-copy-mail]");
  if (copyMail) copyMail.onclick = function () { copyText(to, copyMail, t('mail.copied_cn')); };
  var openApp = panel.querySelector("[data-open-app]");
  if (openApp) openApp.setAttribute("href", mailtoFor(to, subject, body));
  try { panel.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
  return true;
}
(function () {
  var MAIL = "futureyuan39@gmail.com";
  var sf = document.getElementById("submitForm");
  if (sf) {
    sf.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = function (n) {
        var el = sf.querySelector('[name="' + n + '"]');
        return el && el.value ? el.value.trim() : "";
      };
      var topic = val("topic") || "投稿";
      var subject = "投稿：" + topic;
      var body = "称呼：" + (val("name") || "（未填）") + "\n主题：" + topic + "\n\n" + val("content");
      var payload = { type: "submit", name: val("name"), topic: topic, content: val("content") };
      var btn = sf.querySelector('button[type="submit"]');
      var restore = function () { if (btn) { btn.disabled = false; btn.textContent = t('submit.btn'); } };
      if (btn) { btn.disabled = true; btn.textContent = t('mail.sending'); }
      inlineSubmit(payload, function () {
        restore();
        sf.hidden = true;
        showDone("submitOut", t('mail.sent'));
      }, function () {
        restore();
        showMailPanel("submitOut", "submitText",
          "收件人：" + MAIL + "\n主题：" + subject + "\n\n" + body, MAIL, subject, body);
      });
    });
  }
  var bf = document.getElementById("subForm");
  if (bf) {
    bf.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = bf.querySelector('input[type="email"]');
      var addr = input && input.value ? input.value.trim() : "";
      var subject = state.lang === "en" ? "Subscribe to Wake Up Girls weekly" : "订阅 Wake Up Girls 周报";
      var body = (state.lang === "en" ? "Please add this address to the list: " : "我的邮箱：") + addr;
      var btn2 = bf.querySelector('button[type="submit"]');
      var restore2 = function () { if (btn2) { btn2.disabled = false; btn2.textContent = t('subscribe.btn'); } };
      if (btn2) { btn2.disabled = true; btn2.textContent = t('mail.sending'); }
      inlineSubmit({ type: "subscribe", email: addr }, function () {
        restore2();
        bf.hidden = true;
        showDone("subOut", t('mail.thanks_sub'));
      }, function () {
        restore2();
        showMailPanel("subOut", "subText",
          "收件人：" + MAIL + "\n主题：" + subject + "\n\n" + body, MAIL, subject, body);
      });
    });
  }
})();

/* ---------- 过渡兜底：无论前面发生什么脚本错误，页面都必须恢复可见 ----------
   1 秒后强制移掉遮罩与 body.page-out（正常情况早已完成，这一步是纯保险）；
   另外处理 bfcache 返回（浏览器后退）时残留的淡出状态。 */
function clearPageTransition() {
  var v = document.getElementById("pageVeil");
  if (v) { v.classList.remove("leaving", "entering"); v.classList.add("gone"); }
  if (document.body) document.body.classList.remove("page-out");
}
setTimeout(clearPageTransition, 1000);
window.addEventListener("pageshow", function () {
  clearPageTransition();
  try { window.scrollTo(0, 0); } catch (e) {}
  var mm = document.getElementById("navMenu"); if (mm) mm.classList.remove("open");
});
window.addEventListener("popstate", clearPageTransition);

/* ---------- 新打开的页面一律从最上方开始 ----------
   浏览器前进/后退（back_forward）时尊重浏览器自己的位置恢复；
   其余情况（点链接进来、刷新、从外部打开）强制回到顶部，避免"点进去停在底部"。 */
function ensureStartAtTop() {
  /* 关掉浏览器自己的滚动恢复：它会在加载完成后覆盖我们的回到顶部 */
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  /* 收起移动端菜单（新页面默认收起） */
  var m = document.getElementById("navMenu");
  if (m) m.classList.remove("open");
  var bg = document.getElementById("navBurger");
  if (bg) bg.setAttribute("aria-expanded", "false");
  /* 强制回到顶部，并在稍后各补一次，压过晚到的恢复 */
  try { window.scrollTo(0, 0); } catch (e) {}
  setTimeout(function () { try { window.scrollTo(0, 0); } catch (e) {} }, 60);
  setTimeout(function () { try { window.scrollTo(0, 0); } catch (e) {} }, 300);
}

document.addEventListener("DOMContentLoaded", function () {
  ensureStartAtTop();
  initChrome();
  initTransitions();
  applyLang();
  initScrollFX();
});
